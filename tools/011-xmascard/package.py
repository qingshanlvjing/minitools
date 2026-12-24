# -*- coding: utf-8 -*-
"""把 src 目录内容打成小工具 zip（index.html 位于 zip 根目录，路径用正斜杠）。"""
import os
import zipfile

TOOL = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(TOOL, "src")
VERSION = "1.0.0"
OUT = os.path.join(TOOL, "dist", "minitool-011-xmascard-%s.zip" % VERSION)
ALLOWED = {".html", ".css", ".js", ".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg", ".woff", ".woff2", ".json"}

os.makedirs(os.path.dirname(OUT), exist_ok=True)
if os.path.exists(OUT):
    os.remove(OUT)

files = []
for root, dirs, names in os.walk(SRC):
    for n in sorted(names):
        ext = os.path.splitext(n)[1].lower()
        if ext not in ALLOWED:
            raise SystemExit("unsupported file type: " + n)
        full = os.path.join(root, n)
        rel = os.path.relpath(full, SRC).replace(os.sep, "/")
        files.append((rel, full))

if not any(r == "index.html" for r, _ in files):
    raise SystemExit("index.html missing at root")

with zipfile.ZipFile(OUT, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
    for rel, full in files:
        z.write(full, rel)

print("zip:", OUT, os.path.getsize(OUT), "bytes")
for rel, full in files:
    print("  %-32s %8d" % (rel, os.path.getsize(full)))
