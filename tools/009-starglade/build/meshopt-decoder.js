// Pure JavaScript meshoptimizer decoder - no WASM, no worker threads, no dynamic code generation.
//
// Port of the decode paths of meshoptimizer 1.3 (MIT licensed, Copyright (C) 2016-2026 Arseny Kapoulkine):
//   vertexcodec.cpp  - meshopt_decodeVertexBuffer / decodeVertexBlock / decodeBytes / decodeBytesGroup / decodeDeltas4
//   indexcodec.cpp   - meshopt_decodeIndexBuffer / meshopt_decodeIndexSequence / decodeIndex / decodeVByte
//   vertexfilter.cpp - meshopt_decodeFilterOct / Quat / Exp / Color
//
// The reference decoder that this file replaces is the WASM build shipped in the meshoptimizer npm package.
// That build selects its SIMD variant whenever the runtime supports WASM SIMD, so the numeric behaviour
// reproduced here is the one of the SIMD code paths (identical data layout, identical f32 arithmetic and
// identical rounding), written as portable scalar JavaScript. See the notes at the bottom of this file.

const kVertexHeader = 0xa0;
const kVertexBlockSizeBytes = 8192;
const kVertexBlockMaxSize = 256;
const kByteGroupSize = 16;
const kByteGroupDecodeLimit = 24;
const kTailMinSizeV0 = 32;
const kTailMinSizeV1 = 24;
const kDecodeVertexVersion = 1;

const kIndexHeader = 0xe0;
const kSequenceHeader = 0xd0;
const kDecodeIndexVersion = 1;

// Bit width table for byte groups.
// v0 uses entries [0..3] = {0,2,4,8}; v1 control 0 uses [4..7] = {0,1,2,4}; v1 control 1 uses [5..8] = {1,2,4,8}.
const kBitsTable = new Uint8Array([0, 2, 4, 8, 0, 1, 2, 4, 8]);

// Decoded byte columns of one vertex block (4 columns * up to 256 vertices).
const vbuf = new Uint8Array(kVertexBlockMaxSize * 4);

// Shared state for the vertex codec (decoding is synchronous, so module state is safe).
let _src = null; // source bytes
let _srcPos = 0; // read cursor into _src
let _srcEnd = 0; // end of _src
let _last = null; // last vertex of the previous block
let _channelsPos = 0; // offset of the v1 channel table inside _src
let _channelsCount = 0; // number of channel bytes
let _out = null; // destination bytes
let _out32 = null; // Uint32Array view over _out (little endian fast path)
let _fast = false; // true when 32-bit stores can be used
let _columnZero = false; // set by decodeBytes when the decoded column is all zero

const LITTLE_ENDIAN = new Uint8Array(new Uint32Array([1]).buffer)[0] === 1;

// ---------------------------------------------------------------------------------------------
// vertex codec
// ---------------------------------------------------------------------------------------------

// Decodes one 16 byte group from _src[pos] into vbuf[off...off+15] and returns the new read position.
function decodeBytesGroup(off, bits, pos) {
	const src = _src;
	const v = vbuf;

	if (bits === 8) {
		v[off] = src[pos];
		v[off + 1] = src[pos + 1];
		v[off + 2] = src[pos + 2];
		v[off + 3] = src[pos + 3];
		v[off + 4] = src[pos + 4];
		v[off + 5] = src[pos + 5];
		v[off + 6] = src[pos + 6];
		v[off + 7] = src[pos + 7];
		v[off + 8] = src[pos + 8];
		v[off + 9] = src[pos + 9];
		v[off + 10] = src[pos + 10];
		v[off + 11] = src[pos + 11];
		v[off + 12] = src[pos + 12];
		v[off + 13] = src[pos + 13];
		v[off + 14] = src[pos + 14];
		v[off + 15] = src[pos + 15];
		return pos + 16;
	}

	if (bits === 0) {
		v[off] = 0;
		v[off + 1] = 0;
		v[off + 2] = 0;
		v[off + 3] = 0;
		v[off + 4] = 0;
		v[off + 5] = 0;
		v[off + 6] = 0;
		v[off + 7] = 0;
		v[off + 8] = 0;
		v[off + 9] = 0;
		v[off + 10] = 0;
		v[off + 11] = 0;
		v[off + 12] = 0;
		v[off + 13] = 0;
		v[off + 14] = 0;
		v[off + 15] = 0;
		return pos;
	}

	if (bits === 1) {
		// 2 groups with 8 1-bit values in each byte (least significant bit first)
		let varPos = pos + 2;
		const b0 = src[pos];
		const b1 = src[pos + 1];

		for (let i = 0; i < 8; i++) {
			const enc = (b0 >>> i) & 1;
			// the sentinel byte is always readable thanks to the 24 byte group limit
			v[off + i] = src[varPos] & -enc;
			varPos += enc;
		}

		for (let i = 0; i < 8; i++) {
			const enc = (b1 >>> i) & 1;
			v[off + 8 + i] = src[varPos] & -enc;
			varPos += enc;
		}

		return varPos;
	}

	if (bits === 2) {
		// 4 groups with 4 2-bit values in each byte
		let varPos = pos + 4;

		for (let i = 0; i < 16; i++) {
			const enc = (src[pos + (i >> 2)] >>> (6 - ((i & 3) << 1))) & 3;
			// mask is all ones when the value is the sentinel (3)
			const m = ((enc ^ 3) - 1) >> 31;
			v[off + i] = (src[varPos] & m) | (enc & ~m);
			varPos += m & 1;
		}

		return varPos;
	}

	// bits === 4: 8 groups with 2 4-bit values in each byte
	let varPos = pos + 8;

	for (let i = 0; i < 16; i++) {
		const enc = (src[pos + (i >> 1)] >>> (4 - ((i & 1) << 2))) & 15;
		const m = ((enc ^ 15) - 1) >> 31;
		v[off + i] = (src[varPos] & m) | (enc & ~m);
		varPos += m & 1;
	}

	return varPos;
}

// Decodes `bufferSize` bytes (a multiple of 16) into vbuf[off...]; returns false on malformed input.
function decodeBytes(off, bufferSize, bitsBase) {
	const src = _src;
	const srcEnd = _srcEnd;
	const headerSize = ((bufferSize >> 4) + 3) >> 2;

	let pos = _srcPos;
	if (srcEnd - pos < headerSize) return false;

	const headerPos = pos;
	pos += headerSize;

	// fast path: when every group of the column selects 0 bits the whole column is zero
	let header = 0;
	for (let i = 0; i < headerSize; i++) header |= src[headerPos + i];

	if (header === 0 && kBitsTable[bitsBase] === 0) {
		// the per group bounds check below would fail for every group at the same position
		if (srcEnd - pos < kByteGroupDecodeLimit) return false;

		vbuf.fill(0, off, off + bufferSize);
		_srcPos = pos;
		_columnZero = true;
		return true;
	}

	_columnZero = false;

	for (let i = 0; i < bufferSize; i += 16) {
		if (srcEnd - pos < kByteGroupDecodeLimit) return false;

		const headerOffset = i >> 4;
		const bitsk = (src[headerPos + (headerOffset >> 2)] >>> ((headerOffset & 3) << 1)) & 3;

		pos = decodeBytesGroup(off + i, kBitsTable[bitsBase + bitsk], pos);
	}

	_srcPos = pos;

	return true;
}

// Channel 0: byte deltas. Column major (exactly like the C scalar path; writes may spill into the next
// vertex when vertexSize is not a multiple of 4).
function decodeDeltasByte(outPos, k, vertexCount, vertexSize) {
	const v = vbuf;
	const out = _out;
	const last = _last;

	for (let c = 0; c < 4; c++) {
		const col = c * vertexCount;
		let p = last[k + c];
		let off = outPos + k + c;

		for (let i = 0; i < vertexCount; i++) {
			const d = v[col + i];
			p = (p + ((d >>> 1) ^ -(d & 1))) & 0xff;
			out[off] = p;
			off += vertexSize;
		}
	}
}

// Channel 0 fast path: all four columns in one pass with a single 32-bit store per vertex.
// Only used when vertexSize is a multiple of 4, where no write can spill into a neighbouring vertex.
function decodeDeltasByteFast(outPos, k, vertexCount, vertexSize) {
	const v = vbuf;
	const out32 = _out32;
	const last = _last;

	const c1 = vertexCount;
	const c2 = c1 + c1;
	const c3 = c2 + c1;

	let p0 = last[k];
	let p1 = last[k + 1];
	let p2 = last[k + 2];
	let p3 = last[k + 3];

	let idx = (outPos + k) >> 2;
	const step = vertexSize >> 2;

	for (let i = 0; i < vertexCount; i++) {
		let d = v[i];
		p0 = (p0 + ((d >>> 1) ^ -(d & 1))) & 0xff;
		d = v[c1 + i];
		p1 = (p1 + ((d >>> 1) ^ -(d & 1))) & 0xff;
		d = v[c2 + i];
		p2 = (p2 + ((d >>> 1) ^ -(d & 1))) & 0xff;
		d = v[c3 + i];
		p3 = (p3 + ((d >>> 1) ^ -(d & 1))) & 0xff;

		out32[idx] = p0 | (p1 << 8) | (p2 << 16) | (p3 << 24);
		idx += step;
	}
}

// Channel 1: 16-bit deltas, column major.
function decodeDeltasShort(outPos, k, vertexCount, vertexSize) {
	const v = vbuf;
	const out = _out;
	const last = _last;

	for (let c = 0; c < 4; c += 2) {
		const col0 = c * vertexCount;
		const col1 = col0 + vertexCount;
		let p = last[k + c] | (last[k + c + 1] << 8);
		let off = outPos + k + c;

		for (let i = 0; i < vertexCount; i++) {
			const d = v[col0 + i] | (v[col1 + i] << 8);
			p = (p + ((d >>> 1) ^ -(d & 1))) & 0xffff;
			out[off] = p & 0xff;
			out[off + 1] = p >>> 8;
			off += vertexSize;
		}
	}
}

// Channel 1 fast path.
function decodeDeltasShortFast(outPos, k, vertexCount, vertexSize) {
	const v = vbuf;
	const out32 = _out32;
	const last = _last;

	const c1 = vertexCount;
	const c2 = c1 + c1;
	const c3 = c2 + c1;

	let p0 = last[k] | (last[k + 1] << 8);
	let p1 = last[k + 2] | (last[k + 3] << 8);

	let idx = (outPos + k) >> 2;
	const step = vertexSize >> 2;

	for (let i = 0; i < vertexCount; i++) {
		let d = v[i] | (v[c1 + i] << 8);
		p0 = (p0 + ((d >>> 1) ^ -(d & 1))) & 0xffff;
		d = v[c2 + i] | (v[c3 + i] << 8);
		p1 = (p1 + ((d >>> 1) ^ -(d & 1))) & 0xffff;

		out32[idx] = p0 | (p1 << 16);
		idx += step;
	}
}

// Channel 2: 32-bit XOR deltas with a rotation.
function decodeDeltasXor(outPos, k, vertexCount, vertexSize, rot) {
	const v = vbuf;
	const out = _out;
	const last = _last;

	const c1 = vertexCount;
	const c2 = c1 + c1;
	const c3 = c2 + c1;

	let p = (last[k] | (last[k + 1] << 8) | (last[k + 2] << 16) | (last[k + 3] << 24)) >>> 0;
	let off = outPos + k;

	for (let i = 0; i < vertexCount; i++) {
		const d = (v[i] | (v[c1 + i] << 8) | (v[c2 + i] << 16) | (v[c3 + i] << 24)) >>> 0;
		const r = ((d << rot) | (d >>> (32 - rot))) >>> 0;

		p = (r ^ p) >>> 0;

		out[off] = p & 0xff;
		out[off + 1] = (p >>> 8) & 0xff;
		out[off + 2] = (p >>> 16) & 0xff;
		out[off + 3] = p >>> 24;
		off += vertexSize;
	}
}

// Channel 2 fast path.
function decodeDeltasXorFast(outPos, k, vertexCount, vertexSize, rot) {
	const v = vbuf;
	const out32 = _out32;
	const last = _last;

	const c1 = vertexCount;
	const c2 = c1 + c1;
	const c3 = c2 + c1;

	let p = (last[k] | (last[k + 1] << 8) | (last[k + 2] << 16) | (last[k + 3] << 24)) >>> 0;

	let idx = (outPos + k) >> 2;
	const step = vertexSize >> 2;

	for (let i = 0; i < vertexCount; i++) {
		const d = (v[i] | (v[c1 + i] << 8) | (v[c2 + i] << 16) | (v[c3 + i] << 24)) >>> 0;
		const r = ((d << rot) | (d >>> (32 - rot))) >>> 0;

		p = (r ^ p) >>> 0;

		out32[idx] = p;
		idx += step;
	}
}

// Decodes one vertex block into _out[outPos...]. Returns false on malformed input.
function decodeVertexBlock(outPos, vertexCount, vertexSize, version) {
	const src = _src;

	const controlSize = version === 0 ? 0 : vertexSize >>> 2;
	if (_srcEnd - _srcPos < controlSize) return false;

	const controlPos = _srcPos;
	_srcPos += controlSize;

	const vcAligned = (vertexCount + kByteGroupSize - 1) & ~(kByteGroupSize - 1);
	const fast = _fast;
	const last = _last;

	for (let k = 0; k < vertexSize; k += 4) {
		const group = k >> 2;
		const ctrlByte = version === 0 ? 0 : group < controlSize ? src[controlPos + group] : 0;

		let allZero = true;

		for (let j = 0; j < 4; j++) {
			const ctrl = (ctrlByte >>> (j * 2)) & 3;
			const colOff = j * vertexCount;

			if (ctrl === 3) {
				// literal encoding; the SIMD build requires the aligned count to be readable
				if (_srcEnd - _srcPos < vcAligned) return false;

				const p = _srcPos;
				for (let i = 0; i < vertexCount; i++) vbuf[colOff + i] = src[p + i];
				_srcPos = p + vertexCount;

				allZero = false;
			} else if (ctrl === 2) {
				// zero encoding
				vbuf.fill(0, colOff, colOff + vertexCount);
			} else {
				if (!decodeBytes(colOff, vcAligned, version === 0 ? 0 : 4 + ctrl)) return false;
				if (!_columnZero) allZero = false;
			}
		}

		const channel = version === 0 ? 0 : group < _channelsCount ? src[_channelsPos + group] : 0;
		const mode = channel & 3;

		if (mode === 3) return false; // invalid channel type

		// every delta of this group is zero, so all vertices get the previous value
		if (allZero && fast) {
			const value = last[k] | (last[k + 1] << 8) | (last[k + 2] << 16) | (last[k + 3] << 24);
			const out32 = _out32;

			let idx = (outPos + k) >> 2;
			const step = vertexSize >> 2;

			for (let i = 0; i < vertexCount; i++) {
				out32[idx] = value;
				idx += step;
			}

			continue;
		}

		switch (mode) {
		case 0:
			if (fast) decodeDeltasByteFast(outPos, k, vertexCount, vertexSize);
			else decodeDeltasByte(outPos, k, vertexCount, vertexSize);
			break;
		case 1:
			if (fast) decodeDeltasShortFast(outPos, k, vertexCount, vertexSize);
			else decodeDeltasShort(outPos, k, vertexCount, vertexSize);
			break;
		case 2: {
			const rot = (32 - (channel >>> 4)) & 31;
			if (fast) decodeDeltasXorFast(outPos, k, vertexCount, vertexSize, rot);
			else decodeDeltasXor(outPos, k, vertexCount, vertexSize, rot);
			break;
		}
		default:
			return false; // invalid channel type
		}
	}

	// memcpy(last_vertex, &target[vertex_size * (vertex_count - 1)], vertex_size)
	const lastOff = outPos + (vertexCount - 1) * vertexSize;
	if (lastOff >= 0 && lastOff + vertexSize <= _out.length) {
		const last = _last;
		for (let i = 0; i < vertexSize; i++) last[i] = _out[lastOff + i];
	}

	return true;
}

// Returns the meshopt_decodeVertexBuffer error code (0 on success).
function decodeVertexBufferCore(out, vertexCount, vertexSize, src) {
	const bufferSize = src.length;

	if (bufferSize < 1) return -2;

	const dataHeader = src[0];
	if ((dataHeader & 0xf0) !== kVertexHeader) return -1;

	const version = dataHeader & 0x0f;
	if (version > kDecodeVertexVersion) return -1;

	const tailSize = vertexSize + (version === 0 ? 0 : vertexSize >>> 2);
	const tailSizeMin = version === 0 ? kTailMinSizeV0 : kTailMinSizeV1;
	const tailSizePad = tailSize < tailSizeMin ? tailSizeMin : tailSize;

	if (bufferSize - 1 < tailSizePad) return -2;

	const tail = bufferSize - tailSize;

	// vertex_size == 0 divides by zero in the reference (which traps); reject it instead
	if (vertexSize === 0) return -2;

	let vertexBlockSize = ((kVertexBlockSizeBytes / vertexSize) | 0) & ~(kByteGroupSize - 1);
	if (vertexBlockSize > kVertexBlockMaxSize) vertexBlockSize = kVertexBlockMaxSize;
	// a zero sized block makes the reference loop forever; reject it instead
	if (vertexBlockSize === 0) return -2;

	const last = new Uint8Array(vertexSize > 256 ? vertexSize : 256);
	for (let i = 0; i < vertexSize; i++) last[i] = src[tail + i];

	_src = src;
	_srcPos = 1;
	_srcEnd = bufferSize;
	_last = last;
	_out = out;
	_channelsPos = version === 0 ? 0 : tail + vertexSize;
	_channelsCount = version === 0 ? 0 : vertexSize >>> 2;

	if (LITTLE_ENDIAN && (vertexSize & 3) === 0 && (out.byteOffset & 3) === 0) {
		_out32 = new Uint32Array(out.buffer, out.byteOffset, out.length >>> 2);
		_fast = true;
	} else {
		_out32 = null;
		_fast = false;
	}

	let vertexOffset = 0;

	while (vertexOffset < vertexCount) {
		const blockSize = vertexOffset + vertexBlockSize < vertexCount ? vertexBlockSize : vertexCount - vertexOffset;

		if (!decodeVertexBlock(vertexOffset * vertexSize, blockSize, vertexSize, version)) return -2;

		vertexOffset += blockSize;
	}

	if (bufferSize - _srcPos !== tailSizePad) return -3;

	return 0;
}

// ---------------------------------------------------------------------------------------------
// index codec
// ---------------------------------------------------------------------------------------------

const edgefifo = new Uint32Array(32);
const vertexfifo = new Uint32Array(16);

let _vsrc = null;
let _vpos = 0;

function decodeVByte() {
	const src = _vsrc;
	let lead = src[_vpos++];

	if (lead < 128) return lead;

	let result = lead & 127;
	let shift = 7;

	for (let i = 0; i < 4; i++) {
		const group = src[_vpos++];
		result = (result | ((group & 127) << shift)) >>> 0;
		shift += 7;

		if (group < 128) break;
	}

	return result >>> 0;
}

// Returns the meshopt_decodeIndexBuffer error code (0 on success).
function decodeIndexBufferCore(out, indexCount, indexSize, src) {
	const bufferSize = src.length;

	const triCount = Math.floor(indexCount / 3);

	// the minimum valid encoding is header, 1 byte per triangle and a 16-byte codeaux table
	if (bufferSize < 1 + triCount + 16) return -2;

	if ((src[0] & 0xf0) !== kIndexHeader) return -1;

	const version = src[0] & 0x0f;
	if (version > kDecodeIndexVersion) return -1;

	edgefifo.fill(0xffffffff);
	vertexfifo.fill(0xffffffff);

	let edgeOff = 0;
	let vertOff = 0;
	let next = 0;
	let last = 0;

	const fecmax = version >= 1 ? 13 : 15;

	let code = 1;
	const codeEnd = 1 + triCount;
	let data = codeEnd;

	const dataSafeEnd = bufferSize - 16;
	const codeauxTable = dataSafeEnd;

	_vsrc = src;

	let dst = 0;

	while (code < codeEnd) {
		const codetri = src[code++];

		if (codetri < 0xf0) {
			const fe = codetri >> 4;
			const ei = ((edgeOff - 1 - fe) & 15) << 1;

			const a = edgefifo[ei];
			const b = edgefifo[ei + 1];
			let c = 0;

			const fec = codetri & 15;

			if (fec < fecmax) {
				const cf = vertexfifo[(vertOff - 1 - fec) & 15];
				const fec0 = fec === 0 ? 1 : 0;

				c = fec0 !== 0 ? next : cf;
				next = (next + fec0) >>> 0;

				vertexfifo[vertOff] = c;
				vertOff = (vertOff + fec0) & 15;
			} else {
				// make sure we have enough data to read for a triangle; this check covers worst case advance
				if (data > dataSafeEnd) return -2;

				if (fec !== 15) {
					// fec * 2 - 27 decodes 13, 14 into -1, 1
					last = c = (last + (fec * 2 - 27)) >>> 0;
				} else {
					_vpos = data;
					const v = decodeVByte();
					data = _vpos;
					last = c = (last + ((v >>> 1) ^ -(v & 1))) >>> 0;
				}

				vertexfifo[vertOff] = c;
				vertOff = (vertOff + 1) & 15;
			}

			// push edge fifo: (c, b) then (a, c)
			edgefifo[edgeOff << 1] = c;
			edgefifo[(edgeOff << 1) + 1] = b;
			edgeOff = (edgeOff + 1) & 15;

			edgefifo[edgeOff << 1] = a;
			edgefifo[(edgeOff << 1) + 1] = c;
			edgeOff = (edgeOff + 1) & 15;

			if (indexSize === 2) {
				out[dst] = a & 0xff;
				out[dst + 1] = (a >>> 8) & 0xff;
				out[dst + 2] = b & 0xff;
				out[dst + 3] = (b >>> 8) & 0xff;
				out[dst + 4] = c & 0xff;
				out[dst + 5] = (c >>> 8) & 0xff;
				dst += 6;
			} else {
				out[dst] = a & 0xff;
				out[dst + 1] = (a >>> 8) & 0xff;
				out[dst + 2] = (a >>> 16) & 0xff;
				out[dst + 3] = a >>> 24;
				out[dst + 4] = b & 0xff;
				out[dst + 5] = (b >>> 8) & 0xff;
				out[dst + 6] = (b >>> 16) & 0xff;
				out[dst + 7] = b >>> 24;
				out[dst + 8] = c & 0xff;
				out[dst + 9] = (c >>> 8) & 0xff;
				out[dst + 10] = (c >>> 16) & 0xff;
				out[dst + 11] = c >>> 24;
				dst += 12;
			}
		} else if (codetri < 0xfe) {
			// fast path: read codeaux from the table
			const codeaux = src[codeauxTable + (codetri & 15)];

			const feb = codeaux >> 4;
			const fec = codeaux & 15;

			const a = next;
			next = (next + 1) >>> 0;

			const bf = vertexfifo[(vertOff - feb) & 15];
			const feb0 = feb === 0 ? 1 : 0;
			const b = feb0 !== 0 ? next : bf;
			next = (next + feb0) >>> 0;

			const cf = vertexfifo[(vertOff - fec) & 15];
			const fec0 = fec === 0 ? 1 : 0;
			const c = fec0 !== 0 ? next : cf;
			next = (next + fec0) >>> 0;

			if (indexSize === 2) {
				out[dst] = a & 0xff;
				out[dst + 1] = (a >>> 8) & 0xff;
				out[dst + 2] = b & 0xff;
				out[dst + 3] = (b >>> 8) & 0xff;
				out[dst + 4] = c & 0xff;
				out[dst + 5] = (c >>> 8) & 0xff;
				dst += 6;
			} else {
				out[dst] = a & 0xff;
				out[dst + 1] = (a >>> 8) & 0xff;
				out[dst + 2] = (a >>> 16) & 0xff;
				out[dst + 3] = a >>> 24;
				out[dst + 4] = b & 0xff;
				out[dst + 5] = (b >>> 8) & 0xff;
				out[dst + 6] = (b >>> 16) & 0xff;
				out[dst + 7] = b >>> 24;
				out[dst + 8] = c & 0xff;
				out[dst + 9] = (c >>> 8) & 0xff;
				out[dst + 10] = (c >>> 16) & 0xff;
				out[dst + 11] = c >>> 24;
				dst += 12;
			}

			vertexfifo[vertOff] = a;
			vertOff = (vertOff + 1) & 15;

			vertexfifo[vertOff] = b;
			vertOff = (vertOff + feb0) & 15;

			vertexfifo[vertOff] = c;
			vertOff = (vertOff + fec0) & 15;

			edgefifo[edgeOff << 1] = b;
			edgefifo[(edgeOff << 1) + 1] = a;
			edgeOff = (edgeOff + 1) & 15;

			edgefifo[edgeOff << 1] = c;
			edgefifo[(edgeOff << 1) + 1] = b;
			edgeOff = (edgeOff + 1) & 15;

			edgefifo[edgeOff << 1] = a;
			edgefifo[(edgeOff << 1) + 1] = c;
			edgeOff = (edgeOff + 1) & 15;
		} else {
			// make sure we have enough data to read for a triangle; this check covers worst case advance
			if (data > dataSafeEnd) return -2;

			// slow path: read a full byte for codeaux instead of using a table lookup
			const codeaux = src[data++];

			const fea = codetri === 0xfe ? 0 : 15;
			const feb = codeaux >> 4;
			const fec = codeaux & 15;

			// reset: codeaux is 0 but encoded as not-a-table
			if (codeaux === 0) next = 0;

			let a = 0;
			if (fea === 0) {
				a = next;
				next = (next + 1) >>> 0;
			}

			let b;
			if (feb === 0) {
				b = next;
				next = (next + 1) >>> 0;
			} else {
				b = vertexfifo[(vertOff - feb) & 15];
			}

			let c;
			if (fec === 0) {
				c = next;
				next = (next + 1) >>> 0;
			} else {
				c = vertexfifo[(vertOff - fec) & 15];
			}

			if (fea === 15) {
				_vpos = data;
				const v = decodeVByte();
				data = _vpos;
				last = a = (last + ((v >>> 1) ^ -(v & 1))) >>> 0;
			}

			if (feb === 15) {
				_vpos = data;
				const v = decodeVByte();
				data = _vpos;
				last = b = (last + ((v >>> 1) ^ -(v & 1))) >>> 0;
			}

			if (fec === 15) {
				_vpos = data;
				const v = decodeVByte();
				data = _vpos;
				last = c = (last + ((v >>> 1) ^ -(v & 1))) >>> 0;
			}

			if (indexSize === 2) {
				out[dst] = a & 0xff;
				out[dst + 1] = (a >>> 8) & 0xff;
				out[dst + 2] = b & 0xff;
				out[dst + 3] = (b >>> 8) & 0xff;
				out[dst + 4] = c & 0xff;
				out[dst + 5] = (c >>> 8) & 0xff;
				dst += 6;
			} else {
				out[dst] = a & 0xff;
				out[dst + 1] = (a >>> 8) & 0xff;
				out[dst + 2] = (a >>> 16) & 0xff;
				out[dst + 3] = a >>> 24;
				out[dst + 4] = b & 0xff;
				out[dst + 5] = (b >>> 8) & 0xff;
				out[dst + 6] = (b >>> 16) & 0xff;
				out[dst + 7] = b >>> 24;
				out[dst + 8] = c & 0xff;
				out[dst + 9] = (c >>> 8) & 0xff;
				out[dst + 10] = (c >>> 16) & 0xff;
				out[dst + 11] = c >>> 24;
				dst += 12;
			}

			vertexfifo[vertOff] = a;
			vertOff = (vertOff + 1) & 15;

			vertexfifo[vertOff] = b;
			vertOff = (vertOff + ((feb === 0) | (feb === 15))) & 15;

			vertexfifo[vertOff] = c;
			vertOff = (vertOff + ((fec === 0) | (fec === 15))) & 15;

			edgefifo[edgeOff << 1] = b;
			edgefifo[(edgeOff << 1) + 1] = a;
			edgeOff = (edgeOff + 1) & 15;

			edgefifo[edgeOff << 1] = c;
			edgefifo[(edgeOff << 1) + 1] = b;
			edgeOff = (edgeOff + 1) & 15;

			edgefifo[edgeOff << 1] = a;
			edgefifo[(edgeOff << 1) + 1] = c;
			edgeOff = (edgeOff + 1) & 15;
		}
	}

	// we should've read all data bytes and stopped at the boundary between data and codeaux table
	if (data !== dataSafeEnd) return -3;

	return 0;
}

// Returns the meshopt_decodeIndexSequence error code (0 on success).
function decodeIndexSequenceCore(out, indexCount, indexSize, src) {
	const bufferSize = src.length;

	// the minimum valid encoding is header, 1 byte per index and a 4-byte tail
	if (bufferSize < 1 + indexCount + 4) return -2;

	if ((src[0] & 0xf0) !== kSequenceHeader) return -1;

	const version = src[0] & 0x0f;
	if (version > kDecodeIndexVersion) return -1;

	let data = 1;
	const dataSafeEnd = bufferSize - 4;

	let last0 = 0;
	let last1 = 0;

	_vsrc = src;

	if (indexSize === 2) {
		for (let i = 0; i < indexCount; i++) {
			if (data >= dataSafeEnd) return -2;

			_vpos = data;
			let v = decodeVByte();
			data = _vpos;

			const current = v & 1;
			v = v >>> 1;

			const d = (v >>> 1) ^ -(v & 1);
			const index = current === 0 ? (last0 + d) >>> 0 : (last1 + d) >>> 0;

			if (current === 0) last0 = index;
			else last1 = index;

			const o = i << 1;
			out[o] = index & 0xff;
			out[o + 1] = (index >>> 8) & 0xff;
		}
	} else {
		for (let i = 0; i < indexCount; i++) {
			if (data >= dataSafeEnd) return -2;

			_vpos = data;
			let v = decodeVByte();
			data = _vpos;

			const current = v & 1;
			v = v >>> 1;

			const d = (v >>> 1) ^ -(v & 1);
			const index = current === 0 ? (last0 + d) >>> 0 : (last1 + d) >>> 0;

			if (current === 0) last0 = index;
			else last1 = index;

			const o = i << 2;
			out[o] = index & 0xff;
			out[o + 1] = (index >>> 8) & 0xff;
			out[o + 2] = (index >>> 16) & 0xff;
			out[o + 3] = index >>> 24;
		}
	}

	// we should've read all data bytes and stopped at the boundary between data and tail
	if (data !== dataSafeEnd) return -3;

	return 0;
}

// ---------------------------------------------------------------------------------------------
// vertex filters
// ---------------------------------------------------------------------------------------------

const fbuf = new Float32Array(1);
const ibuf = new Int32Array(fbuf.buffer);

// The filters below reproduce the f32 arithmetic and the rounding of the SIMD build of the reference:
// every operation is rounded to f32 (Math.fround), and results are converted to integers by adding the
// magic constant 3 << 22, which rounds to nearest (ties to even) and leaves the integer in the low bits
// of the resulting f32 bit pattern.

// meshopt_decodeFilterOct, stride 4 (signed char data)
function filterOct8(buf, count) {
	const f = fbuf;
	const ib = ibuf;

	for (let i = 0, o = 0; i < count; i++, o += 4) {
		let x = (buf[o] << 24) >> 24;
		let y = (buf[o + 1] << 24) >> 24;
		const zi = (buf[o + 2] << 24) >> 24;

		// fixup octahedral coordinates for z<0; t is min(z, 0). Every value here is an exact integer
		// in f32 as well (|v| <= 511), so none of these steps needs to be rounded to f32.
		const z = zi - (Math.abs(x) + Math.abs(y));
		const t = z < 0 ? z : 0;

		x = x + (x < 0 ? -t : t);
		y = y + (y < 0 ? -t : t);

		const ll = x * x + (y * y + z * z);
		const s = Math.fround(127 / Math.fround(Math.sqrt(ll)));

		f[0] = Math.fround(Math.fround(x * s) + 12582912);
		buf[o] = ib[0] & 0xff;
		f[0] = Math.fround(Math.fround(y * s) + 12582912);
		buf[o + 1] = ib[0] & 0xff;
		f[0] = Math.fround(Math.fround(z * s) + 12582912);
		buf[o + 2] = ib[0] & 0xff;
		// buf[o + 3] is left untouched
	}
}

// meshopt_decodeFilterOct, any stride != 4 (short data)
function filterOct16(buf, count) {
	const f = fbuf;
	const ib = ibuf;

	for (let i = 0, o = 0; i < count; i++, o += 8) {
		let x = ((buf[o] | (buf[o + 1] << 8)) << 16) >> 16;
		let y = ((buf[o + 2] | (buf[o + 3] << 8)) << 16) >> 16;
		// z is read as a 15 bit unsigned value by the SIMD build
		const zi = (buf[o + 4] | (buf[o + 5] << 8)) & 0x7fff;

		const z = Math.fround(zi - Math.fround(Math.abs(x) + Math.abs(y)));

		const t = z < 0 ? z : 0;

		x = Math.fround(x + (x < 0 ? -t : t));
		y = Math.fround(y + (y < 0 ? -t : t));

		// the squares of 16 bit values are not exact in f32, so every step has to be rounded
		const ll = Math.fround(Math.fround(x * x) + Math.fround(Math.fround(y * y) + Math.fround(z * z)));
		const s = Math.fround(32767 / Math.fround(Math.sqrt(ll)));

		f[0] = Math.fround(Math.fround(x * s) + 12582912);
		const xr = ib[0] & 0xffff;
		f[0] = Math.fround(Math.fround(y * s) + 12582912);
		const yr = ib[0] & 0xffff;
		f[0] = Math.fround(Math.fround(z * s) + 12582912);
		const zr = ib[0] & 0xffff;

		buf[o] = xr & 0xff;
		buf[o + 1] = (xr >>> 8) & 0xff;
		buf[o + 2] = yr & 0xff;
		buf[o + 3] = (yr >>> 8) & 0xff;
		buf[o + 4] = zr & 0xff;
		buf[o + 5] = (zr >>> 8) & 0xff;
		// buf[o + 6], buf[o + 7] (w) are left untouched
	}
}

// meshopt_decodeFilterQuat (short data, stride is ignored by the reference)
function filterQuat(buf, count) {
	const f = fbuf;
	const ib = ibuf;

	const scale = Math.fround(32767 / Math.fround(Math.sqrt(2)));

	for (let i = 0, o = 0; i < count; i++, o += 8) {
		const xf = ((buf[o] | (buf[o + 1] << 8)) << 16) >> 16;
		const yf = ((buf[o + 2] | (buf[o + 3] << 8)) << 16) >> 16;
		const zf = ((buf[o + 4] | (buf[o + 5] << 8)) << 16) >> 16;
		const cf = ((buf[o + 6] | (buf[o + 7] << 8)) << 16) >> 16;

		const s = cf | 3;

		const x = xf;
		const y = yf;
		const z = zf;

		const ws = Math.fround(s * s);
		const ww = Math.fround(
			Math.fround(ws + ws) - Math.fround(Math.fround(x * x) + Math.fround(Math.fround(y * y) + Math.fround(z * z)))
		);
		// clamp to 0 to avoid NaN due to precision errors
		const w = Math.fround(Math.sqrt(ww >= 0 ? ww : 0));

		const ss = Math.fround(scale / s);

		f[0] = Math.fround(Math.fround(x * ss) + 12582912);
		const xr = ib[0] & 0xffff;
		f[0] = Math.fround(Math.fround(y * ss) + 12582912);
		const yr = ib[0] & 0xffff;
		f[0] = Math.fround(Math.fround(z * ss) + 12582912);
		const zr = ib[0] & 0xffff;
		f[0] = Math.fround(Math.fround(w * ss) + 12582912);
		const wr = ib[0] & 0xffff;

		const qc = cf & 3;

		const o1 = o + (((qc + 1) & 3) << 1);
		const o2 = o + (((qc + 2) & 3) << 1);
		const o3 = o + (((qc + 3) & 3) << 1);
		const o0 = o + (((qc + 0) & 3) << 1);

		buf[o1] = xr & 0xff;
		buf[o1 + 1] = (xr >>> 8) & 0xff;
		buf[o2] = yr & 0xff;
		buf[o2 + 1] = (yr >>> 8) & 0xff;
		buf[o3] = zr & 0xff;
		buf[o3 + 1] = (zr >>> 8) & 0xff;
		buf[o0] = wr & 0xff;
		buf[o0 + 1] = (wr >>> 8) & 0xff;
	}
}

// meshopt_decodeFilterExp, count is the number of 32 bit values
function filterExp(buf, count) {
	const f = fbuf;
	const ib = ibuf;

	for (let i = 0, o = 0; i < count; i++, o += 4) {
		const v = buf[o] | (buf[o + 1] << 8) | (buf[o + 2] << 16) | (buf[o + 3] << 24);

		// decode exponent into 2^x directly (stored as a bit pattern) and the 24 bit mantissa into a
		// floating point value (24 bit integers are exact in f32)
		ib[0] = ((v >> 24) + 127) << 23;
		const r = Math.fround(f[0] * ((v << 8) >> 8));

		f[0] = r;
		const bits = ib[0];

		buf[o] = bits & 0xff;
		buf[o + 1] = (bits >>> 8) & 0xff;
		buf[o + 2] = (bits >>> 16) & 0xff;
		buf[o + 3] = (bits >>> 24) & 0xff;
	}
}

// meshopt_decodeFilterColor, stride 4 (unsigned char data)
function filterColor8(buf, count) {
	const f = fbuf;
	const ib = ibuf;

	for (let i = 0, o = 0; i < count; i++, o += 4) {
		const yf = buf[o];
		const cof = (buf[o + 1] << 24) >> 24;
		const cgf = (buf[o + 2] << 24) >> 24;
		let af = buf[o + 3];

		// recover scale from alpha high bit
		let as = af;
		as |= as >> 1;
		as |= as >> 2;
		as |= as >> 4;

		// expand alpha by one bit to match other components
		af = ((af << 1) & as) | (af & 1);

		// as and the rgb values are exact integers in f32 (|v| <= 131070), so only the division and
		// the products have to be rounded
		const ss = Math.fround(255 / as);

		const rf = yf + (cof - cgf);
		const gf = yf + cgf;
		const bf = yf - (cof + cgf);

		f[0] = Math.fround(Math.fround(rf * ss) + 12582912);
		buf[o] = ib[0] & 0xff;
		f[0] = Math.fround(Math.fround(gf * ss) + 12582912);
		buf[o + 1] = ib[0] & 0xff;
		f[0] = Math.fround(Math.fround(bf * ss) + 12582912);
		buf[o + 2] = ib[0] & 0xff;
		f[0] = Math.fround(Math.fround(af * ss) + 12582912);
		buf[o + 3] = ib[0] & 0xff;
	}
}

// meshopt_decodeFilterColor, any stride != 4 (unsigned short data)
function filterColor16(buf, count) {
	const f = fbuf;
	const ib = ibuf;

	for (let i = 0, o = 0; i < count; i++, o += 8) {
		const yf = buf[o] | (buf[o + 1] << 8);
		const cof = ((buf[o + 2] | (buf[o + 3] << 8)) << 16) >> 16;
		const cgf = ((buf[o + 4] | (buf[o + 5] << 8)) << 16) >> 16;
		let af = buf[o + 6] | (buf[o + 7] << 8);

		let as = af;
		as |= as >> 1;
		as |= as >> 2;
		as |= as >> 4;
		as |= as >> 8;

		af = ((af << 1) & as) | (af & 1);

		const ss = Math.fround(65535 / as);

		const rf = yf + (cof - cgf);
		const gf = yf + cgf;
		const bf = yf - (cof + cgf);

		f[0] = Math.fround(Math.fround(rf * ss) + 12582912);
		const rr = ib[0] & 0xffff;
		f[0] = Math.fround(Math.fround(gf * ss) + 12582912);
		const gr = ib[0] & 0xffff;
		f[0] = Math.fround(Math.fround(bf * ss) + 12582912);
		const br = ib[0] & 0xffff;
		f[0] = Math.fround(Math.fround(af * ss) + 12582912);
		const ar = ib[0] & 0xffff;

		buf[o] = rr & 0xff;
		buf[o + 1] = (rr >>> 8) & 0xff;
		buf[o + 2] = gr & 0xff;
		buf[o + 3] = (gr >>> 8) & 0xff;
		buf[o + 4] = br & 0xff;
		buf[o + 5] = (br >>> 8) & 0xff;
		buf[o + 6] = ar & 0xff;
		buf[o + 7] = (ar >>> 8) & 0xff;
	}
}

// Applies the filter the same way the shipped wrapper does: on the padded output buffer, over count4
// elements, before the first count * stride bytes are copied to the target.
function applyFilter(buf, count, stride, filterName) {
	// The reference writes past the end of the buffer for filter/stride combinations it does not
	// support (undefined behaviour); here the element count is clamped to the buffer instead.
	if (filterName === 'OCTAHEDRAL') {
		if (stride === 4) filterOct8(buf, Math.min(count, buf.length >> 2));
		else filterOct16(buf, Math.min(count, buf.length >> 3));
	} else if (filterName === 'QUATERNION') {
		filterQuat(buf, Math.min(count, buf.length >> 3));
	} else if (filterName === 'EXPONENTIAL') {
		filterExp(buf, Math.min(count * (stride >>> 2), buf.length >>> 2));
	} else if (filterName === 'COLOR') {
		if (stride === 4) filterColor8(buf, Math.min(count, buf.length >> 2));
		else filterColor16(buf, Math.min(count, buf.length >> 3));
	}
}

// ---------------------------------------------------------------------------------------------
// public API (mirrors the shipped WASM wrapper)
// ---------------------------------------------------------------------------------------------

const MODE_ATTRIBUTES = 0;
const MODE_TRIANGLES = 1;
const MODE_INDICES = 2;

function decode(kind, target, count, size, source, filterName) {
	// the shipped wrapper decodes into a scratch buffer that is padded to a multiple of 4 elements,
	// applies the filter over the padded count and only then copies count * size bytes to the target
	const count4 = (count + 3) & ~3;
	const padded = count4 * size;

	// +4 bytes of slack: the delta decoder may write up to 3 bytes past the last vertex
	const scratch = new Uint8Array((padded + 4 + 3) & ~3);

	let res;
	if (kind === MODE_ATTRIBUTES) res = decodeVertexBufferCore(scratch, count >>> 0, size >>> 0, source);
	else if (kind === MODE_TRIANGLES) res = decodeIndexBufferCore(scratch, count >>> 0, size >>> 0, source);
	else res = decodeIndexSequenceCore(scratch, count >>> 0, size >>> 0, source);

	if (res === 0 && filterName) applyFilter(scratch, count4, size, filterName);

	target.set(scratch.subarray(0, count * size));

	if (res !== 0) throw new Error('Malformed buffer data: ' + res);
}

export const ready = Promise.resolve();
export const supported = true;

export function useWorkers() {}

export function decodeVertexBuffer(target, count, size, source, filterName) {
	decode(MODE_ATTRIBUTES, target, count, size, source, filterName);
}

export function decodeIndexBuffer(target, count, size, source) {
	decode(MODE_TRIANGLES, target, count, size, source);
}

export function decodeIndexSequence(target, count, size, source) {
	decode(MODE_INDICES, target, count, size, source);
}

export function decodeGltfBuffer(target, count, size, source, mode, filterName) {
	if (mode === 'ATTRIBUTES') decode(MODE_ATTRIBUTES, target, count, size, source, filterName);
	else if (mode === 'TRIANGLES') decode(MODE_TRIANGLES, target, count, size, source, filterName);
	else if (mode === 'INDICES') decode(MODE_INDICES, target, count, size, source, filterName);
	else throw new TypeError('meshopt: unknown decode mode: ' + mode);
}

export function decodeGltfBufferAsync(count, size, source, mode, filterName) {
	return ready.then(function () {
		const target = new Uint8Array(count * size);
		decodeGltfBuffer(target, count, size, source, mode, filterName);
		return target;
	});
}

// ---------------------------------------------------------------------------------------------
// notes
// ---------------------------------------------------------------------------------------------
//
// * The shipped WASM build that this module replaces uses its SIMD variant whenever the runtime supports
//   WASM SIMD (which is the case for every current browser and for Node). The SIMD and scalar decoders
//   produce identical output for every buffer either of them accepts; they only differ in the bounds
//   checks they perform, and the filters differ in their rounding. This port matches the SIMD build:
//   literal encoded byte columns require the 16-byte aligned vertex count to be readable, and the
//   filters use the SIMD f32 arithmetic and its round-to-nearest-even snapping.
// * Filters are applied to the padded element count (count + 3 & -4) like the shipped wrapper does,
//   and only the first count * size bytes of the result are written to the target.
// * Filter/stride combinations that the reference does not support (octahedral/quaternion/color with
//   a stride other than 4/8, exponential with a stride that is not a multiple of 4) write out of
//   bounds in the reference; here the element count is clamped to the buffer instead.
// * A vertex stride of 0 or larger than 512 traps/hangs in the reference and is rejected with -2 here.
// * Index buffers whose count is not a multiple of 3 leave the trailing indices untouched; those
//   bytes are zero here and stale heap data in the reference.
// * A vertex stride that is not a multiple of 4 makes the reference read last_vertex[] past the bytes
//   it initialises from the tail, so its output is undefined for the first 4 - stride % 4 bytes of
//   every vertex except the first one; those bytes are zero here.
