// ../webgl/src/color.ts
function e(e) {
	let t = Number.parseInt(e.slice(1), 16);
	return [
		(t >> 16 & 255) / 255,
		(t >> 8 & 255) / 255,
		(t & 255) / 255
	];
}
var t = [
	.299,
	.587,
	.114
], n = [
	.1,
	.5,
	.9
], r = 128;
function i(e) {
	let i = /* @__PURE__ */ new Uint32Array(256), a = 0;
	for (let n = 0; n < e.length; n += 4) {
		if ((e[n + 3] ?? 0) < r) continue;
		let o = (e[n] ?? 0) * t[0] + (e[n + 1] ?? 0) * t[1] + (e[n + 2] ?? 0) * t[2], s = Math.min(255, Math.round(o));
		i[s] = (i[s] ?? 0) + 1, a++;
	}
	if (a === 0) return [
		0,
		.5,
		1
	];
	let o = (e) => {
		let t = e * a, n = 0;
		for (let e = 0; e < 256; e++) if (n += i[e] ?? 0, n >= t) return e / 255;
		return 1;
	};
	return [
		o(n[0]),
		o(n[1]),
		o(n[2])
	];
}
// ../webgl/src/shaders/chunk.ts
function a(e, t, n = []) {
	return {
		name: e,
		source: t.trim(),
		requires: n
	};
}
var o = "#version 300 es\nprecision highp float;\nprecision highp int;";
function s(e) {
	let t = [], n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), i = (e, a) => {
		if (!n.has(e)) {
			if (r.has(e)) throw Error(`Shader chunk cycle: ${[...a, e.name].join(" → ")}`);
			r.add(e);
			for (let t of e.requires) i(t, [...a, e.name]);
			r.delete(e), n.add(e), t.push(e);
		}
	};
	for (let t of e) i(t, []);
	return t;
}
function c(e, t) {
	return typeof t == "boolean" ? t ? `#define ${e} 1` : "" : `#define ${e} ${Number.isInteger(t) ? `${t}.0` : String(t)}`;
}
function l(e, t = {}, n = "") {
	return [
		o,
		...Object.keys(t).sort().map((e) => c(e, t[e] ?? !1)).filter((e) => e !== ""),
		n,
		...s(e).map((e) => e.source)
	].filter((e) => e !== "").join("\n\n").concat("\n");
}
function u(e) {
	return Object.keys(e).sort().filter((t) => e[t] !== !1).map((t) => `${t}=${String(e[t])}`).join(",");
}
// ../format/src/constants.ts
var d = {
	root: "root",
	head: "head",
	earLeft: "earL",
	earRight: "earR",
	armLeft: "armL",
	armRight: "armR"
}, f = "^spine\\d{2}$", p = [
	"spine",
	"ears",
	"arms"
], m = [
	"eyeL",
	"eyeR",
	"mouth",
	"earTipL",
	"earTipR",
	"tailTip",
	"paw",
	"headCenter"
], h = [
	"x",
	"y",
	"rotation",
	"scaleX",
	"scaleY"
], g = {
	x: 0,
	y: 0,
	rotation: 0,
	scaleX: 1,
	scaleY: 1
}, _ = [
	"linear",
	"step",
	"sineIn",
	"sineOut",
	"sineInOut",
	"quadIn",
	"quadOut",
	"quadInOut",
	"cubicIn",
	"cubicOut",
	"cubicInOut",
	"backIn",
	"backOut"
], ee = ["luminance"], te = [
	"rosettes",
	"tabby",
	"colorpoint",
	"marble"
], ne = {
	position: ["float32x2"],
	boneIndex: ["uint8x4"],
	boneWeight: ["unorm8x4", "float32x4"],
	body: ["float32x2"]
}, re = {
	float32x2: {
		components: 2,
		bytes: 4
	},
	float32x4: {
		components: 4,
		bytes: 4
	},
	uint8x4: {
		components: 4,
		bytes: 1
	},
	unorm8x4: {
		components: 4,
		bytes: 1
	}
}, ie = { uint16: { bytes: 2 } }, ae = 4096, oe = .25, se = {
	min: -32,
	max: 96
};
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/util.js
function ce(e) {
	let t = Object.values(e).filter((e) => typeof e == "number");
	return Object.entries(e).filter(([e, n]) => t.indexOf(+e) === -1).map(([e, t]) => t);
}
function le(e, t = "|") {
	return e.map((e) => Ae(e)).join(t);
}
function ue(e, t) {
	return typeof t == "bigint" ? t.toString() : t;
}
var de = class {
	constructor(e) {
		this._getter = e, this._value = void 0;
	}
	get value() {
		let e = this._getter;
		return e !== void 0 && (this._value = e(), this._getter = void 0), this._value;
	}
};
function fe(e) {
	return new de(e);
}
function pe(e) {
	return e == null;
}
function me(e) {
	let t = +!!e.startsWith("^"), n = e.endsWith("$") ? e.length - 1 : e.length;
	return e.slice(t, n);
}
function he(e, t) {
	let n = e / t, r = Math.round(n), i = 4 * 2 ** -52 * Math.max(Math.abs(n), 1);
	return Math.abs(n - r) < i ? 0 : n - r;
}
function v(e, t, n) {
	Object.defineProperty(e, t, {
		value: n,
		writable: !0,
		enumerable: !0,
		configurable: !0
	});
}
function ge(e) {
	let t = Object.getOwnPropertyDescriptor(e, "shape");
	return t?.get ? t.get.raw : t?.value;
}
function y(e) {
	return ge(e._zod.def) ?? e._zod.def.shape;
}
function _e(e, t, n) {
	Object.defineProperty(e, t, {
		get() {
			let e = n();
			return v(this, t, e), e;
		},
		enumerable: !0,
		configurable: !0
	});
}
function ve(e, t, n) {
	t in e ? v(e, t, n) : e[t] = n;
}
function ye(e, t, n, r) {
	let i = y(t);
	for (let a of n) {
		let n = Object.getOwnPropertyDescriptor(i, a);
		n.enumerable && (n.get ? _e(e, a, () => {
			let e = t._zod.def.shape[a];
			return r ? r(e, a) : e;
		}) : ve(e, a, r ? r(n.value, a) : n.value));
	}
}
function be(e, t) {
	for (let n of Reflect.ownKeys(t)) {
		let r = Object.getOwnPropertyDescriptor(t, n);
		r.enumerable && (r.get ? _e(e, n, () => t[n]) : ve(e, n, r.value));
	}
}
function b(...e) {
	let t = {};
	for (let n of e) {
		let e = Object.getOwnPropertyDescriptors(n);
		Object.assign(t, e);
	}
	return Object.defineProperties({}, t);
}
function xe(e) {
	return JSON.stringify(e);
}
function Se(e) {
	return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var Ce = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {};
function we(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
var Te = /* @__PURE__*/ fe(() => {
	if (k.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
	try {
		return Function(""), !0;
	} catch {
		return !1;
	}
});
function Ee(e) {
	if (we(e) === !1) return !1;
	let t = e.constructor;
	if (t === void 0 || typeof t != "function") return !0;
	let n = t.prototype;
	return we(n) !== !1 && Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") !== !1;
}
function De(e) {
	return Ee(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
var Oe = /* @__PURE__*/ new Set([
	"string",
	"number",
	"symbol"
]);
function ke(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function x(e, t, n) {
	let r = new e._zod.constr(t ?? e._zod.def);
	return (!t || n?.parent) && (r._zod.parent = e), r;
}
function S(e) {
	let t = e;
	if (!t) return {};
	if (typeof t == "string") return { error: () => t };
	if (t?.message !== void 0) {
		if (t?.error !== void 0) throw Error("Cannot specify both `message` and `error` params");
		t.error = t.message;
	}
	return delete t.message, typeof t.error == "string" ? {
		...t,
		error: () => t.error
	} : t;
}
function Ae(e) {
	return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function je(e) {
	return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
}
var Me = {
	safeint: [-(2 ** 53 - 1), 2 ** 53 - 1],
	int32: [-0x80000000, 0x7fffffff],
	uint32: [0, 0xffffffff],
	float32: [-34028234663852886e22, 34028234663852886e22],
	float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, Ne = {
	int64: [/* @__PURE__*/ BigInt("-9223372036854775808"), /* @__PURE__*/ BigInt("9223372036854775807")],
	uint64: [/* @__PURE__*/ BigInt(0), /* @__PURE__*/ BigInt("18446744073709551615")]
};
function Pe(e, t) {
	let n = e._zod.def, r = n.checks;
	if (r && r.length > 0) throw Error(".pick() cannot be used on object schemas containing refinements");
	let i = {};
	return ye(i, e, Fe(e, t)), x(e, b(n, {
		shape: i,
		checks: []
	}));
}
function Fe(e, t) {
	let n = y(e), r = [];
	for (let e of Reflect.ownKeys(t)) {
		if (!Object.getOwnPropertyDescriptor(n, e)?.enumerable) throw Error(`Unrecognized key: "${String(e)}"`);
		t[e] && r.push(e);
	}
	return r;
}
function Ie(e, t) {
	let n = e._zod.def, r = n.checks;
	if (r && r.length > 0) throw Error(".omit() cannot be used on object schemas containing refinements");
	let i = new Set(Fe(e, t)), a = {};
	return ye(a, e, Reflect.ownKeys(y(e)).filter((e) => !i.has(e))), x(e, b(n, {
		shape: a,
		checks: []
	}));
}
function Le(e, t) {
	if (!Ee(t)) throw Error("Invalid input to extend: expected a plain object");
	let n = e._zod.def.checks;
	if (n && n.length > 0) {
		let n = y(e);
		for (let e of Reflect.ownKeys(t)) if (Object.getOwnPropertyDescriptor(n, e) !== void 0) throw Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
	}
	return x(e, b(e._zod.def, { shape: Re(e, t) }));
}
function Re(e, t) {
	let n = {};
	return ye(n, e, Reflect.ownKeys(y(e))), be(n, t), n;
}
function ze(e, t) {
	if (!Ee(t)) throw Error("Invalid input to safeExtend: expected a plain object");
	return x(e, b(e._zod.def, { shape: Re(e, t) }));
}
function Be(e, t) {
	if (!t?._zod?.def) throw Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
	if (e._zod.def.checks?.length) throw Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
	let n = {};
	return ye(n, e, Reflect.ownKeys(y(e))), ye(n, t, Reflect.ownKeys(y(t))), x(e, b(e._zod.def, {
		shape: n,
		get catchall() {
			return t._zod.def.catchall;
		},
		checks: t._zod.def.checks ?? []
	}));
}
function Ve(e, t, n, r = "partial") {
	let i = t._zod.def.checks;
	if (i && i.length > 0) throw Error(`.${r}() cannot be used on object schemas containing refinements`);
	let a = n ? new Set(Fe(t, n)) : void 0, o = {};
	return ye(o, t, Reflect.ownKeys(y(t)), e && ((t, n) => a && !a.has(n) ? t : new e({
		type: "optional",
		innerType: t
	}))), x(t, b(t._zod.def, {
		shape: o,
		checks: []
	}));
}
function He(e, t, n) {
	let r = n ? new Set(Fe(t, n)) : void 0, i = {};
	return ye(i, t, Reflect.ownKeys(y(t)), (t, n) => r && !r.has(n) ? t : new e({
		type: "nonoptional",
		innerType: t
	})), x(t, b(t._zod.def, { shape: i }));
}
function C(e, t = 0) {
	if (e.aborted === !0) return !0;
	for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue !== !0) return !0;
	return !1;
}
function Ue(e, t = 0) {
	if (e.aborted === !0) return !0;
	for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue === !1) return !0;
	return !1;
}
function w(e, t) {
	return t.map((t) => {
		var n;
		return (n = t).path ?? (n.path = []), t.path.unshift(e), t;
	});
}
function We(e) {
	return typeof e == "string" ? e : e?.message;
}
function Ge(e) {
	let t = [];
	for (let n of e ?? []) {
		let e = n._zod.def;
		if (!/_(length|size)$|_equals$/.test(e.check)) break;
		let r = e.maximum ?? e.length ?? e.size;
		r >= 0 && t.push([r, n]);
	}
	return t;
}
function Ke(e, t, n) {
	var r;
	for (let i = t; i < e.length; i++) (r = e[i]).schema ?? (r.schema = n);
}
function T(e, t, n) {
	var r;
	let i = e.inst?._zod?.traits;
	i?.has("$ZodType") && (i.has("$ZodCheck") ? (r = e).schema ?? (r.schema = e.inst) : e.schema = e.inst);
	let a = e.schema === e.inst ? void 0 : e.schema?._zod.def?.error, o = e.message ? e.message : We(e.inst?._zod.def?.error?.(e)) ?? We(a?.(e)) ?? We(t?.error?.(e)) ?? We(n.customError?.(e)) ?? We(n.localeError?.(e)) ?? "Invalid input", s = {};
	for (let t of Object.keys(e)) t !== "inst" && t !== "schema" && t !== "continue" && t !== "input" && t !== "__proto__" && (s[t] = e[t]);
	return s.path ??= [], s.message = o, t?.reportInput && (s.input = e.input), s;
}
var qe = /[\uD800-\uDBFF]/;
function Je(e) {
	let t = e.length;
	if (!qe.test(e)) return t;
	let n = t;
	for (let r = 0; r < t - 1; r++) (e.charCodeAt(r) & 64512) == 55296 && (e.charCodeAt(r + 1) & 64512) == 56320 && (n--, r++);
	return n;
}
function Ye(e) {
	return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function Xe(e) {
	let t = typeof e;
	switch (t) {
		case "number": return Number.isNaN(e) ? "nan" : "number";
		case "object": {
			if (e === null) return "null";
			if (Array.isArray(e)) return "array";
			let t = e;
			if (t && Object.getPrototypeOf(t) !== Object.prototype && "constructor" in t && t.constructor) return t.constructor.name;
		}
	}
	return t;
}
function Ze(...e) {
	let [t, n, r] = e;
	return typeof t == "string" ? {
		message: t,
		code: "custom",
		input: n,
		inst: r
	} : { ...t };
}
function Qe(e, t) {
	for (let n in t) {
		let r = Object.getOwnPropertyDescriptor(t, n);
		r.get ? Object.defineProperty(e, n, {
			...r,
			enumerable: !1
		}) : tt(e, n, r.value);
	}
}
function E(e, t, n, r = !0) {
	return Object.defineProperty(e, t, {
		configurable: !0,
		writable: !0,
		enumerable: r,
		value: n
	}), n;
}
function $e(e, t, n) {
	return E(e, t, n, !1);
}
/* @__NO_SIDE_EFFECTS__ */
function et(e, t) {
	for (let n in e) {
		let r = e[n];
		Object.defineProperty(t, n, {
			configurable: !0,
			enumerable: !0,
			get() {
				return E(this, n, r(this));
			},
			set(e) {
				E(this, n, e);
			}
		});
	}
	return t;
}
function tt(e, t, n) {
	Object.defineProperty(e, t, {
		configurable: !0,
		get() {
			return this == null ? n : E(this, t, n.bind(this));
		},
		set(e) {
			E(this, t, e);
		}
	});
}
function nt(e, t) {
	let n = Object.getPrototypeOf(e);
	return t in n ? void 0 : n;
}
var rt, it = !1, at = {
	configurable: !0,
	get() {
		it = !0;
	}
};
function D(e, t, n) {
	let r = Object.getPrototypeOf(e._zod);
	t in r && rt !== e._zod ? rt = void 0 : (rt = e._zod, Object.defineProperty(r, t, {
		configurable: !0,
		get() {
			Object.defineProperty(this, t, at);
			let e = it;
			it = !1;
			try {
				let r = n(this);
				return it ? delete this[t] : Object.defineProperty(this, t, {
					configurable: !0,
					writable: !0,
					value: r
				}), it ||= e, r;
			} catch (n) {
				throw delete this[t], it ||= e, n;
			}
		},
		set(e) {
			Object.defineProperty(this, t, {
				configurable: !0,
				writable: !0,
				value: e
			});
		}
	}));
}
function ot(e, t, n, r) {
	let i = nt(e, t);
	i && Object.defineProperty(i, t, {
		configurable: !0,
		get() {
			let e = {
				configurable: !0,
				writable: !0,
				enumerable: r,
				value: void 0
			};
			return Object.defineProperty(this, t, e), e.value = n(this), Object.defineProperty(this, t, e), e.value;
		},
		set(e) {
			Object.defineProperty(this, t, {
				configurable: !0,
				writable: !0,
				enumerable: r,
				value: e
			});
		}
	});
}
var st = "~constantCatch";
function ct(e) {
	let t = () => e;
	return t[st] = !0, t;
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/core.js
var lt, ut = {
	value: void 0,
	enumerable: !1
}, dt = "captureStackTrace" in Error ? Error : null;
function ft(e) {
	let t = dt;
	if (t) {
		let n = t.stackTraceLimit;
		if (typeof n == "number") {
			try {
				t.stackTraceLimit = 0;
			} catch {
				return dt = null, new e();
			}
			try {
				return new e();
			} finally {
				t.stackTraceLimit = n;
			}
		}
	}
	return new e();
}
/* @__NO_SIDE_EFFECTS__ */
function O(e, t, n, r) {
	let i = {};
	function a(e) {
		this.def = e, this.constr = d, this.traits = /* @__PURE__ */ new Set();
	}
	a.prototype = i;
	let o = n, s = o && /* @__PURE__ */ new WeakSet();
	function c(n, r) {
		if (!n._zod) {
			ut.value = new a(r);
			try {
				Object.defineProperty(n, "_zod", ut);
			} finally {
				ut.value = void 0;
			}
		} else if (n._zod.traits.has(e)) return;
		if (n._zod.traits.add(e), t(n, r), s) {
			let e = Object.getPrototypeOf(n), t = n._zod.constr.prototype, r = e;
			for (; r && r !== t;) r = Object.getPrototypeOf(r);
			let i = r ?? e;
			s.has(i) || (s.add(i), Qe(i, o));
		}
		let i = d.prototype;
		for (let e in i) Object.prototype.hasOwnProperty.call(i, e) && (e in n || (n[e] = i[e].bind(n)));
	}
	let l = r?.Parent ?? Object;
	class u extends l {}
	Object.defineProperty(u, "name", { value: e });
	function d(e) {
		let t = r?.Parent ? ft(u) : this;
		c(t, e);
		let n = t._zod.deferred;
		if (n) {
			for (let e of n) e();
			t._zod.deferred = void 0;
		}
		let i = globalThis.__zod_globalConfig?.postProcessor;
		return i && i(t), t;
	}
	return Object.defineProperty(d, "init", { value: c }), Object.defineProperty(d, Symbol.hasInstance, { value: (t) => r?.Parent && t instanceof r.Parent ? !0 : t?._zod?.traits?.has(e) }), Object.defineProperty(d, "name", { value: e }), d;
}
var pt = class extends Error {
	constructor() {
		super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
	}
}, mt = class extends Error {
	constructor(e) {
		super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
	}
};
(lt = globalThis).__zod_globalConfig ?? (lt.__zod_globalConfig = {});
var k = globalThis.__zod_globalConfig;
function A(e) {
	return e && Object.assign(k, e), k;
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/errors.js
function ht() {
	let e = this._zod;
	return e.message ??= JSON.stringify(e.def, ue, 2), e.message;
}
function gt(e) {
	this._zod.message = e;
}
var _t = {
	get: ht,
	set: gt,
	enumerable: !0,
	configurable: !0
}, vt = {
	value: void 0,
	enumerable: !1
}, yt = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), bt = /* @__PURE__ */ O("$ZodError", (e, t) => {
	e.name = "$ZodError", vt.value = t, Object.defineProperty(e, "issues", vt), vt.value = void 0, Object.defineProperty(e, "message", _t);
	let n = Object.getPrototypeOf(e);
	yt.has(n) || (yt.add(n), Object.defineProperty(n, "toString", {
		configurable: !0,
		enumerable: !1,
		get() {
			let e = () => this.message;
			return Object.defineProperty(this, "toString", {
				value: e,
				configurable: !0,
				writable: !0
			}), e;
		},
		set(e) {
			Object.defineProperty(this, "toString", {
				value: e,
				configurable: !0,
				writable: !0
			});
		}
	}));
});
function xt(e, t, n) {
	return Object.prototype.hasOwnProperty.call(e, t) || (t === "__proto__" ? Object.defineProperty(e, t, {
		value: n(),
		writable: !0,
		enumerable: !0,
		configurable: !0
	}) : e[t] = n()), e[t];
}
function St(e, t = (e) => e.message) {
	let n = {}, r = [];
	for (let i of e.issues) i.path.length > 0 ? xt(n, i.path[0], () => []).push(t(i)) : r.push(t(i));
	return {
		formErrors: r,
		fieldErrors: n
	};
}
function Ct(e, t = (e) => e.message) {
	let n = { _errors: [] }, r = (e, i = []) => {
		for (let a of e.issues) if (a.code === "invalid_union" && a.errors.length) a.errors.map((e) => r({ issues: e }, [...i, ...a.path]));
		else if (a.code === "invalid_key") r({ issues: a.issues }, [...i, ...a.path]);
		else if (a.code === "invalid_element") r({ issues: a.issues }, [...i, ...a.path]);
		else {
			let e = [...i, ...a.path];
			if (e.length === 0) n._errors.push(t(a));
			else {
				let r = n, i = 0;
				for (; i < e.length;) {
					let n = e[i], o = i === e.length - 1;
					if (n === "_errors") {
						o && r._errors.push(t(a)), i++;
						continue;
					}
					Object.prototype.hasOwnProperty.call(r, n) || Object.defineProperty(r, n, {
						value: { _errors: [] },
						enumerable: !0,
						writable: !0,
						configurable: !0
					});
					let s = r[n];
					o && s._errors.push(t(a)), r = s, i++;
				}
			}
		}
	};
	return r(e), n;
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/parse.js
function wt(e, t) {
	return {
		callee: t?.callee ?? e,
		Err: t?.Err
	};
}
var Tt = (e) => {
	let t = (n, r, i, a) => {
		let o = i ? {
			...i,
			async: !1
		} : { async: !1 }, s = n._zod.run({
			value: r,
			issues: []
		}, o);
		if (s instanceof Promise) throw new pt();
		if (s.issues.length) {
			let n = new ((a?.Err) ?? e)(s.issues.map((e) => T(e, o, A())));
			throw Ce(n, a?.callee ?? t), n;
		}
		return s.value;
	};
	return t;
}, Et = (e) => {
	let t = async (n, r, i, a) => {
		let o = i ? {
			...i,
			async: !0
		} : { async: !0 }, s = n._zod.run({
			value: r,
			issues: []
		}, o);
		if (s instanceof Promise && (s = await s), s.issues.length) {
			let n = new ((a?.Err) ?? e)(s.issues.map((e) => T(e, o, A())));
			throw Ce(n, a?.callee ?? t), n;
		}
		return s.value;
	};
	return t;
}, Dt = (e) => (t, n, r) => {
	let i = r ? {
		...r,
		async: !1
	} : { async: !1 }, a = t._zod.run({
		value: n,
		issues: []
	}, i);
	if (a instanceof Promise) throw new pt();
	return a.issues.length ? Ot(e, a.issues, i) : {
		success: !0,
		data: a.value
	};
};
function Ot(e, t, n) {
	let r;
	return {
		success: !1,
		get error() {
			return r || (r = new e(t.map((e) => T(e, n, A()))), t = void 0, n = void 0), r;
		},
		set error(e) {
			r = e, t = void 0, n = void 0;
		}
	};
}
var kt = (e) => async (t, n, r) => {
	let i = r ? {
		...r,
		async: !0
	} : { async: !0 }, a = t._zod.run({
		value: n,
		issues: []
	}, i);
	return a instanceof Promise && (a = await a), a.issues.length ? Ot(e, a.issues, i) : {
		success: !0,
		data: a.value
	};
}, At = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), jt = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), Mt = ((e, t, n) => {
	let r = e._zod.bag.validator;
	if (r !== void 0) {
		if (r(t) !== At) return !0;
		if (r.definite === !0 && n === void 0) return !1;
	}
	return Nt(e, t, n);
});
function Nt(e, t, n) {
	let r = n ? {
		...n,
		async: !1,
		abortEarly: !0
	} : {
		async: !1,
		abortEarly: !0
	}, i = e._zod.bag.fallbackRun, a;
	if (i ? (r[jt] = !0, a = i({
		value: t,
		issues: []
	}, r)) : a = e._zod.run({
		value: t,
		issues: []
	}, r), a instanceof Promise) throw new pt();
	return a.issues.length === 0;
}
var Pt = async (e, t, n) => {
	let r = n ? {
		...n,
		async: !0,
		abortEarly: !0
	} : {
		async: !0,
		abortEarly: !0
	}, i = e._zod.run({
		value: t,
		issues: []
	}, r);
	return i instanceof Promise && (i = await i), i.issues.length === 0;
}, Ft = (e) => {
	let t = Tt(e), n = (e, r, i, a) => {
		let o = i ? {
			...i,
			direction: "backward"
		} : { direction: "backward" };
		return t(e, r, o, wt(n, a));
	};
	return n;
}, It = (e) => {
	let t = Tt(e), n = (e, r, i, a) => t(e, r, i, wt(n, a));
	return n;
}, Lt = (e) => {
	let t = Et(e), n = async (e, r, i, a) => {
		let o = i ? {
			...i,
			direction: "backward"
		} : { direction: "backward" };
		return await t(e, r, o, wt(n, a));
	};
	return n;
}, Rt = (e) => {
	let t = Et(e), n = async (e, r, i, a) => await t(e, r, i, wt(n, a));
	return n;
}, zt = (e) => (t, n, r) => {
	let i = r ? {
		...r,
		direction: "backward"
	} : { direction: "backward" };
	return Dt(e)(t, n, i);
}, Bt = (e) => (t, n, r) => Dt(e)(t, n, r), Vt = (e) => async (t, n, r) => {
	let i = r ? {
		...r,
		direction: "backward"
	} : { direction: "backward" };
	return kt(e)(t, n, i);
}, Ht = (e) => async (t, n, r) => kt(e)(t, n, r), Ut = /^[cC][0-9a-z]{6,}$/, Wt = /^[0-9a-z]+$/, Gt = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, Kt = /^[0-9a-vA-V]{20}$/, qt = /^[A-Za-z0-9]{27}$/, Jt = /^[a-zA-Z0-9_-]{21}$/;
function Yt(e) {
	return RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
var Xt = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Zt = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, Qt = (e) => e ? RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, $t = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, en = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function tn() {
	return new RegExp(en, "u");
}
var nn = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, rn = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, an = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, on = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, sn = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, cn = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, ln = /^https?$/, un = /^\+[1-9]\d{6,14}$/, dn = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function fn(e) {
	return RegExp(`^${e}$`);
}
var pn = /*@__PURE__*/ fn(dn);
function mn(e) {
	let t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
	return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function hn(e) {
	return RegExp(`^${mn(e)}$`);
}
function gn(e) {
	let t = ["Z"];
	e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
	let n = `${mn({
		precision: e.precision,
		seconds: !0
	})}(?:${t.join("|")})`, r = e.local ? `${n}|${mn({ precision: e.precision })}` : n;
	return RegExp(`^${dn}T(?:${r})$`);
}
var _n = /^[\s\S]{0,}$/, vn = /^-?\d+$/, yn = /^-?\d+(?:\.\d+)?$/, bn = /^(?:true|false)$/i, xn = /^[^A-Z]*$/, Sn = /^[^a-z]*$/, j = /*@__PURE__*/ O("$ZodCheck", (e, t) => {
	var n;
	e._zod ??= {}, e._zod.def = t, (n = e._zod).onattach ?? (n.onattach = []);
}), Cn = (e) => {
	let t = e.value;
	return !pe(t) && t.length !== void 0;
}, wn = {
	number: "number",
	bigint: "bigint",
	object: "date"
}, Tn = /*@__PURE__*/ O("$ZodCheckLessThan", (e, t) => {
	j.init(e, t);
	let n = wn[typeof t.value];
	e._zod.check = (r) => {
		(t.inclusive ? r.value <= t.value : r.value < t.value) || r.issues.push({
			origin: wn[typeof r.value] ?? n,
			code: "too_big",
			maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
			input: r.value,
			inclusive: t.inclusive,
			inst: e,
			continue: !t.abort
		});
	};
}), En = /*@__PURE__*/ O("$ZodCheckGreaterThan", (e, t) => {
	j.init(e, t);
	let n = wn[typeof t.value];
	e._zod.check = (r) => {
		(t.inclusive ? r.value >= t.value : r.value > t.value) || r.issues.push({
			origin: wn[typeof r.value] ?? n,
			code: "too_small",
			minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
			input: r.value,
			inclusive: t.inclusive,
			inst: e,
			continue: !t.abort
		});
	};
}), Dn = /*@__PURE__*/ O("$ZodCheckMultipleOf", (e, t) => {
	j.init(e, t), e._zod.check = (n) => {
		if (typeof n.value != typeof t.value) throw Error("Cannot mix number and bigint in multiple_of check.");
		(typeof n.value == "bigint" ? t.value !== BigInt(0) && n.value % t.value === BigInt(0) : he(n.value, t.value) === 0) || n.issues.push({
			origin: typeof n.value,
			code: "not_multiple_of",
			divisor: t.value,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), On = /*@__PURE__*/ O("$ZodCheckNumberFormat", (e, t) => {
	j.init(e, t), t.format = t.format || "float64";
	let n = t.format?.includes("int"), r = n ? "int" : "number", [i, a] = Me[t.format];
	e._zod.check = (o) => {
		let s = o.value;
		if (n) {
			if (!Number.isInteger(s)) {
				o.issues.push({
					expected: r,
					format: t.format,
					code: "invalid_type",
					continue: !1,
					input: s,
					inst: e
				});
				return;
			}
			if (!Number.isSafeInteger(s)) {
				s > 0 ? o.issues.push({
					input: s,
					code: "too_big",
					maximum: 2 ** 53 - 1,
					note: "Integers must be within the safe integer range.",
					inst: e,
					origin: r,
					inclusive: !0,
					continue: !t.abort
				}) : o.issues.push({
					input: s,
					code: "too_small",
					minimum: -(2 ** 53 - 1),
					note: "Integers must be within the safe integer range.",
					inst: e,
					origin: r,
					inclusive: !0,
					continue: !t.abort
				});
				return;
			}
		}
		s < i && o.issues.push({
			origin: "number",
			input: s,
			code: "too_small",
			minimum: i,
			inclusive: !0,
			inst: e,
			continue: !t.abort
		}), s > a && o.issues.push({
			origin: "number",
			input: s,
			code: "too_big",
			maximum: a,
			inclusive: !0,
			inst: e,
			continue: !t.abort
		});
	};
}), kn = /*@__PURE__*/ O("$ZodCheckMaxLength", (e, t) => {
	var n;
	j.init(e, t), (n = e._zod.def).when ?? (n.when = Cn), e._zod.check = (n) => {
		let r = n.value, i = r.length;
		if ((typeof r == "string" && i > t.maximum ? Je(r) : i) <= t.maximum) return;
		let a = Ye(r);
		n.issues.push({
			origin: a,
			code: "too_big",
			maximum: t.maximum,
			inclusive: !0,
			input: r,
			inst: e,
			continue: !t.abort
		});
	};
}), An = /*@__PURE__*/ O("$ZodCheckMinLength", (e, t) => {
	var n;
	j.init(e, t), (n = e._zod.def).when ?? (n.when = Cn), e._zod.check = (n) => {
		let r = n.value, i = r.length;
		if ((typeof r == "string" && i >= t.minimum && i < t.minimum * 2 ? Je(r) : i) >= t.minimum) return;
		let a = Ye(r);
		n.issues.push({
			origin: a,
			code: "too_small",
			minimum: t.minimum,
			inclusive: !0,
			input: r,
			inst: e,
			continue: !t.abort
		});
	};
}), jn = /*@__PURE__*/ O("$ZodCheckLengthEquals", (e, t) => {
	var n;
	j.init(e, t), (n = e._zod.def).when ?? (n.when = Cn), e._zod.check = (n) => {
		let r = n.value, i = r.length, a = typeof r == "string" && i >= t.length && i <= t.length * 2 ? Je(r) : i;
		if (a === t.length) return;
		let o = Ye(r), s = a > t.length;
		n.issues.push({
			origin: o,
			...s ? {
				code: "too_big",
				maximum: t.length
			} : {
				code: "too_small",
				minimum: t.length
			},
			inclusive: !0,
			exact: !0,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), Mn = /*@__PURE__*/ O("$ZodCheckStringFormat", (e, t) => {
	var n, r;
	j.init(e, t), t.pattern ? (n = e._zod).check ?? (n.check = (n) => {
		t.pattern.lastIndex = 0, t.pattern.test(n.value) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: t.format,
			input: n.value,
			...t.pattern ? { pattern: t.pattern.toString() } : {},
			inst: e,
			continue: !t.abort
		});
	}) : (r = e._zod).check ?? (r.check = () => {});
}), Nn = /*@__PURE__*/ O("$ZodCheckRegex", (e, t) => {
	Mn.init(e, t), e._zod.check = (n) => {
		t.pattern.lastIndex = 0, t.pattern.test(n.value) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "regex",
			input: n.value,
			pattern: t.pattern.toString(),
			inst: e,
			continue: !t.abort
		});
	};
}), Pn = /*@__PURE__*/ O("$ZodCheckLowerCase", (e, t) => {
	t.pattern ??= xn, Mn.init(e, t);
}), Fn = /*@__PURE__*/ O("$ZodCheckUpperCase", (e, t) => {
	t.pattern ??= Sn, Mn.init(e, t);
}), In = /*@__PURE__*/ O("$ZodCheckIncludes", (e, t) => {
	j.init(e, t);
	let n = ke(t.includes);
	t.pattern = new RegExp(typeof t.position == "number" ? `^.{${t.position},}${n}` : n), e._zod.check = (n) => {
		n.value.includes(t.includes, t.position) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "includes",
			includes: t.includes,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), Ln = /*@__PURE__*/ O("$ZodCheckStartsWith", (e, t) => {
	j.init(e, t);
	let n = RegExp(`^${ke(t.prefix)}.*`);
	t.pattern ??= n, e._zod.check = (n) => {
		n.value.startsWith(t.prefix) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "starts_with",
			prefix: t.prefix,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), Rn = /*@__PURE__*/ O("$ZodCheckEndsWith", (e, t) => {
	j.init(e, t);
	let n = RegExp(`.*${ke(t.suffix)}$`);
	t.pattern ??= n, e._zod.check = (n) => {
		n.value.endsWith(t.suffix) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "ends_with",
			suffix: t.suffix,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), zn = /*@__PURE__*/ O("$ZodCheckOverwrite", (e, t) => {
	j.init(e, t), e._zod.check = (e) => {
		e.value = t.tx(e.value);
	};
}), Bn = class {
	constructor(e = [], t = {}) {
		this.content = [], this.indent = 0, this.args = e, this.closed = t;
	}
	indented(e) {
		this.indent += 1;
		try {
			e(this);
		} finally {
			--this.indent;
		}
	}
	write(e) {
		if (typeof e == "function") {
			e(this, { execution: "sync" }), e(this, { execution: "async" });
			return;
		}
		let t = e.split("\n").filter((e) => e), n = Math.min(...t.map((e) => e.length - e.trimStart().length)), r = t.map((e) => e.slice(n)).map((e) => " ".repeat(this.indent * 2) + e);
		for (let e of r) this.content.push(e);
	}
	compile() {
		let e = Function, t = this?.content ?? [""];
		return new e(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {\n${t.join("\n")}\n};`)(...Object.values(this.closed));
	}
}, Vn = {
	major: 4,
	minor: 6,
	patch: 7
}, M = /*@__PURE__*/ O("$ZodType", (e, t) => {
	var n;
	e ??= {}, e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = Vn;
	let r = e._zod.def.checks, i = e._zod.traits.has("$ZodCheck") ? [e, ...r ?? []] : r?.length ? [...r] : [];
	for (let t of i) for (let n of t._zod.onattach) n(e);
	if (i.length === 0) (n = e._zod).deferred ?? (n.deferred = []), e._zod.deferred?.push(() => {
		e._zod.run = e._zod.parse;
	});
	else {
		let t = (t, n, r) => {
			if (t.memo) return t;
			let i = C(t), a;
			for (let o of n) {
				if (o._zod.def.when) {
					if (Ue(t) || !o._zod.def.when(t)) continue;
				} else if (i) continue;
				let n = t.issues.length, s = o._zod.check(t);
				if (s instanceof Promise && r?.async === !1) throw new pt();
				if (a || s instanceof Promise) a = (a ?? Promise.resolve()).then(async () => {
					await s, t.issues.length !== n && (Ke(t.issues, n, e), i ||= C(t, n));
				});
				else {
					if (t.issues.length === n) continue;
					Ke(t.issues, n, e), i ||= C(t, n);
				}
			}
			return a ? a.then(() => t) : t;
		}, n = (n, r, a) => {
			if (C(n)) return n.aborted = !0, n;
			let o = t(r, i, a);
			if (o instanceof Promise) {
				if (a.async === !1) throw new pt();
				return o.then((t) => e._zod.parse(t, a));
			}
			return e._zod.parse(o, a);
		};
		e._zod.run = (r, a) => {
			if (a.skipChecks) return e._zod.parse(r, a);
			if (a.direction === "backward") {
				let t = e._zod.parse({
					value: r.value,
					issues: []
				}, {
					...a,
					skipChecks: !0
				});
				return t instanceof Promise ? t.then((e) => n(e, r, a)) : n(t, r, a);
			}
			let o = e._zod.parse(r, a);
			if (o instanceof Promise) {
				if (a.async === !1) throw new pt();
				return o.then((e) => t(e, i, a));
			}
			return t(o, i, a);
		};
	}
}, {
	get "~standard"() {
		return $e(this, "~standard", Wn(this));
	},
	set "~standard"(e) {
		E(this, "~standard", e);
	}
}), Hn = (e, t) => e.issues.length ? { issues: e.issues.map((e) => T(e, t, A())) } : { value: e.value };
async function Un(e, t) {
	let n = { async: !0 };
	return Hn(await e._zod.run({
		value: t,
		issues: []
	}, n), n);
}
function Wn(e) {
	return {
		validate: (t) => {
			let n = { async: !1 };
			try {
				let r = e._zod.run({
					value: t,
					issues: []
				}, n);
				if (!(r instanceof Promise)) return Hn(r, n);
			} catch {}
			return Un(e, t);
		},
		vendor: "zod",
		version: 1
	};
}
var Gn = /*@__PURE__*/ O("$ZodString", (e, t) => {
	M.init(e, t), e._zod.pattern = t.pattern ?? _n, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = String(n.value);
		} catch {}
		return typeof n.value == "string" || n.issues.push({
			expected: "string",
			code: "invalid_type",
			input: n.value,
			inst: e
		}), n;
	};
}), N = /*@__PURE__*/ O("$ZodStringFormat", (e, t) => {
	Mn.init(e, t), Gn.init(e, t);
}), Kn = /*@__PURE__*/ O("$ZodGUID", (e, t) => {
	t.pattern ??= Zt, N.init(e, t);
}), qn = /*@__PURE__*/ O("$ZodUUID", (e, t) => {
	if (t.version) {
		let e = {
			v1: 1,
			v2: 2,
			v3: 3,
			v4: 4,
			v5: 5,
			v6: 6,
			v7: 7,
			v8: 8
		}[t.version];
		if (e === void 0) throw Error(`Invalid UUID version: "${t.version}"`);
		t.pattern ??= Qt(e);
	} else t.pattern ??= Qt();
	N.init(e, t);
}), Jn = /*@__PURE__*/ O("$ZodEmail", (e, t) => {
	t.pattern ??= $t, N.init(e, t);
});
function Yn(e) {
	try {
		return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
	} catch {
		return !1;
	}
}
function Xn(e, t) {
	return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? Yn(e) || 2 : Zn(e, t);
}
function Zn(e, t) {
	if (!t.normalize && t.protocol?.source === ln.source && !/^https?:\/\//i.test(e)) return 1;
	try {
		if (typeof URL < "u") {
			let t = URL;
			if (typeof t.parse == "function") return t.parse(e) ?? 2;
		}
		return new URL(e);
	} catch {
		return 2;
	}
}
var Qn = /[\t\n\r]/g;
function $n(e) {
	return e.replace(Qn, "");
}
function er(e, t) {
	return t.lastIndex = 0, t.test(e.hostname);
}
function tr(e, t) {
	return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
var nr = /*@__PURE__*/ O("$ZodURL", (e, t) => {
	N.init(e, t), e._zod.check = (n) => {
		try {
			let r = n.value.trim(), i = Xn(r, t);
			if (i === 1) {
				n.issues.push({
					code: "invalid_format",
					format: "url",
					note: "Invalid URL format",
					input: n.value,
					inst: e,
					continue: !t.abort
				});
				return;
			}
			if (i === 2) {
				n.issues.push({
					code: "invalid_format",
					format: "url",
					input: n.value,
					inst: e,
					continue: !t.abort
				});
				return;
			}
			if (i === !0) {
				n.value = $n(r);
				return;
			}
			t.hostname && !er(i, t.hostname) && n.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid hostname",
				pattern: t.hostname.source,
				input: n.value,
				inst: e,
				continue: !t.abort
			}), t.protocol && !tr(i, t.protocol) && n.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid protocol",
				pattern: t.protocol.source,
				input: n.value,
				inst: e,
				continue: !t.abort
			}), n.value = t.normalize ? i.href : $n(r);
			return;
		} catch {
			n.issues.push({
				code: "invalid_format",
				format: "url",
				input: n.value,
				inst: e,
				continue: !t.abort
			});
		}
	};
}), rr = /*@__PURE__*/ O("$ZodEmoji", (e, t) => {
	t.pattern ??= tn(), N.init(e, t);
}), ir = /*@__PURE__*/ O("$ZodNanoID", (e, t) => {
	if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1)) throw Error(`Invalid nanoid length: ${t.length}`);
	t.pattern ??= t.length === void 0 ? Jt : Yt(t.length), N.init(e, t);
}), ar = /*@__PURE__*/ O("$ZodCUID", (e, t) => {
	t.pattern ??= Ut, N.init(e, t);
}), or = /*@__PURE__*/ O("$ZodCUID2", (e, t) => {
	t.pattern ??= Wt, N.init(e, t);
}), sr = /*@__PURE__*/ O("$ZodULID", (e, t) => {
	t.pattern ??= Gt, N.init(e, t);
}), cr = /*@__PURE__*/ O("$ZodXID", (e, t) => {
	t.pattern ??= Kt, N.init(e, t);
}), lr = /*@__PURE__*/ O("$ZodKSUID", (e, t) => {
	t.pattern ??= qt, N.init(e, t);
}), ur = /*@__PURE__*/ O("$ZodISODateTime", (e, t) => {
	t.pattern ??= gn(t), N.init(e, t);
}), dr = /*@__PURE__*/ O("$ZodISODate", (e, t) => {
	t.pattern ??= pn, N.init(e, t);
}), fr = /*@__PURE__*/ O("$ZodISOTime", (e, t) => {
	t.pattern ??= hn(t), N.init(e, t);
}), pr = /*@__PURE__*/ O("$ZodISODuration", (e, t) => {
	t.pattern ??= Xt, N.init(e, t);
}), mr = /*@__PURE__*/ O("$ZodIPv4", (e, t) => {
	t.pattern ??= nn, N.init(e, t);
}), hr = /^[0-9a-fA-F:.]+$/;
function gr(e) {
	return hr.test(e) ? Yn(`http://[${e}]`) : !1;
}
var _r = /*@__PURE__*/ O("$ZodIPv6", (e, t) => {
	t.pattern ??= rn, N.init(e, t), e._zod.check = (n) => {
		gr(n.value) || n.issues.push({
			code: "invalid_format",
			format: "ipv6",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), vr = /*@__PURE__*/ O("$ZodCIDRv4", (e, t) => {
	t.pattern ??= an, N.init(e, t);
});
function yr(e) {
	let t = e.split("/");
	if (t.length !== 2) return !1;
	let [n, r] = t;
	if (!r) return !1;
	let i = Number(r);
	return `${i}` !== r || i < 0 || i > 128 ? !1 : gr(n);
}
var br = /*@__PURE__*/ O("$ZodCIDRv6", (e, t) => {
	t.pattern ??= on, N.init(e, t), e._zod.check = (n) => {
		yr(n.value) || n.issues.push({
			code: "invalid_format",
			format: "cidrv6",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
});
function xr(e) {
	if (e === "") return !0;
	if (/\s/.test(e) || e.length % 4 != 0) return !1;
	try {
		return atob(e), !0;
	} catch {
		return !1;
	}
}
var Sr = /^[0-9a-zA-Z+/]*={0,2}$/, Cr = /*@__PURE__*/ O("$ZodBase64", (e, t) => {
	t.pattern ??= Sr, N.init(e, t), e._zod.check = (n) => {
		xr(n.value) || n.issues.push({
			code: "invalid_format",
			format: "base64",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), wr = /^[A-Za-z0-9_-]*$/;
function Tr(e) {
	if (!wr.test(e)) return !1;
	let t = e.replace(/[-_]/g, (e) => e === "-" ? "+" : "/");
	return xr(t.padEnd(Math.ceil(t.length / 4) * 4, "="));
}
var Er = /*@__PURE__*/ O("$ZodBase64URL", (e, t) => {
	t.pattern ??= wr, N.init(e, t), e._zod.check = (n) => {
		Tr(n.value) || n.issues.push({
			code: "invalid_format",
			format: "base64url",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), Dr = /*@__PURE__*/ O("$ZodE164", (e, t) => {
	t.pattern ??= un, N.init(e, t);
});
function Or(e, t = null) {
	try {
		let n = e.split(".");
		if (n.length !== 3) return !1;
		let [r] = n;
		if (!r) return !1;
		let i = JSON.parse(atob(r));
		return !("typ" in i && i?.typ !== "JWT" || !i.alg || t && (!("alg" in i) || i.alg !== t));
	} catch {
		return !1;
	}
}
var kr = /*@__PURE__*/ O("$ZodJWT", (e, t) => {
	N.init(e, t), e._zod.check = (n) => {
		Or(n.value, t.alg) || n.issues.push({
			code: "invalid_format",
			format: "jwt",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), Ar = /*@__PURE__*/ O("$ZodNumber", (e, t) => {
	M.init(e, t), e._zod.pattern = yn, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = Number(n.value);
		} catch {}
		let i = n.value;
		if (typeof i == "number" && !Number.isNaN(i) && Number.isFinite(i)) return n;
		let a = typeof i == "number" ? Number.isNaN(i) ? "NaN" : Number.isFinite(i) ? void 0 : String(i) : void 0;
		return n.issues.push({
			expected: "number",
			code: "invalid_type",
			input: i,
			inst: e,
			...a ? { received: a } : {}
		}), n;
	};
}), jr = /*@__PURE__*/ O("$ZodNumberFormat", (e, t) => {
	On.init(e, t), Ar.init(e, t);
}), Mr = /*@__PURE__*/ O("$ZodBoolean", (e, t) => {
	M.init(e, t), e._zod.pattern = bn, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = !!n.value;
		} catch {}
		let i = n.value;
		return typeof i == "boolean" || n.issues.push({
			expected: "boolean",
			code: "invalid_type",
			input: i,
			inst: e
		}), n;
	};
}), Nr = /*@__PURE__*/ O("$ZodUnknown", (e, t) => {
	M.init(e, t), e._zod.parse = (e) => e;
}), Pr = /*@__PURE__*/ O("$ZodNever", (e, t) => {
	M.init(e, t), e._zod.parse = (t, n) => (t.issues.push({
		expected: "never",
		code: "invalid_type",
		input: t.value,
		inst: e
	}), t);
});
function Fr(e, t) {
	let n = Ge(e._zod.def.checks);
	if (!n.length) return;
	let r = Math.min(...n.map((e) => e[0])), i = e._zod.parse;
	e._zod.parse = (n, a) => {
		let o = t(n.value);
		if (o > r && !a?.skipChecks && a?.direction !== "backward") {
			for (let [t, r] of Ge(e._zod.def.checks)) if (o > t && r._zod.def.when(n)) {
				let t = n.issues.length;
				return r._zod.check(n), n.issues[t].continue = !1, Ke(n.issues, t, e), n;
			}
		}
		return i(n, a);
	};
}
var Ir = (e) => Array.isArray(e) ? e.length : -1;
function Lr(e, t, n) {
	e.issues.length && t.issues.push(...w(n, e.issues)), t.value[n] = e.value;
}
var Rr = /*@__PURE__*/ O("$ZodArray", (e, t) => {
	M.init(e, t);
	let n = k.memoizer;
	n?.attach(e), e._zod.parse = (r, i) => {
		let a = r.value;
		if (!Array.isArray(a)) return r.issues.push({
			expected: "array",
			code: "invalid_type",
			input: a,
			inst: e
		}), r;
		r.value = n ? n.alloc(e, r, Array(a.length), i) : Array(a.length);
		let o = [], s = i?.abortEarly;
		for (let e = 0; e < a.length; e++) {
			let n = a[e], c = t.element._zod.run({
				value: n,
				issues: []
			}, i);
			if (c instanceof Promise) o.push(c.then((t) => Lr(t, r, e)));
			else if (Lr(c, r, e), s && c.issues.length !== 0 && C(c)) break;
		}
		return o.length ? Promise.all(o).then(() => r) : r;
	}, Fr(e, Ir);
});
function zr(e, t, n, r, i, a) {
	let o = n in r, s = a === "optional";
	if (o || !s || i !== "optional") {
		if (e.issues.length) {
			if (i !== void 0 && s && !o) return;
			t.issues.push(...w(n, e.issues));
		}
		!o && i === void 0 ? e.issues.length || t.issues.push({
			code: "invalid_type",
			expected: "nonoptional",
			input: void 0,
			path: [n]
		}) : e.value === void 0 ? (o || i === "defaulted" && !s) && (t.value[n] = void 0) : t.value[n] = e.value;
	}
}
var Br = [];
function Vr(e) {
	let t = Object.keys(e.shape), n = Object.getOwnPropertySymbols(e.shape), r = n.length ? n : Br, i = r.length ? [...t, ...r] : t;
	for (let t of i) if (!e.shape?.[t]?._zod?.traits?.has("$ZodType")) throw Error(`Invalid element at key "${String(t)}": expected a Zod schema`);
	let a = je(e.shape);
	return {
		...e,
		allKeys: i,
		symbolKeys: r,
		keySet: new Set(t),
		numKeys: t.length,
		optionalKeys: new Set(a)
	};
}
function Hr(e, t, n, r, i, a, o) {
	let s = [], c = i.keySet, l = i.catchall._zod, u = l.def.type, d = l.optin, f = l.optout, p = 0;
	for (let i in t) {
		if (o && n.issues.length !== p) {
			if (C(n, p)) break;
			p = n.issues.length;
		}
		if (c.has(i)) continue;
		if (i === "__proto__") {
			u === "never" && s.push(i);
			continue;
		}
		if (u === "never") {
			s.push(i);
			continue;
		}
		let a = l.run({
			value: t[i],
			issues: []
		}, r);
		a instanceof Promise ? e.push(a.then((e) => zr(e, n, i, t, d, f))) : zr(a, n, i, t, d, f);
	}
	return s.length && n.issues.push({
		code: "unrecognized_keys",
		keys: s,
		input: t,
		inst: a,
		continue: !0
	}), e.length ? Promise.all(e).then(() => n) : n;
}
var Ur = /*@__PURE__*/ O("$ZodObject", (e, t) => {
	M.init(e, t);
	let n = Object.getOwnPropertyDescriptor(t, "shape"), r = n?.get ? n.get.raw : t.shape ?? {};
	if (r) {
		let e = () => {
			let n = { ...r };
			return Object.defineProperty(t, "shape", { value: n }), e.raw = n, n;
		};
		e.raw = r, Object.defineProperty(t, "shape", { get: e });
	}
	let i = fe(() => Vr(t));
	D(e, "propValues", (e) => {
		let t = e.def.shape, n = {};
		for (let e in t) {
			let r = t[e]._zod;
			if (r.values) {
				Object.prototype.hasOwnProperty.call(n, e) || v(n, e, /* @__PURE__ */ new Set());
				for (let t of r.values) n[e].add(t);
				r.optin !== void 0 && n[e].add(void 0);
			}
		}
		return n;
	});
	let a = we, o = t.catchall, s, c = k.memoizer;
	c?.attach(e), e._zod.parse = (t, n) => {
		s ??= i.value;
		let r = t.value;
		if (!a(r)) return t.issues.push({
			expected: "object",
			code: "invalid_type",
			input: r,
			inst: e
		}), t;
		t.value = c ? c.alloc(e, t, {}, n) : {};
		let l = [], u = s.shape, d = n?.abortEarly, f = t.issues.length;
		for (let e of s.allKeys) {
			if (d && t.issues.length !== f) {
				if (C(t, f)) break;
				f = t.issues.length;
			}
			if (e === "__proto__") continue;
			let i = u[e], a = i._zod.optin, o = i._zod.optout, s = i._zod.run({
				value: r[e],
				issues: []
			}, n);
			s instanceof Promise ? l.push(s.then((n) => zr(n, t, e, r, a, o))) : zr(s, t, e, r, a, o);
		}
		return o ? Hr(l, r, t, n, i.value, e, d === !0) : l.length ? Promise.all(l).then(() => t) : t;
	};
}), Wr = /*@__PURE__*/ O("$ZodObjectJIT", (e, t) => {
	Ur.init(e, t);
	let n = e._zod.parse, r = fe(() => Vr(t)), i = k.memoizer, a = (t) => {
		let n = r.value, a = n.symbolKeys, o = new Bn(["payload", "ctx"], {
			shape: t,
			inst: e,
			memo: i,
			syms: a
		}), s = (e) => `shape[${e}]._zod.run({ value: input[${e}], issues: [] }, ctx)`, c = (e, t) => `
          let ${e}_ab = false;
          for (let i = 0; i < ${e}.issues.length; i++) {
            const iss = ${e}.issues[i];
            iss.path = iss.path ? [${t}, ...iss.path] : [${t}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${e}_ab = true;
          }
          if (${e}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
		o.write("const input = payload.value;");
		let l = Object.create(null), u = 0;
		for (let e of n.allKeys) l[e] = `key_${u++}`;
		o.write(i ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
		for (let e of n.allKeys) {
			if (e === "__proto__") continue;
			let n = l[e], r = typeof e == "symbol" ? `syms[${a.indexOf(e)}]` : xe(e), i = `${r} in input`, u = t[e], d = u?._zod?.optin, f = d !== void 0, p = u?._zod?.optout === "optional";
			if (o.write(`const ${n} = ${s(r)};`), f && p) {
				let e = d === "optional" ? `${n}_present` : `${n}.value !== undefined || ${n}_present`;
				o.write(`
        const ${n}_present = ${i};
        if (!${n}.issues.length || ${n}_present) {
          if (${n}.issues.length) {${c(n, r)}
          }

          if (${e}) {
            newResult[${r}] = ${n}.value;
          }
        }

      `);
			} else f ? (o.write(`
        if (${n}.issues.length) {${c(n, r)}
        }
      `), d === "defaulted" ? o.write(`newResult[${r}] = ${n}.value;`) : o.write(`
        if (${n}.value !== undefined || ${i}) {
          newResult[${r}] = ${n}.value;
        }
      `)) : o.write(`
        const ${n}_present = ${i};
        if (${n}.issues.length) {${c(n, r)}
        }
        if (!${n}_present && !${n}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${r}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${n}_present) {
          newResult[${r}] = ${n}.value;
        }

      `);
		}
		return o.write("payload.value = newResult;"), o.write("return payload;"), o.compile();
	}, o, s = we, c = !k.jitless, l = c && Te.value, u = t.catchall, d;
	e._zod.parse = (i, f) => {
		d ??= r.value;
		let p = i.value;
		return s(p) ? c && l && f?.async === !1 && f.jitless !== !0 ? (o ||= a(t.shape), i = o(i, f), u ? Hr([], p, i, f, d, e, f?.abortEarly === !0) : i) : n(i, f) : (i.issues.push({
			expected: "object",
			code: "invalid_type",
			input: p,
			inst: e
		}), i);
	};
});
function Gr(e, t, n, r) {
	for (let n of e) if (n.issues.length === 0) return t.value = n.value, t;
	let i = e.filter((e) => !C(e));
	return i.length === 1 ? (t.value = i[0].value, i[0]) : (t.issues.push({
		code: "invalid_union",
		input: t.value,
		inst: n,
		errors: e.map((e) => e.issues.map((e) => T(e, r, A())))
	}), t);
}
var Kr = /*@__PURE__*/ O("$ZodUnion", (e, t) => {
	M.init(e, t), D(e, "optin", (e) => e.def.options.some((e) => e._zod.optin === "defaulted") ? "defaulted" : e.def.options.some((e) => e._zod.optin !== void 0) ? "optional" : void 0), D(e, "optout", (e) => e.def.options.some((e) => e._zod.optout === "optional") ? "optional" : void 0), D(e, "values", (e) => {
		if (e.def.options.every((e) => e._zod.values)) return new Set(e.def.options.flatMap((e) => Array.from(e._zod.values)));
	}), D(e, "pattern", (e) => {
		if (e.def.options.every((e) => e._zod.pattern)) {
			let t = e.def.options.map((e) => e._zod.pattern);
			return RegExp(`^(${t.map((e) => me(e.source)).join("|")})$`);
		}
	});
	let n = t.options.length === 1 ? t.options[0]._zod.run : null;
	e._zod.parse = (r, i) => {
		if (n) return n(r, i);
		let a = !1, o = [];
		for (let e of t.options) {
			let t = e._zod.run({
				value: r.value,
				issues: []
			}, i);
			if (t instanceof Promise) o.push(t), a = !0;
			else {
				if (t.issues.length === 0) return t;
				o.push(t);
			}
		}
		return a ? Promise.all(o).then((t) => Gr(t, r, e, i)) : Gr(o, r, e, i);
	};
});
function qr(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.options) {
		let r = n._zod.propValues?.[e.discriminator];
		if (!r || r.size === 0) throw Error(`Invalid discriminated union option at index "${e.options.indexOf(n)}"`);
		for (let e of r) if (t.has(e)) {
			if (e !== void 0) throw Error(`Duplicate discriminator value "${String(e)}"`);
			t.set(e, null);
		} else t.set(e, n);
	}
	return t;
}
var Jr = /*@__PURE__*/ O("$ZodDiscriminatedUnion", (e, t) => {
	t.inclusive = !1, Kr.init(e, t);
	let n = e._zod.parse;
	D(e, "propValues", (e) => {
		let t = {}, n = 0;
		for (let r of e.def.options) {
			let i = r._zod.propValues;
			if (!i || Object.keys(i).length === 0) throw Error(`Invalid discriminated union option at index "${e.def.options.indexOf(r)}"`);
			i[e.def.discriminator]?.has(void 0) && n++;
			for (let [e, n] of Object.entries(i)) {
				Object.prototype.hasOwnProperty.call(t, e) || v(t, e, /* @__PURE__ */ new Set());
				for (let r of n) t[e].add(r);
			}
		}
		return !e.def.unionFallback && n > 1 && t[e.def.discriminator]?.delete(void 0), t;
	}), t.options.forEach((e, n) => {
		let r = ge(e._zod.def);
		if (r && !Object.prototype.hasOwnProperty.call(r, t.discriminator)) throw Error(`Invalid discriminated union option at index "${n}"`);
	});
	let r = fe(() => qr(t));
	e._zod.parse = (i, a) => {
		let o = i.value;
		if (!we(o)) return i.issues.push({
			code: "invalid_type",
			expected: "object",
			input: o,
			inst: e
		}), i;
		let s = o?.[t.discriminator], c = r.value.get(s);
		return c && (s !== void 0 || a.direction !== "backward") ? c._zod.run(i, a) : t.unionFallback || a.direction === "backward" ? n(i, a) : (i.issues.push({
			code: "invalid_union",
			errors: [],
			note: "No matching discriminator",
			discriminator: t.discriminator,
			options: Array.from(r.value.keys()).filter((e) => r.value.get(e) !== null),
			input: o,
			path: [t.discriminator],
			inst: e
		}), i);
	};
}), Yr = /*@__PURE__*/ O("$ZodIntersection", (e, t) => {
	M.init(e, t), e._zod.parse = (e, n) => {
		let r = e.value, i = t.left._zod.run({
			value: r,
			issues: []
		}, n), a = t.right._zod.run({
			value: r,
			issues: []
		}, n);
		return i instanceof Promise || a instanceof Promise ? Promise.all([i, a]).then(([t, n]) => Zr(e, t, n)) : Zr(e, i, a);
	};
});
function Xr(e, t) {
	if (e === t || e instanceof Date && t instanceof Date && +e == +t) return {
		valid: !0,
		data: e
	};
	if (Ee(e) && Ee(t)) {
		let n = Object.keys(t), r = Object.keys(e).filter((e) => n.indexOf(e) !== -1), i = {
			...e,
			...t
		};
		Object.prototype.hasOwnProperty.call(i, "__proto__") && delete i.__proto__;
		for (let n of r) {
			if (n === "__proto__") continue;
			let r = Xr(e[n], t[n]);
			if (!r.valid) return {
				valid: !1,
				mergeErrorPath: [n, ...r.mergeErrorPath]
			};
			i[n] = r.data;
		}
		return {
			valid: !0,
			data: i
		};
	}
	if (Array.isArray(e) && Array.isArray(t)) {
		if (e.length !== t.length) return {
			valid: !1,
			mergeErrorPath: []
		};
		let n = [];
		for (let r = 0; r < e.length; r++) {
			let i = Xr(e[r], t[r]);
			if (!i.valid) return {
				valid: !1,
				mergeErrorPath: [r, ...i.mergeErrorPath]
			};
			n.push(i.data);
		}
		return {
			valid: !0,
			data: n
		};
	}
	return {
		valid: !1,
		mergeErrorPath: []
	};
}
function Zr(e, t, n) {
	let r = /* @__PURE__ */ new Map(), i, a = /* @__PURE__ */ new Map(), o = (e, t) => {
		let n;
		if (e.code === "unrecognized_keys" && !e.path?.length) i ??= e, n = e.keys;
		else if (e.code === "invalid_key" && e.origin === "record" && e.path?.length === 1) {
			let t = String(e.path[0]);
			a.has(t) || a.set(t, e), n = [t];
		} else return !1;
		for (let e of n) r.has(e) || r.set(e, {}), r.get(e)[t] = !0;
		return !0;
	};
	for (let n of t.issues) o(n, "l") || e.issues.push(n);
	for (let t of n.issues) o(t, "r") || e.issues.push(t);
	let s = [...r].filter(([, e]) => e.l && e.r).map(([e]) => e);
	if (s.length) {
		let t = i ? s.filter((e) => i.keys.includes(e)) : [];
		t.length && e.issues.push({
			...i,
			keys: t
		});
		for (let n of s) !t.includes(n) && a.has(n) && e.issues.push(a.get(n));
	}
	let c = Xr(t.value, n.value);
	if (!c.valid) {
		if (C(e)) return e;
		throw Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`);
	}
	return e.value = c.data, e;
}
var Qr = /*@__PURE__*/ O("$ZodTuple", (e, t) => {
	M.init(e, t);
	let n = t.items, r = k.memoizer;
	r?.attach(e), e._zod.parse = (i, a) => {
		let o = i.value;
		if (!Array.isArray(o)) return i.issues.push({
			input: o,
			inst: e,
			expected: "tuple",
			code: "invalid_type"
		}), i;
		i.value = r ? r.alloc(e, i, [], a) : [];
		let s = [], c = $r(n, "optin"), l = $r(n, "optout");
		if (!t.rest) {
			if (o.length < c) return i.issues.push({
				code: "too_small",
				minimum: c,
				inclusive: !0,
				input: o,
				inst: e,
				origin: "array"
			}), i;
			o.length > n.length && i.issues.push({
				code: "too_big",
				maximum: n.length,
				inclusive: !0,
				input: o,
				inst: e,
				origin: "array"
			});
		}
		let u = Array(n.length), d = t.rest ? a?.abortEarly : void 0, f = !1;
		for (let e = 0; e < n.length; e++) {
			let t = n[e]._zod.run({
				value: o[e],
				issues: []
			}, a);
			t instanceof Promise ? s.push(t.then((t) => {
				u[e] = t;
			})) : (u[e] = t, d && !f && t.issues.length && (f = C(t)));
		}
		if (t.rest && !f) {
			let e = n.length - 1, r = o.slice(n.length), c = i.issues.length;
			for (let n of r) {
				if (d && i.issues.length !== c) {
					if (C(i, c)) break;
					c = i.issues.length;
				}
				e++;
				let r = t.rest._zod.run({
					value: n,
					issues: []
				}, a);
				r instanceof Promise ? s.push(r.then((t) => ei(t, i, e))) : ei(r, i, e);
			}
		}
		return s.length ? Promise.all(s).then(() => ti(u, i, n, o, l)) : ti(u, i, n, o, l);
	};
});
function $r(e, t) {
	for (let n = e.length - 1; n >= 0; n--) if (!(t === "optin" ? e[n]._zod.optin !== void 0 : e[n]._zod.optout === "optional")) return n + 1;
	return 0;
}
function ei(e, t, n) {
	e.issues.length && t.issues.push(...w(n, e.issues)), t.value[n] = e.value;
}
function ti(e, t, n, r, i) {
	for (let a = 0; a < n.length; a++) {
		let o = e[a], s = a < r.length;
		if (!s && a >= i && n[a]._zod.optin === "optional") {
			t.value.length = a;
			break;
		}
		if (o.issues.length) {
			if (!s && a >= i) {
				t.value.length = a;
				break;
			}
			t.issues.push(...w(a, o.issues));
		}
		t.value[a] = o.value;
	}
	for (let e = t.value.length - 1; e >= r.length && n[e]._zod.optout === "optional" && t.value[e] === void 0; e--) t.value.length = e;
	return t;
}
var ni = /*@__PURE__*/ O("$ZodRecord", (e, t) => {
	M.init(e, t);
	let n = k.memoizer;
	n?.attach(e), e._zod.parse = (r, i) => {
		let a = r.value;
		if (!Ee(a)) return r.issues.push({
			expected: "record",
			code: "invalid_type",
			input: a,
			inst: e
		}), r;
		let o = [], s = t.keyType._zod.values;
		if (s && !t.partial) {
			r.value = n ? n.alloc(e, r, {}, i) : {};
			let c = /* @__PURE__ */ new Set();
			for (let n of s) if (typeof n == "string" || typeof n == "number" || typeof n == "symbol") {
				if (c.add(typeof n == "number" ? n.toString() : n), n === "__proto__") continue;
				let s = t.keyType._zod.run({
					value: n,
					issues: []
				}, i);
				if (s instanceof Promise) throw Error("Async schemas not supported in object keys currently");
				if (s.issues.length) {
					r.issues.push({
						code: "invalid_key",
						origin: "record",
						issues: s.issues.map((e) => T(e, i, A())),
						input: n,
						path: [n],
						inst: e
					});
					continue;
				}
				let l = s.value;
				if (l === "__proto__") continue;
				let u = t.valueType._zod.run({
					value: a[n],
					issues: []
				}, i);
				u instanceof Promise ? o.push(u.then((e) => {
					e.issues.length && r.issues.push(...w(n, e.issues)), r.value[l] = e.value;
				})) : (u.issues.length && r.issues.push(...w(n, u.issues)), r.value[l] = u.value);
			}
			let l;
			for (let e in a) if (!c.has(e)) {
				if (t.mode === "loose") {
					if (e === "__proto__") continue;
					r.value[e] = a[e];
				} else l ??= [], l.push(e);
			}
			l && l.length > 0 && r.issues.push({
				code: "unrecognized_keys",
				input: a,
				inst: e,
				keys: l,
				continue: !0
			});
		} else {
			r.value = n ? n.alloc(e, r, {}, i) : {};
			let c;
			for (let n of Reflect.ownKeys(a)) {
				if (n === "__proto__" || !Object.prototype.propertyIsEnumerable.call(a, n)) continue;
				let l = t.keyType._zod.run({
					value: n,
					issues: []
				}, i);
				if (l instanceof Promise) throw Error("Async schemas not supported in object keys currently");
				if (typeof n == "string" && yn.test(n) && l.issues.length) {
					let e = t.keyType._zod.run({
						value: Number(n),
						issues: []
					}, i);
					if (e instanceof Promise) throw Error("Async schemas not supported in object keys currently");
					e.issues.length === 0 && (l = e);
				}
				if (l.issues.length) {
					t.mode === "loose" ? r.value[n] = a[n] : s ? (c ??= [], c.push(n)) : r.issues.push({
						code: "invalid_key",
						origin: "record",
						issues: l.issues.map((e) => T(e, i, A())),
						input: n,
						path: [n],
						inst: e
					});
					continue;
				}
				let u = l.value;
				if (u === "__proto__") continue;
				let d = t.valueType._zod.run({
					value: a[n],
					issues: []
				}, i);
				d instanceof Promise ? o.push(d.then((e) => {
					e.issues.length && r.issues.push(...w(n, e.issues)), r.value[u] = e.value;
				})) : (d.issues.length && r.issues.push(...w(n, d.issues)), r.value[u] = d.value);
			}
			c && c.length > 0 && r.issues.push({
				code: "unrecognized_keys",
				input: a,
				inst: e,
				keys: c,
				continue: !0
			});
		}
		return o.length ? Promise.all(o).then(() => r) : r;
	};
}), ri = /*@__PURE__*/ O("$ZodEnum", (e, t) => {
	M.init(e, t);
	let n = ce(t.entries), r = new Set(n);
	e._zod.values = r, D(e, "pattern", (e) => {
		let t = ce(e.def.entries).filter((e) => Oe.has(typeof e));
		return RegExp(t.length ? `^(${t.map((e) => ke(e.toString())).join("|")})$` : "^[^\\s\\S]$");
	}), e._zod.parse = (t, i) => {
		let a = t.value;
		return r.has(a) || t.issues.push({
			code: "invalid_value",
			values: n,
			input: a,
			inst: e
		}), t;
	};
}), ii = /*@__PURE__*/ O("$ZodLiteral", (e, t) => {
	M.init(e, t);
	let n = new Set(t.values);
	e._zod.values = n, D(e, "pattern", (e) => {
		let t = e.def.values;
		return RegExp(t.length ? `^(${t.map((e) => typeof e == "string" ? ke(e) : e ? ke(e.toString()) : String(e)).join("|")})$` : "^[^\\s\\S]$");
	}), e._zod.parse = (r, i) => {
		let a = r.value;
		return n.has(a) || r.issues.push({
			code: "invalid_value",
			values: t.values,
			input: a,
			inst: e
		}), r;
	};
}), ai = /*@__PURE__*/ O("$ZodTransform", (e, t) => {
	M.init(e, t), e._zod.optin = "optional", k.memoizer?.guard(e), e._zod.parse = (n, r) => {
		if (r.direction === "backward") throw new mt(e.constructor.name);
		let i = t.transform(n.value, n);
		if (r.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((e) => (n.value = e, n));
		if (i instanceof Promise) throw new pt();
		return n.value = i, n;
	};
});
function oi(e, t) {
	return e.value = t.issues.length ? void 0 : t.value, e;
}
var si = /*@__PURE__*/ O("$ZodOptional", (e, t) => {
	M.init(e, t), D(e, "optin", (e) => e.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", D(e, "values", (e) => {
		let t = e.def.innerType._zod.values;
		return t ? /* @__PURE__ */ new Set([...t, void 0]) : void 0;
	}), D(e, "pattern", (e) => {
		let t = e.def.innerType._zod.pattern;
		return t ? RegExp(`^(${me(t.source)})?$`) : void 0;
	}), e._zod.parse = (e, n) => {
		if (e.value === void 0) {
			if (t.innerType._zod.optin !== "defaulted") return e;
			let r = t.innerType._zod.run({
				value: e.value,
				issues: []
			}, n);
			return r instanceof Promise ? r.then((t) => oi(e, t)) : oi(e, r);
		}
		return t.innerType._zod.run(e, n);
	};
}), ci = /*@__PURE__*/ O("$ZodExactOptional", (e, t) => {
	si.init(e, t), D(e, "values", (e) => e.def.innerType._zod.values), D(e, "pattern", (e) => e.def.innerType._zod.pattern), e._zod.parse = (e, n) => t.innerType._zod.run(e, n);
}), li = /*@__PURE__*/ O("$ZodNullable", (e, t) => {
	M.init(e, t), D(e, "optin", (e) => e.def.innerType._zod.optin), D(e, "optout", (e) => e.def.innerType._zod.optout), D(e, "pattern", (e) => {
		let t = e.def.innerType._zod.pattern;
		return t ? RegExp(`^(${me(t.source)}|null)$`) : void 0;
	}), D(e, "values", (e) => e.def.innerType._zod.values ? /* @__PURE__ */ new Set([...e.def.innerType._zod.values, null]) : void 0), e._zod.parse = (e, n) => e.value === null ? e : t.innerType._zod.run(e, n);
}), ui = /*@__PURE__*/ O("$ZodDefault", (e, t) => {
	M.init(e, t), e._zod.optin = "defaulted", D(e, "values", (e) => e.def.innerType._zod.values), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		if (e.value === void 0) return e.value = t.defaultValue, e;
		let r = t.innerType._zod.run(e, n);
		return r instanceof Promise ? r.then((e) => di(e, t)) : di(r, t);
	};
});
function di(e, t) {
	return e.value === void 0 && (e.value = t.defaultValue), e;
}
var fi = /*@__PURE__*/ O("$ZodPrefault", (e, t) => {
	M.init(e, t), e._zod.optin = "defaulted", D(e, "values", (e) => e.def.innerType._zod.values), e._zod.parse = (e, n) => (n.direction === "backward" || e.value === void 0 && (e.value = t.defaultValue), t.innerType._zod.run(e, n));
}), pi = /*@__PURE__*/ O("$ZodNonOptional", (e, t) => {
	M.init(e, t), D(e, "values", (e) => {
		let t = e.def.innerType._zod.values;
		return t ? new Set([...t].filter((e) => e !== void 0)) : void 0;
	}), e._zod.parse = (n, r) => {
		let i = t.innerType._zod.run(n, r);
		return i instanceof Promise ? i.then((t) => mi(t, e)) : mi(i, e);
	};
});
function mi(e, t) {
	return !e.issues.length && e.value === void 0 && e.issues.push({
		code: "invalid_type",
		expected: "nonoptional",
		input: e.value,
		inst: t
	}), e;
}
function hi(e, t, n, r) {
	return t.issues.length ? (e.value = n.catchValue({
		...t,
		value: e.value,
		error: { issues: t.issues.map((e) => T(e, r, A())) },
		input: e.value
	}), e) : (e.value = t.value, t.memo && (e.memo = !0), e);
}
var gi = /*@__PURE__*/ O("$ZodCatch", (e, t) => {
	M.init(e, t), D(e, "optin", (e) => e.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), D(e, "optout", (e) => e.def.innerType._zod.optout), D(e, "values", (e) => e.def.innerType._zod.values), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		let r = t.innerType._zod.run({
			value: e.value,
			issues: []
		}, n);
		return r instanceof Promise ? r.then((r) => hi(e, r, t, n)) : hi(e, r, t, n);
	};
}), _i = /*@__PURE__*/ O("$ZodPipe", (e, t) => {
	M.init(e, t), D(e, "values", (e) => e.def.in._zod.values), D(e, "optin", (e) => e.def.in._zod.optin), D(e, "optout", (e) => e.def.out._zod.optout), D(e, "propValues", (e) => e.def.in._zod.propValues), e._zod.parse = (e, n) => {
		if (n.direction === "backward") {
			let r = t.out._zod.run(e, n);
			return r instanceof Promise ? r.then((e) => vi(e, t.in, n)) : vi(r, t.in, n);
		}
		let r = t.in._zod.run(e, n);
		return r instanceof Promise ? r.then((e) => vi(e, t.out, n)) : vi(r, t.out, n);
	};
});
function vi(e, t, n) {
	return e.issues.some((e) => e.code !== "unrecognized_keys") ? (e.aborted = !0, e) : t._zod.run({
		value: e.value,
		issues: e.issues
	}, n);
}
var yi = /*@__PURE__*/ O("$ZodReadonly", (e, t) => {
	M.init(e, t), D(e, "propValues", (e) => e.def.innerType._zod.propValues), D(e, "values", (e) => e.def.innerType._zod.values), D(e, "optin", (e) => e.def.innerType?._zod?.optin), D(e, "optout", (e) => e.def.innerType?._zod?.optout), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		let r = t.innerType._zod.run(e, n);
		return r instanceof Promise ? r.then(bi) : bi(r);
	};
});
function bi(e) {
	return e.memo || (e.value = Object.freeze(e.value)), e;
}
var xi = /*@__PURE__*/ O("$ZodCustom", (e, t) => {
	j.init(e, t), M.init(e, t), e._zod.parse = (e, t) => e, e._zod.check = (n) => {
		let r = n.value, i = t.fn(r);
		if (i instanceof Promise) return i.then((t) => Si(t, n, r, e));
		Si(i, n, r, e);
	};
});
function Si(e, t, n, r) {
	if (!e) {
		let e = {
			code: "custom",
			input: n,
			inst: r,
			path: [...r._zod.def.path ?? []],
			continue: !r._zod.def.abort
		};
		r._zod.def.params && (e.params = r._zod.def.params), t.issues.push(Ze(e));
	}
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/memoizer.js
var Ci = class extends Error {
	constructor() {
		super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
	}
}, wi = "~memo", Ti = [];
function Ei(e) {
	return typeof e == "object" && !!e;
}
function Di(e) {
	return e.map((e) => e.path ? {
		...e,
		path: e.path.slice()
	} : { ...e });
}
var Oi = /*@__PURE__*/ new WeakMap(), ki = 0, Ai = 1, ji = 2;
function Mi(e, t, n) {
	let r = Oi.get(e);
	if (r !== void 0) return r ? ji : ki;
	if (t.has(e)) return ji;
	t.add(e);
	let i = ki, a = (e) => {
		if (i !== ji && e?._zod) {
			let r = Mi(e, t, n);
			r > i && (i = r);
		}
	}, o = (e, r) => {
		let i = ki;
		for (let a of Reflect.ownKeys(e)) {
			let o = Object.getOwnPropertyDescriptor(e, a);
			if (r && !o.enumerable) continue;
			let s = o.get ? Ai : o.value?._zod ? Mi(o.value, t, n) : ki;
			s > i && (i = s);
		}
		return i;
	}, s = (e) => {
		e > i && (i = e);
	}, c = e._zod.def;
	switch (c.type) {
		case "object": {
			let e = ge(c);
			s(e ? o(e, !0) : Ai), a(c.catchall);
			break;
		}
		case "array":
			a(c.element);
			break;
		case "tuple":
			for (let e of c.items) a(e);
			a(c.rest);
			break;
		case "record":
		case "map":
			a(c.keyType), a(c.valueType);
			break;
		case "set":
			a(c.valueType);
			break;
		case "union":
			for (let e of c.options) a(e);
			break;
		case "intersection":
			a(c.left), a(c.right);
			break;
		case "optional":
		case "nullable":
		case "default":
		case "prefault":
		case "catch":
		case "readonly":
		case "nonoptional":
		case "promise":
		case "success":
			a(c.innerType);
			break;
		case "pipe":
			a(c.in), a(c.out);
			break;
		case "function":
			a(c.input), a(c.output);
			break;
		case "lazy": {
			let r = c._cachedInner ?? (n ? e._zod.innerType : void 0);
			s(r ? Mi(r, t, !1) : Ai);
			break;
		}
		case "template_literal":
		case "string":
		case "number":
		case "int":
		case "boolean":
		case "bigint":
		case "symbol":
		case "undefined":
		case "null":
		case "void":
		case "never":
		case "any":
		case "unknown":
		case "date":
		case "nan":
		case "enum":
		case "literal":
		case "file":
		case "transform":
		case "custom": break;
		default: for (let e in c) {
			let t = Object.getOwnPropertyDescriptor(c, e);
			if (!t || t.get) continue;
			let n = t.value;
			if (n && typeof n == "object") {
				if (n._zod) a(n);
				else if (Array.isArray(n)) for (let e of n) a(e);
			}
		}
	}
	return t.delete(e), Ni(e, i);
}
function Ni(e, t) {
	return t !== Ai && Oi.set(e, t === ji), t;
}
function Pi(e, t) {
	let n = e.buckets.get(t);
	return n || (n = /* @__PURE__ */ new WeakMap(), e.buckets.set(t, n)), n;
}
var Fi, Ii = [], Li = {
	alloc(e, t, n) {
		let r = Fi;
		if (!r) return n;
		Fi = void 0;
		let i = {
			value: n,
			issues: null
		};
		return r.set(t.value, i), Ii.push(i), n;
	},
	guard(e) {
		var t;
		(t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
			let t = e._zod.parse, n = (e, n) => {
				if (n.direction !== "backward" && zi(n, e.value)) throw new Ci();
				return t(e, n);
			};
			e._zod.parse = n, e._zod.run === t && (e._zod.run = n);
		});
	},
	attach(e) {
		var t;
		let n, r = !1, i, a;
		(t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
			let t = e._zod.parse, o = (s, c) => {
				if (n === void 0) {
					let i = Mi(e, /* @__PURE__ */ new Set(), !1);
					if (i === ki) return e._zod.parse = t, e._zod.run === o && (e._zod.run = t), t(s, c);
					i === ji || r ? n = !0 : r = !0;
				}
				let l = s.value;
				if (!Ei(l)) return t(s, c);
				let u = c[wi];
				u || (u = {
					buckets: /* @__PURE__ */ new WeakMap(),
					backEdges: void 0
				}, c[wi] = u);
				let d;
				i === c ? d = a : (d = Pi(u, e), i = c, a = d);
				let f = d.get(l);
				if (f) return s.value = f.value, f.issues ? f.issues.length && s.issues.push(...Di(f.issues)) : (s.memo = !0, u.backEdges ?? (u.backEdges = /* @__PURE__ */ new WeakSet()), u.backEdges.add(f.value)), s;
				Fi = d;
				let p = Ii.length, m = t(s, c);
				Fi = void 0;
				let h = Ii.length > p ? Ii.pop() : void 0;
				return m instanceof Promise ? m.then((e) => (h && (h.issues = e.issues.length ? Di(e.issues) : Ti), e)) : (h && (h.issues = m.issues.length ? Di(m.issues) : Ti), m);
			};
			e._zod.parse = o, e._zod.run === t && (e._zod.run = o);
		});
	}
};
function Ri() {
	return Li;
}
function zi(e, t) {
	let n = e[wi]?.backEdges;
	return n !== void 0 && Ei(t) && n.has(t);
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/locales/en.js
var Bi = () => {
	let e = {
		string: {
			unit: "characters",
			verb: "to have"
		},
		file: {
			unit: "bytes",
			verb: "to have"
		},
		array: {
			unit: "items",
			verb: "to have"
		},
		set: {
			unit: "items",
			verb: "to have"
		},
		map: {
			unit: "entries",
			verb: "to have"
		}
	};
	function t(t) {
		return e[t] ?? null;
	}
	let n = {
		regex: "input",
		email: "email address",
		url: "URL",
		emoji: "emoji",
		uuid: "UUID",
		uuidv4: "UUIDv4",
		uuidv6: "UUIDv6",
		nanoid: "nanoid",
		guid: "GUID",
		cuid: "cuid",
		cuid2: "cuid2",
		ulid: "ULID",
		xid: "XID",
		ksuid: "KSUID",
		datetime: "ISO datetime",
		date: "ISO date",
		time: "ISO time",
		duration: "ISO duration",
		ipv4: "IPv4 address",
		ipv6: "IPv6 address",
		mac: "MAC address",
		cidrv4: "IPv4 range",
		cidrv6: "IPv6 range",
		base64: "base64-encoded string",
		base64url: "base64url-encoded string",
		json_string: "JSON string",
		e164: "E.164 number",
		currency_code: "currency code",
		credit_card: "credit card number",
		iban: "IBAN",
		jwt: "JWT",
		template_literal: "input"
	}, r = { nan: "NaN" };
	function i(e, t) {
		return e === "number" && typeof t == "number" && !Number.isFinite(t) ? String(t) : r[e] ?? e;
	}
	return (e) => {
		switch (e.code) {
			case "invalid_type": return `Invalid input: expected ${i(e.expected)}, received ${i(Xe(e.input), e.input)}`;
			case "invalid_value": return e.values.length === 1 ? `Invalid input: expected ${Ae(e.values[0])}` : `Invalid option: expected one of ${le(e.values, "|")}`;
			case "too_big": {
				let n = e.exact ? "exactly " : e.inclusive ? "<=" : "<", r = t(e.origin);
				return r ? `Too big: expected ${e.origin ?? "value"} to have ${n}${e.maximum.toString()} ${r.unit ?? "elements"}` : `Too big: expected ${e.origin ?? "value"} to be ${n}${e.maximum.toString()}`;
			}
			case "too_small": {
				let n = e.exact ? "exactly " : e.inclusive ? ">=" : ">", r = t(e.origin);
				return r ? `Too small: expected ${e.origin} to have ${n}${e.minimum.toString()} ${r.unit}` : `Too small: expected ${e.origin} to be ${n}${e.minimum.toString()}`;
			}
			case "invalid_format": {
				let t = e;
				return t.format === "starts_with" ? `Invalid string: must start with "${t.prefix}"` : t.format === "ends_with" ? `Invalid string: must end with "${t.suffix}"` : t.format === "includes" ? `Invalid string: must include "${t.includes}"` : t.format === "regex" ? `Invalid string: must match pattern ${t.pattern}` : `Invalid ${n[t.format] ?? e.format}`;
			}
			case "not_multiple_of": return `Invalid number: must be a multiple of ${e.divisor}`;
			case "unrecognized_keys": return `Unrecognized key${e.keys.length > 1 ? "s" : ""}: ${le(e.keys, ", ")}`;
			case "invalid_key": return `Invalid key in ${e.origin}`;
			case "invalid_union": return e.options && Array.isArray(e.options) && e.options.length > 0 ? `Invalid discriminator value. Expected ${e.options.map((e) => `'${e}'`).join(" | ")}` : e.inclusive === !1 ? "Invalid input: more than one option matched" : "Invalid input";
			case "invalid_element": return `Invalid value in ${e.origin}`;
			default: return "Invalid input";
		}
	};
};
function Vi() {
	return { localeError: Bi() };
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/registries.js
var Hi, Ui = class {
	constructor() {
		this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map();
	}
	add(e, ...t) {
		let n = t[0];
		return this._map.set(e, n), n && typeof n == "object" && "id" in n && this._idmap.set(n.id, e), this;
	}
	clear() {
		return this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map(), this;
	}
	remove(e) {
		let t = this._map.get(e);
		return t && typeof t == "object" && "id" in t && this._idmap.delete(t.id), this._map.delete(e), this;
	}
	get(e) {
		let t = e._zod.parent;
		if (t) {
			let n = { ...this.get(t) ?? {} };
			delete n.id;
			let r = {
				...n,
				...this._map.get(e)
			};
			return Object.keys(r).length ? r : void 0;
		}
		return this._map.get(e);
	}
	has(e) {
		return this._map.has(e);
	}
};
function Wi() {
	return new Ui();
}
(Hi = globalThis).__zod_globalRegistry ?? (Hi.__zod_globalRegistry = Wi());
var Gi = globalThis.__zod_globalRegistry;
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/api.js
function Ki(e) {
	return e.checks &&= [...e.checks], e;
}
// @__NO_SIDE_EFFECTS__
function qi(e, t) {
	return new e(Ki({
		type: "string",
		...S(t)
	}));
}
// @__NO_SIDE_EFFECTS__
function Ji(e, t) {
	return new e({
		type: "string",
		format: "email",
		check: "string_format",
		abort: !1,
		...S(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Yi(e, t) {
	return new e({
		type: "string",
		format: "guid",
		check: "string_format",
		abort: !1,
		...S(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Xi(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		...S(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Zi(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		version: "v4",
		...S(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Qi(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		version: "v6",
		...S(t)
	});
}
// @__NO_SIDE_EFFECTS__
function $i(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		version: "v7",
		...S(t)
	});
}
// @__NO_SIDE_EFFECTS__
function ea(e, t) {
	return new e({
		type: "string",
		format: "url",
		check: "string_format",
		abort: !1,
		...S(t)
	});
}
// @__NO_SIDE_EFFECTS__
function ta(e, t) {
	return new e({
		type: "string",
		format: "emoji",
		check: "string_format",
		abort: !1,
		...S(t)
	});
}
// @__NO_SIDE_EFFECTS__
function na(e, t) {
	return new e({
		type: "string",
		format: "nanoid",
		check: "string_format",
		abort: !1,
		...S(t)
	});
}
// @__NO_SIDE_EFFECTS__
function ra(e, t) {
	return new e({
		type: "string",
		format: "cuid",
		check: "string_format",
		abort: !1,
		...S(t)
	});
}
// @__NO_SIDE_EFFECTS__
function ia(e, t) {
	return new e({
		type: "string",
		format: "cuid2",
		check: "string_format",
		abort: !1,
		...S(t)
	});
}
// @__NO_SIDE_EFFECTS__
function aa(e, t) {
	return new e({
		type: "string",
		format: "ulid",
		check: "string_format",
		abort: !1,
		...S(t)
	});
}
// @__NO_SIDE_EFFECTS__
function oa(e, t) {
	return new e({
		type: "string",
		format: "xid",
		check: "string_format",
		abort: !1,
		...S(t)
	});
}
// @__NO_SIDE_EFFECTS__
function sa(e, t) {
	return new e({
		type: "string",
		format: "ksuid",
		check: "string_format",
		abort: !1,
		...S(t)
	});
}
// @__NO_SIDE_EFFECTS__
function ca(e, t) {
	return new e({
		type: "string",
		format: "ipv4",
		check: "string_format",
		abort: !1,
		...S(t)
	});
}
// @__NO_SIDE_EFFECTS__
function la(e, t) {
	return new e({
		type: "string",
		format: "ipv6",
		check: "string_format",
		abort: !1,
		...S(t)
	});
}
// @__NO_SIDE_EFFECTS__
function ua(e, t) {
	return new e({
		type: "string",
		format: "cidrv4",
		check: "string_format",
		abort: !1,
		...S(t)
	});
}
// @__NO_SIDE_EFFECTS__
function da(e, t) {
	return new e({
		type: "string",
		format: "cidrv6",
		check: "string_format",
		abort: !1,
		...S(t)
	});
}
// @__NO_SIDE_EFFECTS__
function fa(e, t) {
	return new e({
		type: "string",
		format: "base64",
		check: "string_format",
		abort: !1,
		...S(t)
	});
}
// @__NO_SIDE_EFFECTS__
function pa(e, t) {
	return new e({
		type: "string",
		format: "base64url",
		check: "string_format",
		abort: !1,
		...S(t)
	});
}
// @__NO_SIDE_EFFECTS__
function ma(e, t) {
	return new e({
		type: "string",
		format: "e164",
		check: "string_format",
		abort: !1,
		...S(t)
	});
}
// @__NO_SIDE_EFFECTS__
function ha(e, t) {
	return new e({
		type: "string",
		format: "jwt",
		check: "string_format",
		abort: !1,
		...S(t)
	});
}
// @__NO_SIDE_EFFECTS__
function ga(e, t) {
	return new e({
		type: "string",
		format: "datetime",
		check: "string_format",
		offset: !1,
		local: !1,
		precision: null,
		...S(t)
	});
}
// @__NO_SIDE_EFFECTS__
function _a(e, t) {
	return new e({
		type: "string",
		format: "date",
		check: "string_format",
		...S(t)
	});
}
// @__NO_SIDE_EFFECTS__
function va(e, t) {
	return new e({
		type: "string",
		format: "time",
		check: "string_format",
		precision: null,
		...S(t)
	});
}
// @__NO_SIDE_EFFECTS__
function ya(e, t) {
	return new e({
		type: "string",
		format: "duration",
		check: "string_format",
		...S(t)
	});
}
// @__NO_SIDE_EFFECTS__
function ba(e, t) {
	return new e(Ki({
		type: "number",
		checks: [],
		...S(t)
	}));
}
// @__NO_SIDE_EFFECTS__
function xa(e, t) {
	return new e({
		type: "number",
		check: "number_format",
		abort: !1,
		format: "safeint",
		...S(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Sa(e, t) {
	return new e({
		type: "boolean",
		...S(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Ca(e) {
	return new e({ type: "unknown" });
}
// @__NO_SIDE_EFFECTS__
function wa(e, t) {
	return new e({
		type: "never",
		...S(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Ta(e, t) {
	return new Tn({
		check: "less_than",
		...S(t),
		value: e,
		inclusive: !1
	});
}
// @__NO_SIDE_EFFECTS__
function Ea(e, t) {
	return new Tn({
		check: "less_than",
		...S(t),
		value: e,
		inclusive: !0
	});
}
// @__NO_SIDE_EFFECTS__
function Da(e, t) {
	return new En({
		check: "greater_than",
		...S(t),
		value: e,
		inclusive: !1
	});
}
// @__NO_SIDE_EFFECTS__
function Oa(e, t) {
	return new En({
		check: "greater_than",
		...S(t),
		value: e,
		inclusive: !0
	});
}
// @__NO_SIDE_EFFECTS__
function ka(e, t) {
	return new Dn({
		check: "multiple_of",
		...S(t),
		value: e
	});
}
// @__NO_SIDE_EFFECTS__
function Aa(e, t) {
	return new kn({
		check: "max_length",
		...S(t),
		maximum: e
	});
}
// @__NO_SIDE_EFFECTS__
function ja(e, t) {
	return new An({
		check: "min_length",
		...S(t),
		minimum: e
	});
}
// @__NO_SIDE_EFFECTS__
function Ma(e, t) {
	return new jn({
		check: "length_equals",
		...S(t),
		length: e
	});
}
// @__NO_SIDE_EFFECTS__
function Na(e, t) {
	return new Nn({
		check: "string_format",
		format: "regex",
		...S(t),
		pattern: e
	});
}
// @__NO_SIDE_EFFECTS__
function Pa(e) {
	return new Pn({
		check: "string_format",
		format: "lowercase",
		...S(e)
	});
}
// @__NO_SIDE_EFFECTS__
function Fa(e) {
	return new Fn({
		check: "string_format",
		format: "uppercase",
		...S(e)
	});
}
// @__NO_SIDE_EFFECTS__
function Ia(e, t) {
	return new In({
		check: "string_format",
		format: "includes",
		...S(t),
		includes: e
	});
}
// @__NO_SIDE_EFFECTS__
function La(e, t) {
	return new Ln({
		check: "string_format",
		format: "starts_with",
		...S(t),
		prefix: e
	});
}
// @__NO_SIDE_EFFECTS__
function Ra(e, t) {
	return new Rn({
		check: "string_format",
		format: "ends_with",
		...S(t),
		suffix: e
	});
}
// @__NO_SIDE_EFFECTS__
function za(e) {
	return new zn({
		check: "overwrite",
		tx: e
	});
}
// @__NO_SIDE_EFFECTS__
function Ba(e) {
	return /* @__PURE__ */ za((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function Va() {
	return /* @__PURE__ */ za((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function Ha() {
	return /* @__PURE__ */ za((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function Ua() {
	return /* @__PURE__ */ za((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function Wa() {
	return /* @__PURE__ */ za((e) => Se(e));
}
// @__NO_SIDE_EFFECTS__
function Ga(e, t, n) {
	return new e({
		type: "array",
		element: t,
		...S(n)
	});
}
// @__NO_SIDE_EFFECTS__
function Ka(e, t, n) {
	return new e({
		type: "custom",
		check: "custom",
		fn: t,
		...S(n)
	});
}
// @__NO_SIDE_EFFECTS__
function qa(e, t) {
	let n = /* @__PURE__ */ Ja((t) => (t.addIssue = (e) => {
		if (typeof e == "string") t.issues.push(Ze(e, t.value, n._zod.def));
		else {
			let r = e;
			r.fatal && (r.continue = !1), r.code ??= "custom", "input" in r || (r.input = t.value), r.inst ??= n, r.continue ??= !n._zod.def.abort, t.issues.push(Ze(r));
		}
	}, e(t.value, t)), t);
	return n;
}
// @__NO_SIDE_EFFECTS__
function Ja(e, t) {
	let n = new j({
		check: "custom",
		...S(t)
	});
	return n._zod.check = e, n;
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/to-json-schema.js
function Ya(e, ...t) {
	for (let n of t) for (let t of Reflect.ownKeys(n)) Object.prototype.propertyIsEnumerable.call(n, t) && v(e, t, n[t]);
	return e;
}
function Xa(e) {
	let t = e?.target ?? "draft-2020-12";
	return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
		processors: e.processors ?? {},
		metadataRegistry: e?.metadata ?? Gi,
		target: t,
		unrepresentable: e?.unrepresentable ?? "throw",
		override: e?.override ?? (() => {}),
		io: e?.io ?? "output",
		counter: 0,
		seen: /* @__PURE__ */ new Map(),
		sharedDefsExtractedFor: void 0,
		sharedEmitDoneFor: void 0,
		cycles: e?.cycles ?? "ref",
		reused: e?.reused ?? "inline",
		intersections: [],
		deferred: [],
		external: e?.external ?? void 0
	};
}
function P(e, t, n, r, i) {
	let a = typeof t.unrepresentable == "function" ? t.unrepresentable({
		zodSchema: e,
		path: r.path,
		message: i
	}) : t.unrepresentable;
	if (a === "any") return !1;
	if (a === void 0 || a === "throw") throw Error(i);
	return Object.assign(n, a), !0;
}
function F(e, t, n = {
	path: [],
	schemaPath: []
}) {
	var r;
	let i = e._zod.def, a = t.seen.get(e);
	if (a) return a.count++, n.schemaPath.includes(e) && (a.cycle = n.path), a.schema;
	let o = {
		schema: {},
		count: 1,
		cycle: void 0,
		path: n.path
	};
	t.seen.set(e, o), t.sharedDefsExtractedFor = void 0, t.sharedEmitDoneFor = void 0;
	let s = e._zod.toJSONSchema?.();
	if (s) o.schema = s;
	else {
		let r = {
			...n,
			schemaPath: [...n.schemaPath, e],
			path: n.path
		};
		if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, o.schema, r);
		else {
			let n = o.schema, a = t.processors[i.type];
			if (!a) throw Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);
			a(e, t, n, r);
		}
		let a = e._zod.parent;
		a && (o.ref ||= a, F(a, t, r), t.seen.get(a).isParent = !0);
	}
	let c = t.metadataRegistry.get(e);
	return c && Ya(o.schema, c), t.io === "input" && I(e) && (delete o.schema.examples, delete o.schema.default), t.io === "input" && "_prefault" in o.schema && ((r = o.schema).default ?? (r.default = o.schema._prefault)), delete o.schema._prefault, t.seen.get(e).schema;
}
function Za(e) {
	return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function Qa(e, t) {
	let n = e.seen.get(t);
	if (!n) throw Error("Unprocessed schema. This is a bug in Zod.");
	if (e.external && e.sharedDefsExtractedFor === e.external) return;
	let r = /* @__PURE__ */ new Map();
	for (let t of e.seen.entries()) {
		let n = e.metadataRegistry.get(t[0])?.id;
		if (n) {
			let e = r.get(n);
			if (e && e !== t[0]) throw Error(`Duplicate schema id "${n}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
			r.set(n, t[0]);
		}
	}
	let i = (t) => {
		let r = e.target === "draft-2020-12" ? "$defs" : "definitions";
		if (e.external) {
			let n = e.external.registry.get(t[0])?.id, i = e.external.uri ?? ((e) => e);
			if (n) return { ref: i(n) };
			let a = t[1].defId ?? t[1].schema.id ?? `schema${e.counter++}`;
			return t[1].defId = a, {
				defId: a,
				ref: `${i("__shared")}#/${r}/${Za(a)}`
			};
		}
		let i = `#/${r}/`;
		if (t[1] === n && !t[1].schema.id) return { ref: "#" };
		let a = t[1].schema.id ?? `__schema${e.counter++}`;
		return {
			defId: a,
			ref: i + Za(a)
		};
	}, a = (e) => {
		if (e[1].schema.$ref) return;
		let t = e[1], { ref: n, defId: r } = i(e);
		t.def = { ...t.schema }, r && (t.defId = r);
		let a = t.schema;
		for (let e in a) delete a[e];
		a.$ref = n;
	};
	if (e.cycles === "throw") for (let t of e.seen.entries()) {
		let e = t[1];
		if (e.cycle) throw Error(`Cycle detected: #/${e.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
	}
	for (let n of e.seen.entries()) {
		let r = n[1];
		if (t === n[0]) a(n);
		else {
			if (e.external) {
				let r = e.external.registry.get(n[0])?.id;
				if (t !== n[0] && r) {
					a(n);
					continue;
				}
			}
			(e.metadataRegistry.get(n[0])?.id || r.cycle || r.count > 1 && e.reused === "ref") && a(n);
		}
	}
	e.external && (e.sharedDefsExtractedFor = e.external);
}
function $a(e) {
	let t = e.anyOf;
	if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
	let n = [];
	for (let e of t) {
		if (!e || typeof e != "object") return;
		$a(e);
		let t = Object.keys(e);
		if (t.length !== 1 || t[0] !== "type") return;
		let r = e.type;
		for (let e of Array.isArray(r) ? r : [r]) {
			if (typeof e != "string") return;
			n.includes(e) || n.push(e);
		}
	}
	delete e.anyOf, e.type = n.length === 1 ? n[0] : n;
}
var eo = /* @__PURE__ */ new Set([
	"type",
	"properties",
	"required",
	"additionalProperties"
]), to = ["oneOf", "anyOf"];
function no(e) {
	let t = e.additionalProperties;
	return t === void 0 || t === !1 || typeof t != "object" || !t ? null : Object.keys(t).length ? t : null;
}
function ro(e) {
	let t = [];
	for (let n of e) {
		if (typeof n != "object" || n.type !== "object") return null;
		for (let e in n) if (!eo.has(e)) return null;
		t.push(n);
	}
	let n = {}, r = /* @__PURE__ */ new Set();
	for (let e of t) {
		for (let r in e.properties) {
			if (Object.prototype.hasOwnProperty.call(n, r)) continue;
			let e = [];
			for (let n of t) {
				let t = n.properties?.[r] ?? no(n);
				t != null && (e.some((e) => JSON.stringify(e) === JSON.stringify(t)) || e.push(t));
			}
			v(n, r, e.length === 1 ? e[0] : ro(e) ?? { allOf: e });
		}
		for (let t of e.required ?? []) r.add(t);
	}
	let i = {
		type: "object",
		properties: n
	};
	if (r.size && (i.required = [...r]), t.every((e) => e.additionalProperties === !1)) i.additionalProperties = !1;
	else {
		let e = [];
		for (let n of t) {
			let t = no(n);
			t && !e.some((e) => JSON.stringify(e) === JSON.stringify(t)) && e.push(t);
		}
		e.length === 1 ? i.additionalProperties = e[0] : e.length > 1 && (i.additionalProperties = { allOf: e });
	}
	return i;
}
function io(e) {
	let t = e.allOf;
	if (!Array.isArray(t) || t.length < 2) return;
	for (let t of eo) if (t in e) return;
	let n = t.filter((e) => to.some((t) => Array.isArray(e[t]))), r = null;
	if (!n.length) r = ro(t);
	else {
		let e = n[0], i = to.find((t) => Array.isArray(e[t]));
		if (Object.keys(e).length !== 1) return;
		let a = t.filter((t) => t !== e), o = e[i].map((e) => ro([...a, e]));
		if (o.some((e) => !e)) return;
		r = { [i]: o };
	}
	r && (delete e.allOf, Ya(e, r));
}
function ao(e, t) {
	let n = e.seen.get(t);
	if (!n) throw Error("Unprocessed schema. This is a bug in Zod.");
	let r = (t) => {
		let n = e.seen.get(t);
		if (n.ref === null) return;
		let i = n.def ?? n.schema, a = { ...i }, o = n.ref;
		if (n.ref = null, o) {
			r(o);
			let n = e.seen.get(o), s = n.schema;
			if (s.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (i.allOf = i.allOf ?? [], i.allOf.push(s)) : Ya(i, s), Ya(i, a), t._zod.parent === o) for (let e in i) e !== "$ref" && e !== "allOf" && (e in a || delete i[e]);
			if (s.$ref && n.def) for (let e in i) e !== "$ref" && e !== "allOf" && e in n.def && JSON.stringify(i[e]) === JSON.stringify(n.def[e]) && delete i[e];
		}
		let s = t._zod.parent;
		if (s && s !== o) {
			r(s);
			let t = e.seen.get(s);
			if (t?.schema.$ref && (i.$ref = t.schema.$ref, t.def)) for (let e in i) e !== "$ref" && e !== "allOf" && e in t.def && JSON.stringify(i[e]) === JSON.stringify(t.def[e]) && delete i[e];
		}
		e.override({
			zodSchema: t,
			jsonSchema: i,
			path: n.path ?? []
		});
	};
	if (!e.external || e.sharedEmitDoneFor !== e.external) {
		for (let t of [...e.seen.entries()].reverse()) r(t[0]);
		if (e.target !== "openapi-3.0") for (let t of e.seen.entries()) $a(t[1].def ?? t[1].schema);
		for (let t of e.deferred) t();
		if (e.intersections.length) {
			let t = /* @__PURE__ */ new Map();
			for (let n of e.seen.values()) for (let e of [n.schema, n.def]) {
				let n = e?.allOf;
				if (!Array.isArray(n)) continue;
				let r = t.get(n);
				r ? r.push(e) : t.set(n, [e]);
			}
			for (let n of e.intersections) for (let e of t.get(n) ?? []) io(e);
		}
	}
	let i = {};
	if (e.target === "draft-2020-12" ? i.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? i.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? i.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
		let n = e.external.registry.get(t)?.id;
		if (!n) throw Error("Schema is missing an `id` property");
		i.$id = e.external.uri(n);
	}
	Ya(i, n.defId ? n.schema : n.def ?? n.schema);
	let a = e.metadataRegistry.get(t)?.id;
	a !== void 0 && i.id === a && delete i.id;
	let o = e.external?.defs ?? {};
	if (!e.external || e.sharedEmitDoneFor !== e.external) for (let t of e.seen.entries()) {
		let e = t[1];
		e.def && e.defId && (e.def.id === e.defId && delete e.def.id, v(o, e.defId, e.def));
	}
	e.external && (e.sharedEmitDoneFor = e.external), e.external || Object.keys(o).length > 0 && (e.target === "draft-2020-12" ? i.$defs = o : i.definitions = o);
	try {
		let n = JSON.parse(JSON.stringify(i));
		return Object.defineProperty(n, "~standard", {
			value: {
				...t["~standard"],
				jsonSchema: {
					input: so(t, "input", e.processors),
					output: so(t, "output", e.processors)
				}
			},
			enumerable: !1,
			writable: !1
		}), n;
	} catch {
		throw Error("Error converting schema to JSON.");
	}
}
function I(e, t) {
	let n = t ?? { seen: /* @__PURE__ */ new Set() };
	if (n.seen.has(e)) return !1;
	n.seen.add(e);
	let r = e._zod.def;
	if (r.type === "transform") return !0;
	if (r.type === "array") return I(r.element, n);
	if (r.type === "set") return I(r.valueType, n);
	if (r.type === "lazy") return I(r.getter(), n);
	if (r.type === "promise" || r.type === "optional" || r.type === "nonoptional" || r.type === "nullable" || r.type === "readonly" || r.type === "default" || r.type === "prefault" || r.type === "catch") return I(r.innerType, n);
	if (r.type === "intersection") return I(r.left, n) || I(r.right, n);
	if (r.type === "record" || r.type === "map") return I(r.keyType, n) || I(r.valueType, n);
	if (r.type === "pipe") return e._zod.traits.has("$ZodCodec") ? !0 : I(r.in, n) || I(r.out, n);
	if (r.type === "object") {
		for (let e in r.shape) if (I(r.shape[e], n)) return !0;
		return !1;
	}
	if (r.type === "union") {
		for (let e of r.options) if (I(e, n)) return !0;
		return !1;
	}
	if (r.type === "tuple") {
		for (let e of r.items) if (I(e, n)) return !0;
		return !!(r.rest && I(r.rest, n));
	}
	return !1;
}
var oo = (e, t = {}) => (n) => {
	let r = Xa({
		...n,
		processors: t
	});
	return F(e, r), Qa(r, e), ao(r, e);
}, so = (e, t, n = {}) => (r) => {
	let { libraryOptions: i, target: a } = r ?? {}, o = Xa({
		...i ?? {},
		target: a,
		io: t,
		processors: n
	});
	return F(e, o), Qa(o, e), ao(o, e);
}, co = (e, t, n) => {
	(e[t] === void 0 || n > e[t]) && (e[t] = n);
}, lo = (e, t, n) => {
	(e[t] === void 0 || n < e[t]) && (e[t] = n);
}, uo = (e, t) => {
	co(e, "minimum", t), lo(e, "maximum", t);
}, fo = (e, t) => {
	e.multipleOf ??= [], e.multipleOf.includes(t) || e.multipleOf.push(t);
}, po = (e, t) => {
	e.patterns ??= /* @__PURE__ */ new Set(), e.patterns.add(t);
}, mo = (e, t) => {
	e.mime = e.mime ? e.mime.filter((e) => t.includes(e)) : [...t];
}, ho = (e, t) => {
	e.format = t, t.includes("int") && (e.isInt = !0);
}, go = (e, t) => co(e, "minimum", t.minimum), _o = (e, t) => lo(e, "maximum", t.maximum), vo = (e) => (t, n) => {
	ho(t, n.format);
	let [r, i] = e[n.format];
	co(t, "minimum", r), lo(t, "maximum", i);
}, yo = {
	greater_than: (e, t) => co(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
	less_than: (e, t) => lo(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
	multiple_of: (e, t) => fo(e, t.value),
	number_format: vo(Me),
	bigint_format: vo(Ne),
	min_length: go,
	max_length: _o,
	length_equals: (e, t) => uo(e, t.length),
	min_size: go,
	max_size: _o,
	size_equals: (e, t) => uo(e, t.size),
	string_format: (e, t) => {
		ho(e, t.format), t.pattern && po(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0);
	},
	mime_type: (e, t) => mo(e, t.mime)
};
function L(e) {
	let t = {}, n = e._zod.def, r = e._zod.traits.has("$ZodCheck") ? [e, ...n.checks ?? []] : n.checks ?? [];
	for (let e of r) yo[e._zod.def.check]?.(t, e._zod.def);
	let i = e._zod.bag;
	i.minimum !== void 0 && co(t, "minimum", i.minimum), i.exclusiveMinimum !== void 0 && co(t, "exclusiveMinimum", i.exclusiveMinimum), i.maximum !== void 0 && lo(t, "maximum", i.maximum), i.exclusiveMaximum !== void 0 && lo(t, "exclusiveMaximum", i.exclusiveMaximum), i.multipleOf !== void 0 && fo(t, i.multipleOf), i.format !== void 0 && (t.format ??= i.format, i.format.includes("int") && (t.isInt = !0)), i.mime && mo(t, i.mime);
	for (let e of i.patterns ?? []) po(t, e);
	return t;
}
var bo = {
	guid: "uuid",
	url: "uri",
	datetime: "date-time",
	json_string: "json-string",
	regex: ""
}, xo = /* @__PURE__ */ new Map([[Sr, sn], [wr, cn]]), So = (e) => xo.get(e) ?? e, Co = (e, t, n, r) => {
	let i = n;
	i.type = "string";
	let { minimum: a, maximum: o, format: s, patterns: c, contentEncoding: l, laxFormat: u } = L(e);
	if (typeof a == "number" && (i.minLength = a), typeof o == "number" && (i.maxLength = o), s && (i.format = bo[s] ?? s, i.format === "" && delete i.format, (s === "time" || u) && delete i.format), l && (i.contentEncoding = l), c && c.size > 0) {
		let e = [...c].map(So);
		e.length === 1 ? i.pattern = e[0].source : e.length > 1 && (i.allOf = [...e.map((e) => ({
			...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
			pattern: e.source
		}))]);
	}
}, wo = (e, t, n, r) => {
	let i = n, { minimum: a, maximum: o, multipleOf: s, exclusiveMaximum: c, exclusiveMinimum: l, isInt: u } = L(e);
	i.type = u ? "integer" : "number";
	let d = typeof l == "number" && l >= (a ?? -1e400), f = typeof c == "number" && c <= (o ?? 1e400), p = t.target === "draft-04" || t.target === "openapi-3.0";
	if (d ? p ? (i.minimum = l, i.exclusiveMinimum = !0) : i.exclusiveMinimum = l : typeof a == "number" && (i.minimum = a), f ? p ? (i.maximum = c, i.exclusiveMaximum = !0) : i.exclusiveMaximum = c : typeof o == "number" && (i.maximum = o), s) {
		let n = /* @__PURE__ */ new Set();
		for (let a of s) Number.isFinite(a) && a !== 0 ? n.add(Math.abs(a)) : P(e, t, i, r, `A multipleOf divisor of ${a} cannot be represented in JSON Schema`);
		let [a, ...o] = n;
		a !== void 0 && (i.multipleOf = a), o.length && (i.allOf = [...i.allOf ?? [], ...o.map((e) => ({ multipleOf: e }))]);
	}
}, To = (e, t, n, r) => {
	n.type = "boolean";
}, Eo = (e, t, n, r) => {
	n.not = {};
}, Do = (e, t, n, r) => {
	let i = ce(e._zod.def.entries);
	i.length === 0 ? n.not = {} : (i.every((e) => typeof e == "number") && (n.type = "number"), i.every((e) => typeof e == "string") && (n.type = "string"), n.enum = i);
}, Oo = (e, t, n, r) => {
	let i = e._zod.def;
	if (i.values.length === 0) {
		n.not = {};
		return;
	}
	let a = [];
	for (let o of i.values) if (o === void 0) {
		if (P(e, t, n, r, "Literal `undefined` cannot be represented in JSON Schema")) return;
	} else if (typeof o == "bigint") {
		if (P(e, t, n, r, "BigInt literals cannot be represented in JSON Schema")) return;
		a.push(Number(o));
	} else a.push(o);
	if (a.length !== 0) {
		if (a.length === 1) {
			let e = a[0];
			n.type = e === null ? "null" : typeof e, t.target === "draft-04" || t.target === "openapi-3.0" ? n.enum = [e] : n.const = e;
		} else a.every((e) => typeof e == "number") && (n.type = "number"), a.every((e) => typeof e == "string") && (n.type = "string"), a.every((e) => typeof e == "boolean") && (n.type = "boolean"), a.every((e) => e === null) && (n.type = "null"), n.enum = a;
	}
}, ko = (e, t, n, r) => {
	P(e, t, n, r, "Custom types cannot be represented in JSON Schema");
}, Ao = (e, t, n, r) => {
	P(e, t, n, r, "Transforms cannot be represented in JSON Schema");
}, jo = (e, t, n, r) => {
	let i = n, a = e._zod.def, { minimum: o, maximum: s } = L(e);
	typeof o == "number" && (i.minItems = o), typeof s == "number" && (i.maxItems = s), i.type = "array", i.items = F(a.element, t, {
		...r,
		path: [...r.path, "items"]
	});
};
function Mo(e) {
	let t = e._zod.def;
	return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? Mo(t.out) : t.type === "catch" ? Mo(t.innerType) : e._zod.optin;
}
var No = (e, t, n, r) => {
	let i = n, a = e._zod.def, o = a.shape;
	if (Object.getOwnPropertySymbols(o).length && P(e, t, i, r, "Symbol keys cannot be represented in JSON Schema")) return;
	i.type = "object", i.properties = {};
	for (let e in o) v(i.properties, e, F(o[e], t, {
		...r,
		path: [
			...r.path,
			"properties",
			e
		]
	}));
	let s = [];
	for (let e of Object.keys(o)) {
		let n = a.shape[e];
		(t.io === "input" ? Mo(n) === void 0 : n._zod.optout === void 0) && s.push(e);
	}
	s.length > 0 && (i.required = s), a.catchall?._zod.def.type === "never" ? i.additionalProperties = !1 : a.catchall ? a.catchall && (i.additionalProperties = F(a.catchall, t, {
		...r,
		path: [...r.path, "additionalProperties"]
	})) : t.io === "output" && (i.additionalProperties = !1);
}, Po = (e, t, n, r) => {
	let i = e._zod.def, a = i.inclusive === !1, o = i.options.map((e, n) => F(e, t, {
		...r,
		path: [
			...r.path,
			a ? "oneOf" : "anyOf",
			n
		]
	}));
	a ? n.oneOf = o : n.anyOf = o;
}, Fo = (e, t, n, r) => {
	let i = e._zod.def, a = F(i.left, t, {
		...r,
		path: [
			...r.path,
			"allOf",
			0
		]
	}), o = F(i.right, t, {
		...r,
		path: [
			...r.path,
			"allOf",
			1
		]
	}), s = (e) => "allOf" in e && Object.keys(e).length === 1, c = [...s(a) ? a.allOf : [a], ...s(o) ? o.allOf : [o]];
	n.allOf = c, t.intersections.push(c);
}, Io = (e, t, n, r) => {
	let i = n, a = e._zod.def;
	i.type = "array";
	let o = t.target === "draft-2020-12" ? "prefixItems" : "items", s = t.target === "draft-2020-12" || t.target === "openapi-3.0" ? "items" : "additionalItems", c = a.items.map((e, n) => F(e, t, {
		...r,
		path: [
			...r.path,
			o,
			n
		]
	})), l = a.rest ? F(a.rest, t, {
		...r,
		path: [
			...r.path,
			s,
			...t.target === "openapi-3.0" ? [a.items.length] : []
		]
	}) : null, u = a.items.length;
	for (; u > 0;) {
		let e = a.items[u - 1];
		if (!(t.io === "input" ? Mo(e) !== void 0 : e._zod.optout === "optional")) break;
		u--;
	}
	let d = a.items.length, f = !a.rest;
	t.target === "draft-2020-12" ? (i.prefixItems = c, f ? i.items = !1 : l && (i.items = l), u > 0 && (i.minItems = u), f && (i.maxItems = d)) : t.target === "openapi-3.0" ? (i.items = { anyOf: c }, l && i.items.anyOf.push(l), u > 0 && (i.minItems = u), f && (i.maxItems = d)) : (i.items = c, f ? i.additionalItems = !1 : l && (i.additionalItems = l), u > 0 && (i.minItems = u), f && (i.maxItems = d));
	let { minimum: p, maximum: m } = L(e);
	typeof p == "number" && (i.minItems = p), typeof m == "number" && (i.maxItems = m);
};
function Lo(e, t, n) {
	if (t.$ref) {
		if (n.has(t)) return t;
		n.add(t);
		let r = e.get(t)?.def;
		if (!r) return t;
		let i = Lo(e, r, n);
		return i === r ? t : i;
	}
	for (let r of ["anyOf", "oneOf"]) {
		let i = t[r];
		if (!Array.isArray(i)) continue;
		let a = i.map((t) => Lo(e, t, n));
		a.some((e, t) => e !== i[t]) && (t = {
			...t,
			[r]: a
		});
	}
	let r = Array.isArray(t.type) ? t.type : [t.type], i = !r.includes("string") && r.some((e) => e === "number" || e === "integer"), a = t.enum ?? (t.const === void 0 ? void 0 : [t.const]);
	if (!i && !a?.some((e) => typeof e == "number")) return t;
	let { minimum: o, maximum: s, exclusiveMinimum: c, exclusiveMaximum: l, multipleOf: u, format: d, id: f, ...p } = t;
	return p.enum ? p.enum = p.enum.map((e) => typeof e == "number" ? String(e) : e) : typeof p.const == "number" && (p.const = String(p.const)), i && (p.type = "string", a || (p.pattern = (r.includes("number") ? yn : vn).source)), p;
}
var Ro = /* @__PURE__ */ new WeakMap();
function zo(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.seen.values()) n.def && !t.has(n.schema) && t.set(n.schema, n);
	let n = /* @__PURE__ */ new Map();
	for (let r of Ro.get(e) ?? []) {
		let i = e.seen.get(r), a = (i?.def ?? i?.schema)?.propertyNames;
		if (!a || a === !0 || n.has(a)) continue;
		let o = Lo(t, a, /* @__PURE__ */ new Set());
		o !== a && n.set(a, o);
	}
	if (n.size) for (let t of e.seen.values()) for (let e of [t.schema, t.def]) {
		let t = e && n.get(e.propertyNames);
		t && (e.propertyNames = t);
	}
}
var Bo = (e, t, n, r) => {
	let i = n, a = e._zod.def;
	i.type = "object";
	let o = a.keyType, s = L(o).patterns;
	if (a.mode === "loose" && s && s.size > 0) {
		let e = F(a.valueType, t, {
			...r,
			path: [
				...r.path,
				"patternProperties",
				"*"
			]
		});
		i.patternProperties = {};
		for (let t of s) v(i.patternProperties, So(t).source, e);
	} else {
		if (t.target === "draft-07" || t.target === "draft-2020-12") {
			i.propertyNames = F(a.keyType, t, {
				...r,
				path: [...r.path, "propertyNames"]
			});
			let n = Ro.get(t);
			n || (n = [], Ro.set(t, n), t.deferred.push(() => zo(t))), n.push(e);
		}
		i.additionalProperties = F(a.valueType, t, {
			...r,
			path: [...r.path, "additionalProperties"]
		});
	}
	let c = o._zod.values, l = t.io === "input" && Mo(a.valueType) !== void 0;
	if (c && !a.partial && !l) {
		let e = [...c].filter((e) => typeof e == "string" || typeof e == "number");
		e.length > 0 && (i.required = e.map(String));
	}
}, Vo = (e, t, n, r) => {
	let i = e._zod.def, a = F(i.innerType, t, r), o = t.seen.get(e);
	t.target === "openapi-3.0" ? (o.ref = i.innerType, n.nullable = !0) : n.anyOf = [a, { type: "null" }];
}, Ho = (e, t, n, r) => {
	let i = e._zod.def;
	F(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
}, Uo = Symbol();
function Wo(e, t, n, r, i) {
	let a = !1, o = JSON.stringify(e, (e, t) => typeof t == "bigint" ? (a = !0, null) : t);
	return a ? (P(t, n, r, i, "BigInt defaults cannot be represented in JSON Schema"), Uo) : JSON.parse(o);
}
var Go = (e, t, n, r) => {
	let i = e._zod.def;
	F(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
	let o = Wo(i.defaultValue, e, t, n, r);
	o !== Uo && (n.default = o);
}, Ko = (e, t, n, r) => {
	let i = e._zod.def;
	F(i.innerType, t, r);
	let a = t.seen.get(e);
	if (a.ref = i.innerType, t.io !== "input") return;
	let o = Wo(i.defaultValue, e, t, n, r);
	o !== Uo && (n._prefault = o);
}, qo = (e, t, n, r) => {
	let i = e._zod.def;
	F(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
	let o;
	try {
		o = i.catchValue(void 0);
	} catch {
		P(e, t, n, r, "Dynamic catch values are not supported in JSON Schema");
		return;
	}
	n.default = o;
}, Jo = (e, t, n, r) => {
	let i = e._zod.def, a = i.in._zod.traits.has("$ZodTransform"), o = t.io === "input" ? a ? i.out : i.in : i.out;
	F(o, t, r);
	let s = t.seen.get(e);
	s.ref = o;
}, Yo = (e, t, n, r) => {
	let i = e._zod.def;
	F(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType, n.readOnly = !0;
}, Xo = (e, t, n, r) => {
	let i = e._zod.def;
	F(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
}, Zo = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function Qo(e, t, n) {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		get() {
			let e = n(this);
			return Object.defineProperty(this, t, {
				value: e,
				configurable: !0,
				writable: !0
			}), e;
		},
		set(e) {
			Object.defineProperty(this, t, {
				value: e,
				configurable: !0,
				writable: !0
			});
		}
	});
}
var R = /*@__PURE__*/ O("ZodError", (e, t) => {
	bt.init(e, t), e.name = "ZodError";
	let n = Object.getPrototypeOf(e);
	Zo.has(n) || (Zo.add(n), Qo(n, "format", (e) => (t) => Ct(e, t)), Qo(n, "flatten", (e) => (t) => St(e, t)), Qo(n, "addIssue", (e) => (t) => {
		e.issues.push(t), e.message = JSON.stringify(e.issues, ue, 2);
	}), Qo(n, "addIssues", (e) => (t) => {
		e.issues.push(...t), e.message = JSON.stringify(e.issues, ue, 2);
	}), Object.defineProperty(n, "isEmpty", {
		configurable: !0,
		enumerable: !1,
		get() {
			return this.issues.length === 0;
		}
	}));
}, void 0, { Parent: Error }), $o = /* @__PURE__ */ Tt(R), es = /* @__PURE__ */ Et(R), ts = /* @__PURE__ */ Dt(R), ns = /* @__PURE__ */ kt(R), rs = /* @__PURE__ */ Ft(R), is = /* @__PURE__ */ It(R), as = /* @__PURE__ */ Lt(R), os = /* @__PURE__ */ Rt(R), ss = /* @__PURE__ */ zt(R), cs = /* @__PURE__ */ Bt(R), ls = /* @__PURE__ */ Vt(R), us = /* @__PURE__ */ Ht(R);
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/schemas.js
function ds() {
	k.localeError || A(Vi());
}
function fs() {
	k.memoizer || A({ memoizer: Ri() });
}
var z = /*@__PURE__*/ O("ZodType", (e, t) => (ds(), M.init(e, t), e.def = t, e.type = t.type, e), {
	check(...e) {
		let t = this.def;
		return this.clone(b(t, { checks: [...t.checks ?? [], ...e.map((e) => typeof e == "function" ? { _zod: {
			check: e,
			def: { check: "custom" },
			onattach: []
		} } : e)] }), { parent: !0 });
	},
	with(...e) {
		return this.check(...e);
	},
	clone(e, t) {
		return x(this, e, t);
	},
	brand() {
		return this;
	},
	register(e, t) {
		return e.add(this, t), this;
	},
	refine(e, t) {
		return this.check(kc(e, t));
	},
	superRefine(e, t) {
		return this.check(Ac(e, t));
	},
	overwrite(e) {
		return this.check(/* @__PURE__ */ za(e));
	},
	optional() {
		return dc(this);
	},
	exactOptional() {
		return pc(this);
	},
	nullable() {
		return hc(this);
	},
	nullish() {
		return dc(hc(this));
	},
	nonoptional(e) {
		return xc(this, e);
	},
	array() {
		return U(this);
	},
	or(e) {
		return Xs([this, e]);
	},
	and(e) {
		return ec(this, e);
	},
	transform(e) {
		return Tc(this, lc(e));
	},
	default(e) {
		return _c(this, e);
	},
	prefault(e) {
		return yc(this, e);
	},
	catch(e) {
		return Cc(this, e);
	},
	pipe(e) {
		return Tc(this, e);
	},
	readonly() {
		return Dc(this);
	},
	describe(e) {
		let t = this.clone();
		return Gi.add(t, { description: e }), t;
	},
	meta(...e) {
		if (e.length === 0) return Gi.get(this);
		let t = this.clone();
		return Gi.add(t, e[0]), t;
	},
	isOptional() {
		return this.safeParse(void 0).success;
	},
	isNullable() {
		return this.safeParse(null).success;
	},
	apply(e, ...t) {
		return t.length === 0 ? e(this) : e(this, ...t);
	},
	get "~standard"() {
		return $e(this, "~standard", {
			...Wn(this),
			jsonSchema: {
				input: so(this, "input"),
				output: so(this, "output")
			}
		});
	},
	set "~standard"(e) {
		E(this, "~standard", e);
	},
	parse: function e(t, n) {
		return $o(this, t, n, { callee: e });
	},
	parseAsync: async function e(t, n) {
		return await es(this, t, n, { callee: e });
	},
	safeParse(e, t) {
		return ts(this, e, t);
	},
	async safeParseAsync(e, t) {
		return ns(this, e, t);
	},
	get spa() {
		return this?.safeParseAsync;
	},
	set spa(e) {
		E(this, "spa", e);
	},
	validate(e, t) {
		return Mt(this, e, t);
	},
	validateAsync(e, t) {
		return Pt(this, e, t);
	},
	encode: function e(t, n) {
		return rs(this, t, n, { callee: e });
	},
	decode: function e(t, n) {
		return is(this, t, n, { callee: e });
	},
	encodeAsync: async function e(t, n) {
		return await as(this, t, n, { callee: e });
	},
	decodeAsync: async function e(t, n) {
		return await os(this, t, n, { callee: e });
	},
	safeEncode(e, t) {
		return ss(this, e, t);
	},
	safeDecode(e, t) {
		return cs(this, e, t);
	},
	async safeEncodeAsync(e, t) {
		return ls(this, e, t);
	},
	async safeDecodeAsync(e, t) {
		return us(this, e, t);
	},
	toJSONSchema(e) {
		return oo(this, {})(e);
	},
	get description() {
		return Gi.get(this)?.description;
	},
	get _def() {
		return this._zod.def;
	}
}), ps = /*@__PURE__*/ O("_ZodString", (e, t) => {
	Gn.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => Co(e, t, n, r);
}, /*@__PURE__*/ et({
	format: (e) => L(e).format ?? null,
	minLength: (e) => L(e).minimum ?? null,
	maxLength: (e) => L(e).maximum ?? null
}, {
	regex(...e) {
		return this.check(/* @__PURE__ */ Na(...e));
	},
	includes(...e) {
		return this.check(/* @__PURE__ */ Ia(...e));
	},
	startsWith(...e) {
		return this.check(/* @__PURE__ */ La(...e));
	},
	endsWith(...e) {
		return this.check(/* @__PURE__ */ Ra(...e));
	},
	min(...e) {
		return this.check(/* @__PURE__ */ ja(...e));
	},
	max(...e) {
		return this.check(/* @__PURE__ */ Aa(...e));
	},
	length(...e) {
		return this.check(/* @__PURE__ */ Ma(...e));
	},
	nonempty(...e) {
		return this.check(/* @__PURE__ */ ja(1, ...e));
	},
	lowercase(e) {
		return this.check(/* @__PURE__ */ Pa(e));
	},
	uppercase(e) {
		return this.check(/* @__PURE__ */ Fa(e));
	},
	trim() {
		return this.check(/* @__PURE__ */ Va());
	},
	normalize(...e) {
		return this.check(/* @__PURE__ */ Ba(...e));
	},
	toLowerCase() {
		return this.check(/* @__PURE__ */ Ha());
	},
	toUpperCase() {
		return this.check(/* @__PURE__ */ Ua());
	},
	slugify() {
		return this.check(/* @__PURE__ */ Wa());
	}
})), ms = /*@__PURE__*/ O("ZodString", (e, t) => {
	Gn.init(e, t), ps.init(e, t);
}, {
	email(e) {
		return this.check(/* @__PURE__ */ Ji(ys, e));
	},
	url(e) {
		return this.check(/* @__PURE__ */ ea(Ss, e));
	},
	jwt(e) {
		return this.check(/* @__PURE__ */ ha(Ls, e));
	},
	emoji(e) {
		return this.check(/* @__PURE__ */ ta(Cs, e));
	},
	guid(e) {
		return this.check(/* @__PURE__ */ Yi(bs, e));
	},
	uuid(e) {
		return this.check(/* @__PURE__ */ Xi(xs, e));
	},
	uuidv4(e) {
		return this.check(/* @__PURE__ */ Zi(xs, e));
	},
	uuidv6(e) {
		return this.check(/* @__PURE__ */ Qi(xs, e));
	},
	uuidv7(e) {
		return this.check(/* @__PURE__ */ $i(xs, e));
	},
	nanoid(e) {
		return this.check(/* @__PURE__ */ na(ws, e));
	},
	cuid(e) {
		return this.check(/* @__PURE__ */ ra(Ts, e));
	},
	cuid2(e) {
		return this.check(/* @__PURE__ */ ia(Es, e));
	},
	ulid(e) {
		return this.check(/* @__PURE__ */ aa(Ds, e));
	},
	base64(e) {
		return this.check(/* @__PURE__ */ fa(Ps, e));
	},
	base64url(e) {
		return this.check(/* @__PURE__ */ pa(Fs, e));
	},
	xid(e) {
		return this.check(/* @__PURE__ */ oa(Os, e));
	},
	ksuid(e) {
		return this.check(/* @__PURE__ */ sa(ks, e));
	},
	ipv4(e) {
		return this.check(/* @__PURE__ */ ca(As, e));
	},
	ipv6(e) {
		return this.check(/* @__PURE__ */ la(js, e));
	},
	cidrv4(e) {
		return this.check(/* @__PURE__ */ ua(Ms, e));
	},
	cidrv6(e) {
		return this.check(/* @__PURE__ */ da(Ns, e));
	},
	e164(e) {
		return this.check(/* @__PURE__ */ ma(Is, e));
	},
	datetime(e) {
		return this.check(/* @__PURE__ */ ga(hs, e));
	},
	date(e) {
		return this.check(/* @__PURE__ */ _a(gs, e));
	},
	time(e) {
		return this.check(/* @__PURE__ */ va(_s, e));
	},
	duration(e) {
		return this.check(/* @__PURE__ */ ya(vs, e));
	}
});
function B(e) {
	return /* @__PURE__ */ qi(ms, e);
}
var V = /*@__PURE__*/ O("ZodStringFormat", (e, t) => {
	N.init(e, t), ps.init(e, t);
}), hs = /*@__PURE__*/ O("ZodISODateTime", (e, t) => {
	ur.init(e, t), V.init(e, t);
}), gs = /*@__PURE__*/ O("ZodISODate", (e, t) => {
	dr.init(e, t), V.init(e, t);
}), _s = /*@__PURE__*/ O("ZodISOTime", (e, t) => {
	fr.init(e, t), V.init(e, t);
}), vs = /*@__PURE__*/ O("ZodISODuration", (e, t) => {
	pr.init(e, t), V.init(e, t);
}), ys = /*@__PURE__*/ O("ZodEmail", (e, t) => {
	Jn.init(e, t), V.init(e, t);
}), bs = /*@__PURE__*/ O("ZodGUID", (e, t) => {
	Kn.init(e, t), V.init(e, t);
}), xs = /*@__PURE__*/ O("ZodUUID", (e, t) => {
	qn.init(e, t), V.init(e, t);
}), Ss = /*@__PURE__*/ O("ZodURL", (e, t) => {
	nr.init(e, t), V.init(e, t);
}), Cs = /*@__PURE__*/ O("ZodEmoji", (e, t) => {
	rr.init(e, t), V.init(e, t);
}), ws = /*@__PURE__*/ O("ZodNanoID", (e, t) => {
	ir.init(e, t), V.init(e, t);
}), Ts = /*@__PURE__*/ O("ZodCUID", (e, t) => {
	ar.init(e, t), V.init(e, t);
}), Es = /*@__PURE__*/ O("ZodCUID2", (e, t) => {
	or.init(e, t), V.init(e, t);
}), Ds = /*@__PURE__*/ O("ZodULID", (e, t) => {
	sr.init(e, t), V.init(e, t);
}), Os = /*@__PURE__*/ O("ZodXID", (e, t) => {
	cr.init(e, t), V.init(e, t);
}), ks = /*@__PURE__*/ O("ZodKSUID", (e, t) => {
	lr.init(e, t), V.init(e, t);
}), As = /*@__PURE__*/ O("ZodIPv4", (e, t) => {
	mr.init(e, t), V.init(e, t);
}), js = /*@__PURE__*/ O("ZodIPv6", (e, t) => {
	_r.init(e, t), V.init(e, t);
}), Ms = /*@__PURE__*/ O("ZodCIDRv4", (e, t) => {
	vr.init(e, t), V.init(e, t);
}), Ns = /*@__PURE__*/ O("ZodCIDRv6", (e, t) => {
	br.init(e, t), V.init(e, t);
}), Ps = /*@__PURE__*/ O("ZodBase64", (e, t) => {
	Cr.init(e, t), V.init(e, t);
}), Fs = /*@__PURE__*/ O("ZodBase64URL", (e, t) => {
	Er.init(e, t), V.init(e, t);
}), Is = /*@__PURE__*/ O("ZodE164", (e, t) => {
	Dr.init(e, t), V.init(e, t);
}), Ls = /*@__PURE__*/ O("ZodJWT", (e, t) => {
	kr.init(e, t), V.init(e, t);
}), Rs = /*@__PURE__*/ O("ZodNumber", (e, t) => {
	Ar.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => wo(e, t, n, r), e.isFinite = !0;
}, /*@__PURE__*/ et({
	minValue: (e) => {
		let { minimum: t, exclusiveMinimum: n } = L(e);
		return Math.max(t ?? -1e400, n ?? -1e400);
	},
	maxValue: (e) => {
		let { maximum: t, exclusiveMaximum: n } = L(e);
		return Math.min(t ?? 1e400, n ?? 1e400);
	},
	isInt: (e) => {
		let { isInt: t, multipleOf: n } = L(e);
		return !!t || !!n?.some(Number.isSafeInteger);
	},
	format: (e) => L(e).format ?? null
}, {
	gt(e, t) {
		return this.check(/* @__PURE__ */ Da(e, t));
	},
	gte(e, t) {
		return this.check(/* @__PURE__ */ Oa(e, t));
	},
	min(e, t) {
		return this.check(/* @__PURE__ */ Oa(e, t));
	},
	lt(e, t) {
		return this.check(/* @__PURE__ */ Ta(e, t));
	},
	lte(e, t) {
		return this.check(/* @__PURE__ */ Ea(e, t));
	},
	max(e, t) {
		return this.check(/* @__PURE__ */ Ea(e, t));
	},
	int(e) {
		return this.check(Bs(e));
	},
	safe(e) {
		return this.check(Bs(e));
	},
	positive(e) {
		return this.check(/* @__PURE__ */ Da(0, e));
	},
	nonnegative(e) {
		return this.check(/* @__PURE__ */ Oa(0, e));
	},
	negative(e) {
		return this.check(/* @__PURE__ */ Ta(0, e));
	},
	nonpositive(e) {
		return this.check(/* @__PURE__ */ Ea(0, e));
	},
	multipleOf(e, t) {
		return this.check(/* @__PURE__ */ ka(e, t));
	},
	step(e, t) {
		return this.check(/* @__PURE__ */ ka(e, t));
	},
	finite() {
		return this;
	}
}));
function H(e) {
	return /* @__PURE__ */ ba(Rs, e);
}
var zs = /*@__PURE__*/ O("ZodNumberFormat", (e, t) => {
	jr.init(e, t), Rs.init(e, t);
});
function Bs(e) {
	return /* @__PURE__ */ xa(zs, e);
}
var Vs = /*@__PURE__*/ O("ZodBoolean", (e, t) => {
	Mr.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => To(e, t, n, r);
});
function Hs(e) {
	return /* @__PURE__ */ Sa(Vs, e);
}
var Us = /*@__PURE__*/ O("ZodUnknown", (e, t) => {
	Nr.init(e, t), z.init(e, t), e._zod.processJSONSchema = (e, t, n) => void 0;
});
function Ws() {
	return /* @__PURE__ */ Ca(Us);
}
var Gs = /*@__PURE__*/ O("ZodNever", (e, t) => {
	Pr.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => Eo(e, t, n, r);
});
function Ks(e) {
	return /* @__PURE__ */ wa(Gs, e);
}
var qs = /*@__PURE__*/ O("ZodArray", (e, t) => {
	fs(), Rr.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => jo(e, t, n, r), e.element = t.element;
}, {
	min(e, t) {
		return this.check(/* @__PURE__ */ ja(e, t));
	},
	nonempty(e) {
		return this.check(/* @__PURE__ */ ja(1, e));
	},
	max(e, t) {
		return this.check(/* @__PURE__ */ Aa(e, t));
	},
	length(e, t) {
		return this.check(/* @__PURE__ */ Ma(e, t));
	},
	unwrap() {
		return this.element;
	}
});
function U(e, t) {
	return /* @__PURE__ */ Ga(qs, e, t);
}
var Js = /*@__PURE__*/ O("ZodObject", (e, t) => {
	fs(), Wr.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => No(e, t, n, r), ot(e, "shape", (e) => e._zod.def.shape, !1);
}, {
	keyof() {
		return oc(Object.keys(this._zod.def.shape));
	},
	catchall(e) {
		return this.clone(b(this._zod.def, { catchall: e }));
	},
	passthrough() {
		return this.clone(b(this._zod.def, { catchall: Ws() }));
	},
	loose() {
		return this.clone(b(this._zod.def, { catchall: Ws() }));
	},
	strict() {
		return this.clone(b(this._zod.def, { catchall: Ks() }));
	},
	strip() {
		return this.clone(b(this._zod.def, { catchall: void 0 }));
	},
	extend(e) {
		return Le(this, e);
	},
	safeExtend(e) {
		return ze(this, e);
	},
	merge(e) {
		return Be(this, e);
	},
	pick(e) {
		return Pe(this, e);
	},
	omit(e) {
		return Ie(this, e);
	},
	partial(...e) {
		return Ve(uc, this, e[0]);
	},
	exactPartial(...e) {
		return Ve(fc, this, e[0], "exactPartial");
	},
	required(...e) {
		return He(bc, this, e[0]);
	}
});
function W(e, t) {
	return new Js({
		type: "object",
		shape: e,
		catchall: Ks(),
		...S(t)
	});
}
var Ys = /*@__PURE__*/ O("ZodUnion", (e, t) => {
	Kr.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => Po(e, t, n, r), e.options = t.options;
});
function Xs(e, t) {
	return new Ys({
		type: "union",
		options: e,
		...S(t)
	});
}
var Zs = /*@__PURE__*/ O("ZodDiscriminatedUnion", (e, t) => {
	Ys.init(e, t), Jr.init(e, t);
});
function Qs(e, t, n) {
	return new Zs({
		type: "union",
		options: t,
		discriminator: e,
		...S(n)
	});
}
var $s = /*@__PURE__*/ O("ZodIntersection", (e, t) => {
	Yr.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => Fo(e, t, n, r);
});
function ec(e, t) {
	return new $s({
		type: "intersection",
		left: e,
		right: t
	});
}
var tc = /*@__PURE__*/ O("ZodTuple", (e, t) => {
	fs(), Qr.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => Io(e, t, n, r);
}, {
	rest(e) {
		return this.clone({
			...this._zod.def,
			rest: e
		});
	},
	partial() {
		let e = this._zod.def;
		if (e.checks?.length) throw Error(".partial() cannot be used on tuple schemas containing refinements");
		return this.clone({
			...e,
			items: e.items.map((e) => new uc({
				type: "optional",
				innerType: e
			}))
		});
	}
});
function nc(e, t, n) {
	let r = t instanceof M;
	return new tc({
		type: "tuple",
		items: e,
		rest: r ? t : null,
		...S(r ? n : t)
	});
}
var rc = /*@__PURE__*/ O("ZodRecord", (e, t) => {
	fs(), ni.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => Bo(e, t, n, r), e.keyType = t.keyType, e.valueType = t.valueType;
});
function ic(e, t, n) {
	return !t || !t._zod ? new rc({
		type: "record",
		keyType: B(),
		valueType: e,
		...S(t)
	}) : new rc({
		type: "record",
		keyType: e,
		valueType: t,
		...S(n)
	});
}
var ac = /*@__PURE__*/ O("ZodEnum", (e, t) => {
	ri.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => Do(e, t, n, r), e.enum = t.entries, e.options = [...e._zod.values];
	let n = new Set(Object.keys(t.entries));
	e.extract = (e, r) => {
		let i = {};
		for (let r of e) if (n.has(r)) i[r] = t.entries[r];
		else throw Error(`Key ${r} not found in enum`);
		return new ac({
			...t,
			checks: [],
			...S(r),
			entries: i
		});
	}, e.exclude = (e, r) => {
		let i = { ...t.entries };
		for (let t of e) if (n.has(t)) delete i[t];
		else throw Error(`Key ${t} not found in enum`);
		return new ac({
			...t,
			checks: [],
			...S(r),
			entries: i
		});
	};
});
function oc(e, t) {
	return new ac({
		type: "enum",
		entries: Array.isArray(e) ? Object.fromEntries(e.map((e) => [e, e])) : e,
		...S(t)
	});
}
var sc = /*@__PURE__*/ O("ZodLiteral", (e, t) => {
	ii.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => Oo(e, t, n, r), e.values = new Set(t.values), Object.defineProperty(e, "value", { get() {
		if (t.values.length > 1) throw Error("This schema contains multiple valid literal values. Use `.values` instead.");
		return t.values[0];
	} });
});
function G(e, t) {
	return new sc({
		type: "literal",
		values: Array.isArray(e) ? e : [e],
		...S(t)
	});
}
var cc = /*@__PURE__*/ O("ZodTransform", (e, t) => {
	fs(), ai.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => Ao(e, t, n, r), e._zod.parse = (n, r) => {
		if (r.direction === "backward") throw new mt(e.constructor.name);
		n.addIssue = (r) => {
			if (typeof r == "string") n.issues.push(Ze(r, n.value, t));
			else {
				let t = r;
				t.fatal && (t.continue = !1), t.code ??= "custom", "input" in t || (t.input = n.value), t.inst ??= e, n.issues.push(Ze(t));
			}
		};
		let i = t.transform(n.value, n);
		return i instanceof Promise ? i.then((e) => (n.value = e, n)) : (n.value = i, n);
	};
});
function lc(e) {
	return new cc({
		type: "transform",
		transform: e
	});
}
var uc = /*@__PURE__*/ O("ZodOptional", (e, t) => {
	si.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => Xo(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function dc(e) {
	return new uc({
		type: "optional",
		innerType: e
	});
}
var fc = /*@__PURE__*/ O("ZodExactOptional", (e, t) => {
	ci.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => Xo(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function pc(e) {
	return new fc({
		type: "optional",
		innerType: e
	});
}
var mc = /*@__PURE__*/ O("ZodNullable", (e, t) => {
	li.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => Vo(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function hc(e) {
	return new mc({
		type: "nullable",
		innerType: e
	});
}
var gc = /*@__PURE__*/ O("ZodDefault", (e, t) => {
	ui.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => Go(e, t, n, r), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function _c(e, t) {
	return new gc({
		type: "default",
		innerType: e,
		get defaultValue() {
			return typeof t == "function" ? t() : De(t);
		}
	});
}
var vc = /*@__PURE__*/ O("ZodPrefault", (e, t) => {
	fi.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => Ko(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function yc(e, t) {
	return new vc({
		type: "prefault",
		innerType: e,
		get defaultValue() {
			return typeof t == "function" ? t() : De(t);
		}
	});
}
var bc = /*@__PURE__*/ O("ZodNonOptional", (e, t) => {
	pi.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => Ho(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function xc(e, t) {
	return new bc({
		type: "nonoptional",
		innerType: e,
		...S(t)
	});
}
var Sc = /*@__PURE__*/ O("ZodCatch", (e, t) => {
	gi.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => qo(e, t, n, r), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function Cc(e, t) {
	return new Sc({
		type: "catch",
		innerType: e,
		catchValue: typeof t == "function" ? t : ct(t)
	});
}
var wc = /*@__PURE__*/ O("ZodPipe", (e, t) => {
	_i.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => Jo(e, t, n, r), e.in = t.in, e.out = t.out;
});
function Tc(e, t) {
	return new wc({
		type: "pipe",
		in: e,
		out: t
	});
}
var Ec = /*@__PURE__*/ O("ZodReadonly", (e, t) => {
	yi.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => Yo(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function Dc(e) {
	return new Ec({
		type: "readonly",
		innerType: e
	});
}
var Oc = /*@__PURE__*/ O("ZodCustom", (e, t) => {
	xi.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => ko(e, t, n, r);
});
function kc(e, t = {}) {
	return /* @__PURE__ */ Ka(Oc, e, t);
}
function Ac(e, t) {
	return /* @__PURE__ */ qa(e, t);
}
// ../format/src/schema/common.ts
var K = B().regex(/^[A-Za-z0-9][A-Za-z0-9_-]*$/, "expected an identifier"), q = B().regex(/^(?!\/)(?!.*(^|\/)\.\.(\/|$))[^\\]+$/, "expected a relative path inside the bundle"), J = H(), Y = H().positive(), X = H().nonnegative(), jc = H().min(0).max(1), Mc = H().int().nonnegative(), Z = B().regex(/^#[0-9a-fA-F]{6}$/, "expected a #rrggbb colour"), Nc = W({
	x: J,
	y: J
}), Pc = W({
	x: X,
	y: X,
	width: Y,
	height: Y
}), Fc = W({
	x: J,
	y: J,
	width: Y,
	height: Y
}), Ic = G(1);
function Lc(e, t, n, r) {
	let i = /* @__PURE__ */ new Set();
	e.forEach((e, a) => {
		i.has(e) && t.addIssue({
			code: "custom",
			path: n(a),
			message: `duplicate ${r} "${e}"`
		}), i.add(e);
	});
}
// ../format/src/schema/clip.ts
var Rc = Xs([K, B().regex(RegExp(`^@(${p.join("|")})$`), "unknown bone group")]), zc = oc(h), Bc = W({
	target: Rc,
	channel: zc,
	keys: U(nc([
		X,
		J,
		oc(_).optional()
	])).min(1)
}).superRefine((e, t) => {
	e.keys.forEach((n, r) => {
		let i = e.keys[r - 1];
		i !== void 0 && n[0] <= i[0] && t.addIssue({
			code: "custom",
			path: [
				"keys",
				r,
				0
			],
			message: "key times must strictly increase"
		});
	});
}), Vc = {
	targets: U(Rc).min(1),
	channel: zc,
	amplitude: J,
	period: Y,
	phase: J.default(0)
}, Hc = Qs("type", [
	W({
		type: G("sine"),
		...Vc
	}),
	W({
		type: G("wave"),
		...Vc,
		falloff: X.default(0),
		lag: J.default(0)
	}),
	W({
		type: G("noise"),
		...Vc,
		falloff: X.default(0),
		seed: H().int().nonnegative().default(0)
	})
]), Uc = W({
	t: X,
	name: K
});
function Wc(e, t, n, r) {
	e.forEach((i, a) => {
		i.t > t && n.addIssue({
			code: "custom",
			path: [
				r,
				a,
				"t"
			],
			message: "time beyond the clip duration"
		});
		let o = e[a - 1];
		o !== void 0 && i.t < o.t && n.addIssue({
			code: "custom",
			path: [
				r,
				a,
				"t"
			],
			message: "times must not decrease"
		});
	});
}
var Gc = W({
	name: K,
	duration: Y,
	loop: Hs(),
	tracks: U(Bc).default([]),
	layers: U(Hc).default([]),
	events: U(Uc).default([])
}).superRefine((e, t) => {
	e.tracks.forEach((n, r) => {
		let i = n.keys.at(-1);
		i !== void 0 && i[0] > e.duration && t.addIssue({
			code: "custom",
			path: [
				"tracks",
				r,
				"keys"
			],
			message: "key time beyond the clip duration"
		});
	}), Lc(e.tracks.map((e) => `${e.target}.${e.channel}`), t, (e) => ["tracks", e], "track"), Wc(e.events, e.duration, t, "events");
}), Kc = W({
	formatVersion: Ic,
	mascot: K,
	canvas: W({
		width: Y,
		height: Y
	}),
	forms: ic(K, q),
	clips: U(q).min(1),
	stateMachine: q,
	skins: q,
	textures: q
}), qc = W({
	name: K,
	parent: K.nullable(),
	rest: W({
		x: J,
		y: J,
		rotation: J
	})
}), Jc = W({
	format: oc(Object.keys(re)),
	offset: Mc,
	stride: H().int().positive()
}), Yc = Object.fromEntries(Object.keys(ne).map((e) => [e, Jc])), Xc = W({
	first: Mc,
	count: H().int().positive()
}), Zc = W({
	body: Xc,
	arms: Xc.optional()
}), Qc = W({
	file: q,
	vertexCount: H().int().positive(),
	attributes: W(Yc),
	indices: W({
		format: oc(Object.keys(ie)),
		offset: Mc,
		count: H().int().positive()
	}),
	parts: Zc
}).superRefine((e, t) => {
	for (let [n, r] of Object.entries(e.attributes)) {
		let e = ne[n];
		e.includes(r.format) || t.addIssue({
			code: "custom",
			path: [
				"attributes",
				n,
				"format"
			],
			message: `${n} must use one of ${e.join(", ")}`
		});
	}
	e.indices.count % 3 != 0 && t.addIssue({
		code: "custom",
		path: ["indices", "count"],
		message: "index count must be a multiple of 3"
	});
	for (let [n, r] of Object.entries(e.parts)) r !== void 0 && (r.first % 3 != 0 || r.count % 3 != 0 || r.first + r.count > e.indices.count) && t.addIssue({
		code: "custom",
		path: ["parts", n],
		message: "a part is a run of whole triangles inside the index buffer"
	});
}), $c = W({
	...Object.fromEntries(m.map((e) => [e, Nc])),
	headRadius: Y
}), el = W({
	formatVersion: Ic,
	form: K,
	bones: U(qc).min(1),
	mesh: Qc,
	landmarks: $c,
	bounds: Fc,
	sdf: K
}).superRefine((e, t) => {
	let n = e.bones.map((e) => e.name);
	Lc(n, t, (e) => [
		"bones",
		e,
		"name"
	], "bone"), (e.bones[0]?.name !== d.root || e.bones[0].parent !== null) && t.addIssue({
		code: "custom",
		path: ["bones", 0],
		message: `the first bone must be "${d.root}" without parent`
	}), e.bones.forEach((e, r) => {
		if (r === 0) return;
		let i = e.parent === null ? -1 : n.indexOf(e.parent);
		(i < 0 || i >= r) && t.addIssue({
			code: "custom",
			path: [
				"bones",
				r,
				"parent"
			],
			message: "every bone but the root needs a parent listed before it"
		});
	});
}), tl = K.optional(), nl = W({
	frames: U(K).min(1),
	loopFrom: H().int().nonnegative().optional()
}), rl = ic(K, nl), il = U(K).min(1), al = (e) => W({
	right: e,
	left: e
}), ol = W({
	rect: al(Fc),
	pose: al(K),
	spine: al(U(Nc).min(4)),
	halfWidths: U(Y).min(4),
	takeoff: al(il),
	landing: al(il),
	uturn: il
}), sl = W({
	kind: G("board"),
	texture: K,
	bare: K,
	arms: tl,
	turn: nl.optional(),
	sprites: rl.optional(),
	spritesLeft: rl.optional(),
	restLeft: K.optional(),
	flight: ol.optional()
}), cl = Xs([W({ texture: K }), W({ procedural: W({
	type: oc(te),
	scale: Y,
	seed: H().int().nonnegative()
}) })]), ll = Qs("kind", [sl, W({
	kind: G("composed"),
	material: W({
		texture: K,
		bare: K,
		arms: tl,
		response: oc(ee)
	}),
	color: W({
		ramp: nc([
			Z,
			Z,
			Z
		]),
		amount: jc
	}),
	pattern: W({
		source: cl,
		color: Z,
		amount: jc
	}),
	ink: W({
		texture: K.optional(),
		color: Z,
		enabled: Hs()
	})
})]), ul = Qs("type", [
	W({
		type: G("glow"),
		color: Z,
		intensity: jc,
		pulse: jc.default(0)
	}),
	W({
		type: G("outline"),
		color: Z,
		width: Y
	}),
	W({
		type: G("particles"),
		color: Z,
		count: H().int().positive().max(256)
	}),
	W({
		type: G("shadow"),
		color: Z,
		opacity: jc
	})
]), dl = W({
	formatVersion: Ic,
	id: K,
	label: B().min(1),
	tags: U(K).default([]),
	background: Z,
	qa: ic(B(), Xs([
		H(),
		B(),
		Hs()
	])).default({}),
	forms: ic(K, ll),
	effects: U(ul).default([])
}), fl = W({
	formatVersion: Ic,
	skins: U(W({
		id: K,
		file: q
	}))
}), pl = X.default(oe), ml = W({
	to: K,
	after: Y.optional(),
	fade: pl
}), hl = W({
	clips: U(K).min(1),
	gap: nc([X, Y])
}).refine((e) => e.gap[0] <= e.gap[1], {
	path: ["gap"],
	error: "gap must be [min, max]"
}), gl = W({
	clip: K,
	exit: ml.optional(),
	variations: hl.optional()
}), _l = W({
	from: U(Xs([K, G("*")])).min(1),
	trigger: K,
	to: K,
	fade: pl
}), vl = W({
	formatVersion: Ic,
	initial: K,
	states: ic(K, gl),
	transitions: U(_l).default([])
}).superRefine((e, t) => {
	let n = (t) => Object.hasOwn(e.states, t), r = (e, r) => {
		n(e) || t.addIssue({
			code: "custom",
			path: r,
			message: `unknown state "${e}"`
		});
	};
	r(e.initial, ["initial"]);
	for (let [t, n] of Object.entries(e.states)) n.exit && r(n.exit.to, [
		"states",
		t,
		"exit",
		"to"
	]);
	e.transitions.forEach((e, t) => {
		r(e.to, [
			"transitions",
			t,
			"to"
		]), e.from.forEach((e, n) => {
			e !== "*" && r(e, [
				"transitions",
				t,
				"from",
				n
			]);
		});
	});
}), yl = H().int().positive().max(ae), bl = {
	manifest: Kc,
	rig: el,
	clip: Gc,
	"state-machine": vl,
	skin: dl,
	"skin-index": fl,
	"texture-index": W({
		formatVersion: Ic,
		pages: U(W({
			file: q,
			width: yl,
			height: yl
		})).min(1),
		textures: ic(K, W({
			page: Mc,
			rect: Pc
		}))
	}).superRefine((e, t) => {
		for (let [n, r] of Object.entries(e.textures)) {
			let i = e.pages[r.page];
			i === void 0 ? t.addIssue({
				code: "custom",
				path: [
					"textures",
					n,
					"page"
				],
				message: "unknown page"
			}) : (r.rect.x + r.rect.width > i.width || r.rect.y + r.rect.height > i.height) && t.addIssue({
				code: "custom",
				path: [
					"textures",
					n,
					"rect"
				],
				message: "rect outside its page"
			});
		}
	})
}, xl = class extends Error {
	source;
	issues;
	constructor(e, t) {
		super(`${e}: ${t.join("; ")}`), this.name = "FormatError", this.source = e, this.issues = t;
	}
};
function Sl(e) {
	let t = e.path.map(String).join(".");
	return t === "" ? e.message : `${t}: ${e.message}`;
}
function Cl(e, t, n) {
	let r = e.safeParse(t);
	if (!r.success) throw new xl(n, r.error.issues.map(Sl));
	return r.data;
}
function wl(e, t, n = e) {
	return Cl(bl[e], t, n);
}
function Tl(e, t = "clips") {
	let n = /* @__PURE__ */ new Map(), r = e.filter((e) => n.has(e.name) || !n.set(e.name, e));
	if (r.length > 0) throw new xl(t, r.map((e) => `duplicate clip "${e.name}"`));
	return n;
}
function El(e, t, n = "state-machine") {
	let r = [];
	for (let [n, i] of Object.entries(e.states)) {
		let e = t.get(i.clip);
		e === void 0 ? r.push(`states.${n}.clip: unknown clip "${i.clip}"`) : e.loop && i.exit !== void 0 && i.exit.after === void 0 && r.push(`states.${n}.exit: clip "${i.clip}" loops, the exit needs "after"`);
		for (let e of i.variations?.clips ?? []) {
			let i = t.get(e);
			i === void 0 ? r.push(`states.${n}.variations: unknown clip "${e}"`) : i.loop && r.push(`states.${n}.variations: clip "${e}" loops, it would never end`);
		}
	}
	if (r.length > 0) throw new xl(n, r);
}
// ../format/src/mesh.ts
function Dl(e, t, n) {
	let { components: r, bytes: i } = re[t.format], a = new DataView(e), o = new Float32Array(n * r);
	for (let e = 0; e < n; e++) {
		let n = t.offset + e * t.stride;
		for (let s = 0; s < r; s++) {
			let c = n + s * i;
			o[e * r + s] = t.format === "uint8x4" ? a.getUint8(c) : t.format === "unorm8x4" ? a.getUint8(c) / 255 : a.getFloat32(c, !0);
		}
	}
	return o;
}
function Ol(e, t) {
	let n = new DataView(e), r = new Uint16Array(t.indices.count);
	for (let e = 0; e < r.length; e++) r[e] = n.getUint16(t.indices.offset + e * ie[t.indices.format].bytes, !0);
	return r;
}
var kl = .02;
function Al(e, t, n = `${e.form}/mesh`) {
	let { mesh: r } = e, i = [], a = (e, n, r, i) => e + n * (r - 1) + i <= t.byteLength;
	for (let [e, t] of Object.entries(r.attributes)) {
		let { components: n, bytes: o } = re[t.format];
		a(t.offset, t.stride, r.vertexCount, n * o) || i.push(`attribute ${e} overruns the buffer`);
	}
	let o = ie[r.indices.format].bytes;
	if (a(r.indices.offset, o, r.indices.count, o) || i.push("indices overrun the buffer"), i.length > 0) throw new xl(n, i);
	let s = (e) => Dl(t, r.attributes[e], r.vertexCount), c = s("boneIndex"), l = s("boneWeight");
	for (let t = 0; t < r.vertexCount && i.length === 0; t++) {
		let n = 0;
		for (let r = 0; r < 4; r++) {
			let a = l[t * 4 + r] ?? 0;
			n += a, a > 0 && (c[t * 4 + r] ?? 0) >= e.bones.length && i.push(`vertex ${t} references a missing bone`);
		}
		Math.abs(n - 1) > kl && i.push(`vertex ${t} weights sum to ${n.toFixed(3)}`);
	}
	if (Ol(t, r).some((e) => e >= r.vertexCount) && i.push("index beyond the vertex count"), i.length > 0) throw new xl(n, i);
}
// ../format/src/bundle.ts
var jl = class e {
	manifest;
	baseUrl;
	#e;
	#t = /* @__PURE__ */ new Map();
	constructor(e, t, n) {
		this.baseUrl = e, this.manifest = t, this.#e = n;
	}
	static async open(t, n = (e) => fetch(e)) {
		let r = t.endsWith("/") ? t : `${t}/`, i = new URL("manifest.json", r).href, a = wl("manifest", await (await Ml(n, i)).json(), i);
		return new e(r, a, n);
	}
	url(e, t = this.baseUrl) {
		return new URL(e, new URL(t, this.baseUrl)).href;
	}
	document(e, t) {
		let n = this.url(t);
		return this.#n(n, async () => wl(e, await (await Ml(this.#e, n)).json(), n));
	}
	form(e) {
		let t = this.manifest.forms[e];
		return t === void 0 ? Promise.reject(new xl("manifest", [`unknown form "${e}"`])) : this.#n(`form:${e}`, async () => {
			let e = await this.document("rig", t), n = this.url(e.mesh.file, this.url(t)), r = await (await Ml(this.#e, n)).arrayBuffer();
			return Al(e, r, n), {
				rig: e,
				mesh: r
			};
		});
	}
	animations() {
		return this.#n("animations", async () => {
			let [e, t] = await Promise.all([Promise.all(this.manifest.clips.map((e) => this.document("clip", e))), this.document("state-machine", this.manifest.stateMachine)]), n = Tl(e);
			return El(t, n), {
				clips: n,
				stateMachine: t
			};
		});
	}
	skinIndex() {
		return this.document("skin-index", this.manifest.skins);
	}
	async skin(e) {
		let t = (await this.skinIndex()).skins.find((t) => t.id === e);
		if (t === void 0) throw new xl(this.manifest.skins, [`unknown skin "${e}"`]);
		return this.document("skin", new URL(t.file, this.url(this.manifest.skins)).href);
	}
	textures() {
		return this.document("texture-index", this.manifest.textures);
	}
	#n(e, t) {
		let n = this.#t.get(e);
		return n === void 0 && (n = t(), n.catch(() => this.#t.delete(e)), this.#t.set(e, n)), n;
	}
};
async function Ml(e, t) {
	let n = await e(t);
	if (!n.ok) throw new xl(t, [`HTTP ${n.status}`]);
	return n;
}
// ../webgl/src/shaders/library.ts
var Nl = {
	position: 0,
	boneIndex: 1,
	boneWeight: 2,
	body: 3
}, Pl = {
	albedo: 0,
	pattern: 1,
	ink: 2,
	sdf: 3,
	bare: 5,
	arms: 6
}, Fl = [
	{ name: "view" },
	{ name: "model0" },
	{ name: "model1" },
	{ name: "rest" },
	{
		name: "bones",
		length: 128
	}
], Il = (e) => Number.isInteger(e) ? `${e}.0` : String(e);
function Ll(e, t) {
	let n = (e) => t.map(([t, n]) => `${e} ${t} ${n};`).join("\n");
	return {
		vertex: a(`${e}-out`, n("out")),
		fragment: a(`${e}-in`, n("in"))
	};
}
var Rl = a("project", "\nvec4 projectRest(vec2 p) {\n  vec3 h = vec3(p, 1.0);\n  vec2 device = vec2(dot(u_model0.xyz, h), dot(u_model1.xyz, h));\n  return vec4(device * u_view.xy + vec2(-1.0, 1.0), 0.0, 1.0);\n}\nfloat modelScale() { return length(vec2(u_model0.x, u_model1.x)); }"), zl = Ll("mesh", [
	["vec2", "v_rest"],
	["vec2", "v_body"],
	["float", "v_lift"]
]), Bl = a("skinned-vertex", `
layout(location = ${Nl.position}) in vec2 a_position;
layout(location = ${Nl.boneIndex}) in vec4 a_boneIndex;
layout(location = ${Nl.boneWeight}) in vec4 a_boneWeight;
layout(location = ${Nl.body}) in vec2 a_body;

vec2 boneTransform(float bone, vec3 p) {
  int row = int(bone) * 2;
  return vec2(dot(u_bones[row].xyz, p), dot(u_bones[row + 1].xyz, p));
}

void main() {
  vec3 p = vec3(a_position, 1.0);
  vec2 posed = a_boneWeight.x * boneTransform(a_boneIndex.x, p)
    + a_boneWeight.y * boneTransform(a_boneIndex.y, p)
    + a_boneWeight.z * boneTransform(a_boneIndex.z, p)
    + a_boneWeight.w * boneTransform(a_boneIndex.w, p);
  gl_Position = projectRest(posed);
  v_rest = a_position;
  v_body = a_body;
  // How far slot 3 (an arm bone, on the arms part) carries the vertex away from where its body bone would: 0 at rest.
  v_lift = length(boneTransform(a_boneIndex.w, p) - boneTransform(a_boneIndex.x, p));
}`, [Rl, zl.vertex]), Vl = Ll("quad", [["vec2", "v_uv"]]), Hl = a("quad-vertex", "\nlayout(location = 0) in vec2 a_corner;\n\nvoid main() {\n  v_uv = a_corner;\n  gl_Position = projectRest(a_corner - 0.5);\n}", [Rl, Vl.vertex]), Ul = a("fragment-output", "layout(location = 0) out vec4 o_color;"), Wl = a("rest-uv", "vec2 restUv() { return v_rest * u_rest.xy; }", [zl.fragment]), Gl = a("luminance", `float luminance(vec3 c) { return dot(c, vec3(${t.map(Il).join(", ")})); }`), Kl = a("premultiplied", "\nvec3 unpremultiply(vec4 c) { return c.a > 0.0 ? c.rgb / c.a : vec3(0.0); }\nvec4 premultiply(vec4 c) { return vec4(c.rgb * c.a, c.a); }"), ql = a("silhouette", `
uniform sampler2D u_sdf;
float silhouetteDistance() {
  return mix(${Il(se.min)}, ${Il(se.max)}, texture(u_sdf, restUv()).a);
}`, [Wl]), Jl = a("noise", "\nfloat hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }\nvec2 hash2(vec2 p) {\n  return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453);\n}\nfloat valueNoise(vec2 p) {\n  vec2 i = floor(p);\n  vec2 f = fract(p);\n  vec2 u = f * f * (3.0 - 2.0 * f);\n  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);\n}\nfloat fbm(vec2 p) {\n  float value = 0.0;\n  float amplitude = 0.5;\n  for (int octave = 0; octave < 5; octave++) {\n    value += amplitude * valueNoise(p);\n    p *= 2.03;\n    amplitude *= 0.5;\n  }\n  return value;\n}\n// Nearest jittered cell centre: (distance, cell hash, angle to the centre).\nvec3 cells(vec2 q) {\n  vec2 base = floor(q);\n  float best = 9.0;\n  vec2 bestCell = vec2(0.0);\n  vec2 bestDelta = vec2(0.0);\n  for (int y = -1; y <= 1; y++) {\n    for (int x = -1; x <= 1; x++) {\n      vec2 cell = base + vec2(float(x), float(y));\n      vec2 delta = q - (cell + 0.25 + 0.5 * hash2(cell));\n      float d = length(delta);\n      if (d < best) { best = d; bestCell = cell; bestDelta = delta; }\n    }\n  }\n  return vec3(best, hash(bestCell), atan(bestDelta.y, bestDelta.x));\n}"), Yl = a("arm-mask", "\nuniform sampler2D u_arms;\nfloat armMask(vec2 uv) { return texture(u_arms, uv).a; }"), Xl = a("arm-rim", "\nconst vec2 RIM_LIFT = vec2(3.0, 12.0); // rest-space px of lift: none below, all above\nvec4 partShade(vec4 color, vec2 uv) {\n  vec4 arms = texture(u_arms, uv);\n  vec2 lifted = arms.a > 0.0 ? min(arms.rg / arms.a, 1.0) : vec2(0.0, 1.0);\n  float lift = smoothstep(RIM_LIFT.x, RIM_LIFT.y, v_lift);\n  color.rgb *= 1.0 - lifted.x * lift;\n  return color * mix(1.0, lifted.y, lift);\n}", [Yl, zl.fragment]), Zl = {
	whole: a("part-whole", "\nfloat armCut(vec2 uv) { return 0.0; }\nfloat partOpacity(vec2 uv) { return 1.0; }\nvec4 partShade(vec4 color, vec2 uv) { return color; }"),
	body: a("part-body", "\nfloat armCut(vec2 uv) { return armMask(uv); }\nfloat partOpacity(vec2 uv) { return 1.0; }\nvec4 partShade(vec4 color, vec2 uv) { return color; }", [Yl]),
	arms: a("part-arms", "\nfloat armCut(vec2 uv) { return 0.0; }\nfloat partOpacity(vec2 uv) { return armMask(uv); }", [Yl, Xl])
};
function Ql(e) {
	return {
		whole: e("whole"),
		body: e("body"),
		arms: e("arms")
	};
}
function $l(e, t, n) {
	let r = t.map((e) => `  color = ${e.apply}(color);`).join("\n");
	return a(`surface-main:${n}:${e.name}:${t.map((e) => e.apply).join("+")}`, `
void main() {
  vec4 color = surface();
${r}
  color = partShade(color, restUv()) * partOpacity(restUv());
  if (color.a < 0.003) discard;
  o_color = color;
}`, [
		Ul,
		Wl,
		Zl[n],
		e,
		...t.map((e) => e.chunk)
	]);
}
var eu = /* @__PURE__ */ new Map();
function tu(e, t, n) {
	let r = `body:${n}:${e.name}:${t.map((e) => e.apply).join("+")}`, i = eu.get(r);
	return i === void 0 && (i = {
		key: r,
		vertex: [Bl],
		fragment: [$l(e, t, n)]
	}, eu.set(r, i)), i;
}
// ../webgl/src/effects/glow.ts
var nu = {
	uniforms: [{ name: "glow" }, { name: "glowParams" }],
	silhouette: !0,
	feature: {
		apply: "applyGlow",
		chunk: a("effect-glow", "\nvec4 applyGlow(vec4 color) {\n  float d = silhouetteDistance();\n  float strength = u_glow.a * (1.0 - u_glowParams.x * (0.5 + 0.5 * sin(u_view.w * 2.4)));\n  float halo = exp(min(d, 0.0) / 7.0) * 0.85 * strength;\n  vec3 rim = u_glow.rgb * smoothstep(10.0, 0.0, d) * 0.2 * color.a * strength;\n  return vec4(color.rgb + rim, color.a) + vec4(u_glow.rgb, 1.0) * halo * (1.0 - color.a);\n}", [ql])
	},
	write(t, { block: n }) {
		n.setColor("glow", e(t.color), t.intensity), n.set("glowParams", t.pulse);
	}
}, ru = {
	uniforms: [{ name: "outline" }],
	silhouette: !0,
	feature: {
		apply: "applyOutline",
		chunk: a("effect-outline", "\nvec4 applyOutline(vec4 color) {\n  float d = silhouetteDistance();\n  float width = u_outline.a;\n  float band = smoothstep(-width - 1.0, -width + 1.0, d) * (1.0 - smoothstep(2.0, 4.0, d));\n  return color + vec4(u_outline.rgb, 1.0) * band * (1.0 - color.a);\n}", [ql])
	},
	write(t, { block: n }) {
		n.setColor("outline", e(t.color), t.width);
	}
}, Q = Math.PI * 2;
function iu(e, t, n) {
	return e + (t - e) * n;
}
function au(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
function ou(e, t) {
	return (e % t + t) % t;
}
// ../core/src/rig/pose.ts
var su = h.length, cu = Object.fromEntries(h.map((e, t) => [e, t])), lu = Float32Array.from(h, (e) => g[e]);
function uu(e) {
	return du(new Float32Array(e * su));
}
function du(e) {
	for (let t = 0; t < e.length; t += su) e.set(lu, t);
	return e;
}
function fu(e, t, n, r) {
	for (let i = 0; i < e.length; i++) e[i] = iu(t[i] ?? 0, n[i] ?? 0, r);
	return e;
}
function pu(e, t) {
	for (let n = su; n < e.length; n++) e[n] = iu(e[n] ?? 0, lu[n % su] ?? 0, t);
	return e;
}
function mu(e, t, n) {
	for (let r = 0; r < e.length; r++) e[r] = (e[r] ?? 0) + ((t[r] ?? 0) - (lu[r % su] ?? 0)) * n;
	return e;
}
// ../core/src/animation/easing.ts
var hu = 1.70158, gu = (e) => 1 - Math.cos(e * Math.PI / 2), _u = (e) => e * e, vu = (e) => e * e * e, yu = (e) => e * e * (2.70158 * e - hu), bu = (e) => (t) => 1 - e(1 - t), xu = (e) => (t) => t < .5 ? e(2 * t) / 2 : 1 - e(2 - 2 * t) / 2, Su = {
	linear: (e) => e,
	step: () => 0,
	sineIn: gu,
	sineOut: bu(gu),
	sineInOut: xu(gu),
	quadIn: _u,
	quadOut: bu(_u),
	quadInOut: xu(_u),
	cubicIn: vu,
	cubicOut: bu(vu),
	cubicInOut: xu(vu),
	backIn: yu,
	backOut: bu(yu)
};
// ../core/src/math/random.ts
function Cu(e) {
	let t = e >>> 0;
	return () => {
		t = t + 0x6d2b79f5 >>> 0;
		let e = Math.imul(t ^ t >>> 15, 1 | t);
		return e = e + Math.imul(e ^ e >>> 7, 61 | e) ^ e, ((e ^ e >>> 14) >>> 0) / 4294967296;
	};
}
function wu(e, t) {
	let n = Math.imul(e | 0, 668265261) ^ Math.imul(t | 0, 374761393);
	return n = Math.imul(n ^ n >>> 15, 0x85ebca6b), n = Math.imul(n ^ n >>> 13, 0xc2b2ae35), n ^= n >>> 16, (n >>> 0) / 2147483647.5 - 1;
}
// ../core/src/animation/procedural.ts
function Tu(e, t) {
	let n = Math.floor(e), r = e - n, i = r * r * r * (r * (r * 6 - 15) + 10), a = wu(n, t);
	return a + (wu(n + 1, t) - a) * i;
}
var Eu = 7919;
function Du(e, t, n, r) {
	let i = r / e.period + e.phase / Q;
	if (e.type === "sine") return e.amplitude * Math.sin(Q * i);
	let a = (t + 1) / n, o = e.amplitude * a ** e.falloff;
	return e.type === "wave" ? o * Math.sin(Q * i - e.lag * a) : o * Tu(i, e.seed * Eu + t);
}
// ../core/src/animation/timeline.ts
function Ou(e, t, n, r, i, a) {
	if (e.length === 0 || n <= t) return;
	if (!i) {
		for (let r of e) r.t > t && r.t <= n && a(r);
		return;
	}
	let o = Math.max(0, Math.floor(t / r)), s = Math.floor(n / r);
	for (let i = o; i <= s; i++) for (let o of e) {
		let e = i * r + ou(o.t, r);
		e > t && e <= n && a(o);
	}
}
function ku(e, t, n) {
	return n ? ou(e, t) : Math.min(Math.max(e, 0), t);
}
// ../core/src/animation/bound-clip.ts
var Au = "linear";
function ju(e, t) {
	let n = 0, r = e.length - 1;
	if (t < (e[0] ?? 0)) return -1;
	for (; n < r;) {
		let i = n + r + 1 >> 1;
		(e[i] ?? 0) <= t ? n = i : r = i - 1;
	}
	return n;
}
function Mu(e, t) {
	let { times: n, values: r } = e, i = ju(n, t);
	if (i < 0) return r[0] ?? 0;
	let a = r[i] ?? 0;
	if (i >= n.length - 1) return a;
	let o = n[i] ?? 0, s = (t - o) / ((n[i + 1] ?? o) - o), c = e.easings[i]?.(s) ?? s;
	return a + ((r[i + 1] ?? a) - a) * c;
}
var Nu = class {
	clip;
	#e;
	#t;
	constructor(e, t) {
		this.clip = e;
		let n = (e, n) => t.resolveAll(e).map((e) => e * su + cu[n]);
		this.#e = e.tracks.map((e) => ({
			offsets: n([e.target], e.channel),
			times: Float64Array.from(e.keys, (e) => e[0]),
			values: Float64Array.from(e.keys, (e) => e[1]),
			easings: e.keys.map((e) => Su[e[2] ?? Au])
		})), this.#t = e.layers.map((e) => ({
			layer: e,
			offsets: n(e.targets, e.channel)
		}));
	}
	get name() {
		return this.clip.name;
	}
	get duration() {
		return this.clip.duration;
	}
	get loop() {
		return this.clip.loop;
	}
	evaluate(e, t) {
		du(t);
		let n = ku(e, this.clip.duration, this.clip.loop);
		for (let e of this.#e) {
			let r = Mu(e, n);
			for (let n of e.offsets) t[n] = r;
		}
		for (let { layer: n, offsets: r } of this.#t) r.forEach((i, a) => {
			t[i] = (t[i] ?? 0) + Du(n, a, r.length, e);
		});
		return t;
	}
}, Pu = -1e-9;
function Fu(e) {
	return e > 0 ? 1 / e : 1e400;
}
function Iu(e, t, n, r) {
	return {
		clip: e,
		time: Pu,
		weight: t,
		target: n,
		rate: Fu(r)
	};
}
function Lu(e, t) {
	let n = e.rate === 1e400 ? 1e400 : e.rate * t;
	e.weight = e.weight < e.target ? Math.min(e.target, e.weight + n) : Math.max(e.target, e.weight - n);
}
var Ru = class {
	#e = [];
	#t = /* @__PURE__ */ new Map();
	#n;
	constructor(e) {
		this.#n = uu(e);
	}
	get current() {
		return this.#e.at(-1)?.clip;
	}
	get currentTime() {
		return Math.max(0, this.#e.at(-1)?.time ?? 0);
	}
	get currentFinished() {
		let e = this.#e.at(-1);
		return e !== void 0 && !e.clip.loop && e.time >= e.clip.duration;
	}
	play(e, t) {
		let n = this.#e.length === 0;
		this.#e.push(Iu(e, +!!n, 1, n ? 0 : t));
	}
	setAdditive(e, t, n, r) {
		let i = this.#t.get(e);
		t === null ? i && Object.assign(i, {
			target: 0,
			rate: Fu(r)
		}) : i?.clip === t ? Object.assign(i, {
			target: n,
			rate: Fu(r)
		}) : this.#t.set(e, Iu(t, 0, n, r));
	}
	update(e, t) {
		for (let t of this.#e) Lu(t, e);
		let n = this.#e.at(-1);
		n !== void 0 && n.weight >= 1 && this.#e.splice(0, this.#e.length - 1);
		for (let r of this.#e) {
			let i = r.time;
			if (r.time += e, r !== n) continue;
			let { clip: a } = r;
			Ou(a.clip.events, i, r.time, a.duration, a.loop, (e) => {
				t.onEvent(e, a);
			});
		}
		for (let [t, n] of this.#t) {
			Lu(n, e), n.time += e;
			let { clip: r } = n;
			(!r.loop && n.time >= r.duration || n.weight <= 0 && n.target <= 0) && this.#t.delete(t);
		}
	}
	evaluate(e) {
		du(e), this.#e.forEach((t, n) => {
			let r = t.clip.evaluate(Math.max(0, t.time), this.#n);
			n === 0 ? e.set(r) : fu(e, e, r, t.weight);
		});
		for (let t of this.#t.values()) t.weight > 0 && mu(e, t.clip.evaluate(Math.max(0, t.time), this.#n), t.weight);
		return e;
	}
}, zu = class {
	#e;
	#t;
	#n = null;
	#r;
	#i = 0;
	constructor(e, t) {
		this.#e = e, this.#t = t;
	}
	get state() {
		return this.#n;
	}
	get clip() {
		return this.#r?.clip;
	}
	get variations() {
		return this.#r?.variations;
	}
	hasState(e) {
		return Object.hasOwn(this.#e.states, e);
	}
	start() {
		return this.enter(this.#e.initial, 0);
	}
	enter(e, t = oe) {
		let n = this.#e.states[e];
		if (n === void 0) throw Error(`Unknown state "${e}"`);
		return this.#a(e, n, t);
	}
	playClip(e, t = oe) {
		let n = this.#t.get(e);
		if (n === void 0) throw Error(`Unknown clip "${e}"`);
		let r = n.loop ? { clip: e } : {
			clip: e,
			exit: {
				to: this.#e.initial,
				fade: oe
			}
		};
		return this.#a(null, r, t);
	}
	trigger(e) {
		let t = this.#n ?? "*", n = this.#e.transitions.find((n) => n.trigger === e && (n.from.includes(t) || n.from.includes("*")));
		return n && this.enter(n.to, n.fade);
	}
	leave() {
		let e = this.#r?.exit;
		return e && this.enter(e.to, e.fade);
	}
	update(e, t) {
		this.#i += e;
		let n = this.#r?.exit;
		if (n !== void 0) return (n.after === void 0 ? t : this.#i >= n.after) ? this.enter(n.to, n.fade) : void 0;
	}
	#a(e, t, n) {
		let r = this.#n;
		return this.#n = e, this.#r = t, this.#i = 0, {
			from: r,
			to: e,
			clip: t.clip,
			fade: n
		};
	}
};
// ../core/src/math/affine.ts
function Bu() {
	return Float64Array.of(1, 0, 0, 1, 0, 0);
}
function Vu(e, t, n) {
	let [r = 1, i = 0, a = 0, o = 1, s = 0, c = 0] = t, [l = 1, u = 0, d = 0, f = 1, p = 0, m = 0] = n;
	return e[0] = r * l + a * u, e[1] = i * l + o * u, e[2] = r * d + a * f, e[3] = i * d + o * f, e[4] = r * p + a * m + s, e[5] = i * p + o * m + c, e;
}
function Hu(e, t) {
	let n = Math.cos(t.axis), r = Math.sin(t.axis), i = n * n * t.scaleX + r * r * t.scaleY, a = n * r * (t.scaleX - t.scaleY), o = r * r * t.scaleX + n * n * t.scaleY, s = Math.cos(t.rotation), c = Math.sin(t.rotation), l = s * i - c * a, u = c * i + s * a, d = s * a - c * o, f = c * a + s * o;
	return e[0] = l, e[1] = u, e[2] = d, e[3] = f, e[4] = t.pivotX + t.x - (l * t.pivotX + d * t.pivotY), e[5] = t.pivotY + t.y - (u * t.pivotX + f * t.pivotY), e;
}
function Uu(e, t) {
	let [n = 1, r = 0, i = 0, a = 1, o = 0, s = 0] = e;
	return {
		x: n * t.x + i * t.y + o,
		y: r * t.x + a * t.y + s
	};
}
function Wu(e, t) {
	let [n = 1, r = 0, i = 0, a = 1, o = 0, s = 0] = t, c = n * a - r * i;
	return Math.abs(c) < 1e-12 ? !1 : (e[0] = a / c, e[1] = -r / c, e[2] = -i / c, e[3] = n / c, e[4] = (i * s - a * o) / c, e[5] = (r * o - n * s) / c, !0);
}
var Gu = class {
	skeleton;
	world;
	data;
	#e = Bu();
	constructor(e) {
		this.skeleton = e, this.world = Array.from({ length: e.boneCount }, Bu), this.data = new Float32Array(e.boneCount * 8);
	}
	update(e) {
		let { skeleton: t, data: n } = this;
		for (let r = 0; r < t.boneCount; r++) {
			let i = r * su;
			Hu(this.#e, {
				pivotX: t.restX[r] ?? 0,
				pivotY: t.restY[r] ?? 0,
				x: e[i + cu.x] ?? 0,
				y: e[i + cu.y] ?? 0,
				rotation: e[i + cu.rotation] ?? 0,
				scaleX: e[i + cu.scaleX] ?? 1,
				scaleY: e[i + cu.scaleY] ?? 1,
				axis: t.restRotation[r] ?? 0
			});
			let a = this.world[r];
			if (a === void 0) continue;
			let o = this.world[t.parents[r] ?? -1];
			o === void 0 ? a.set(this.#e) : Vu(a, o, this.#e);
			let s = r * 8;
			n[s] = a[0] ?? 1, n[s + 1] = a[2] ?? 0, n[s + 2] = a[4] ?? 0, n[s + 4] = a[1] ?? 0, n[s + 5] = a[3] ?? 1, n[s + 6] = a[5] ?? 0;
		}
	}
}, Ku = new RegExp(f), qu = {
	spine: (e) => e.filter((e) => Ku.test(e)).sort(),
	ears: (e) => [d.earLeft, d.earRight].filter((t) => e.includes(t)),
	arms: (e) => [d.armLeft, d.armRight].filter((t) => e.includes(t))
};
function Ju(e) {
	return p.includes(e);
}
var Yu = class {
	names;
	parents;
	restX;
	restY;
	restRotation;
	#e;
	constructor(e) {
		this.names = e.bones.map((e) => e.name), this.#e = new Map(this.names.map((e, t) => [e, t])), this.parents = Int16Array.from(e.bones, (e) => e.parent === null ? -1 : this.#e.get(e.parent) ?? -1), this.restX = Float64Array.from(e.bones, (e) => e.rest.x), this.restY = Float64Array.from(e.bones, (e) => e.rest.y), this.restRotation = Float64Array.from(e.bones, (e) => e.rest.rotation);
	}
	get boneCount() {
		return this.names.length;
	}
	indexOf(e) {
		return this.#e.get(e);
	}
	resolve(e) {
		let t = e.startsWith("@") ? e.slice(1) : void 0;
		return (t === void 0 ? [e] : Ju(t) ? qu[t](this.names) : []).flatMap((e) => {
			let t = this.#e.get(e);
			return t === void 0 ? [] : [t];
		});
	}
	resolveAll(e) {
		return [...new Set(e.flatMap((e) => this.resolve(e)))];
	}
}, Xu = class {
	#e = /* @__PURE__ */ new Map();
	on(e, t) {
		let n = this.#e.get(e);
		return n === void 0 && (n = /* @__PURE__ */ new Set(), this.#e.set(e, n)), n.add(t), () => {
			this.off(e, t);
		};
	}
	off(e, t) {
		this.#e.get(e)?.delete(t);
	}
	emit(e, t) {
		for (let n of this.#e.get(e) ?? []) n(t);
	}
	clear() {
		this.#e.clear();
	}
}, Zu = class {
	id;
	rig;
	mesh;
	skeleton;
	clips;
	mirror;
	constructor(e, t, n, r) {
		this.id = e, this.rig = t.rig, this.mesh = t.mesh, this.skeleton = new Yu(t.rig), this.clips = new Map([...n].map(([e, t]) => [e, new Nu(t, this.skeleton)])), this.mirror = Float64Array.of(-1, 0, 0, 1, r, 0);
	}
	clip(e) {
		let t = this.clips.get(e);
		if (t === void 0) throw Error(`Unknown clip "${e}"`);
		return t;
	}
}, Qu = class {
	#e;
	#t;
	#n;
	#r = 1e400;
	#i;
	constructor(e, t) {
		this.#e = e, this.#t = t;
	}
	reset(e) {
		this.#n = e, this.#i = void 0, this.#r = e === void 0 ? 1e400 : this.#a(e);
	}
	update(e) {
		let t = this.#n;
		if (t === void 0 || (this.#r -= e, this.#r > 0)) return;
		let { clips: n } = t, r = n.length > 1 ? n.filter((e) => e !== this.#i) : n, i = r[Math.min(r.length - 1, Math.floor(this.#t() * r.length))] ?? n[0];
		if (i !== void 0) return this.#i = i, this.#r = (this.#e.get(i)?.duration ?? 0) + this.#a(t), i;
	}
	#a({ gap: [e, t] }) {
		return e + (t - e) * this.#t();
	}
}, $u = .25;
function ed(e) {
	return Math.floor((e - $u) * 25 + 1e-6) - 1;
}
function td(e, t, n, r) {
	let i = Math.max(0, ed(t));
	return (n ? [...e.frames].reverse() : e.frames).slice(i, i + r);
}
function nd(e) {
	return $u + (e.frames.length + 1) / 25;
}
function rd(e, t, n) {
	let { frames: r } = e, i = Math.min(r.length - 1, ed(t));
	return i < 0 ? null : r[n ? r.length - 1 - i : i] ?? null;
}
var id = 3, ad = 10, od = 4;
function sd(e, t) {
	if (t <= 0) return [];
	if (t < id) return e.slice(1, t).reverse();
	if (e.length - 1 - t < id) return e.slice(t + 1);
	let n = Math.max(od, Math.ceil(t / ad)), r = [];
	for (let i = t - n; i > 0; i -= n) r.push(e[i] ?? "");
	return r;
}
// ../core/src/scene/flight.ts
var $ = {
	start: 150,
	follow: 12,
	response: 28,
	maxSpeed: 6e3,
	turnRate: 9,
	ramp: .35,
	landDistance: 40,
	landSpeed: 90,
	landHold: .3,
	playback: 2,
	straighten: .3,
	wave: {
		amplitude: 12,
		length: 380,
		frequency: 1.4
	},
	step: 6,
	aim: 80,
	bendRadius: 1.3,
	sample: 20
}, cd = Su.cubicInOut;
function ld(e, t) {
	let n = e.map((e, n) => ({
		...e,
		half: t[n] ?? t.at(-1) ?? 0
	})), r = [0];
	for (let e = 1; e < n.length; e++) {
		let t = n[e - 1], i = n[e];
		t !== void 0 && i !== void 0 && r.push((r[e - 1] ?? 0) + Math.hypot(i.x - t.x, i.y - t.y));
	}
	let i = r[1] ?? 0, a = [];
	for (let e = 0; e < n.length; e++) {
		let t = n[e], o = (r[e] ?? 0) - i;
		if (t === void 0) continue;
		let s = n[e + 1];
		if (a.push({
			arc: o,
			x: t.x,
			y: t.y,
			half: t.half
		}), e < 2 || s === void 0) continue;
		let c = (r[e + 1] ?? 0) - (r[e] ?? 0), l = Math.max(1, Math.round(c / $.sample));
		for (let e = 1; e < l; e++) {
			let n = e / l;
			a.push({
				arc: o + c * n,
				x: t.x + (s.x - t.x) * n,
				y: t.y + (s.y - t.y) * n,
				half: t.half + (s.half - t.half) * n
			});
		}
	}
	let o = a.map((e, t) => {
		let n = a[Math.max(0, t - 1)] ?? e, r = a[Math.min(a.length - 1, t + 1)] ?? e, i = Math.hypot(r.x - n.x, r.y - n.y) || 1;
		return {
			...e,
			nx: -(r.y - n.y) / i,
			ny: (r.x - n.x) / i
		};
	}), s = e[1] ?? {
		x: 0,
		y: 0
	}, c = e[2] ?? s;
	return {
		samples: o,
		carried: s,
		neck: (r[2] ?? 0) - i,
		neckPoint: c,
		length: (r.at(-1) ?? 0) - i
	};
}
function ud(e) {
	return Math.floor(e * 25 + 1e-6);
}
var dd = class {
	phase = "rest";
	facing;
	offsetX = 0;
	offsetY = 0;
	#e;
	#t;
	#n;
	#r;
	#i;
	#a = 0;
	#o = [];
	#s;
	#c = 0;
	#l = 0;
	#u = 0;
	#d = 0;
	#f = 0;
	#p = 0;
	#m = 0;
	#h = 0;
	#g = 0;
	#_ = 0;
	#v = [];
	constructor(e, t) {
		this.#e = e, this.facing = t, this.#t = {
			right: ld(e.spine.right, e.halfWidths),
			left: ld(e.spine.left, e.halfWidths)
		};
		let n = Math.max(this.#t.right.samples.length, this.#t.left.samples.length);
		this.#n = new Float32Array(n * 2 * 4), this.#r = new Float32Array(n * 2 * 4), this.#i = new Float32Array(n * 2 * 4), this.#s = e.rect.right;
	}
	get restPoint() {
		let { carried: e } = this.#t[this.facing];
		return {
			x: this.offsetX + e.x,
			y: this.offsetY + e.y
		};
	}
	get sprite() {
		if (this.phase !== "takeoff" && this.phase !== "landing") return null;
		let e = this.#o[Math.min(this.#o.length - 1, ud(this.#c))];
		return e === void 0 || this.#c < 0 ? null : {
			id: e,
			rect: this.#s
		};
	}
	get ribbon() {
		return this.phase !== "fly" && this.phase !== "straighten" ? null : {
			texture: this.#e.pose[this.facing],
			rect: this.#e.rect[this.facing],
			vertices: this.#i,
			count: this.#a
		};
	}
	ahead(e) {
		let { pose: t, takeoff: n, landing: r } = this.#e, i = (e, t = 0) => e.slice(t, t + 15);
		switch (this.phase) {
			case "rest": return e ? [...i(n[this.facing]), t[this.facing]] : [];
			case "fly":
			case "straighten": return [
				t.right,
				t.left,
				...i(r.right),
				...i(r.left)
			];
			case "takeoff": return [
				...i(this.#o, Math.max(0, ud(this.#c))),
				t.right,
				t.left
			];
			case "landing": return [...i(this.#o, Math.max(0, ud(this.#c)))];
		}
	}
	update(e, t, n = !0) {
		switch (this.#_ += e, this.phase) {
			case "rest": {
				let e = this.restPoint;
				t !== null && n && Math.hypot(t.x - e.x, t.y - e.y) > $.start && this.#y("takeoff", this.#e.takeoff[this.facing], this.#e.rect[this.facing], -$u);
				return;
			}
			case "takeoff":
			case "landing":
				this.#c += this.#c < 0 ? e : e * $.playback, this.#c * 25 + 1e-6 >= this.#o.length && this.#x();
				return;
			case "fly":
				this.#C(e, t), this.#D();
				return;
			case "straighten":
				if (t !== null && Math.hypot(t.x - this.#l, t.y - this.#u) > $.landDistance * 2) {
					this.phase = "fly", this.#c = 0, this.#h = 0, this.#C(e, t), this.#D();
					return;
				}
				this.#w(e), this.phase === "straighten" && this.#D();
		}
	}
	#y(e, t, n, r = 0) {
		this.phase = e, this.#o = t, this.#s = n, this.#c = r;
	}
	#b(e, t) {
		let n = this.#e.rect[e], { carried: r } = this.#t[e];
		return {
			x: r.x - n.x + t.x,
			y: r.y - n.y + t.y
		};
	}
	#x() {
		this.phase === "takeoff" ? this.#S() : this.phase = "rest";
	}
	#S() {
		let e = this.#b(this.facing, this.#s);
		this.#l = this.offsetX + e.x, this.#u = this.offsetY + e.y, this.#d = 0, this.#f = 0, this.#p = this.facing === "right" ? 0 : Math.PI, this.#m = 0, this.#h = 0, this.#g = 1, this.#c = 0;
		let t = this.#t[this.facing];
		this.#v = [this.#l, this.#u];
		for (let e of t.samples) e.arc > 0 && this.#v.push(this.#l + e.x - t.carried.x, this.#u + e.y - t.carried.y);
		this.phase = "fly", this.#D();
	}
	#C(e, t) {
		this.#m += e, this.#c += e, this.#g = Math.min(this.#g, 1 - cd(au(this.#c / $.straighten, 0, 1)));
		let n = (t?.x ?? this.#l) - this.#l, r = (t?.y ?? this.#u) - this.#u, i = Math.hypot(n, r), a = Math.min($.maxSpeed, i * $.follow), o = .15 + .85 * cd(au(this.#m / $.ramp, 0, 1)), s = 1 - Math.exp(-$.response * o * e), c = i > 1e-6 ? Math.atan2(r, n) - this.#p : 0;
		c -= Q * Math.round(c / Q);
		let l = $.turnRate * e;
		this.#p += au(c, -l, l);
		let u = Math.hypot(this.#d, this.#f);
		u += (a * Math.max(.15, Math.cos(c)) - u) * s, this.#d = Math.cos(this.#p) * u, this.#f = Math.sin(this.#p) * u, this.#T(e);
		let d = u < $.landSpeed && (t === null || i < $.landDistance);
		if (this.#h = d ? this.#h + e : 0, this.#h >= $.landHold) {
			let e = this.#E(this.#t[this.facing].neck);
			(this.#l - e.x) * (this.facing === "right" ? 1 : -1) < 0 && (this.facing = this.facing === "right" ? "left" : "right"), this.#c = 0, this.phase = "straighten";
		}
	}
	#w(e) {
		if (this.#c < $.straighten) {
			this.#c += e;
			let t = Math.exp(-8 * e);
			this.#d *= t, this.#f *= t, this.#T(e), this.#g = Math.max(this.#g, cd(au(this.#c / $.straighten, 0, 1)));
			return;
		}
		let t = this.#e.rect[this.facing], n = this.#b(this.facing, t);
		this.offsetX = this.#l - n.x, this.offsetY = this.#u - n.y, this.#y("landing", this.#e.landing[this.facing], t);
	}
	#T(e) {
		this.#l += this.#d * e, this.#u += this.#f * e;
		let t = this.#v;
		t[0] = this.#l, t[1] = this.#u, Math.hypot(this.#l - (t[2] ?? this.#l), this.#u - (t[3] ?? this.#u)) > $.step && t.splice(2, 0, this.#l, this.#u);
		let n = this.#t[this.facing].length + 2 * $.step, r = 0;
		for (let e = 2; e < t.length; e += 2) if (r += Math.hypot((t[e] ?? 0) - (t[e - 2] ?? 0), (t[e + 1] ?? 0) - (t[e - 1] ?? 0)), r > n) {
			t.length = e + 2;
			break;
		}
	}
	#E(e) {
		let t = this.#v, n = 0, r = 1, i = 0;
		for (let a = 2; a < t.length; a += 2) {
			let o = t[a - 2] ?? 0, s = t[a - 1] ?? 0, c = t[a] ?? 0, l = t[a + 1] ?? 0, u = Math.hypot(c - o, l - s);
			if (!(u < 1e-6)) {
				if (r = (c - o) / u, i = (l - s) / u, n + u >= e || a + 2 >= t.length) {
					let t = e - n;
					return {
						x: o + r * t,
						y: s + i * t,
						tx: r,
						ty: i
					};
				}
				n += u;
			}
		}
		return {
			x: (t[0] ?? 0) + r * e,
			y: (t[1] ?? 0) + i * e,
			tx: r,
			ty: i
		};
	}
	#D() {
		let e = this.#t[this.facing], t = this.#e.rect[this.facing], n = Math.max(0, e.samples.findIndex((t) => t.arc >= e.neck + $.aim)), r = this.#E(e.samples[n]?.arc ?? e.neck), i = e.samples[n] ?? {
			x: e.neckPoint.x,
			y: e.neckPoint.y
		}, a = Math.atan2(r.y - this.#u, r.x - this.#l) - Math.atan2(i.y - e.carried.y, i.x - e.carried.x), o = Math.cos(a), s = Math.sin(a), c = Math.min(1, Math.hypot(this.#d, this.#f) / $.maxSpeed), { amplitude: l, length: u, frequency: d } = $.wave, f = this.#l + (e.neckPoint.x - e.carried.x) * o - (e.neckPoint.y - e.carried.y) * s, p = this.#u + (e.neckPoint.x - e.carried.x) * s + (e.neckPoint.y - e.carried.y) * o, m = Math.atan2(e.neckPoint.y - e.carried.y, e.neckPoint.x - e.carried.x) + a, h = e.neck, g = this.#n, _ = 0;
		for (let n of e.samples) {
			let r;
			if (n.arc > e.neck) {
				let e = n.arc - h, t = this.#E(n.arc), i = Math.atan2(t.y - p, t.x - f) - m;
				i -= Q * Math.round(i / Q);
				let a = e / ($.bendRadius * Math.max(n.half, 1));
				m += au(i, -a, a), f += Math.cos(m) * e, p += Math.sin(m) * e, h = n.arc, r = {
					x: f,
					y: p,
					tx: Math.cos(m),
					ty: Math.sin(m)
				};
			}
			let i = l * c * (1 - this.#g) * au((n.arc - e.neck) / 150, 0, 1) * Math.sin(Q * (n.arc - e.neck) / u - Q * d * this.#_);
			for (let a of [-1, 1]) {
				let c = n.x + n.nx * n.half * a, l = n.y + n.ny * n.half * a, u = c - e.carried.x, d = l - e.carried.y, f = n.half * a + i, p = r === void 0 ? this.#l + u * o - d * s : r.x - r.ty * f, m = r === void 0 ? this.#u + u * s + d * o : r.y + r.tx * f;
				this.#r[_] = this.#l + u - this.offsetX, this.#r[_ + 1] = this.#u + d - this.offsetY, g[_++] = p - this.offsetX, g[_++] = m - this.offsetY, g[_++] = (c - t.x) / t.width, g[_++] = (l - t.y) / t.height;
			}
		}
		this.#a = _ / 4, this.#g > 0 && this.#O(e, this.#g);
		let ee = this.#a / 2;
		for (let e = 0; e < ee; e++) this.#i.set(g.subarray(e * 8, e * 8 + 8), (ee - 1 - e) * 8);
	}
	#O(e, t) {
		let n = this.#n, r = this.#r, i = e.samples.length, a = (e, t) => ({
			x: ((e[t * 8] ?? 0) + (e[t * 8 + 4] ?? 0)) / 2,
			y: ((e[t * 8 + 1] ?? 0) + (e[t * 8 + 5] ?? 0)) / 2
		}), o = Array.from({ length: i }, (e, t) => a(n, t)), s = Array.from({ length: i }, (e, t) => a(r, t)), c = (e, t) => {
			let n = e[Math.min(t, i - 2)] ?? {
				x: 0,
				y: 0
			}, r = e[Math.min(t, i - 2) + 1] ?? n;
			return Math.atan2(r.y - n.y, r.x - n.x);
		}, l = (e, t) => {
			let n = e[t] ?? {
				x: 0,
				y: 0
			}, r = e[t + 1] ?? n;
			return Math.hypot(r.x - n.x, r.y - n.y);
		}, u = 0;
		e.samples.forEach((t, n) => {
			Math.abs(t.arc) < Math.abs(e.samples[u]?.arc ?? 1e400) && (u = n);
		});
		let d = Array(i).fill(0), f = (e, t) => t + (e - t) - Q * Math.round((e - t) / Q);
		d[u] = f(c(s, u) - c(o, u), 0);
		for (let e = u + 1; e < i; e++) d[e] = f(c(s, e) - c(o, e), d[e - 1] ?? 0);
		for (let e = u - 1; e >= 0; e--) d[e] = f(c(s, e) - c(o, e), d[e + 1] ?? 0);
		let p = o[u] ?? {
			x: 0,
			y: 0
		}, m = s[u] ?? p, h = Array(i);
		h[u] = {
			x: p.x + (m.x - p.x) * t,
			y: p.y + (m.y - p.y) * t
		};
		let g = (e) => {
			let n = c(o, e) + (d[e] ?? 0) * t, r = l(o, e) + (l(s, e) - l(o, e)) * t;
			return {
				x: Math.cos(n) * r,
				y: Math.sin(n) * r
			};
		};
		for (let e = u + 1; e < i; e++) {
			let t = g(e - 1), n = h[e - 1] ?? p;
			h[e] = {
				x: n.x + t.x,
				y: n.y + t.y
			};
		}
		for (let e = u - 1; e >= 0; e--) {
			let t = g(e), n = h[e + 1] ?? p;
			h[e] = {
				x: n.x - t.x,
				y: n.y - t.y
			};
		}
		for (let e = 0; e < i; e++) {
			let i = c(o, e), a = c(s, e), l = i + (d[e] ?? 0) * t, u = h[e] ?? p, f = o[e] ?? u, m = s[e] ?? u;
			for (let o of [e * 8, e * 8 + 4]) {
				let e = (n[o] ?? 0) - f.x, s = (n[o + 1] ?? 0) - f.y, c = (r[o] ?? 0) - m.x, d = (r[o + 1] ?? 0) - m.y, p = e * Math.cos(i) + s * Math.sin(i), h = -e * Math.sin(i) + s * Math.cos(i), g = c * Math.cos(a) + d * Math.sin(a), _ = -c * Math.sin(a) + d * Math.cos(a), ee = p + (g - p) * t, te = h + (_ - h) * t;
				n[o] = u.x + ee * Math.cos(l) - te * Math.sin(l), n[o + 1] = u.y + ee * Math.sin(l) + te * Math.cos(l);
			}
		}
	}
}, fd = "variation", pd = class {
	id;
	ready;
	x;
	y;
	scale;
	facing;
	#e;
	#t = Bu();
	#n = [];
	#r;
	#i;
	#a = 0;
	#o = 0;
	#s;
	#c = 0;
	#l = !1;
	#u;
	#d = null;
	#f = !1;
	constructor(e, t, n) {
		this.id = e, this.x = t.x ?? 0, this.y = t.y ?? 0, this.scale = t.scale ?? 1, this.facing = t.facing ?? "right", this.#e = n, this.ready = this.#h(t);
	}
	get isReady() {
		return this.#r !== void 0 && !this.#l;
	}
	get state() {
		return this.#r?.machine.state ?? null;
	}
	follow(e, t) {
		this.#d = {
			x: e,
			y: t
		};
	}
	stopFollowing() {
		this.#d = null;
	}
	get flight() {
		return this.#u?.phase ?? "rest";
	}
	play(e, t = {}) {
		this.#D((n) => {
			let { machine: r } = n, i = this.#y(n, e);
			i !== void 0 && !r.hasState(e) ? this.#T(() => {
				this.#C(n, i);
			}) : !r.hasState(e) && r.variations?.clips.includes(e) === !0 ? n.mixer.setAdditive(fd, n.form.clip(e), 1, 0) : this.#k(n, r.hasState(e) ? r.enter(e, t.fade) : r.playClip(e, t.fade));
		});
	}
	trigger(e) {
		this.#D((t) => {
			if (e === "turn") {
				this.#v(t);
				return;
			}
			let n = t.machine.trigger(e);
			n && this.#k(t, n);
		});
	}
	setSkin(e) {
		return this.ready.then(async () => {
			let t = this.#j(), { skin: n, layers: r } = await this.#g(t.form, e);
			Object.assign(t, {
				skin: n,
				layers: r
			});
		});
	}
	get form() {
		return this.#j().form;
	}
	get skin() {
		return this.#j().skin;
	}
	get layers() {
		return this.#j().layers;
	}
	get transform() {
		return this.#t;
	}
	get palette() {
		return this.#j().palette.data;
	}
	get spriteFrame() {
		return this.#u?.sprite?.id ?? this.#x()?.id ?? null;
	}
	get spriteRect() {
		return this.#u?.sprite?.rect ?? null;
	}
	get ribbon() {
		return this.#u?.ribbon ?? null;
	}
	get spriteAhead() {
		let e = this.#i, t = this.#b();
		return [
			...this.#u?.ahead(this.#d !== null) ?? [],
			...e === void 0 ? [] : td(e.sequence, e.elapsed, e.back, 15),
			...t === void 0 ? [] : [t]
		];
	}
	get time() {
		return this.#c;
	}
	update(e) {
		let t = this.#r;
		if (t === void 0 || this.#l) return;
		this.#c += e;
		let n = this.#p(t, e);
		if (n === void 0) {
			if (this.#i === void 0) {
				let n = t.machine.update(e, t.mixer.currentFinished);
				n && this.#k(t, n);
				let r = this.#d === null ? t.variations.update(e) : void 0;
				r !== void 0 && this.#S(t, r);
			} else {
				let n = this.#i;
				n.state && n.sequence.loopFrom !== void 0 && (this.#o += e, this.#s ??= t.variations.update(e)), this.#E(t, n, e);
			}
		}
		t.mixer.update(e, t.listener);
		let r = this.#i !== void 0 || n !== void 0;
		this.#a = au(this.#a + (r ? e : -e) / $u, 0, 1);
		let i = t.mixer.evaluate(t.pose);
		this.#a > 0 && pu(i, this.#a * this.#a * (3 - 2 * this.#a)), t.palette.update(i);
		let a = t.form.skeleton, o = this.#u;
		if (Hu(this.#t, {
			pivotX: a.restX[0] ?? 0,
			pivotY: a.restY[0] ?? 0,
			x: this.x - (a.restX[0] ?? 0) + (o?.offsetX ?? 0) * this.scale,
			y: this.y - (a.restY[0] ?? 0) + (o?.offsetY ?? 0) * this.scale,
			rotation: 0,
			scaleX: this.scale,
			scaleY: this.scale,
			axis: 0
		}), this.#f) return;
		let s = this.#x();
		this.facing === "left" && s?.asIs !== !0 && Vu(this.#t, this.#t, t.form.mirror);
		let c = t.palette.world[0];
		s !== null && c !== void 0 && Vu(this.#t, this.#t, c);
	}
	markRemoved() {
		this.#l = !0, this.#n.length = 0;
	}
	#p(e, t) {
		let n = e.layers.kind === "board" ? e.layers.flight : void 0;
		if (n === void 0 || this.#u === void 0 && this.#d === null) return;
		let r = this.#u ??= new dd(n, this.facing), i = e.form.skeleton, a = i.restX[0] ?? 0, o = i.restY[0] ?? 0, s = this.#d === null || this.scale <= 0 ? null : {
			x: (this.#d.x - this.x) / this.scale + a,
			y: (this.#d.y - this.y) / this.scale + o
		};
		r.phase === "rest" && (r.facing = this.facing), r.update(t, s, this.#i === void 0);
		let c = r.sprite !== null || r.ribbon !== null;
		if (c !== this.#f) {
			this.#f = c;
			let t = this.#m(e), n = c ? 1 : -1;
			r.offsetX += n * t.x, r.offsetY += n * t.y, c || (this.facing = r.facing, e.variations.reset(e.machine.variations));
		}
		return r.phase === "rest" ? void 0 : r.phase;
	}
	#m(e) {
		let t = e.palette.world[0], n = e.form.skeleton.restX[0] ?? 0, r = e.form.skeleton.restY[0] ?? 0;
		if (t === void 0) return {
			x: 0,
			y: 0
		};
		let [i = 1, a = 0, o = 0, s = 1, c = 0, l = 0] = t;
		return {
			x: i * n + o * r + c - n,
			y: a * n + s * r + l - r
		};
	}
	async #h(e) {
		try {
			let [t, n] = await Promise.all([this.#e.form(e.form), this.#e.animations()]), { skin: r, layers: i } = await this.#g(t, e.skin), a = new zu(n.stateMachine, n.clips), o = {
				form: t,
				mixer: new Ru(t.skeleton.boneCount),
				machine: a,
				pose: uu(t.skeleton.boneCount),
				palette: new Gu(t.skeleton),
				listener: { onEvent: (e, t) => {
					this.#e.renderer.onEvent?.(this, e.name), this.#e.emit("event", {
						instance: this,
						name: e.name,
						clip: t.name,
						state: a.state
					});
				} },
				variations: new Qu(n.clips, this.#e.random),
				skin: r,
				layers: i
			};
			this.#k(o, o.machine.start());
			for (let e of this.#n.splice(0)) this.#_(e, o);
			this.#r = o, this.update(0), this.#e.emit("ready", { instance: this });
		} catch (e) {
			throw this.#e.emit("error", {
				instance: this,
				error: e
			}), e;
		}
	}
	async #g(e, t) {
		let n = typeof t == "string" ? await this.#e.skin(t) : wl("skin", t, "skin"), r = n.forms[e.id];
		if (r === void 0) throw Error(`Skin "${n.id}" has no layers for form "${e.id}"`);
		return await this.#e.renderer.prepare(e, n), {
			skin: n,
			layers: r
		};
	}
	#_(e, t) {
		try {
			e(t);
		} catch (e) {
			this.#e.emit("error", {
				instance: this,
				error: e
			});
		}
	}
	#v(e) {
		let t = e.layers.kind === "board" ? e.layers.turn : void 0;
		t !== void 0 && this.#T(() => {
			this.#C(e, {
				sequence: t,
				left: !1
			}, !0);
		});
	}
	#y(e, t) {
		if (e.layers.kind !== "board") return;
		let n = this.facing === "left" ? e.layers.spritesLeft?.[t] : void 0;
		if (n !== void 0) return {
			sequence: n,
			left: !0
		};
		let r = e.layers.sprites?.[t];
		return r && {
			sequence: r,
			left: !1
		};
	}
	#b() {
		let e = this.#r?.layers;
		return this.facing === "left" && e?.kind === "board" ? e.restLeft : void 0;
	}
	#x() {
		let e = this.#i, t = e && rd(e.sequence, e.elapsed, e.back);
		if (e && t) return {
			id: t,
			asIs: e.turns || e.left
		};
		let n = this.#b();
		return n === void 0 ? null : {
			id: n,
			asIs: !0
		};
	}
	#S(e, t) {
		let n = this.#y(e, t);
		n === void 0 ? e.mixer.setAdditive(fd, e.form.clip(t), 1, 0) : this.#C(e, n);
	}
	#C(e, { sequence: t, left: n }, r = !1, i = !1) {
		let a = this.#a >= 1 ? $u : 0;
		this.#i = {
			sequence: t,
			turns: r,
			back: r && this.facing === "left",
			state: i,
			left: n,
			elapsed: a
		}, e.mixer.setAdditive(fd, null, 0, $u);
	}
	#w(e) {
		let t = e.machine.clip, n = t === void 0 ? void 0 : this.#y(e, t);
		n?.sequence.loopFrom !== void 0 && (this.#C(e, n, !1, !0), n.sequence.loopFrom === 0 && this.#i && (this.#i.elapsed += .04));
	}
	#T(e) {
		let t = this.#i;
		if (t?.then !== void 0) {
			t.then = e;
			return;
		}
		let n = t?.state === !0 && t.sequence.loopFrom === 0 ? sd(t.sequence.frames, Math.min(t.sequence.frames.length - 1, ed(t.elapsed))) : [];
		if (t === void 0 || n.length === 0) {
			e();
			return;
		}
		let r = $u + .04;
		this.#i = {
			sequence: { frames: n },
			turns: !1,
			back: !1,
			state: !1,
			left: t.left,
			elapsed: r,
			then: e
		};
	}
	#E(e, t, n) {
		if (t.elapsed += n, t.elapsed + 1e-6 < nd(t.sequence)) return;
		let { loopFrom: r } = t.sequence;
		if (r !== void 0) {
			if (t.elapsed -= (t.sequence.frames.length - r) / 25, !t.state) return;
			let n = e.machine.update(this.#o, e.mixer.currentFinished);
			if (this.#o = 0, n) {
				this.#k(e, n);
				return;
			}
			let i = this.#s;
			this.#s = void 0, i !== void 0 && this.#S(e, i);
		} else if (this.#i = void 0, t.then !== void 0) t.then();
		else if (t.state) {
			let t = e.machine.leave();
			t && this.#k(e, t);
		} else t.turns && (this.facing = t.back ? "right" : "left", e.variations.reset(e.machine.variations)), this.#w(e);
	}
	#D(e) {
		this.#l || this.#i?.turns === !0 || this.flight !== "rest" || (this.#r ? e(this.#r) : this.#n.push(e));
	}
	#O(e, t) {
		e.mixer.setAdditive(fd, null, 0, t), e.variations.reset(void 0);
	}
	#k(e, t) {
		this.#T(() => {
			this.#A(e, t);
		});
	}
	#A(e, t) {
		this.#i = void 0, this.#o = 0, this.#s = void 0, e.mixer.play(e.form.clip(t.clip), t.fade), this.#O(e, t.fade), e.variations.reset(e.machine.variations);
		let n = this.#y(e, t.clip);
		n !== void 0 && this.#C(e, n, !1, !0), (t.from !== t.to || t.to === null) && this.#e.emit("state", {
			instance: this,
			from: t.from,
			to: t.to,
			clip: t.clip
		});
	}
	#j() {
		if (this.#r === void 0) throw Error(`Mascot ${this.id} is not ready`);
		return this.#r;
	}
}, md = .1, hd = class {
	renderer;
	#e;
	#t = new Xu();
	#n = [];
	#r;
	#i = Bu();
	#a = 1;
	#o = 0;
	#s = !1;
	constructor(e, t, n) {
		this.renderer = e, this.#e = t, this.#r = n;
	}
	get instances() {
		return this.#n;
	}
	add(e) {
		if (this.#s) throw Error("The view is destroyed");
		let t = this.#a++, n = new pd(t, e, {
			...this.#e,
			renderer: this.renderer,
			random: Cu(this.#r + t),
			emit: (e, t) => {
				this.#t.emit(e, t);
			}
		});
		return n.ready.catch(() => void 0), this.#n.push(n), n;
	}
	remove(e) {
		let t = this.#n.indexOf(e);
		t < 0 || (this.#n.splice(t, 1), e.markRemoved());
	}
	on(e, t) {
		return this.#t.on(e, t);
	}
	off(e, t) {
		this.#t.off(e, t);
	}
	instanceAt(e) {
		for (let t = this.#n.length - 1; t >= 0; t--) {
			let n = this.#n[t];
			if (n?.isReady !== !0 || !Wu(this.#i, n.transform)) continue;
			let r = Uu(this.#i, e), { bounds: i } = n.form.rig;
			if (r.x >= i.x && r.x <= i.x + i.width && r.y >= i.y && r.y <= i.y + i.height) return n;
		}
	}
	timeScale = 1;
	update(e) {
		this.step(Math.min(Math.max(e, 0), md) * this.timeScale);
	}
	step(e) {
		this.#o += e;
		for (let t of this.#n) t.update(e);
	}
	render() {
		this.#s || this.renderer.render({
			time: this.#o,
			instances: this.#n.filter((e) => e.isReady)
		});
	}
	tick(e) {
		this.update(e), this.render();
	}
	destroy() {
		if (!this.#s) {
			this.#s = !0;
			for (let e of this.#n.splice(0)) e.markRemoved();
			this.#t.clear(), this.renderer.destroy();
		}
	}
}, gd = class e {
	bundle;
	#e;
	#t = /* @__PURE__ */ new Map();
	constructor(e, t) {
		this.bundle = e, this.#e = t;
	}
	static async load(t, n) {
		return new e(await jl.open(t, n.fetcher), n);
	}
	createView(e, t = {}) {
		return new hd(this.#e.renderer(e, {
			bundle: this.bundle,
			pixelRatio: t.pixelRatio ?? 1
		}), {
			form: (e) => this.form(e),
			animations: () => this.animations(),
			skin: (e) => this.skin(e)
		}, this.#e.seed ?? 0);
	}
	form(e) {
		let t = this.#t.get(e);
		return t === void 0 && (t = Promise.all([this.bundle.form(e), this.bundle.animations()]).then(([t, n]) => new Zu(e, t, n.clips, this.bundle.manifest.canvas.width)), t.catch(() => this.#t.delete(e)), this.#t.set(e, t)), t;
	}
	animations() {
		return this.bundle.animations();
	}
	skin(e) {
		return this.bundle.skin(e);
	}
};
// ../core/src/scene/layout.ts
function _d(e, t, n = 0) {
	let { bounds: r } = e, i = e.bones[0]?.rest ?? {
		x: 0,
		y: 0
	}, a = Math.max(0, Math.min((t.width - 2 * n) / r.width, (t.height - 2 * n) / r.height)), o = r.x + r.width / 2, s = r.y + r.height / 2;
	return {
		x: t.x + t.width / 2 + (i.x - o) * a,
		y: t.y + t.height / 2 + (i.y - s) * a,
		scale: a
	};
}
// ../webgl/src/palette.ts
function vd(e, t, n = Bu()) {
	let r = t * 8;
	return n[0] = e[r] ?? 1, n[1] = e[r + 4] ?? 0, n[2] = e[r + 1] ?? 0, n[3] = e[r + 5] ?? 1, n[4] = e[r + 2] ?? 0, n[5] = e[r + 6] ?? 0, n;
}
var yd = {
	lifetime: {
		min: .7,
		max: 1.4
	},
	speed: {
		min: 30,
		max: 110
	},
	rise: -60,
	drag: 1.6,
	size: {
		min: 6,
		max: 16
	}
}, bd = class {
	data;
	#e;
	#t;
	#n;
	#r = 0;
	constructor(e, t) {
		this.data = new Float32Array(e * 4), this.#e = new Float32Array(e * 2), this.#t = new Float32Array(e), this.#n = t;
	}
	get count() {
		return this.#r;
	}
	get capacity() {
		return this.#t.length;
	}
	burst(e, t, n, r) {
		let i = this.#n, a = (e) => e.min + (e.max - e.min) * i();
		for (let o = 0; o < n && this.#r < this.capacity; o++) {
			let n = this.#r++, o = i() * Math.PI * 2, s = Math.sqrt(i()) * r, c = n * 4;
			this.data[c] = e + Math.cos(o) * s, this.data[c + 1] = t + Math.sin(o) * s, this.data[c + 2] = 1, this.data[c + 3] = a(yd.size);
			let l = a(yd.speed);
			this.#e[n * 2] = Math.cos(o) * l, this.#e[n * 2 + 1] = Math.sin(o) * l + yd.rise, this.#t[n] = a(yd.lifetime);
		}
	}
	update(e) {
		let t = Math.exp(-yd.drag * e);
		for (let n = 0; n < this.#r;) {
			let r = n * 4, i = (this.data[r + 2] ?? 0) - e / (this.#t[n] ?? 1);
			if (i <= 0) {
				this.#i(n);
				continue;
			}
			let a = (this.#e[n * 2] ?? 0) * t, o = (this.#e[n * 2 + 1] ?? 0) * t;
			this.#e[n * 2] = a, this.#e[n * 2 + 1] = o, this.data[r] = (this.data[r] ?? 0) + a * e, this.data[r + 1] = (this.data[r + 1] ?? 0) + o * e, this.data[r + 2] = i, n++;
		}
	}
	#i(e) {
		let t = --this.#r;
		this.data.copyWithin(e * 4, t * 4, (t + 1) * 4), this.#e.copyWithin(e * 2, t * 2, t * 2 + 2), this.#t[e] = this.#t[t] ?? 1;
	}
}, xd = Ll("particle", [["float", "v_life"]]), Sd = {
	key: "particles",
	vertex: [a("particle-vertex", "\nlayout(location = 0) in vec4 a_particle;\n\nvoid main() {\n  gl_Position = projectRest(a_particle.xy);\n  gl_PointSize = a_particle.w * modelScale() * (0.4 + 0.6 * a_particle.z);\n  v_life = a_particle.z;\n}", [Rl, xd.vertex])],
	fragment: [a("particle-main", "\nvoid main() {\n  float glow = smoothstep(0.5, 0.0, length(gl_PointCoord - 0.5)) * v_life;\n  if (glow < 0.003) discard;\n  o_color = vec4(u_particles.rgb * glow, glow * 0.8);\n}", [Ul, xd.fragment])]
}, Cd = 512;
function wd(e) {
	let { form: t, palette: n } = e;
	return Uu(vd(n, t.skeleton.indexOf(d.head) ?? 0), t.rig.landmarks.headCenter);
}
function Td() {
	let t = /* @__PURE__ */ new Map();
	return {
		uniforms: [{ name: "particles" }],
		silhouette: !1,
		event(e, n) {
			let r = t.get(n.id);
			r === void 0 && (r = new bd(Cd, Cu(n.id)), t.set(n.id, r));
			let { x: i, y: a } = wd(n);
			r.burst(i, a, e.count, n.form.rig.landmarks.headRadius);
		},
		front(n, r) {
			let i = t.get(r.instance.id);
			i !== void 0 && (i.update(r.dt), i.count !== 0 && (r.block.setColor("particles", e(n.color)), r.drawPoints(Sd, i.data, i.count)));
		},
		retain(e) {
			for (let n of t.keys()) e.has(n) || t.delete(n);
		}
	};
}
// ../webgl/src/effects/shadow.ts
var Ed = {
	x: .06,
	y: .1
}, Dd = {
	key: "shadow",
	vertex: [Bl],
	fragment: [a("shadow-main", "\nvoid main() {\n  float alpha = smoothstep(-6.0, 4.0, silhouetteDistance()) * u_shadow.a;\n  if (alpha < 0.003) discard;\n  o_color = vec4(u_shadow.rgb * alpha, alpha);\n}", [Ul, ql])]
}, Od = Bu(), kd = {
	uniforms: [{ name: "shadow" }],
	silhouette: !0,
	behind(t, n) {
		let r = n.instance.form.rig.landmarks.headRadius;
		Hu(Od, {
			pivotX: 0,
			pivotY: 0,
			x: Ed.x * r,
			y: Ed.y * r,
			rotation: 0,
			scaleX: 1,
			scaleY: 1,
			axis: 0
		}), n.block.setColor("shadow", e(t.color), t.opacity), n.setModel(Od), n.drawMesh(Dd), n.setModel();
	}
};
// ../webgl/src/effects/effect.ts
function Ad(e, t) {
	return e[t.type];
}
// ../webgl/src/effects/index.ts
function jd() {
	return {
		glow: nu,
		outline: ru,
		particles: Td(),
		shadow: kd
	};
}
// ../webgl/src/shaders/uniform-block.ts
var Md = 4, Nd = "Draw", Pd = class {
	#e = /* @__PURE__ */ new Map();
	floatCount;
	constructor(e) {
		let t = 0;
		for (let n of e) {
			let e = n.length ?? 1, r = this.#e.get(n.name);
			if (r !== void 0) {
				if (r.length !== e) throw Error(`Uniform "${n.name}" declared twice`);
			} else this.#e.set(n.name, {
				offset: t,
				length: e
			}), t += e * Md;
		}
		this.floatCount = t;
	}
	offsetOf(e, t = 0) {
		let n = this.#e.get(e);
		if (n === void 0) throw Error(`Unknown uniform "${e}"`);
		if (t < 0 || t >= n.length) throw RangeError(`Uniform "${e}[${t}]" out of range`);
		return n.offset + t * Md;
	}
	glsl() {
		return `layout(std140) uniform ${Nd} {\n${[...this.#e].map(([e, { length: t }]) => t === 1 ? `  vec4 u_${e};` : `  vec4 u_${e}[${t}];`).join("\n")}\n};`;
	}
}, Fd = class {
	layout;
	data;
	constructor(e) {
		this.layout = e, this.data = new Float32Array(e.floatCount);
	}
	set(e, t, n = 0, r = 0, i = 0, a = 0) {
		let o = this.layout.offsetOf(e, a);
		this.data[o] = t, this.data[o + 1] = n, this.data[o + 2] = r, this.data[o + 3] = i;
	}
	setColor(e, t, n = 1) {
		this.set(e, t[0], t[1], t[2], n);
	}
	write(e, t) {
		this.data.set(t, this.layout.offsetOf(e));
	}
}, Id = (e) => e.split("\n").map((e, t) => `${String(t + 1).padStart(4)}  ${e}`).join("\n"), Ld = class {
	#e;
	#t;
	#n = /* @__PURE__ */ new Map();
	constructor(e, t) {
		this.#e = e, this.#t = t;
	}
	get size() {
		return this.#n.size;
	}
	use(e) {
		let t = `${e.key}|${u(e.defines ?? {})}`, n = this.#n.get(t);
		return n === void 0 && (n = this.#r(e, t), this.#n.set(t, n)), this.#e.useProgram(n), n;
	}
	clear() {
		for (let e of this.#n.values()) this.#e.deleteProgram(e);
		this.#n.clear();
	}
	#r(e, t) {
		let n = this.#e, r = e.defines ?? {}, i = this.#i(n.VERTEX_SHADER, l(e.vertex, r, this.#t), t), a = this.#i(n.FRAGMENT_SHADER, l(e.fragment, r, this.#t), t), o = n.createProgram();
		if (n.attachShader(o, i), n.attachShader(o, a), n.linkProgram(o), n.deleteShader(i), n.deleteShader(a), n.getProgramParameter(o, n.LINK_STATUS) !== !0) {
			let e = n.getProgramInfoLog(o) ?? "";
			throw n.deleteProgram(o), Error(`Program "${t}" failed to link: ${e}`);
		}
		let s = n.getUniformBlockIndex(o, Nd);
		s !== n.INVALID_INDEX && n.uniformBlockBinding(o, s, 0), n.useProgram(o);
		for (let [e, t] of Object.entries(Pl)) {
			let r = n.getUniformLocation(o, `u_${e}`);
			r !== null && n.uniform1i(r, t);
		}
		return o;
	}
	#i(e, t, n) {
		let r = this.#e, i = r.createShader(e);
		if (i === null) throw Error(`Cannot create a shader for "${n}"`);
		if (r.shaderSource(i, t), r.compileShader(i), r.getShaderParameter(i, r.COMPILE_STATUS) !== !0) {
			let e = r.getShaderInfoLog(i) ?? "";
			throw r.deleteShader(i), Error(`Shader of "${n}" failed to compile: ${e}\n${Id(t)}`);
		}
		return i;
	}
}, Rd = {
	float32x2: {
		type: "FLOAT",
		normalized: !1
	},
	float32x4: {
		type: "FLOAT",
		normalized: !1
	},
	uint8x4: {
		type: "UNSIGNED_BYTE",
		normalized: !1
	},
	unorm8x4: {
		type: "UNSIGNED_BYTE",
		normalized: !0
	}
};
function zd(e, t) {
	e.deleteVertexArray(t.vao);
	for (let n of t.buffers) e.deleteBuffer(n);
}
function Bd(e, t, n) {
	let r = e.createVertexArray();
	e.bindVertexArray(r);
	let i = e.createBuffer();
	e.bindBuffer(e.ARRAY_BUFFER, i), e.bufferData(e.ARRAY_BUFFER, n, e.STATIC_DRAW);
	for (let [n, r] of Object.entries(t.mesh.attributes)) {
		let t = Nl[n], i = Rd[r.format];
		e.enableVertexAttribArray(t), e.vertexAttribPointer(t, re[r.format].components, e[i.type], i.normalized, r.stride, r.offset);
	}
	let a = e.createBuffer();
	return e.bindBuffer(e.ELEMENT_ARRAY_BUFFER, a), e.bufferData(e.ELEMENT_ARRAY_BUFFER, new Uint16Array(n, t.mesh.indices.offset, t.mesh.indices.count), e.STATIC_DRAW), e.bindVertexArray(null), {
		vao: r,
		buffers: [i, a],
		count: t.mesh.indices.count
	};
}
function Vd(e) {
	return Hd(e, 2, Float32Array.of(0, 0, 1, 0, 0, 1, 1, 1), e.STATIC_DRAW);
}
function Hd(e, t, n, r) {
	let i = e.createVertexArray();
	e.bindVertexArray(i);
	let a = e.createBuffer();
	return e.bindBuffer(e.ARRAY_BUFFER, a), e.bufferData(e.ARRAY_BUFFER, n, r), e.enableVertexAttribArray(0), e.vertexAttribPointer(0, t, e.FLOAT, !1, 0, 0), e.bindVertexArray(null), {
		vao: i,
		buffers: [a],
		count: n.length / t
	};
}
// ../webgl/src/materials/material.ts
function Ud(e) {
	return e.kind === "board" ? e.arms : e.material.arms;
}
function Wd(e, t) {
	return e[t.kind];
}
// ../webgl/src/materials/board.ts
var Gd = Ql((e) => a(`surface-board:${e}`, "\nuniform sampler2D u_albedo;\nuniform sampler2D u_bare;\nvec4 surface() {\n  vec2 uv = restUv();\n  return armCut(uv) > 0.0 ? texture(u_bare, uv) : texture(u_albedo, uv);\n}", [Wl, Zl[e]])), Kd = {
	uniforms: [],
	requirements: (e) => ({
		textures: [
			e.texture,
			e.bare,
			...e.turn?.frames ?? []
		],
		levels: []
	}),
	surface: (e, t) => Gd[t],
	bind: (e, t) => t.texture("albedo", e.texture) !== void 0 && t.texture("bare", e.bare) !== void 0
}, qd = /* @__PURE__ */ new WeakMap();
function Jd(e) {
	let t = qd.get(e);
	if (t === void 0) {
		let { mesh: n } = e.rig, r = Dl(e.mesh, n.attributes.body, n.vertexCount);
		t = 1;
		for (let e = 0; e < r.length; e += 2) t = Math.max(t, r[e] ?? 0);
		qd.set(e, t);
	}
	return t;
}
// ../webgl/src/materials/patterns.ts
var Yd = [
	{ name: "patternParams" },
	{ name: "landmarks0" },
	{ name: "landmarks1" }
], Xd = a("pattern-body-region", "\nfloat bodyRegion(float s) {\n  float spine = u_patternParams.z;\n  float head = u_patternParams.w;\n  return smoothstep(head * 0.8, head * 1.5, s) * smoothstep(spine * 0.97, spine * 0.8, s);\n}\nvec2 patternSpace() { return v_body / u_patternParams.x + u_patternParams.y; }", [zl.fragment]), Zd = (e, t) => a(`pattern-${e}`, `float patternCoverage(vec2 uv) {\n${t}\n}`, [Jl, Xd]), Qd = {
	none: a("pattern-none", "float patternCoverage(vec2 uv) { return 0.0; }"),
	texture: a("pattern-texture", "\nuniform sampler2D u_pattern;\nfloat patternCoverage(vec2 uv) { return texture(u_pattern, uv).a; }"),
	rosettes: Zd("rosettes", "\n  vec3 cell = cells(patternSpace());\n  float radius = 0.27 + 0.1 * cell.y;\n  float d = cell.x + 0.05 * (valueNoise(vec2(cell.z * 2.0, cell.y * 17.0)) - 0.5);\n  float ring = smoothstep(radius + 0.04, radius, d) * smoothstep(radius - 0.17, radius - 0.11, d);\n  float broken = smoothstep(0.25, 0.4, valueNoise(vec2(cell.z * 1.9 + cell.y * 40.0, cell.y * 9.0)));\n  return ring * broken * bodyRegion(v_body.x);"),
	tabby: Zd("tabby", "\n  vec2 q = patternSpace();\n  float stripe = fract(q.x + 0.45 * fbm(vec2(q.y * 0.6, q.x * 0.3)));\n  float halfWidth = 0.2 * smoothstep(-2.0, 1.5, q.y);\n  return (1.0 - smoothstep(halfWidth, halfWidth + 0.07, abs(stripe - 0.5))) * bodyRegion(v_body.x);"),
	colorpoint: Zd("colorpoint", "\n  float reach = u_patternParams.w * 0.6;\n  float ears = max(\n    smoothstep(reach, reach * 0.15, distance(v_rest, u_landmarks0.xy)),\n    smoothstep(reach, reach * 0.15, distance(v_rest, u_landmarks0.zw)));\n  float face = smoothstep(1.0, 0.2, length((v_rest - u_landmarks1.xy) / (u_patternParams.w * vec2(0.7, 0.47))));\n  float tail = smoothstep(0.55, 0.95, v_body.x / u_patternParams.z);\n  return clamp(max(max(ears, face), tail) * (0.7 + 0.6 * fbm(patternSpace())), 0.0, 1.0);"),
	marble: Zd("marble", "\n  vec2 q = patternSpace();\n  float m = fbm(q + 2.2 * vec2(fbm(q * 0.7), fbm(q * 0.7 + 5.2)));\n  return 1.0 - smoothstep(0.0, 0.05, abs(m - 0.5));")
}, $d = a("color-ramp", "\nvec3 colorRamp(float t, float mid) {\n  if (t < mid) return mix(u_rampShadow.rgb, u_rampMid.rgb, clamp(t / mid, 0.0, 1.0));\n  return mix(u_rampMid.rgb, u_rampLight.rgb, clamp((t - mid) / (1.0 - mid), 0.0, 1.0));\n}");
function ef(e) {
	let { source: t, amount: n } = e.pattern;
	return n === 0 ? "none" : "texture" in t ? "texture" : t.procedural.type;
}
function tf(e) {
	return e.ink.enabled ? e.ink.texture : void 0;
}
function nf(e, t, n) {
	return a(`surface-composed:${e}${t ? ":ink" : ""}:${n}`, `
uniform sampler2D u_albedo;
uniform sampler2D u_bare;
${t ? "uniform sampler2D u_ink;" : ""}
vec4 surface() {
  vec2 uv = restUv();
  float cut = armCut(uv);
  vec4 material = cut > 0.0 ? texture(u_bare, uv) : texture(u_albedo, uv);
  float alpha = material.a;
  vec3 base = unpremultiply(material);
  float range = max(u_levels.z - u_levels.x, 0.05);
  float t = (luminance(base) - u_levels.x) / range;
  float mid = clamp((u_levels.y - u_levels.x) / range, 0.15, 0.85);
  // Highlights above the light stop stay bright instead of clamping to the ramp.
  vec3 color = mix(base, colorRamp(t, mid) + max(t - 1.0, 0.0) * 1.5, u_levels.w);
  float marks = clamp(patternCoverage(uv) * u_patternColor.a, 0.0, 1.0);
  // The marks keep the material's shading.
  color = mix(color, u_patternColor.rgb * (0.55 + 0.6 * clamp(t, 0.0, 1.2)), marks);
${t ? "  float ink = texture(u_ink, uv).a * u_inkColor.a * (1.0 - cut);\n  color = mix(color, u_inkColor.rgb, ink);\n  alpha = max(alpha, ink);" : ""}
  return vec4(color * alpha, alpha);
}`, [
		Wl,
		Gl,
		Kl,
		$d,
		Qd[e],
		Zl[n]
	]);
}
var rf = /* @__PURE__ */ new Map();
function af(e, t, n, r) {
	let { landmarks: i } = e.rig, { block: a } = t, o = (i.eyeL.x + i.eyeR.x + i.mouth.x) / 3, s = (i.eyeL.y + i.eyeR.y + i.mouth.y) / 3;
	a.set("patternParams", n, r * 7.31 % 97, Jd(e), i.headRadius), a.set("landmarks0", i.earTipL.x, i.earTipL.y, i.earTipR.x, i.earTipR.y), a.set("landmarks1", o, s);
}
// ../webgl/src/materials/index.ts
var of = {
	board: Kd,
	composed: {
		uniforms: [
			{ name: "rampShadow" },
			{ name: "rampMid" },
			{ name: "rampLight" },
			{ name: "levels" },
			{ name: "patternColor" },
			{ name: "inkColor" },
			...Yd
		],
		requirements(e) {
			let t = e.pattern.source, n = tf(e);
			return {
				textures: [
					e.material.texture,
					e.material.bare,
					...ef(e) === "texture" && "texture" in t ? [t.texture] : [],
					...n === void 0 ? [] : [n]
				],
				levels: [e.material.texture]
			};
		},
		surface(e, t) {
			let n = ef(e), r = tf(e) !== void 0, i = `${n}:${r}:${t}`, a = rf.get(i);
			return a === void 0 && (a = nf(n, r, t), rf.set(i, a)), a;
		},
		bind(t, n) {
			let r = n.levels(t.material.texture);
			if (r === void 0 || n.texture("albedo", t.material.texture) === void 0 || n.texture("bare", t.material.bare) === void 0) return !1;
			let { source: i } = t.pattern;
			if (ef(t) === "texture" && "texture" in i && n.texture("pattern", i.texture) === void 0) return !1;
			let a = tf(t);
			if (a !== void 0 && n.texture("ink", a) === void 0) return !1;
			let { block: o } = n, [s, c, l] = t.color.ramp;
			o.setColor("rampShadow", e(s)), o.setColor("rampMid", e(c)), o.setColor("rampLight", e(l)), o.set("levels", r[0], r[1], r[2], t.color.amount), o.setColor("patternColor", e(t.pattern.color), t.pattern.amount), o.setColor("inkColor", e(t.ink.color), 1);
			let u = "procedural" in i ? i.procedural : void 0;
			return af(n.instance.form, n, u?.scale ?? 1, u?.seed ?? 0), !0;
		}
	}
}, sf = a("turn-frame-main", "\nuniform sampler2D u_albedo;\nvoid main() {\n  vec4 color = texture(u_albedo, v_uv);\n  if (color.a < 0.003) discard;\n  o_color = color;\n}", [Ul, Vl.fragment]), cf = {
	key: "turn-frame",
	vertex: [Hl],
	fragment: [sf]
}, lf = {
	key: "flight-ribbon",
	vertex: [a("ribbon-vertex", "\nlayout(location = 0) in vec4 a_point;\n\nvoid main() {\n  v_uv = a_point.zw;\n  gl_Position = projectRest(a_point.xy);\n}", [Rl, Vl.vertex])],
	fragment: [sf]
}, uf = Bu();
function df(e, t, n) {
	return e.texture("albedo", t) !== void 0 && (Hu(uf, {
		pivotX: 0,
		pivotY: 0,
		x: (n.x ?? 0) + n.width / 2,
		y: (n.y ?? 0) + n.height / 2,
		rotation: 0,
		scaleX: n.width,
		scaleY: n.height,
		axis: 0
	}), e.setModel(uf), e.drawQuad(cf), e.setModel(), !0);
}
function ff(e, t) {
	return e.texture("albedo", t.texture) !== void 0 && (e.setModel(), e.drawStrip(lf, t.vertices, t.count), !0);
}
// ../webgl/src/textures/atlas-source.ts
var pf = class {
	#e;
	#t;
	#n;
	#r;
	#i = /* @__PURE__ */ new Map();
	#a = !1;
	#o;
	constructor(e, t, n, r = 1e3) {
		this.#e = e, this.#t = t, this.#n = n, this.#r = r;
	}
	has(e) {
		return Object.hasOwn(this.#e.textures, e);
	}
	size(e) {
		return this.#s(e).rect;
	}
	crop(e, t) {
		let { page: n, rect: r } = this.#s(e);
		return new Promise((e, i) => {
			let a = this.#i.get(n) ?? [];
			a.push({
				rect: r,
				size: t,
				resolve: e,
				reject: i
			}), this.#i.set(n, a), this.#c();
		});
	}
	#s(e) {
		let t = this.#e.textures[e];
		if (t === void 0) throw Error(`Unknown texture "${e}"`);
		return t;
	}
	async #c() {
		if (!this.#a) {
			this.#a = !0;
			try {
				for (let e = this.#i.keys().next(); e.done !== !0; e = this.#i.keys().next()) await this.#l(e.value);
			} finally {
				this.#a = !1;
			}
		}
	}
	async #l(e) {
		let t = () => {
			let t = this.#i.get(e) ?? [];
			return this.#i.delete(e), t;
		}, n = t(), r = this.#o;
		this.#o = void 0;
		let i;
		if (r?.page === e) clearTimeout(r.timer), i = r.image;
		else {
			r !== void 0 && (clearTimeout(r.timer), this.#n.release(r.image));
			let a = this.#e.pages[e]?.file ?? "";
			try {
				i = await this.#n.decode(this.#t(a));
			} catch (e) {
				for (let r of [...n, ...t()]) r.reject(e);
				return;
			}
		}
		try {
			for (; n.length > 0;) await Promise.all(n.map(async (e) => {
				try {
					e.resolve(await this.#n.crop(i, e.rect, e.size));
				} catch (t) {
					e.reject(t);
				}
			})), n = t();
		} finally {
			let t = setTimeout(() => {
				this.#o?.image === i && (this.#o = void 0, this.#n.release(i));
			}, this.#r);
			this.#o = {
				page: e,
				image: i,
				timer: t
			};
		}
	}
}, mf = {
	premultiplyAlpha: "premultiply",
	colorSpaceConversion: "none"
}, hf = {
	async decode(e) {
		let t = await fetch(e);
		if (!t.ok) throw Error(`${e}: HTTP ${t.status}`);
		return createImageBitmap(await t.blob(), mf);
	},
	crop(e, t, n) {
		let r = n === void 0 ? {} : {
			resizeWidth: n.width,
			resizeHeight: n.height,
			resizeQuality: "high"
		};
		return createImageBitmap(e, t.x, t.y, t.width, t.height, {
			...mf,
			...r
		});
	},
	release(e) {
		e.close();
	}
}, gf = class {
	#e;
	#t;
	#n;
	#r = /* @__PURE__ */ new Map();
	#i = /* @__PURE__ */ new Map();
	#a = /* @__PURE__ */ new Map();
	#o = 0;
	#s = 0;
	#c = 0;
	constructor(e, t, n) {
		this.#e = e, this.#t = t, this.#n = n;
	}
	get bytes() {
		return this.#s;
	}
	get size() {
		return this.#r.size;
	}
	load(e) {
		let t = this.#r.get(e);
		if (t !== void 0) return Promise.resolve(t.value);
		let n = this.#i.get(e);
		if (n === void 0) {
			let t = this.#c;
			n = this.#e(e).then((n) => t === this.#c ? (this.#i.delete(e), this.#a.delete(e), this.#r.set(e, {
				...n,
				lastFrame: this.#o
			}), this.#s += n.bytes, n.value) : (this.#t(n.value), n.value), (n) => {
				throw t === this.#c && (this.#i.delete(e), this.#a.set(e, n)), n;
			}), this.#i.set(e, n);
		}
		return n;
	}
	request(e) {
		let t = this.#r.get(e);
		if (t !== void 0) return t.lastFrame = this.#o, this.#r.delete(e), this.#r.set(e, t), t.value;
		this.#a.has(e) || this.load(e).catch(() => void 0);
	}
	failure(e) {
		return this.#a.get(e);
	}
	beginFrame() {
		this.#o++;
	}
	trim() {
		for (let [e, t] of this.#r) {
			if (this.#s <= this.#n) return;
			t.lastFrame >= this.#o || (this.#r.delete(e), this.#s -= t.bytes, this.#t(t.value));
		}
	}
	clear() {
		this.#c++;
		for (let e of this.#r.values()) this.#t(e.value);
		this.#r.clear(), this.#i.clear(), this.#a.clear(), this.#s = 0;
	}
}, _f = 64, vf = ie.uint16.bytes, yf = 16 / 3;
function bf(e, t) {
	let n = e.createTexture();
	return e.bindTexture(e.TEXTURE_2D, n), e.texImage2D(e.TEXTURE_2D, 0, e.RGBA8, e.RGBA, e.UNSIGNED_BYTE, t), e.generateMipmap(e.TEXTURE_2D), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR_MIPMAP_LINEAR), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE), {
		value: {
			texture: n,
			width: t.width,
			height: t.height
		},
		bytes: Math.round(t.width * t.height * yf)
	};
}
function xf(e) {
	let t = new OffscreenCanvas(e.width, e.height).getContext("2d");
	if (t === null) throw Error("2D canvas unavailable");
	return t.drawImage(e, 0, 0), i(t.getImageData(0, 0, e.width, e.height).data);
}
function Sf(e, t) {
	return new Pd([
		...Fl,
		...Object.values(e).flatMap((e) => e.uniforms),
		...Object.values(t).flatMap((e) => e.uniforms)
	]);
}
function Cf(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let e of t) n.set(e.type, e);
	return [...n.values()].map((t) => [t, Ad(e, t)]);
}
var wf = class {
	pixelRatio;
	#e;
	#t;
	#n;
	#r;
	#i;
	#a;
	#o;
	#s;
	#c;
	#l;
	#u = Bu();
	#d;
	#f;
	#p = !1;
	#m = !1;
	#h;
	#g = 0;
	#_ = /* @__PURE__ */ new Map();
	#v = {
		drawCalls: 0,
		instances: 0,
		programs: 0,
		textures: 0,
		textureBytes: 0,
		spritesLoading: 0
	};
	constructor(e, t, n = {}) {
		let r = e.getContext("webgl2", {
			alpha: !0,
			premultipliedAlpha: !0,
			antialias: !0
		});
		if (r === null) throw Error("WebGL2 is not available");
		this.#e = e, this.#t = t, this.#n = r, this.pixelRatio = t.pixelRatio, this.#r = n.materials ?? of, this.#i = n.effects ?? jd(), this.#a = n.textureBudget ?? 268435456, this.#o = Sf(this.#r, this.#i);
		let i = r.getParameter(r.MAX_UNIFORM_BLOCK_SIZE);
		if (this.#o.floatCount * 4 > i) throw Error("The uniform block exceeds this GPU's limit");
		this.#s = new Fd(this.#o);
		let a = n.codec ?? hf, { bundle: o } = t;
		this.#c = o.textures().then((e) => new pf(e, (e) => o.url(e, o.manifest.textures), a)), this.#c.catch(() => void 0), this.#l = new gf(async (e) => {
			let t = await (await this.#c).crop(e, {
				width: _f,
				height: _f
			});
			try {
				return {
					value: xf(t),
					bytes: 0
				};
			} finally {
				a.release(t);
			}
		}, () => void 0, 1e400), this.#f = this.#y(a), this.#d = [["webglcontextlost", (e) => {
			e.preventDefault(), this.#p = !0;
		}], ["webglcontextrestored", () => {
			this.#f.textures.clear(), this.#f = this.#y(a), this.#p = !1;
		}]];
		for (let [t, n] of this.#d) e.addEventListener(t, n);
	}
	get lost() {
		return this.#p;
	}
	get stats() {
		return this.#v;
	}
	async prepare(e, t) {
		if (e.skeleton.boneCount > 64) throw Error(`Form "${e.id}" has more than 64 bones`);
		let n = t.forms[e.id];
		if (n === void 0) throw Error(`Skin "${t.id}" has no layers for form "${e.id}"`);
		let r = Cf(this.#i, t.effects), i = [Wd(this.#r, n).requirements(n)];
		if (r.some(([, e]) => e.silhouette) && i.push({
			textures: [e.rig.sdf],
			levels: []
		}), e.rig.mesh.parts.arms !== void 0) {
			let r = Ud(n);
			if (r === void 0) throw Error(`Skin "${t.id}" has no arms mask for form "${e.id}"`);
			i.push({
				textures: [r],
				levels: []
			});
		}
		let { textures: a } = this.#f;
		await Promise.all(i.flatMap((e) => [...e.textures.map((e) => a.load(e)), ...e.levels.map((e) => this.#l.load(e))]));
	}
	render(e) {
		if (this.#p || this.#m) return;
		let t = this.#n, { textures: n } = this.#f, r = Math.max(0, e.time - (this.#h ?? e.time));
		this.#h = e.time;
		let i = t.drawingBufferWidth, a = t.drawingBufferHeight;
		t.viewport(0, 0, i, a), t.clearColor(0, 0, 0, 0), t.clear(t.COLOR_BUFFER_BIT), t.enable(t.BLEND), t.blendFunc(t.ONE, t.ONE_MINUS_SRC_ALPHA), n.beginFrame();
		let { canvas: o } = this.#t.bundle.manifest;
		this.#s.set("view", 2 / i, -2 / a, this.pixelRatio, e.time), this.#s.set("rest", 1 / o.width, 1 / o.height);
		let s = 0;
		this.#g = 0;
		let c = () => {
			s++;
		};
		for (let t of e.instances) {
			for (let e of t.spriteAhead) n.request(e);
			this.#x(this.#S(t, r, c));
		}
		let l = new Set(e.instances.map((e) => e.id));
		for (let e of Object.values(this.#i)) e.retain?.(l);
		n.trim(), this.#v = {
			drawCalls: s,
			instances: e.instances.length,
			programs: this.#f.programs.size,
			textures: n.size,
			textureBytes: n.bytes,
			spritesLoading: this.#g
		};
	}
	onEvent(e, t) {
		for (let [n, r] of Cf(this.#i, e.skin.effects)) r.event?.(n, e, t);
	}
	destroy() {
		if (this.#m) return;
		this.#m = !0;
		for (let [e, t] of this.#d) this.#e.removeEventListener(e, t);
		let e = this.#n, t = this.#f;
		t.textures.clear(), t.programs.clear();
		for (let n of [
			...t.meshes.values(),
			t.quad,
			t.points
		]) zd(e, n);
		e.deleteBuffer(t.uniforms);
	}
	#y(e) {
		let t = this.#n, n = t.createBuffer();
		return t.bindBuffer(t.UNIFORM_BUFFER, n), t.bufferData(t.UNIFORM_BUFFER, this.#s.data.byteLength, t.DYNAMIC_DRAW), t.bindBufferBase(t.UNIFORM_BUFFER, 0, n), {
			programs: new Ld(t, this.#o.glsl()),
			textures: new gf(async (n) => {
				let r = await (await this.#c).crop(n);
				try {
					return bf(t, r);
				} finally {
					e.release(r);
				}
			}, (e) => {
				t.deleteTexture(e.texture);
			}, this.#a),
			meshes: /* @__PURE__ */ new Map(),
			quad: Vd(t),
			points: Hd(t, 4, /* @__PURE__ */ new Float32Array(), t.DYNAMIC_DRAW),
			uniforms: n
		};
	}
	#b(e) {
		let t = this.#f.meshes.get(e);
		return t === void 0 && (t = Bd(this.#n, e.rig, e.mesh), this.#f.meshes.set(e, t)), t;
	}
	#x(e) {
		let { instance: t } = e, { canvas: n } = this.#t.bundle.manifest, { ribbon: r } = t;
		if (r !== null) {
			if (ff(e, r)) return;
			this.#g++;
			let n = this.#_.get(t.id);
			if (n !== void 0 && df(e, n.id, n.rect)) return;
		} else if (t.spriteFrame === null) this.#_.delete(t.id);
		else {
			let r = {
				id: t.spriteFrame,
				rect: t.spriteRect ?? n
			};
			if (df(e, r.id, r.rect)) {
				this.#_.set(t.id, r);
				return;
			}
			this.#g++;
			let i = this.#_.get(t.id);
			if (i !== void 0 && df(e, i.id, i.rect)) return;
		}
		let { layers: i } = t, a = Wd(this.#r, i);
		if (this.#s.write("bones", t.palette), e.setModel(), !a.bind(i, e)) return;
		let o = Cf(this.#i, t.skin.effects);
		if (o.some(([, e]) => e.silhouette) && e.texture("sdf", t.form.rig.sdf) === void 0) return;
		for (let [t, n] of o) n.write?.(t, e);
		for (let [t, n] of o) n.behind?.(t, e);
		let s = o.flatMap(([, e]) => e.feature === void 0 ? [] : [e.feature]), c = t.form.rig.mesh.parts.arms !== void 0, l = Ud(i);
		if (c && (l === void 0 || e.texture("arms", l) === void 0)) return;
		let u = (t) => {
			e.drawMesh(tu(a.surface(i, t), s, t), t);
		};
		u(c ? "body" : "whole"), c && u("arms");
		for (let [t, n] of o) n.front?.(t, e);
	}
	#S(e, t, n) {
		let r = this.#n, i = this.#f, a = this.#s, o = (e, t) => {
			i.programs.use(e), r.bindBuffer(r.UNIFORM_BUFFER, i.uniforms), r.bufferSubData(r.UNIFORM_BUFFER, 0, a.data), r.bindVertexArray(t.vao), n();
		};
		return {
			block: a,
			instance: e,
			dt: t,
			texture: (e, t) => {
				let n = i.textures.request(t);
				if (n !== void 0) return r.activeTexture(r.TEXTURE0 + Pl[e]), r.bindTexture(r.TEXTURE_2D, n.texture), n;
			},
			levels: (e) => this.#l.request(e),
			setModel: (t) => {
				let n = t === void 0 ? e.transform : Vu(this.#u, e.transform, t), r = this.pixelRatio, [i = 1, o = 0, s = 0, c = 1, l = 0, u = 0] = n;
				a.set("model0", i * r, s * r, l * r), a.set("model1", o * r, c * r, u * r);
			},
			drawMesh: (t, n = "whole") => {
				let i = this.#b(e.form), a = n === "whole" ? {
					first: 0,
					count: i.count
				} : e.form.rig.mesh.parts[n];
				a !== void 0 && (o(t, i), r.drawElements(r.TRIANGLES, a.count, r.UNSIGNED_SHORT, a.first * vf));
			},
			drawQuad: (e) => {
				o(e, i.quad), r.drawArrays(r.TRIANGLE_STRIP, 0, i.quad.count);
			},
			drawStrip: (e, t, n) => {
				o(e, i.points), r.bindBuffer(r.ARRAY_BUFFER, i.points.buffers[0] ?? null), r.bufferData(r.ARRAY_BUFFER, t.subarray(0, n * 4), r.DYNAMIC_DRAW), r.drawArrays(r.TRIANGLE_STRIP, 0, n);
			},
			drawPoints: (e, t, n) => {
				o(e, i.points), r.bindBuffer(r.ARRAY_BUFFER, i.points.buffers[0] ?? null), r.bufferData(r.ARRAY_BUFFER, t.subarray(0, n * 4), r.DYNAMIC_DRAW), r.drawArrays(r.POINTS, 0, n);
			}
		};
	}
};
// ../webgl/src/load-engine.ts
function Tf(e, t = {}) {
	let n = typeof location > "u" ? void 0 : location.href;
	return gd.load(new URL(e, n).href, {
		...t,
		renderer: (e, n) => new wf(e, n, t)
	});
}
// src/frame-loop.ts
var Ef = {
	request: (e) => requestAnimationFrame(e),
	cancel: (e) => {
		cancelAnimationFrame(e);
	}
}, Df = class {
	#e;
	#t;
	#n;
	#r;
	constructor(e, t = Ef) {
		this.#e = e, this.#t = t;
	}
	get active() {
		return this.#n !== void 0;
	}
	set active(e) {
		e !== this.active && (e ? (this.#r = void 0, this.#i()) : this.#n !== void 0 && (this.#t.cancel(this.#n), this.#n = void 0));
	}
	#i() {
		this.#n = this.#t.request((e) => {
			let t = this.#r === void 0 ? 0 : (e - this.#r) / 1e3;
			this.#r = e, this.#i(), this.#e(t);
		});
	}
}, Of = {
	ready: "mascot-ready",
	event: "mascot-event",
	state: "mascot-state",
	error: "mascot-error"
}, kf = "200px", Af = class {
	view;
	canvas;
	#e;
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	#r;
	#i;
	#a = () => {
		this.#m();
	};
	#o;
	#s = new ResizeObserver(() => {
		this.#l = !0;
	});
	#c = () => {
		this.#l = !0;
	};
	#l = !0;
	#u = !1;
	constructor(e, t) {
		this.canvas = t, this.view = e.createView(t, { pixelRatio: devicePixelRatio }), this.#e = Object.keys(e.bundle.manifest.forms)[0] ?? "", this.#i = new Df((e) => {
			this.#_(e);
		}), this.#r = new IntersectionObserver((e) => {
			for (let t of e) this.#d(t.target, t.isIntersecting);
			this.#m();
		}, { rootMargin: kf }), document.addEventListener("visibilitychange", this.#a), this.#s.observe(t), this.#o = Object.keys(Of).map((e) => this.view.on(e, (t) => {
			this.#n.get(t.instance)?.dispatchEvent(new CustomEvent(Of[e], { detail: t }));
		}));
	}
	attach(e) {
		this.#t.has(e) || (this.#t.set(e, {
			visible: !1,
			instance: void 0,
			drawn: !1,
			box: {
				x: 0,
				y: 0,
				width: 0,
				height: 0
			}
		}), this.#r.observe(e), this.#s.observe(e), this.#l = !0, !this.#h(e) && !this.#u && (this.#u = !0, addEventListener("scroll", this.#c, {
			capture: !0,
			passive: !0
		})));
	}
	detach(e) {
		let t = this.#t.get(e);
		t !== void 0 && (this.#r.unobserve(e), this.#s.unobserve(e), this.#p(t), this.#t.delete(e), this.#m());
	}
	instanceOf(e) {
		return this.#t.get(e)?.instance;
	}
	respawn(e) {
		let t = this.#t.get(e);
		t !== void 0 && (this.#p(t), t.visible && this.#f(e, t));
	}
	hit(e, t, n) {
		let r = this.instanceOf(e);
		if (r === void 0) return !1;
		let i = this.canvas.getBoundingClientRect();
		return this.view.instanceAt({
			x: t - i.left,
			y: n - i.top
		}) === r;
	}
	destroy() {
		this.#i.active = !1, this.#r.disconnect(), this.#s.disconnect(), removeEventListener("scroll", this.#c, { capture: !0 }), document.removeEventListener("visibilitychange", this.#a);
		for (let e of this.#o) e();
		this.#t.clear(), this.#n.clear(), this.view.destroy();
	}
	#d(e, t) {
		let n = this.#t.get(e);
		n !== void 0 && n.visible !== t && (n.visible = t, t ? this.#f(e, n) : this.#p(n));
	}
	#f(e, t) {
		let n = e.spawn(this.view, this.#e);
		t.instance = n, t.drawn = !1, n !== void 0 && this.#n.set(n, e);
	}
	#p(e) {
		e.instance !== void 0 && (this.#n.delete(e.instance), this.view.remove(e.instance), e.instance = void 0);
	}
	#m() {
		this.#i.active = document.visibilityState === "visible" && [...this.#t.values()].some((e) => e.visible);
	}
	#h(e) {
		return e.shadowRoot !== null && this.canvas.getRootNode() === e.shadowRoot;
	}
	#g() {
		this.#l = !1;
		let e = devicePixelRatio, t = this.canvas.getBoundingClientRect(), n = Math.max(1, Math.round(t.width * e)), r = Math.max(1, Math.round(t.height * e));
		(this.canvas.width !== n || this.canvas.height !== r) && (this.canvas.width = n, this.canvas.height = r), this.view.renderer instanceof wf && (this.view.renderer.pixelRatio = e);
		for (let [e, n] of this.#t) {
			if (this.#h(e)) {
				n.box = {
					x: 0,
					y: 0,
					width: t.width,
					height: t.height
				};
				continue;
			}
			let r = e.getBoundingClientRect();
			n.box = {
				x: r.left - t.left,
				y: r.top - t.top,
				width: r.width,
				height: r.height
			};
		}
	}
	#_(e) {
		this.#l && this.#g();
		for (let e of this.#t.values()) {
			let t = e.instance;
			t?.isReady === !0 && Object.assign(t, _d(t.form.rig, e.box, 4));
		}
		this.view.tick(e);
		let { renderer: t } = this.view;
		if (t instanceof wf && t.stats.drawCalls !== 0 && t.stats.spritesLoading === 0) for (let [e, t] of this.#t) t.drawn || t.instance?.isReady !== !0 || (t.drawn = !0, e.drawn?.());
	}
}, jf = typeof HTMLElement > "u" ? Object : HTMLElement, Mf = {
	view: "mascot-view",
	stage: "mascot-stage"
}, Nf = null;
function Pf(e) {
	Nf = e;
}
function Ff(e) {
	return e.getAttribute("src") ?? Nf;
}
function If(e, t) {
	if (t === null) return;
	let n = document.createElement("img");
	n.setAttribute("part", "poster"), n.alt = "", n.src = new URL("poster.webp", new URL(t, document.baseURI)).href, n.addEventListener("error", () => {
		n.remove();
	}), e.append(n);
}
var Lf = "(prefers-reduced-motion: reduce)", Rf = /* @__PURE__ */ new Map();
function zf(e) {
	let t = new URL(e, document.baseURI).href, n = Rf.get(t);
	return n === void 0 && (n = Tf(t), n.catch(() => Rf.delete(t)), Rf.set(t, n)), n;
}
function Bf(e, t) {
	let n = document.createElement("style");
	n.textContent = t;
	let r = document.createElement("canvas");
	return r.setAttribute("part", "canvas"), e.append(n, r), r;
}
async function Vf(e, t) {
	if (e === null) throw Error("Missing \"src\": the bundle URL");
	return new Af(await zf(e), t);
}
var Hf = class extends jf {
	#e;
	get surface() {
		if (this.#e === void 0) {
			let e = this.shadowRoot ?? this.attachShadow({ mode: "open" }), t = Bf(e, ":host{display:block}canvas{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none}");
			e.append(document.createElement("slot")), this.#e = Vf(Ff(this), t);
		}
		return this.#e;
	}
	disconnectedCallback() {
		let e = this.#e;
		this.#e = void 0, this.shadowRoot?.replaceChildren(), e?.then((e) => {
			e.destroy();
		});
	}
}, Uf = [
	"src",
	"form",
	"skin",
	"clip",
	"facing",
	"paused",
	"interactive",
	"motion",
	"follow"
], Wf = class extends jf {
	static observedAttributes = Uf;
	#e = null;
	#t;
	#n;
	#r = !1;
	#i = [];
	#a;
	#o = !1;
	#s = (e) => {
		this.getAttribute("interactive") !== "false" && this.#n?.hit(this, e.clientX, e.clientY) === !0 && this.instance?.trigger("tap");
	};
	#c = (e) => {
		this.follow(e.clientX, e.clientY);
	};
	#l = () => {
		this.instance?.stopFollowing();
	};
	#u = () => {
		this.disconnectedCallback(), this.connectedCallback();
	};
	trigger(e) {
		this.#d((t) => {
			t.trigger(e);
		});
	}
	play(e) {
		this.#d((t) => {
			t.play(e);
		});
	}
	follow(e, t) {
		let n = this.#n;
		if (n === void 0) return;
		let r = n.canvas.getBoundingClientRect();
		this.instance?.follow(e - r.left, t - r.top);
	}
	stopFollowing() {
		this.instance?.stopFollowing();
	}
	get state() {
		return this.instance?.state ?? null;
	}
	get skinDocument() {
		return this.#e;
	}
	set skinDocument(e) {
		this.#e = e, this.#_("skin");
	}
	get instance() {
		return this.#n?.instanceOf(this);
	}
	get view() {
		return this.#n?.view;
	}
	connectedCallback() {
		this.#a = matchMedia(Lf), this.#a.addEventListener("change", this.#u);
		let e = this.parentElement?.closest(Mf.stage), t = ":host{display:block;position:relative}canvas{position:absolute;inset:0;width:100%;height:100%}img{position:absolute;left:4px;top:4px;width:calc(100% - 8px);height:calc(100% - 8px);object-fit:contain;pointer-events:none}";
		if (this.#a.matches && this.getAttribute("motion") !== "always") {
			let n = this.shadowRoot ?? this.attachShadow({ mode: "open" }), r = document.createElement("style");
			r.textContent = t, n.append(r), If(n, Ff(e ?? this));
			return;
		}
		if (e instanceof Hf) this.#t = e.surface;
		else {
			let e = this.shadowRoot ?? this.attachShadow({ mode: "open" }), n = Bf(e, t);
			If(e, Ff(this)), this.#r = !0, this.#t = Vf(Ff(this), n);
		}
		let n = this.#t;
		n.then((e) => {
			this.#t === n && (this.#n = e, e.attach(this), this.#p(), this.#m());
		}, (e) => {
			this.dispatchEvent(new CustomEvent(Of.error, { detail: { error: e } }));
		}), this.addEventListener("click", this.#s);
	}
	disconnectedCallback() {
		this.#a?.removeEventListener("change", this.#u), this.removeEventListener("click", this.#s), this.#h(!1), this.#n?.detach(this), this.#r && this.#t?.then((e) => {
			e.destroy();
		}), this.shadowRoot?.replaceChildren(), this.#t = void 0, this.#n = void 0, this.#r = !1;
	}
	attributeChangedCallback(e, t, n) {
		t !== n && this.#_(e);
	}
	spawn(e, t) {
		let n = this.#g();
		if (n === void 0) return;
		let r = e.add({
			form: this.getAttribute("form") ?? t,
			skin: n,
			facing: this.#f()
		}), i = this.getAttribute("clip");
		i !== null && i !== "" && r.play(i);
		for (let e of this.#i.splice(0)) e(r);
		return r;
	}
	drawn() {
		this.shadowRoot?.querySelector("img")?.remove();
	}
	#d(e) {
		let t = this.instance;
		t === void 0 ? this.#i.push(e) : e(t);
	}
	#f() {
		return this.getAttribute("facing") === "left" ? "left" : "right";
	}
	#p() {
		this.#r && this.#n !== void 0 && (this.#n.view.timeScale = +!this.hasAttribute("paused"));
	}
	#m() {
		let e = this.parentElement?.closest(Mf.stage), t = this.getAttribute("follow") ?? e?.getAttribute("follow") ?? null;
		this.#h(t === "pointer" && this.#n !== void 0), t !== "pointer" && this.instance?.stopFollowing();
	}
	#h(e) {
		e !== this.#o && (this.#o = e, e ? (addEventListener("pointermove", this.#c, { passive: !0 }), document.documentElement.addEventListener("pointerleave", this.#l)) : (removeEventListener("pointermove", this.#c), document.documentElement.removeEventListener("pointerleave", this.#l)));
	}
	#g() {
		return this.#e ?? this.getAttribute("skin") ?? void 0;
	}
	#_(e) {
		if (e === "motion") {
			this.isConnected && this.#u();
			return;
		}
		if (e === "interactive") return;
		if (e === "follow") {
			this.#m();
			return;
		}
		if (e === "paused") {
			this.#p();
			return;
		}
		let t = this.#n;
		if (t === void 0) return;
		if (e === "src") {
			this.disconnectedCallback(), this.connectedCallback();
			return;
		}
		let n = t.instanceOf(this);
		if (e === "facing") n !== void 0 && (n.facing = this.#f());
		else if (e === "form" || n === void 0) t.respawn(this);
		else if (e === "skin") {
			let e = this.#g();
			e !== void 0 && n.setSkin(e).catch((e) => {
				this.dispatchEvent(new CustomEvent(Of.error, { detail: {
					instance: n,
					error: e
				} }));
			});
		} else {
			let e = this.getAttribute("clip");
			e !== null && e !== "" && n.play(e);
		}
	}
};
function Gf(e = customElements) {
	e.get(Mf.stage) === void 0 && e.define(Mf.stage, Hf), e.get(Mf.view) === void 0 && e.define(Mf.view, Wf);
}
Pf(new URL("./bundle-d44956fffa/", import.meta.url).href), Gf();
