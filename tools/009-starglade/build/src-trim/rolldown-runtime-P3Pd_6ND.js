var e = Object.defineProperty, t = (t2, n) => {
  let r = Object.setPrototypeOf({}, null);
  for (var i in t2) e(r, i, { get: t2[i], enumerable: true });
  return n & 1 || e(r, Symbol.toStringTag, { value: `Module` }), n & 2 ? r : Object.preventExtensions(r);
};
export { t };
