// Verification harness for ./meshopt-decoder.js
//
// Encodes random buffers with MeshoptEncoder, decodes them with the WASM reference decoder and with the
// pure JavaScript decoder, and asserts that both produce byte identical output (or throw identically).

import { MeshoptEncoder } from 'meshoptimizer/encoder';
import { MeshoptDecoder } from 'meshoptimizer/decoder';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// The deliverable is an ES module stored in a .js file; this directory's package.json declares
// "type": "commonjs", so node would refuse to import it directly. The harness therefore loads the
// exact bytes of the deliverable through a data: URL module instead of modifying package.json.
const decoderPath = fileURLToPath(new URL('./meshopt-decoder.js', import.meta.url));
const decoderSource = readFileSync(decoderPath, 'utf8');
const Mine = await import('data:text/javascript;charset=utf-8,' + encodeURIComponent(decoderSource));

await MeshoptEncoder.ready;
await MeshoptDecoder.ready;

const stats = {
	cases: 0,
	passed: 0,
	failed: 0,
	successCases: 0,
	errorCases: 0,
	refTrapCases: 0,
	trapLabels: [],
	undefinedRefCases: 0,
	failures: [],
	failureKinds: {},
};

// ------------------------------------------------------------------------------------------ helpers

function mulberry32(seed) {
	let a = seed >>> 0;
	return function () {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = a;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

const rnd = mulberry32(0x1234abcd);
const randInt = (n) => Math.floor(rnd() * n);

function firstDifference(a, b) {
	const n = Math.min(a.length, b.length);
	for (let i = 0; i < n; i++) if (a[i] !== b[i]) return i;
	return a.length === b.length ? -1 : n;
}

function record(label, message) {
	stats.failed++;
	stats.failureKinds[label.split(' ')[0]] = (stats.failureKinds[label.split(' ')[0]] || 0) + 1;
	if (stats.failures.length < 60) stats.failures.push(label + ': ' + message);
	else if (stats.failures.length === 60) stats.failures.push('... more failures suppressed');
}

function isMeshoptError(e) {
	return e && typeof e.message === 'string' && e.message.startsWith('Malformed buffer data: ');
}

// Runs both decoders on the same input and compares.
function compare(label, via, count, size, source, mode, filter) {
	stats.cases++;

	const refTarget = new Uint8Array(count * size);
	const myTarget = new Uint8Array(count * size);

	let refErr = null;
	let myErr = null;

	try {
		if (via === 'gltf') MeshoptDecoder.decodeGltfBuffer(refTarget, count, size, source, mode, filter);
		else if (via === 'vertex') MeshoptDecoder.decodeVertexBuffer(refTarget, count, size, source, filter);
		else if (via === 'triangles') MeshoptDecoder.decodeIndexBuffer(refTarget, count, size, source);
		else if (via === 'indices') MeshoptDecoder.decodeIndexSequence(refTarget, count, size, source);
		else throw new Error('unknown via ' + via);
	} catch (e) {
		refErr = e;
	}

	try {
		if (via === 'gltf') Mine.decodeGltfBuffer(myTarget, count, size, source, mode, filter);
		else if (via === 'vertex') Mine.decodeVertexBuffer(myTarget, count, size, source, filter);
		else if (via === 'triangles') Mine.decodeIndexBuffer(myTarget, count, size, source);
		else if (via === 'indices') Mine.decodeIndexSequence(myTarget, count, size, source);
		else throw new Error('unknown via ' + via);
	} catch (e) {
		myErr = e;
	}

	if (refErr) {
		stats.errorCases++;
		if (!isMeshoptError(refErr)) {
			stats.refTrapCases++;
			stats.trapLabels.push(label + ' -> ' + refErr.constructor.name + ': ' + refErr.message);
		}

		if (!myErr) {
			record(label, 'reference threw (' + refErr.message + ') but the JS decoder returned data');
			return false;
		}

		if (isMeshoptError(refErr)) {
			if (!isMeshoptError(myErr) || refErr.message !== myErr.message) {
				record(label, 'error mismatch: reference "' + refErr.message + '" vs js "' + myErr.message + '"');
				return false;
			}
		}

		stats.passed++;
		return true;
	}

	if (myErr) {
		record(label, 'JS decoder threw (' + myErr.message + ') but the reference returned data');
		return false;
	}

	stats.successCases++;

	const d = firstDifference(refTarget, myTarget);
	if (d >= 0) {
		record(
			label,
			'output differs at byte ' +
				d +
				' (reference ' +
				refTarget[d] +
				', js ' +
				myTarget[d] +
				') of ' +
				refTarget.length
		);
		return false;
	}

	stats.passed++;
	return true;
}

// Compares only the bytes that the reference decoder actually defines.
//
// For a vertex stride that is not a multiple of 4 the reference reads last_vertex[] past the bytes it
// initialised from the tail (the delta chains of the last byte group start at last_vertex[stride ..]),
// i.e. it reads uninitialised stack memory and its output is undefined for the first 4 - stride % 4
// bytes of every vertex except the first one. Those bytes are skipped here and reported separately.
function compareDefinedOnly(label, count, size, source) {
	stats.cases++;
	stats.undefinedRefCases++;

	const refTarget = new Uint8Array(count * size);
	const myTarget = new Uint8Array(count * size);

	let refErr = null;
	let myErr = null;

	try {
		MeshoptDecoder.decodeVertexBuffer(refTarget, count, size, source);
	} catch (e) {
		refErr = e;
	}

	try {
		Mine.decodeVertexBuffer(myTarget, count, size, source);
	} catch (e) {
		myErr = e;
	}

	if (refErr || myErr) {
		if (!refErr || !myErr || (isMeshoptError(refErr) && refErr.message !== myErr.message)) {
			record(label, 'error mismatch: reference "' + (refErr && refErr.message) + '" vs js "' + (myErr && myErr.message) + '"');
			return false;
		}
		stats.passed++;
		return true;
	}

	const spill = 4 - (size % 4);

	for (let i = 0; i < count; i++) {
		const start = i === 0 ? 0 : spill;
		for (let j = start; j < size; j++) {
			const o = i * size + j;
			if (refTarget[o] !== myTarget[o]) {
				record(label, 'defined output differs at byte ' + o + ' (reference ' + refTarget[o] + ', js ' + myTarget[o] + ')');
				return false;
			}
		}
	}

	stats.passed++;
	return true;
}

// ------------------------------------------------------------------------------------------ data

function randomBytes(n) {
	const b = new Uint8Array(n);
	for (let i = 0; i < n; i++) b[i] = randInt(256);
	return b;
}

// vertex data patterns; returns count * size bytes
function vertexData(pattern, count, size) {
	const data = new Uint8Array(count * size);

	if (pattern === 0) {
		// all zero
	} else if (pattern === 1) {
		// constant
		const v = randomBytes(size);
		for (let i = 0; i < count; i++) data.set(v, i * size);
	} else if (pattern === 2) {
		// fully random
		for (let i = 0; i < data.length; i++) data[i] = randInt(256);
	} else if (pattern === 3) {
		// small deltas (smooth data), which exercises 1/2/4 bit groups
		const v = randomBytes(size);
		for (let i = 0; i < count; i++) {
			for (let j = 0; j < size; j++) {
				if (i > 0) v[j] = (v[j] + randInt(5) - 2) & 0xff;
				data[i * size + j] = v[j];
			}
		}
	} else if (pattern === 4) {
		// quantized 16 bit values with a small stride pattern
		for (let i = 0; i < count; i++) {
			for (let j = 0; j + 1 < size; j += 2) {
				const q = ((i * 37 + j * 11) & 0xff) + randInt(3);
				data[i * size + j] = q & 0xff;
				data[i * size + j + 1] = (q >> 8) & 0xff;
			}
		}
	} else {
		// sparse: mostly zeros with random spikes
		for (let i = 0; i < data.length; i++) data[i] = rnd() < 0.05 ? randInt(256) : 0;
	}

	return data;
}

// index data patterns; returns a Uint32Array of `count` indices
function indexData(pattern, count) {
	const out = new Uint32Array(count);

	if (pattern === 0) {
		// fully random in a small range
		for (let i = 0; i < count; i++) out[i] = randInt(64);
	} else if (pattern === 1) {
		// triangle strips
		for (let i = 0; i + 2 < count; i += 3) {
			const base = Math.floor(i / 3);
			out[i] = base;
			out[i + 1] = base + 1;
			out[i + 2] = base + 2;
		}
	} else if (pattern === 2) {
		// fans
		for (let i = 0; i + 2 < count; i += 3) {
			out[i] = 0;
			out[i + 1] = Math.floor(i / 3) + 1;
			out[i + 2] = Math.floor(i / 3) + 2;
		}
	} else if (pattern === 3) {
		// random in a large range (exercises explicit index deltas)
		for (let i = 0; i < count; i++) out[i] = randInt(100000);
	} else {
		// mixed: random walk
		let v = 0;
		for (let i = 0; i < count; i++) {
			v = (v + randInt(7) - 3 + 100000) % 100000;
			out[i] = v;
		}
	}

	return out;
}

function sequenceData(pattern, count) {
	const out = new Uint32Array(count);

	if (pattern === 0) {
		for (let i = 0; i < count; i++) out[i] = randInt(65536);
	} else if (pattern === 1) {
		for (let i = 0; i < count; i++) out[i] = i;
	} else if (pattern === 2) {
		let v = 0;
		for (let i = 0; i < count; i++) {
			v += randInt(40);
			out[i] = v >>> 0;
		}
	} else {
		for (let i = 0; i < count; i++) out[i] = randInt(4294967296) >>> 0;
	}

	return out;
}

// ------------------------------------------------------------------------------------------ crafted buffers

function vertexBlockSize(size) {
	return Math.min(((8192 / size) | 0) & ~15, 256);
}

// v0 buffer where every byte group uses 0 bits (no data at all); output is the tail vertex repeated.
function craftV0(count, size, tail) {
	const parts = [0xa0];
	const blockSize = vertexBlockSize(size);

	let offset = 0;
	while (offset < count) {
		const bs = Math.min(blockSize, count - offset);
		const vcAligned = (bs + 15) & ~15;
		const headerSize = ((vcAligned >> 4) + 3) >> 2;

		for (let k = 0; k < size; k += 4) {
			for (let j = 0; j < 4; j++) for (let i = 0; i < headerSize; i++) parts.push(0);
		}

		offset += bs;
	}

	const tailSize = size;
	const tailPad = Math.max(tailSize, 32);

	for (let i = 0; i < tailPad - tailSize; i++) parts.push(0);
	for (let i = 0; i < size; i++) parts.push(tail[i]);

	return new Uint8Array(parts);
}

// v1 buffer with explicit control/channel modes.
// ctrl(k, j) -> 0..3, channel(g) -> channel byte, literal(k, j, i) -> byte, lastVertex -> bytes
function craftV1(count, size, ctrl, channel, literal, lastVertex, extraData) {
	const parts = [0xa1];
	const blockSize = vertexBlockSize(size);
	const controlSize = size >> 2;

	let offset = 0;
	while (offset < count) {
		const bs = Math.min(blockSize, count - offset);
		const vcAligned = (bs + 15) & ~15;
		const headerSize = ((vcAligned >> 4) + 3) >> 2;

		const control = new Uint8Array(controlSize);
		for (let k = 0; k < size; k += 4) {
			for (let j = 0; j < 4; j++) control[k >> 2] |= ctrl(k, j) << (j * 2);
		}
		for (let i = 0; i < controlSize; i++) parts.push(control[i]);

		for (let k = 0; k < size; k += 4) {
			for (let j = 0; j < 4; j++) {
				const c = ctrl(k, j);
				if (c === 3) {
					for (let i = 0; i < bs; i++) parts.push(literal(k + j, i));
				} else if (c === 2) {
					// zero encoding, no data
				} else {
					for (let i = 0; i < headerSize; i++) parts.push(0);
				}
			}
		}

		offset += bs;
	}

	if (extraData) for (let i = 0; i < extraData.length; i++) parts.push(extraData[i]);

	const tailSize = size + controlSize;
	const tailPad = Math.max(tailSize, 24);

	for (let i = 0; i < tailPad - tailSize; i++) parts.push(0);
	for (let i = 0; i < size; i++) parts.push(lastVertex[i]);
	for (let i = 0; i < controlSize; i++) parts.push(channel(i));

	return new Uint8Array(parts);
}

// ------------------------------------------------------------------------------------------ tests

function testApi() {
	stats.cases++;

	let ok = true;
	let message = '';

	if (Mine.supported !== true) {
		ok = false;
		message = 'supported !== true';
	} else if (!(Mine.ready instanceof Promise)) {
		ok = false;
		message = 'ready is not a promise';
	} else if (typeof Mine.useWorkers !== 'function') {
		ok = false;
		message = 'useWorkers is not a function';
	}

	const originalWorker = globalThis.Worker;
	let created = 0;
	globalThis.Worker = function () {
		created++;
		throw new Error('Worker must not be created');
	};
	try {
		Mine.useWorkers(4);
		Mine.useWorkers();
		Mine.useWorkers(0);
	} catch (e) {
		ok = false;
		message = 'useWorkers threw: ' + e.message;
	} finally {
		globalThis.Worker = originalWorker;
	}

	if (created !== 0) {
		ok = false;
		message = 'useWorkers created ' + created + ' workers';
	}

	// no forbidden constructs in the source
	const source = decoderSource;
	for (const needle of ['WebAssembly', 'new Worker', 'eval(', 'new Function', 'import(', 'require(', 'XMLHttpRequest', 'fetch(']) {
		if (source.includes(needle)) {
			ok = false;
			message = 'decoder source contains forbidden construct: ' + needle;
		}
	}

	if (ok) stats.passed++;
	else record('api', message);

	return ok;
}

function testVertexBuffers() {
	const strides = [4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 48, 56, 64];
	const counts = [0, 1, 2, 3, 4, 5, 7, 8, 15, 16, 17, 31, 32, 33, 63, 64, 100, 127, 128, 255, 256, 257, 511, 512, 513, 1000, 2047, 4095, 5000];

	let n = 0;
	for (const size of strides) {
		for (const count of counts) {
			for (let pattern = 0; pattern < 6; pattern++) {
				const version = n % 2 === 0 ? 0 : 1;
				const level = n % 4;
				const data = vertexData(pattern, count, size);

				const encoded = MeshoptEncoder.encodeVertexBufferLevel(data, count, size, level, version);

				const label = 'vertex size=' + size + ' count=' + count + ' pattern=' + pattern + ' v' + version + ' level=' + level;

				compare(label, 'vertex', count, size, encoded);
				if (n % 7 === 0) compare(label + ' (gltf)', 'gltf', count, size, encoded, 'ATTRIBUTES');

				n++;
			}
		}
	}
}

function testCraftedVertexBuffers() {
	// every stride 1..64, version 0 (the encoder only produces strides that are a multiple of 4)
	for (let size = 1; size <= 64; size++) {
		for (const count of [0, 1, 5, 16, 17, 100, 257, 1000, 5000]) {
			const tail = randomBytes(size);
			const encoded = craftV0(count, size, tail);

			if (size % 4 === 0) {
				compare('crafted v0 size=' + size + ' count=' + count, 'vertex', count, size, encoded);
			} else {
				compareDefinedOnly('crafted v0 size=' + size + ' count=' + count, count, size, encoded);
			}
		}
	}

	// version 1 with explicit control modes and channels
	for (const size of [4, 8, 12, 16, 20, 32, 64]) {
		for (const count of [1, 5, 16, 17, 100, 257]) {
			const tail = randomBytes(size);

			// all zero control, byte channels
			compare(
				'crafted v1 ctrl0 size=' + size + ' count=' + count,
				'vertex',
				count,
				size,
				craftV1(count, size, () => 0, () => 0, () => 0, tail)
			);

			// zero encoding columns + literal columns + mixed channels
			const ctrlFn = (k, j) => (k + j) % 4;
			const channelFn = (g) => [0, 1, 2 | (5 << 4), 2 | (0 << 4)][g % 4];
			compare(
				'crafted v1 mixed size=' + size + ' count=' + count,
				'vertex',
				count,
				size,
				craftV1(count, size, ctrlFn, channelFn, (k, i) => (k * 31 + i * 7) & 0xff, tail)
			);
		}
	}
}

function testIndexBuffers() {
	const counts = [0, 3, 6, 9, 12, 30, 90, 300, 999, 3000, 6000, 30000];

	for (const size of [2, 4]) {
		for (const count of counts) {
			for (let pattern = 0; pattern < 5; pattern++) {
				const indices = indexData(pattern, count);
				const view = size === 2 ? new Uint16Array(indices) : indices;
				const bytes = new Uint8Array(view.buffer, view.byteOffset, view.byteLength);

				const encoded = MeshoptEncoder.encodeIndexBuffer(bytes, count, size);

				const label = 'index size=' + size + ' count=' + count + ' pattern=' + pattern;

				compare(label, 'triangles', count, size, encoded);
				if (count % 2 === 0) compare(label + ' (gltf)', 'gltf', count, size, encoded, 'TRIANGLES');
			}
		}
	}
}

function testIndexSequences() {
	const counts = [0, 1, 2, 3, 10, 100, 999, 1000, 5000, 50000];

	for (const size of [2, 4]) {
		for (const count of counts) {
			for (let pattern = 0; pattern < 4; pattern++) {
				const indices = sequenceData(pattern, count);
				const view = size === 2 ? new Uint16Array(indices) : indices;
				const bytes = new Uint8Array(view.buffer, view.byteOffset, view.byteLength);

				const encoded = MeshoptEncoder.encodeIndexSequence(bytes, count, size);

				const label = 'sequence size=' + size + ' count=' + count + ' pattern=' + pattern;

				compare(label, 'indices', count, size, encoded);
				if (count % 2 === 0) compare(label + ' (gltf)', 'gltf', count, size, encoded, 'INDICES');
			}
		}
	}
}

function randomFloat() {
	return rnd() * 2 - 1;
}

function unitVectors(count) {
	const f = new Float32Array(count * 4);
	for (let i = 0; i < count; i++) {
		const x = randomFloat();
		const y = randomFloat();
		const z = randomFloat();
		const l = Math.sqrt(x * x + y * y + z * z) || 1;
		f[i * 4 + 0] = x / l;
		f[i * 4 + 1] = y / l;
		f[i * 4 + 2] = z / l;
		f[i * 4 + 3] = randomFloat();
	}
	return f;
}

function unitQuats(count) {
	const f = new Float32Array(count * 4);
	for (let i = 0; i < count; i++) {
		const x = randomFloat();
		const y = randomFloat();
		const z = randomFloat();
		const w = randomFloat();
		const l = Math.sqrt(x * x + y * y + z * z + w * w) || 1;
		f[i * 4 + 0] = x / l;
		f[i * 4 + 1] = y / l;
		f[i * 4 + 2] = z / l;
		f[i * 4 + 3] = w / l;
	}
	return f;
}

function floatData(count, valuesPerElement) {
	const f = new Float32Array(count * valuesPerElement);
	for (let i = 0; i < f.length; i++) {
		const r = rnd();
		if (r < 0.2) f[i] = 0;
		else if (r < 0.4) f[i] = (randomFloat() * 1000) | 0;
		else f[i] = randomFloat() * Math.pow(10, randInt(8) - 4);
	}
	return f;
}

function colors(count) {
	const f = new Float32Array(count * 4);
	for (let i = 0; i < count; i++) {
		f[i * 4 + 0] = rnd();
		f[i * 4 + 1] = rnd();
		f[i * 4 + 2] = rnd();
		f[i * 4 + 3] = rnd();
	}
	return f;
}

function testFilters() {
	const counts = [1, 2, 3, 4, 5, 7, 15, 16, 17, 63, 64, 100, 257, 1000, 5000];

	let n = 0;

	for (const count of counts) {
		// octahedral, 8 bit and 16 bit
		for (const [stride, bits] of [
			[4, 2],
			[4, 5],
			[4, 8],
			[8, 2],
			[8, 8],
			[8, 12],
			[8, 16],
		]) {
			const filtered = MeshoptEncoder.encodeFilterOct(unitVectors(count), count, stride, bits);
			const encoded = MeshoptEncoder.encodeVertexBuffer(filtered, count, stride);
			const label = 'filter OCTAHEDRAL stride=' + stride + ' bits=' + bits + ' count=' + count;
			compare(label, 'vertex', count, stride, encoded, 'ATTRIBUTES', 'OCTAHEDRAL');
			compare(label + ' (gltf)', 'gltf', count, stride, encoded, 'ATTRIBUTES', 'OCTAHEDRAL');
		}

		// quaternion
		for (const bits of [4, 8, 12, 16]) {
			const filtered = MeshoptEncoder.encodeFilterQuat(unitQuats(count), count, 8, bits);
			const encoded = MeshoptEncoder.encodeVertexBuffer(filtered, count, 8);
			const label = 'filter QUATERNION bits=' + bits + ' count=' + count;
			compare(label, 'vertex', count, 8, encoded, 'ATTRIBUTES', 'QUATERNION');
			compare(label + ' (gltf)', 'gltf', count, 8, encoded, 'ATTRIBUTES', 'QUATERNION');
		}

		// exponential
		for (const [stride, bits, mode] of [
			[4, 1, undefined],
			[4, 15, 'Separate'],
			[8, 15, 'SharedVector'],
			[12, 20, 'SharedComponent'],
			[16, 24, 'Clamped'],
			[16, 24, undefined],
		]) {
			const source = floatData(count, stride / 4);
			const filtered = MeshoptEncoder.encodeFilterExp(source, count, stride, bits, mode);
			const encoded = MeshoptEncoder.encodeVertexBuffer(filtered, count, stride);
			const label = 'filter EXPONENTIAL stride=' + stride + ' bits=' + bits + ' mode=' + mode + ' count=' + count;
			compare(label, 'vertex', count, stride, encoded, 'ATTRIBUTES', 'EXPONENTIAL');
			compare(label + ' (gltf)', 'gltf', count, stride, encoded, 'ATTRIBUTES', 'EXPONENTIAL');
		}

		// color
		for (const [stride, bits] of [
			[4, 2],
			[4, 6],
			[4, 8],
			[8, 2],
			[8, 8],
			[8, 16],
		]) {
			const filtered = MeshoptEncoder.encodeFilterColor(colors(count), count, stride, bits);
			const encoded = MeshoptEncoder.encodeVertexBuffer(filtered, count, stride);
			const label = 'filter COLOR stride=' + stride + ' bits=' + bits + ' count=' + count;
			compare(label, 'vertex', count, stride, encoded, 'ATTRIBUTES', 'COLOR');
			compare(label + ' (gltf)', 'gltf', count, stride, encoded, 'ATTRIBUTES', 'COLOR');
		}

		n++;
	}

	// filter names that mean "no filter"
	{
		const count = 37;
		const size = 8;
		const encoded = MeshoptEncoder.encodeVertexBuffer(vertexData(3, count, size), count, size);
		for (const filter of [undefined, '', 'NONE', 'BOGUS']) {
			compare('filter none (' + String(filter) + ')', 'vertex', count, size, encoded, 'ATTRIBUTES', filter);
		}
	}
}

// Filters applied to arbitrary (non encoder produced) data: this exercises the degenerate paths of the
// SIMD filters (zero length normals, zero alpha, exponents out of range) and the exact rounding.
function testFiltersOnArbitraryData() {
	const counts = [1, 2, 3, 4, 5, 7, 16, 17, 63, 100, 257, 1000];

	for (const count of counts) {
		for (const stride of [4, 8]) {
			for (let pattern = 0; pattern < 6; pattern++) {
				const data = vertexData(pattern, count, stride);
				const encoded = MeshoptEncoder.encodeVertexBuffer(data, count, stride);

				for (const filter of ['OCTAHEDRAL', 'QUATERNION', 'EXPONENTIAL', 'COLOR']) {
					// quaternion and exponential have no meaningful 4 byte variant, but the reference
					// still runs them (and writes out of bounds for some combinations), so only test
					// the combinations that stay inside the buffer
					if (stride === 4 && (filter === 'QUATERNION' || filter === 'EXPONENTIAL')) continue;

					compare(
						'arbitrary filter ' + filter + ' stride=' + stride + ' count=' + count + ' pattern=' + pattern,
						'gltf',
						count,
						stride,
						encoded,
						'ATTRIBUTES',
						filter
					);
				}
			}
		}

		// exponential with wider strides
		for (const stride of [12, 16]) {
			for (let pattern = 0; pattern < 6; pattern++) {
				const data = vertexData(pattern, count, stride);
				const encoded = MeshoptEncoder.encodeVertexBuffer(data, count, stride);
				compare(
					'arbitrary filter EXPONENTIAL stride=' + stride + ' count=' + count + ' pattern=' + pattern,
					'gltf',
					count,
					stride,
					encoded,
					'ATTRIBUTES',
					'EXPONENTIAL'
				);
			}
		}
	}
}

// Target/source buffers that are views into larger buffers, and targets that are larger than the
// decoded output.
function testBufferViews() {
	const count = 333;
	const size = 16;

	const data = vertexData(2, count, size);
	const encoded = MeshoptEncoder.encodeVertexBuffer(data, count, size);

	// source is a view with a non-zero offset
	{
		stats.cases++;

		const padded = new Uint8Array(encoded.length + 37);
		padded.set(encoded, 19);
		const source = padded.subarray(19, 19 + encoded.length);

		const refTarget = new Uint8Array(count * size);
		const myTarget = new Uint8Array(count * size);

		MeshoptDecoder.decodeVertexBuffer(refTarget, count, size, source);
		Mine.decodeVertexBuffer(myTarget, count, size, source);

		if (firstDifference(refTarget, myTarget) >= 0) {
			record('source view', 'output differs when the source is an offset view');
		} else {
			stats.passed++;
		}
	}

	// target is a view into a larger buffer, and larger than the decoded output
	{
		stats.cases++;

		const refBuffer = new Uint8Array(count * size + 64).fill(0x5a);
		const myBuffer = new Uint8Array(count * size + 64).fill(0x5a);

		MeshoptDecoder.decodeVertexBuffer(refBuffer.subarray(16), count, size, encoded);
		Mine.decodeVertexBuffer(myBuffer.subarray(16), count, size, encoded);

		if (firstDifference(refBuffer, myBuffer) >= 0) {
			record('target view', 'output (or the bytes around it) differ for an offset target view');
		} else {
			stats.passed++;
		}
	}

	// target is larger than count * size
	{
		stats.cases++;

		const refTarget = new Uint8Array(count * size + 128).fill(0xa5);
		const myTarget = new Uint8Array(count * size + 128).fill(0xa5);

		MeshoptDecoder.decodeVertexBuffer(refTarget, count, size, encoded);
		Mine.decodeVertexBuffer(myTarget, count, size, encoded);

		if (firstDifference(refTarget, myTarget) >= 0) {
			record('oversized target', 'output differs for an oversized target');
		} else {
			stats.passed++;
		}
	}

	// unknown gltf mode must throw in both
	{
		stats.cases++;

		let refErr = null;
		let myErr = null;

		try {
			MeshoptDecoder.decodeGltfBuffer(new Uint8Array(count * size), count, size, encoded, 'BOGUS');
		} catch (e) {
			refErr = e;
		}

		try {
			Mine.decodeGltfBuffer(new Uint8Array(count * size), count, size, encoded, 'BOGUS');
		} catch (e) {
			myErr = e;
		}

		if (!refErr || !myErr) {
			record('unknown mode', 'reference threw: ' + !!refErr + ', js threw: ' + !!myErr);
		} else {
			stats.passed++;
		}
	}
}

async function testAsync() {
	stats.cases++;

	const count = 1000;
	const size = 16;
	const data = vertexData(3, count, size);
	const encoded = MeshoptEncoder.encodeVertexBuffer(data, count, size);

	const refTarget = new Uint8Array(count * size);
	MeshoptDecoder.decodeGltfBuffer(refTarget, count, size, encoded, 'ATTRIBUTES');

	const p = Mine.decodeGltfBufferAsync(count, size, encoded, 'ATTRIBUTES');
	if (!(p instanceof Promise)) {
		record('async', 'decodeGltfBufferAsync did not return a promise');
		return;
	}

	const out = await p;
	if (!(out instanceof Uint8Array)) {
		record('async', 'decodeGltfBufferAsync did not resolve to a Uint8Array');
		return;
	}

	if (firstDifference(out, refTarget) >= 0) {
		record('async', 'async output differs from the reference');
		return;
	}

	// rejection on malformed data
	let rejected = false;
	try {
		await Mine.decodeGltfBufferAsync(count, size, encoded.subarray(0, 4), 'ATTRIBUTES');
	} catch (e) {
		rejected = isMeshoptError(e);
	}

	if (!rejected) {
		record('async', 'async decode did not reject malformed data');
		return;
	}

	stats.passed++;
}

function testMalformed() {
	// vertex buffers
	for (const size of [4, 8, 12, 16, 32, 64]) {
		for (const count of [1, 5, 16, 17, 100, 257]) {
			const encoded = MeshoptEncoder.encodeVertexBuffer(vertexData(2, count, size), count, size);
			corruptAndCompare('vertex size=' + size + ' count=' + count, 'vertex', count, size, encoded);
		}
	}

	// v1 buffers (exercises control/literal paths)
	for (const size of [4, 8, 16]) {
		for (const count of [1, 17, 100]) {
			const encoded = MeshoptEncoder.encodeVertexBufferLevel(vertexData(2, count, size), count, size, 3, 1);
			corruptAndCompare('vertex v1 size=' + size + ' count=' + count, 'vertex', count, size, encoded);
		}
	}

	// index buffers
	for (const size of [2, 4]) {
		for (const count of [3, 30, 300, 3000]) {
			const indices = indexData(0, count);
			const view = size === 2 ? new Uint16Array(indices) : indices;
			const bytes = new Uint8Array(view.buffer, view.byteOffset, view.byteLength);
			const encoded = MeshoptEncoder.encodeIndexBuffer(bytes, count, size);
			corruptAndCompare('index size=' + size + ' count=' + count, 'triangles', count, size, encoded);
		}
	}

	// index sequences
	for (const size of [2, 4]) {
		for (const count of [1, 10, 1000]) {
			const indices = sequenceData(0, count);
			const view = size === 2 ? new Uint16Array(indices) : indices;
			const bytes = new Uint8Array(view.buffer, view.byteOffset, view.byteLength);
			const encoded = MeshoptEncoder.encodeIndexSequence(bytes, count, size);
			corruptAndCompare('sequence size=' + size + ' count=' + count, 'indices', count, size, encoded);
		}
	}

	// wrong count/size for a valid buffer
	{
		const count = 100;
		const size = 8;
		const encoded = MeshoptEncoder.encodeVertexBuffer(vertexData(2, count, size), count, size);
		for (const [c, s] of [
			[count - 1, size],
			[count + 1, size],
			[count, size - 4],
			[count, size + 4],
			[0, size],
			[count, 0],
		]) {
			compare('mismatched vertex count=' + c + ' size=' + s, 'vertex', c, s, encoded);
		}
	}

	// header byte variations (unknown versions and codecs)
	{
		const count = 64;
		const size = 8;
		const encoded = MeshoptEncoder.encodeVertexBuffer(vertexData(2, count, size), count, size);
		for (let h = 0; h < 256; h += 1) {
			const copy = new Uint8Array(encoded);
			copy[0] = h;
			compare('vertex header=0x' + h.toString(16), 'vertex', count, size, copy);
		}

		const indices = indexData(0, 300);
		const bytes = new Uint8Array(indices.buffer, indices.byteOffset, indices.byteLength);
		const encIdx = MeshoptEncoder.encodeIndexBuffer(bytes, 300, 4);
		for (let h = 0; h < 256; h += 1) {
			const copy = new Uint8Array(encIdx);
			copy[0] = h;
			compare('index header=0x' + h.toString(16), 'triangles', 300, 4, copy);
		}

		const seq = sequenceData(0, 100);
		const seqBytes = new Uint8Array(seq.buffer, seq.byteOffset, seq.byteLength);
		const encSeq = MeshoptEncoder.encodeIndexSequence(seqBytes, 100, 4);
		for (let h = 0; h < 256; h += 1) {
			const copy = new Uint8Array(encSeq);
			copy[0] = h;
			compare('sequence header=0x' + h.toString(16), 'indices', 100, 4, copy);
		}
	}

	// empty input
	compare('vertex empty', 'vertex', 10, 8, new Uint8Array(0));
	compare('index empty', 'triangles', 30, 4, new Uint8Array(0));
	compare('sequence empty', 'indices', 10, 4, new Uint8Array(0));
}

function corruptAndCompare(label, via, count, size, encoded) {
	// truncations
	const truncations = new Set([0, 1, 2, 3, 4, 5, 8, 16, 17, 24, 32, 33]);
	for (let i = 0; i < 12; i++) truncations.add(randInt(encoded.length + 1));
	for (let i = 0; i < 6; i++) truncations.add(Math.max(0, encoded.length - 1 - randInt(Math.min(40, encoded.length))));

	for (const len of truncations) {
		if (len > encoded.length) continue;
		compare(label + ' truncated to ' + len, via, count, size, encoded.subarray(0, len));
	}

	// random byte corruptions
	for (let i = 0; i < 24; i++) {
		const copy = new Uint8Array(encoded);
		const mutations = 1 + randInt(3);
		for (let m = 0; m < mutations; m++) copy[randInt(copy.length)] = randInt(256);
		compare(label + ' corrupted #' + i, via, count, size, copy);
	}

	// extended buffer (extra trailing bytes)
	{
		const copy = new Uint8Array(encoded.length + 1 + randInt(16));
		copy.set(encoded);
		compare(label + ' extended', via, count, size, copy);
	}
}

// A buffer whose last literal encoded column ends close to the end of the buffer: the SIMD build
// rejects it (-2, it requires the 16-byte aligned vertex count to be readable) while the scalar build
// reports -3. Used to detect which build the reference uses and to assert that the JS decoder matches.
function buildProbeBuffer(totalSize, count, size) {
	const controlSize = size >> 2;
	const vcAligned = (count + 15) & ~15;
	const headerSize = ((vcAligned >> 4) + 3) >> 2;

	const parts = [0xa1];

	// column 0 uses control mode 0, columns 1..3 are literal
	let control = 0;
	for (let j = 0; j < 4; j++) control |= (j === 0 ? 0 : 3) << (j * 2);
	for (let i = 0; i < controlSize; i++) parts.push((control >>> (i * 8)) & 0xff);

	// column 0: header only, all groups use 0 bits
	for (let i = 0; i < headerSize; i++) parts.push(0);

	// columns 1..3: literal columns
	for (let j = 1; j < 4; j++) for (let i = 0; i < count; i++) parts.push((i * 7 + j) & 0xff);

	const out = new Uint8Array(totalSize);
	out.set(parts.slice(0, Math.min(parts.length, totalSize)));
	return out;
}

function testSimdProbe() {
	const count = 5; // deliberately not a multiple of 16
	const size = 4;

	for (const total of [25, 26, 27, 28, 29, 30, 32, 42, 60]) {
		const encoded = buildProbeBuffer(total, count, size);

		let refCode = 'ok';
		let myCode = 'ok';

		try {
			MeshoptDecoder.decodeVertexBuffer(new Uint8Array(count * size), count, size, encoded);
		} catch (e) {
			refCode = e.message;
		}

		try {
			Mine.decodeVertexBuffer(new Uint8Array(count * size), count, size, encoded);
		} catch (e) {
			myCode = e.message;
		}

		console.log('  [probe] total=' + total + ' bytes: reference -> ' + refCode + ', js -> ' + myCode);

		compare('simd probe total=' + total, 'vertex', count, size, encoded);
	}
}

// ------------------------------------------------------------------------------------------ throughput

// best of `reps` runs, which is much more stable than an average on a busy machine
function bestTime(fn, reps) {
	let best = Infinity;
	for (let i = 0; i < reps; i++) {
		const t0 = performance.now();
		fn();
		const dt = performance.now() - t0;
		if (dt < best) best = dt;
	}
	return best;
}

function measure() {
	const results = [];

	function add(what, bytes, myFn, refFn) {
		const mb = bytes / (1024 * 1024);
		const myTime = bestTime(myFn, 8);
		const refTime = bestTime(refFn, 8);
		results.push({ what, mb, myTime, refTime, myRate: mb / (myTime / 1000), refRate: mb / (refTime / 1000) });
	}

	// vertex buffers with different data shapes
	for (const [pattern, name] of [
		[1, 'constant'],
		[3, 'small deltas'],
		[2, 'random'],
	]) {
		const count = 200000;
		const size = 32;
		const encoded = MeshoptEncoder.encodeVertexBuffer(vertexData(pattern, count, size), count, size);
		const target = new Uint8Array(count * size);

		add(
			'vertex buffer, ' + name + ' (32 byte stride, 200k vertices)',
			count * size,
			() => Mine.decodeVertexBuffer(target, count, size, encoded),
			() => MeshoptDecoder.decodeVertexBuffer(target, count, size, encoded)
		);
	}

	// vertex buffer with an octahedral filter
	{
		const count = 200000;
		const size = 8;
		const filtered = MeshoptEncoder.encodeFilterOct(unitVectors(count), count, size, 16);
		const encoded = MeshoptEncoder.encodeVertexBuffer(filtered, count, size);
		const target = new Uint8Array(count * size);

		add(
			'vertex buffer + OCTAHEDRAL filter (8 byte stride)',
			count * size,
			() => Mine.decodeVertexBuffer(target, count, size, encoded, 'OCTAHEDRAL'),
			() => MeshoptDecoder.decodeVertexBuffer(target, count, size, encoded, 'OCTAHEDRAL')
		);

		add(
			'  ... the same buffer without the filter',
			count * size,
			() => Mine.decodeVertexBuffer(target, count, size, encoded),
			() => MeshoptDecoder.decodeVertexBuffer(target, count, size, encoded)
		);
	}

	// large index buffer
	{
		const count = 1500000;
		const size = 4;
		const indices = indexData(0, count);
		const bytes = new Uint8Array(indices.buffer, indices.byteOffset, indices.byteLength);
		const encoded = MeshoptEncoder.encodeIndexBuffer(bytes, count, size);
		const target = new Uint8Array(count * size);

		add(
			'index buffer (4 byte indices, 1.5M indices)',
			count * size,
			() => Mine.decodeIndexBuffer(target, count, size, encoded),
			() => MeshoptDecoder.decodeIndexBuffer(target, count, size, encoded)
		);
	}

	// large index sequence
	{
		const count = 2000000;
		const size = 4;
		const indices = sequenceData(2, count);
		const bytes = new Uint8Array(indices.buffer, indices.byteOffset, indices.byteLength);
		const encoded = MeshoptEncoder.encodeIndexSequence(bytes, count, size);
		const target = new Uint8Array(count * size);

		add(
			'index sequence (4 byte indices, 2M indices)',
			count * size,
			() => Mine.decodeIndexSequence(target, count, size, encoded),
			() => MeshoptDecoder.decodeIndexSequence(target, count, size, encoded)
		);
	}

	return results;
}

// ------------------------------------------------------------------------------------------ main

console.log('reference decoder: ' + (MeshoptDecoder.supported ? 'supported' : 'unsupported'));
console.log('');

const t0 = performance.now();

testApi();
console.log('api checks done (' + stats.cases + ' cases, ' + stats.failed + ' failed)');

testVertexBuffers();
console.log('vertex buffers done (' + stats.cases + ' cases, ' + stats.failed + ' failed)');

testCraftedVertexBuffers();
console.log('crafted vertex buffers done (' + stats.cases + ' cases, ' + stats.failed + ' failed)');

testIndexBuffers();
console.log('index buffers done (' + stats.cases + ' cases, ' + stats.failed + ' failed)');

testIndexSequences();
console.log('index sequences done (' + stats.cases + ' cases, ' + stats.failed + ' failed)');

testFilters();
console.log('filters done (' + stats.cases + ' cases, ' + stats.failed + ' failed)');

testFiltersOnArbitraryData();
console.log('filters on arbitrary data done (' + stats.cases + ' cases, ' + stats.failed + ' failed)');

testBufferViews();
console.log('buffer views done (' + stats.cases + ' cases, ' + stats.failed + ' failed)');

await testAsync();
console.log('async done (' + stats.cases + ' cases, ' + stats.failed + ' failed)');

testMalformed();
console.log('malformed input done (' + stats.cases + ' cases, ' + stats.failed + ' failed)');

testSimdProbe();

const elapsed = performance.now() - t0;

console.log('');
console.log('================ summary ================');
console.log('cases:            ' + stats.cases);
console.log('passed:           ' + stats.passed);
console.log('failed:           ' + stats.failed);
console.log('successful decode: ' + stats.successCases);
console.log('error cases:      ' + stats.errorCases + ' (of which reference trapped: ' + stats.refTrapCases + ')');
console.log('elapsed:          ' + (elapsed / 1000).toFixed(1) + ' s');
console.log('reference-undefined cases (stride % 4 != 0): ' + stats.undefinedRefCases);
if (stats.trapLabels.length > 0) {
	console.log('reference trapped (non meshopt error) on:');
	for (const t of stats.trapLabels) console.log('  - ' + t);
}

if (stats.failed > 0) {
	console.log('');
	console.log('failure kinds: ' + JSON.stringify(stats.failureKinds));
	console.log('failures:');
	for (const f of stats.failures) console.log('  - ' + f);
}

console.log('');
console.log('================ throughput ================');
for (const r of measure()) {
	console.log(
		r.what +
			': ' +
			r.mb.toFixed(1) +
			' MB -> js ' +
			r.myTime.toFixed(1) +
			' ms (' +
			r.myRate.toFixed(0) +
			' MB/s), wasm ' +
			r.refTime.toFixed(1) +
			' ms (' +
			r.refRate.toFixed(0) +
			' MB/s)'
	);
}

process.exitCode = stats.failed === 0 ? 0 : 1;
