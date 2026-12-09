// node_modules/@supabase/supabase-js/dist/tracingRegistry.mjs
var e = Symbol.for("@supabase/supabase-js.traceContextExtractor");
function t() {
	return globalThis[e];
}
// node_modules/tslib/tslib.es6.mjs
function n(e, t) {
	var n = {};
	for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
	if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++) t.indexOf(r[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
	return n;
}
function r(e, t, n, r) {
	function i(e) {
		return e instanceof n ? e : new n(function(t) {
			t(e);
		});
	}
	return new (n ||= Promise)(function(n, a) {
		function o(e) {
			try {
				c(r.next(e));
			} catch (e) {
				a(e);
			}
		}
		function s(e) {
			try {
				c(r.throw(e));
			} catch (e) {
				a(e);
			}
		}
		function c(e) {
			e.done ? n(e.value) : i(e.value).then(o, s);
		}
		c((r = r.apply(e, t || [])).next());
	});
}
// node_modules/@supabase/functions-js/dist/module/helper.js
var i = (e) => e ? (...t) => e(...t) : (...e) => fetch(...e), a = class extends Error {
	constructor(e, t = "FunctionsError", n) {
		super(e), this.name = t, this.context = n;
	}
	toJSON() {
		return {
			name: this.name,
			message: this.message,
			context: this.context
		};
	}
}, o = class extends a {
	constructor(e) {
		super("Failed to send a request to the Edge Function", "FunctionsFetchError", e);
	}
}, s = class extends a {
	constructor(e) {
		super("Relay Error invoking the Edge Function", "FunctionsRelayError", e);
	}
}, c = class extends a {
	constructor(e) {
		super("Edge Function returned a non-2xx status code", "FunctionsHttpError", e);
	}
}, l;
(function(e) {
	e.Any = "any", e.ApNortheast1 = "ap-northeast-1", e.ApNortheast2 = "ap-northeast-2", e.ApSouth1 = "ap-south-1", e.ApSoutheast1 = "ap-southeast-1", e.ApSoutheast2 = "ap-southeast-2", e.CaCentral1 = "ca-central-1", e.EuCentral1 = "eu-central-1", e.EuWest1 = "eu-west-1", e.EuWest2 = "eu-west-2", e.EuWest3 = "eu-west-3", e.SaEast1 = "sa-east-1", e.UsEast1 = "us-east-1", e.UsWest1 = "us-west-1", e.UsWest2 = "us-west-2";
})(l ||= {});
// node_modules/@supabase/functions-js/dist/module/FunctionsClient.js
var u = class {
	constructor(e, { headers: t = {}, customFetch: n, region: r = l.Any } = {}) {
		this.url = e, this.headers = t, this.region = r, this.fetch = i(n);
	}
	setAuth(e) {
		this.headers.Authorization = `Bearer ${e}`;
	}
	invoke(e) {
		return r(this, arguments, void 0, function* (e, t = {}) {
			var n;
			let r, i, a;
			try {
				let { headers: n, method: l, body: u, signal: d, timeout: f } = t, p = {}, { region: m } = t;
				m ||= this.region;
				let h = new URL(`${this.url}/${e}`);
				m && m !== "any" && (p["x-region"] = m, h.searchParams.set("forceFunctionRegion", m));
				let g, _ = !!n && Object.keys(n).some((e) => e.toLowerCase() === "content-type");
				u && !_ ? typeof Blob < "u" && u instanceof Blob || u instanceof ArrayBuffer ? (p["Content-Type"] = u.type || "application/octet-stream", g = u) : typeof u == "string" ? (p["Content-Type"] = "text/plain", g = u) : typeof FormData < "u" && u instanceof FormData ? g = u : (p["Content-Type"] = "application/json", g = JSON.stringify(u)) : g = u && typeof u != "string" && !(typeof Blob < "u" && u instanceof Blob) && !(u instanceof ArrayBuffer) && !(typeof FormData < "u" && u instanceof FormData) ? JSON.stringify(u) : u;
				let v = d;
				f && (i = new AbortController(), r = setTimeout(() => i.abort(), f), d ? (v = i.signal, a = () => i.abort(), d.addEventListener("abort", a)) : v = i.signal);
				let y = yield this.fetch(h.toString(), {
					method: l || "POST",
					headers: Object.assign(Object.assign(Object.assign({}, p), this.headers), n),
					body: g,
					signal: v
				}).catch((e) => {
					throw new o(e);
				}), ee = y.headers.get("x-relay-error");
				if (ee && ee === "true") throw new s(y);
				if (!y.ok) throw new c(y);
				let b = (y.headers.get("Content-Type") ?? "text/plain").split(";")[0].trim().toLowerCase(), x;
				return x = b === "application/json" ? yield y.json() : b === "application/octet-stream" || b === "application/pdf" ? yield y.blob() : b === "text/event-stream" ? y : b === "multipart/form-data" ? yield y.formData() : yield y.text(), {
					data: x,
					error: null,
					response: y
				};
			} catch (e) {
				return {
					data: null,
					error: e,
					response: e instanceof c || e instanceof s ? e.context : void 0
				};
			} finally {
				r && clearTimeout(r), a && ((n = t.signal) == null || n.removeEventListener("abort", a));
			}
		});
	}
}, d = class extends Error {
	constructor(e) {
		super(e.message), this.name = "PostgrestError", this.details = e.details, this.hint = e.hint, this.code = e.code;
	}
	toJSON() {
		return {
			name: this.name,
			message: this.message,
			details: this.details,
			hint: this.hint,
			code: this.code
		};
	}
}, f = 3, p = (e) => Math.min(1e3 * 2 ** e, 3e4), m = [520, 503], h = [
	"GET",
	"HEAD",
	"OPTIONS"
];
function g(e) {
	"@babel/helpers - typeof";
	return g = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, g(e);
}
function _(e, t) {
	if (g(e) != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (g(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function v(e) {
	var t = _(e, "string");
	return g(t) == "symbol" ? t : t + "";
}
function y(e, t, n) {
	return (t = v(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function ee(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function b(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? ee(Object(n), !0).forEach(function(t) {
			y(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ee(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function x(e, t) {
	return new Promise((n) => {
		if (t?.aborted) {
			n();
			return;
		}
		let r = setTimeout(() => {
			t?.removeEventListener("abort", i), n();
		}, e);
		function i() {
			clearTimeout(r), n();
		}
		t?.addEventListener("abort", i);
	});
}
function te(e, t, n, r) {
	return !(!r || n >= f || !h.includes(e) || !m.includes(t));
}
async function ne(e, t, n, r) {
	let i = 0;
	for (;;) {
		let a = b({}, n.headers);
		i > 0 && (a["X-Retry-Count"] = String(i));
		let o;
		try {
			o = await e(t, {
				method: n.method,
				headers: a,
				body: n.body,
				signal: n.signal
			});
		} catch (e) {
			if (e?.name === "AbortError" || e?.code === "ABORT_ERR" || e?.name === "TimeoutError" && n.signal?.aborted || !h.includes(n.method)) throw e;
			if (r && i < f) {
				let e = p(i);
				i++, await x(e, n.signal);
				continue;
			}
			throw e;
		}
		if (te(n.method, o.status, i, r)) {
			let e = o.headers?.get("Retry-After") ?? null, t = e === null ? p(i) : Math.max(0, parseInt(e, 10) || 0) * 1e3;
			await o.text(), i++, await x(t, n.signal);
		} else return o;
	}
}
var re = class {
	constructor(e) {
		this.shouldThrowOnError = !1, this.retryEnabled = !0, this.method = e.method, this.url = e.url, this.headers = new Headers(e.headers), this.schema = e.schema, this.body = e.body, this.shouldThrowOnError = e.shouldThrowOnError ?? !1, this.signal = e.signal, this.isMaybeSingle = e.isMaybeSingle ?? !1, this.shouldStripNulls = e.shouldStripNulls ?? !1, this.urlLengthLimit = e.urlLengthLimit ?? 8e3, this.retryEnabled = e.retry ?? !0, this.fetch = e.fetch ? e.fetch : fetch;
	}
	throwOnError() {
		return this.shouldThrowOnError = !0, this;
	}
	stripNulls() {
		if (this.headers.get("Accept") === "text/csv") throw Error("stripNulls() cannot be used with csv()");
		return this.shouldStripNulls = !0, this;
	}
	setHeader(e, t) {
		return this.headers = new Headers(this.headers), this.headers.set(e, t), this;
	}
	retry(e) {
		return this.retryEnabled = e, this;
	}
	then(e, t) {
		var n = this;
		if (this.schema === void 0 || (["GET", "HEAD"].includes(this.method) ? this.headers.set("Accept-Profile", this.schema) : this.headers.set("Content-Profile", this.schema)), this.method !== "GET" && this.method !== "HEAD" && this.headers.set("Content-Type", "application/json"), this.shouldStripNulls) {
			let e = this.headers.get("Accept");
			e === "application/vnd.pgrst.object+json" ? this.headers.set("Accept", "application/vnd.pgrst.object+json;nulls=stripped") : e && e !== "application/json" || this.headers.set("Accept", "application/vnd.pgrst.array+json;nulls=stripped");
		}
		let r = this.fetch, i = (async () => {
			let e = {};
			n.headers.forEach((t, n) => {
				e[n] = t;
			});
			let t = await ne(r, n.url.toString(), {
				method: n.method,
				headers: e,
				body: JSON.stringify(n.body, (e, t) => typeof t == "bigint" ? t.toString() : t),
				signal: n.signal
			}, n.retryEnabled);
			return await n.processResponse(t);
		})();
		return this.shouldThrowOnError || (i = i.catch((e) => {
			let t = "", n = "", r = "", i = e?.cause;
			if (i) {
				let n = i?.message ?? "", r = i?.code ?? "";
				t = `${e?.name ?? "FetchError"}: ${e?.message}`, t += `\n\nCaused by: ${i?.name ?? "Error"}: ${n}`, r && (t += ` (${r})`), i?.stack && (t += `\n${i.stack}`);
			} else t = e?.stack ?? "";
			let a = this.url.toString().length;
			return e?.name === "AbortError" || e?.code === "ABORT_ERR" ? (r = "", n = "Request was aborted (timeout or manual cancellation)", a > this.urlLengthLimit && (n += `. Note: Your request URL is ${a} characters, which may exceed server limits. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [many IDs])), consider using an RPC function to pass values server-side.`)) : (i?.name === "HeadersOverflowError" || i?.code === "UND_ERR_HEADERS_OVERFLOW") && (r = "", n = "HTTP headers exceeded server limits (typically 16KB)", a > this.urlLengthLimit && (n += `. Your request URL is ${a} characters. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [200+ IDs])), consider using an RPC function instead.`)), {
				success: !1,
				error: {
					message: `${e?.name ?? "FetchError"}: ${e?.message}`,
					details: t,
					hint: n,
					code: r
				},
				data: null,
				count: null,
				status: 0,
				statusText: ""
			};
		})), i.then(e, t);
	}
	async processResponse(e) {
		var t = this;
		let n = null, r = null, i = null, a = e.status, o = e.statusText;
		if (e.ok) {
			if (t.method !== "HEAD") {
				let i = await e.text();
				if (i !== "") {
					if (t.headers.get("Accept") === "text/csv") r = i;
					else if (t.headers.get("Accept") && t.headers.get("Accept")?.includes("application/vnd.pgrst.plan+text")) r = i;
					else try {
						r = JSON.parse(i);
					} catch {
						if (n = { message: i }, r = null, t.shouldThrowOnError) throw new d({
							message: i,
							details: "",
							hint: "",
							code: ""
						});
					}
				}
			}
			let s = t.headers.get("Prefer")?.match(/count=(exact|planned|estimated)/), c = e.headers.get("content-range")?.split("/");
			if (s && c && c.length > 1 && (i = parseInt(c[1])), t.isMaybeSingle && Array.isArray(r)) {
				if (r.length > 1) {
					if (n = {
						code: "PGRST116",
						details: `Results contain ${r.length} rows, application/vnd.pgrst.object+json requires 1 row`,
						hint: null,
						message: "JSON object requested, multiple (or no) rows returned"
					}, r = null, i = null, a = 406, o = "Not Acceptable", t.shouldThrowOnError) throw new d(b(b({}, n), {}, { hint: n.hint ?? "" }));
				} else r = r.length === 1 ? r[0] : null;
			}
		} else {
			let i = await e.text();
			try {
				n = JSON.parse(i), Array.isArray(n) && e.status === 404 && (r = [], n = null, a = 200, o = "OK");
			} catch {
				e.status === 404 && i === "" ? (a = 204, o = "No Content") : n = { message: i };
			}
			if (n && t.shouldThrowOnError) throw new d(n);
		}
		return {
			success: n === null,
			error: n,
			data: r,
			count: i,
			status: a,
			statusText: o
		};
	}
	returns() {
		/* istanbul ignore next */
		return this;
	}
	overrideTypes() {
		return this;
	}
}, ie = class extends re {
	throwOnError() {
		return super.throwOnError();
	}
	select(e) {
		let t = !1, n = (e ?? "*").split("").map((e) => /\s/.test(e) && !t ? "" : (e === "\"" && (t = !t), e)).join("");
		return this.url.searchParams.set("select", n), this.headers.append("Prefer", "return=representation"), this;
	}
	order(e, { ascending: t = !0, nullsFirst: n, foreignTable: r, referencedTable: i = r } = {}) {
		let a = i ? `${i}.order` : "order", o = this.url.searchParams.get(a);
		return this.url.searchParams.set(a, `${o ? `${o},` : ""}${e}.${t ? "asc" : "desc"}${n === void 0 ? "" : n ? ".nullsfirst" : ".nullslast"}`), this;
	}
	limit(e, { foreignTable: t, referencedTable: n = t } = {}) {
		let r = n === void 0 ? "limit" : `${n}.limit`;
		return this.url.searchParams.set(r, `${e}`), this;
	}
	range(e, t, { foreignTable: n, referencedTable: r = n } = {}) {
		let i = r === void 0 ? "offset" : `${r}.offset`, a = r === void 0 ? "limit" : `${r}.limit`;
		return this.url.searchParams.set(i, `${e}`), this.url.searchParams.set(a, `${t - e + 1}`), this;
	}
	abortSignal(e) {
		return this.signal = e, this;
	}
	single() {
		return this.headers.set("Accept", "application/vnd.pgrst.object+json"), this;
	}
	maybeSingle() {
		return this.isMaybeSingle = !0, this;
	}
	csv() {
		return this.headers.set("Accept", "text/csv"), this;
	}
	geojson() {
		return this.headers.set("Accept", "application/geo+json"), this;
	}
	explain({ analyze: e = !1, verbose: t = !1, settings: n = !1, buffers: r = !1, wal: i = !1, format: a = "text" } = {}) {
		let o = [
			e ? "analyze" : null,
			t ? "verbose" : null,
			n ? "settings" : null,
			r ? "buffers" : null,
			i ? "wal" : null
		].filter(Boolean).join("|"), s = this.headers.get("Accept") ?? "application/json";
		return this.headers.set("Accept", `application/vnd.pgrst.plan+${a}; for="${s}"; options=${o};`), this;
	}
	rollback() {
		return this.headers.append("Prefer", "tx=rollback"), this;
	}
	returns() {
		return this;
	}
	maxAffected(e) {
		return this.headers.append("Prefer", "handling=strict"), this.headers.append("Prefer", `max-affected=${e}`), this;
	}
}, ae = /* @__PURE__ */ RegExp("[,()]"), S = class extends ie {
	throwOnError() {
		return super.throwOnError();
	}
	eq(e, t) {
		return this.url.searchParams.append(e, `eq.${t}`), this;
	}
	neq(e, t) {
		return this.url.searchParams.append(e, `neq.${t}`), this;
	}
	gt(e, t) {
		return this.url.searchParams.append(e, `gt.${t}`), this;
	}
	gte(e, t) {
		return this.url.searchParams.append(e, `gte.${t}`), this;
	}
	lt(e, t) {
		return this.url.searchParams.append(e, `lt.${t}`), this;
	}
	lte(e, t) {
		return this.url.searchParams.append(e, `lte.${t}`), this;
	}
	like(e, t) {
		return this.url.searchParams.append(e, `like.${t}`), this;
	}
	likeAllOf(e, t) {
		return this.url.searchParams.append(e, `like(all).{${t.join(",")}}`), this;
	}
	likeAnyOf(e, t) {
		return this.url.searchParams.append(e, `like(any).{${t.join(",")}}`), this;
	}
	ilike(e, t) {
		return this.url.searchParams.append(e, `ilike.${t}`), this;
	}
	ilikeAllOf(e, t) {
		return this.url.searchParams.append(e, `ilike(all).{${t.join(",")}}`), this;
	}
	ilikeAnyOf(e, t) {
		return this.url.searchParams.append(e, `ilike(any).{${t.join(",")}}`), this;
	}
	regexMatch(e, t) {
		return this.url.searchParams.append(e, `match.${t}`), this;
	}
	regexIMatch(e, t) {
		return this.url.searchParams.append(e, `imatch.${t}`), this;
	}
	is(e, t) {
		return this.url.searchParams.append(e, `is.${t}`), this;
	}
	isDistinct(e, t) {
		return this.url.searchParams.append(e, `isdistinct.${t}`), this;
	}
	in(e, t) {
		let n = Array.from(new Set(t)).map((e) => typeof e == "string" && ae.test(e) ? `"${e}"` : `${e}`).join(",");
		return this.url.searchParams.append(e, `in.(${n})`), this;
	}
	notIn(e, t) {
		let n = Array.from(new Set(t)).map((e) => typeof e == "string" && ae.test(e) ? `"${e}"` : `${e}`).join(",");
		return this.url.searchParams.append(e, `not.in.(${n})`), this;
	}
	contains(e, t) {
		return typeof t == "string" ? this.url.searchParams.append(e, `cs.${t}`) : Array.isArray(t) ? this.url.searchParams.append(e, `cs.{${t.join(",")}}`) : this.url.searchParams.append(e, `cs.${JSON.stringify(t)}`), this;
	}
	containedBy(e, t) {
		return typeof t == "string" ? this.url.searchParams.append(e, `cd.${t}`) : Array.isArray(t) ? this.url.searchParams.append(e, `cd.{${t.join(",")}}`) : this.url.searchParams.append(e, `cd.${JSON.stringify(t)}`), this;
	}
	rangeGt(e, t) {
		return this.url.searchParams.append(e, `sr.${t}`), this;
	}
	rangeGte(e, t) {
		return this.url.searchParams.append(e, `nxl.${t}`), this;
	}
	rangeLt(e, t) {
		return this.url.searchParams.append(e, `sl.${t}`), this;
	}
	rangeLte(e, t) {
		return this.url.searchParams.append(e, `nxr.${t}`), this;
	}
	rangeAdjacent(e, t) {
		return this.url.searchParams.append(e, `adj.${t}`), this;
	}
	overlaps(e, t) {
		return typeof t == "string" ? this.url.searchParams.append(e, `ov.${t}`) : this.url.searchParams.append(e, `ov.{${t.join(",")}}`), this;
	}
	textSearch(e, t, { config: n, type: r } = {}) {
		let i = "";
		r === "plain" ? i = "pl" : r === "phrase" ? i = "ph" : r === "websearch" && (i = "w");
		let a = n === void 0 ? "" : `(${n})`;
		return this.url.searchParams.append(e, `${i}fts${a}.${t}`), this;
	}
	match(e) {
		return Object.entries(e).filter(([e, t]) => t !== void 0).forEach(([e, t]) => {
			this.url.searchParams.append(e, `eq.${t}`);
		}), this;
	}
	not(e, t, n) {
		return this.url.searchParams.append(e, `not.${t}.${n}`), this;
	}
	or(e, { foreignTable: t, referencedTable: n = t } = {}) {
		let r = n ? `${n}.or` : "or";
		return this.url.searchParams.append(r, `(${e})`), this;
	}
	filter(e, t, n) {
		return this.url.searchParams.append(e, `${t}.${n}`), this;
	}
}, C = class {
	constructor(e, { headers: t = {}, schema: n, fetch: r, urlLengthLimit: i = 8e3, retry: a }) {
		this.url = e, this.headers = new Headers(t), this.schema = n, this.fetch = r, this.urlLengthLimit = i, this.retry = a;
	}
	cloneRequestState() {
		return {
			url: new URL(this.url.toString()),
			headers: new Headers(this.headers)
		};
	}
	select(e, t) {
		let { head: n = !1, count: r } = t ?? {}, i = n ? "HEAD" : "GET", a = !1, o = (e ?? "*").split("").map((e) => /\s/.test(e) && !a ? "" : (e === "\"" && (a = !a), e)).join(""), { url: s, headers: c } = this.cloneRequestState();
		return s.searchParams.set("select", o), r && c.append("Prefer", `count=${r}`), new S({
			method: i,
			url: s,
			headers: c,
			schema: this.schema,
			fetch: this.fetch,
			urlLengthLimit: this.urlLengthLimit,
			retry: this.retry
		});
	}
	insert(e, { count: t, defaultToNull: n = !0 } = {}) {
		let { url: r, headers: i } = this.cloneRequestState();
		if (t && i.append("Prefer", `count=${t}`), n || i.append("Prefer", "missing=default"), Array.isArray(e)) {
			let t = e.reduce((e, t) => e.concat(Object.keys(t)), []);
			if (t.length > 0) {
				let e = [...new Set(t)].map((e) => `"${e}"`);
				r.searchParams.set("columns", e.join(","));
			}
		}
		return new S({
			method: "POST",
			url: r,
			headers: i,
			schema: this.schema,
			body: e,
			fetch: this.fetch ?? fetch,
			urlLengthLimit: this.urlLengthLimit,
			retry: this.retry
		});
	}
	upsert(e, { onConflict: t, ignoreDuplicates: n = !1, count: r, defaultToNull: i = !0 } = {}) {
		let { url: a, headers: o } = this.cloneRequestState();
		if (o.append("Prefer", `resolution=${n ? "ignore" : "merge"}-duplicates`), t !== void 0 && a.searchParams.set("on_conflict", t), r && o.append("Prefer", `count=${r}`), i || o.append("Prefer", "missing=default"), Array.isArray(e)) {
			let t = e.reduce((e, t) => e.concat(Object.keys(t)), []);
			if (t.length > 0) {
				let e = [...new Set(t)].map((e) => `"${e}"`);
				a.searchParams.set("columns", e.join(","));
			}
		}
		return new S({
			method: "POST",
			url: a,
			headers: o,
			schema: this.schema,
			body: e,
			fetch: this.fetch ?? fetch,
			urlLengthLimit: this.urlLengthLimit,
			retry: this.retry
		});
	}
	update(e, { count: t } = {}) {
		let { url: n, headers: r } = this.cloneRequestState();
		return t && r.append("Prefer", `count=${t}`), new S({
			method: "PATCH",
			url: n,
			headers: r,
			schema: this.schema,
			body: e,
			fetch: this.fetch ?? fetch,
			urlLengthLimit: this.urlLengthLimit,
			retry: this.retry
		});
	}
	delete({ count: e } = {}) {
		let { url: t, headers: n } = this.cloneRequestState();
		return e && n.append("Prefer", `count=${e}`), new S({
			method: "DELETE",
			url: t,
			headers: n,
			schema: this.schema,
			fetch: this.fetch ?? fetch,
			urlLengthLimit: this.urlLengthLimit,
			retry: this.retry
		});
	}
};
function oe(e, t) {
	try {
		let t = JSON.parse(e);
		if (t && typeof t == "object" && !Array.isArray(t)) return new d({
			message: String(t.message ?? e),
			details: t.details ?? "",
			hint: t.hint ?? "",
			code: t.code ?? ""
		});
	} catch {}
	return new d({
		message: e || t,
		details: "",
		hint: "",
		code: ""
	});
}
function se(e, t, n) {
	let r = e;
	return {
		success: !1,
		error: new d({
			message: `${r?.name ?? "FetchError"}: ${r?.message}`,
			details: "",
			hint: "",
			code: ""
		}),
		data: null,
		count: null,
		status: t,
		statusText: n
	};
}
function ce(e, t) {
	return t === void 0 || t <= 0 ? e : (n, r) => {
		let i = new AbortController(), a = setTimeout(() => i.abort(), t), o = r?.signal;
		if (o) {
			if (o.aborted) return clearTimeout(a), e(n, r);
			let t = () => {
				clearTimeout(a), i.abort();
			};
			return o.addEventListener("abort", t, { once: !0 }), e(n, b(b({}, r), {}, { signal: i.signal })).finally(() => {
				clearTimeout(a), o.removeEventListener("abort", t);
			});
		}
		return e(n, b(b({}, r), {}, { signal: i.signal })).finally(() => clearTimeout(a));
	};
}
var le = class e {
	constructor(e, { headers: t = {}, schema: n, fetch: r, timeout: i, urlLengthLimit: a = 8e3, retry: o, wrapFetch: s } = {}) {
		this.url = e, this.headers = new Headers(t), this.schemaName = n, this.urlLengthLimit = a, this.timeout = i, this.wrapFetch = s, this.baseFetch = r ?? globalThis.fetch, this.fetch = this.baseFetch ? this.decorateFetch(this.baseFetch) : void 0, this.retry = o;
	}
	decorateFetch(e) {
		return ce(this.wrapFetch ? this.wrapFetch(e) : e, this.timeout);
	}
	from(e, t) {
		if (!e || typeof e != "string" || e.trim() === "") throw Error("Invalid relation name: relation must be a non-empty string.");
		return new C(new URL(`${this.url}/${e}`), {
			headers: new Headers(this.headers),
			schema: this.schemaName,
			fetch: t?.fetch ? this.decorateFetch(t.fetch) : this.fetch,
			urlLengthLimit: t?.urlLengthLimit ?? this.urlLengthLimit,
			retry: t?.retry ?? this.retry
		});
	}
	schema(t) {
		return new e(this.url, {
			headers: this.headers,
			schema: t,
			fetch: this.baseFetch,
			timeout: this.timeout,
			wrapFetch: this.wrapFetch,
			urlLengthLimit: this.urlLengthLimit,
			retry: this.retry
		});
	}
	async getOpenApiSpec() {
		var e = this;
		let t = new Headers(e.headers);
		t.set("Accept", "application/openapi+json"), e.schemaName && t.set("Accept-Profile", e.schemaName);
		let n = {};
		t.forEach((e, t) => {
			n[t] = e;
		});
		let r = e.fetch ?? globalThis.fetch, i;
		try {
			i = await ne(r, `${e.url}/`, {
				method: "GET",
				headers: n
			}, e.retry ?? !0);
		} catch (e) {
			return se(e, 0, "");
		}
		let a;
		try {
			a = await i.text();
		} catch (e) {
			return se(e, i.status, i.statusText);
		}
		if (i.ok) try {
			return {
				success: !0,
				error: null,
				data: JSON.parse(a),
				count: null,
				status: i.status,
				statusText: i.statusText
			};
		} catch {}
		return {
			success: !1,
			error: oe(a, i.statusText),
			data: null,
			count: null,
			status: i.status,
			statusText: i.statusText
		};
	}
	rpc(e, t = {}, { head: n = !1, get: r = !1, count: i } = {}) {
		let a, o = new URL(`${this.url}/rpc/${e}`), s, c = (e) => typeof e == "object" && !!e && (!Array.isArray(e) || e.some(c)), l = n && Object.values(t).some(c);
		l ? (a = "POST", s = t) : n || r ? (a = n ? "HEAD" : "GET", Object.entries(t).filter(([e, t]) => t !== void 0).map(([e, t]) => [e, Array.isArray(t) ? `{${t.join(",")}}` : `${t}`]).forEach(([e, t]) => {
			o.searchParams.append(e, t);
		})) : (a = "POST", s = t);
		let u = new Headers(this.headers);
		return l ? u.set("Prefer", i ? `count=${i},return=minimal` : "return=minimal") : i && u.set("Prefer", `count=${i}`), new S({
			method: a,
			url: o,
			headers: u,
			schema: this.schemaName,
			body: s,
			fetch: this.fetch ?? fetch,
			urlLengthLimit: this.urlLengthLimit,
			retry: this.retry
		});
	}
}, ue = class {
	constructor() {}
	static detectEnvironment() {
		if (typeof WebSocket < "u") return {
			type: "native",
			wsConstructor: WebSocket
		};
		let e = globalThis;
		if (typeof globalThis < "u" && e.WebSocket !== void 0) return {
			type: "native",
			wsConstructor: e.WebSocket
		};
		let t = typeof global < "u" ? global : void 0;
		if (t && t.WebSocket !== void 0) return {
			type: "native",
			wsConstructor: t.WebSocket
		};
		if (typeof globalThis < "u" && e.WebSocketPair !== void 0 && globalThis.WebSocket === void 0) return {
			type: "cloudflare",
			error: "Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.",
			workaround: "Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime."
		};
		if (typeof globalThis < "u" && e.EdgeRuntime || typeof navigator < "u" && navigator.userAgent?.includes("Vercel-Edge")) return {
			type: "unsupported",
			error: "Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.",
			workaround: "Use serverless functions or a different deployment target for WebSocket functionality."
		};
		let n = globalThis.process;
		if (n) {
			let e = n.versions;
			if (e && e.node) return {
				type: "unsupported",
				error: "Node.js detected but native WebSocket not found.",
				workaround: "Ensure you are running Node.js 22+ or provide a WebSocket implementation via the transport option."
			};
		}
		return {
			type: "unsupported",
			error: "Unknown JavaScript runtime without WebSocket support.",
			workaround: "Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation."
		};
	}
	static getWebSocketConstructor() {
		let e = this.detectEnvironment();
		if (e.wsConstructor) return e.wsConstructor;
		let t = e.error || "WebSocket not supported in this environment.";
		throw e.workaround && (t += `\n\nSuggested solution: ${e.workaround}`), Error(t);
	}
	static isWebSocketSupported() {
		try {
			return this.detectEnvironment().type === "native";
		} catch {
			return !1;
		}
	}
}, de = "realtime-js/2.120.0", fe = "1.0.0", pe = "2.0.0", me = pe, he = 1e4, ge = 15e3, _e = 1e4, ve = {
	closed: "closed",
	errored: "errored",
	joined: "joined",
	joining: "joining",
	leaving: "leaving"
}, ye = {
	close: "phx_close",
	error: "phx_error",
	join: "phx_join",
	reply: "phx_reply",
	leave: "phx_leave",
	access_token: "access_token"
}, be = {
	connecting: "connecting",
	open: "open",
	closing: "closing",
	closed: "closed"
}, xe = class e {
	constructor(t) {
		this.HEADER_LENGTH = 1, this.USER_BROADCAST_PUSH_META_LENGTH = 6, this.KINDS = {
			userBroadcastPush: 3,
			userBroadcast: 4
		}, this.BINARY_ENCODING = 0, this.JSON_ENCODING = 1, this.BROADCAST_EVENT = "broadcast", this.allowedMetadataKeys = e.DEFAULT_METADATA_KEYS, this.allowedMetadataKeys = t ?? e.DEFAULT_METADATA_KEYS;
	}
	encode(e, t) {
		if (e.event === this.BROADCAST_EVENT && !(e.payload instanceof ArrayBuffer) && typeof e.payload.event == "string") return t(this._binaryEncodeUserBroadcastPush(e));
		let n = [
			e.join_ref,
			e.ref,
			e.topic,
			e.event,
			e.payload
		];
		return t(JSON.stringify(n));
	}
	_binaryEncodeUserBroadcastPush(e) {
		return this._isArrayBuffer(e.payload?.payload) ? this._encodeBinaryUserBroadcastPush(e) : this._encodeJsonUserBroadcastPush(e);
	}
	_encodeBinaryUserBroadcastPush(e) {
		let t = e.payload?.payload ?? /* @__PURE__ */ new ArrayBuffer(0);
		return this._encodeUserBroadcastPush(e, this.BINARY_ENCODING, t);
	}
	_encodeJsonUserBroadcastPush(e) {
		let t = e.payload?.payload ?? {}, n = new TextEncoder().encode(JSON.stringify(t)).buffer;
		return this._encodeUserBroadcastPush(e, this.JSON_ENCODING, n);
	}
	_encodeUserBroadcastPush(e, t, n) {
		let r = new TextEncoder(), i = r.encode(e.topic), a = r.encode(e.ref ?? ""), o = r.encode(e.join_ref ?? ""), s = r.encode(e.payload.event), c = this.allowedMetadataKeys ? this._pick(e.payload, this.allowedMetadataKeys) : {}, l = r.encode(Object.keys(c).length === 0 ? "" : JSON.stringify(c));
		if (o.length > 255) throw Error(`joinRef length ${o.length} exceeds maximum of 255`);
		if (a.length > 255) throw Error(`ref length ${a.length} exceeds maximum of 255`);
		if (i.length > 255) throw Error(`topic length ${i.length} exceeds maximum of 255`);
		if (s.length > 255) throw Error(`userEvent length ${s.length} exceeds maximum of 255`);
		if (l.length > 255) throw Error(`metadata length ${l.length} exceeds maximum of 255`);
		let u = this.USER_BROADCAST_PUSH_META_LENGTH + o.length + a.length + i.length + s.length + l.length, d = new ArrayBuffer(this.HEADER_LENGTH + u), f = new DataView(d), p = new Uint8Array(d), m = 0;
		f.setUint8(m++, this.KINDS.userBroadcastPush), f.setUint8(m++, o.length), f.setUint8(m++, a.length), f.setUint8(m++, i.length), f.setUint8(m++, s.length), f.setUint8(m++, l.length), f.setUint8(m++, t), p.set(o, m), m += o.length, p.set(a, m), m += a.length, p.set(i, m), m += i.length, p.set(s, m), m += s.length, p.set(l, m), m += l.length;
		var h = new Uint8Array(d.byteLength + n.byteLength);
		return h.set(new Uint8Array(d), 0), h.set(new Uint8Array(n), d.byteLength), h.buffer;
	}
	decode(e, t) {
		if (this._isArrayBuffer(e)) return t(this._binaryDecode(e));
		if (typeof e == "string") {
			let [n, r, i, a, o] = JSON.parse(e);
			return t({
				join_ref: n,
				ref: r,
				topic: i,
				event: a,
				payload: o
			});
		}
		return t({});
	}
	_binaryDecode(e) {
		let t = new DataView(e), n = t.getUint8(0), r = new TextDecoder();
		switch (n) {
			case this.KINDS.userBroadcast: return this._decodeUserBroadcast(e, t, r);
		}
	}
	_decodeUserBroadcast(e, t, n) {
		let r = t.getUint8(1), i = t.getUint8(2), a = t.getUint8(3), o = t.getUint8(4), s = this.HEADER_LENGTH + 4, c = n.decode(e.slice(s, s + r));
		s += r;
		let l = n.decode(e.slice(s, s + i));
		s += i;
		let u = n.decode(e.slice(s, s + a));
		s += a;
		let d = e.slice(s, e.byteLength), f = o === this.JSON_ENCODING ? JSON.parse(n.decode(d)) : d, p = {
			type: this.BROADCAST_EVENT,
			event: l,
			payload: f
		};
		return a > 0 && (p.meta = JSON.parse(u)), {
			join_ref: null,
			ref: null,
			topic: c,
			event: this.BROADCAST_EVENT,
			payload: p
		};
	}
	_isArrayBuffer(e) {
		return e instanceof ArrayBuffer || e?.constructor?.name === "ArrayBuffer";
	}
	_pick(e, t) {
		return !e || typeof e != "object" ? {} : Object.fromEntries(Object.entries(e).filter(([e]) => t.includes(e)));
	}
};
xe.DEFAULT_METADATA_KEYS = ["persist"];
// node_modules/@supabase/realtime-js/dist/module/lib/transformers.js
var w;
(function(e) {
	e.abstime = "abstime", e.bool = "bool", e.date = "date", e.daterange = "daterange", e.float4 = "float4", e.float8 = "float8", e.int2 = "int2", e.int4 = "int4", e.int4range = "int4range", e.int8 = "int8", e.int8range = "int8range", e.json = "json", e.jsonb = "jsonb", e.money = "money", e.numeric = "numeric", e.oid = "oid", e.reltime = "reltime", e.text = "text", e.time = "time", e.timestamp = "timestamp", e.timestamptz = "timestamptz", e.timetz = "timetz", e.tsrange = "tsrange", e.tstzrange = "tstzrange";
})(w ||= {});
var Se = (e, t, n = {}) => {
	let r = n.skipTypes ?? [];
	return t ? Object.keys(t).reduce((n, i) => (n[i] = Ce(i, e, t, r), n), {}) : {};
}, Ce = (e, t, n, r) => {
	let i = t.find((t) => t.name === e)?.type, a = n[e];
	return i && !r.includes(i) ? we(i, a) : Te(a);
}, we = (e, t) => {
	if (e.charAt(0) === "_") return ke(t, e.slice(1, e.length));
	switch (e) {
		case w.bool: return Ee(t);
		case w.float4:
		case w.float8:
		case w.int2:
		case w.int4:
		case w.int8:
		case w.numeric:
		case w.oid: return De(t);
		case w.json:
		case w.jsonb: return Oe(t);
		case w.timestamp: return Ae(t);
		case w.abstime:
		case w.date:
		case w.daterange:
		case w.int4range:
		case w.int8range:
		case w.money:
		case w.reltime:
		case w.text:
		case w.time:
		case w.timestamptz:
		case w.timetz:
		case w.tsrange:
		case w.tstzrange:
		default: return Te(t);
	}
}, Te = (e) => e, Ee = (e) => {
	switch (e) {
		case "t": return !0;
		case "f": return !1;
		default: return e;
	}
}, De = (e) => {
	if (typeof e == "string") {
		let t = parseFloat(e);
		if (!Number.isNaN(t)) return t;
	}
	return e;
}, Oe = (e) => {
	if (typeof e == "string") try {
		return JSON.parse(e);
	} catch {
		return e;
	}
	return e;
}, ke = (e, t) => {
	if (typeof e != "string") return e;
	let n = e.length - 1, r = e[n];
	if (e[0] === "{" && r === "}") {
		let r, i = e.slice(1, n);
		try {
			r = JSON.parse("[" + i + "]");
		} catch {
			r = i ? i.split(",") : [];
		}
		return r.map((e) => we(t, e));
	}
	return e;
}, Ae = (e) => typeof e == "string" ? e.replace(" ", "T") : e, je = (e) => {
	let t = new URL(e);
	return t.protocol = t.protocol.replace(/^ws/i, "http"), t.pathname = t.pathname.replace(/\/+$/, "").replace(/\/socket\/websocket$/i, "").replace(/\/socket$/i, "").replace(/\/websocket$/i, ""), t.pathname === "" || t.pathname === "/" ? t.pathname = "/api/broadcast" : t.pathname += "/api/broadcast", t.href;
}, Me = (e) => typeof e == "function" ? e : function() {
	return e;
}, Ne = typeof self < "u" ? self : null, Pe = typeof window < "u" ? window : null, T = Ne || Pe || globalThis, Fe = "2.0.0", Ie = 1e4, Le = 1e3, Re = 100, E = {
	connecting: 0,
	open: 1,
	closing: 2,
	closed: 3
}, D = {
	closed: "closed",
	errored: "errored",
	joined: "joined",
	joining: "joining",
	leaving: "leaving"
}, ze = {
	close: "phx_close",
	error: "phx_error",
	join: "phx_join",
	reply: "phx_reply",
	leave: "phx_leave"
}, Be = {
	longpoll: "longpoll",
	websocket: "websocket"
}, Ve = { complete: 4 }, He = "base64url.bearer.phx.", Ue = class {
	constructor(e, t, n, r) {
		this.channel = e, this.event = t, this.payload = n || function() {
			return {};
		}, this.receivedResp = null, this.timeout = r, this.timeoutTimer = null, this.recHooks = [], this.sent = !1, this.ref = void 0;
	}
	resend(e) {
		this.timeout = e, this.reset(), this.send();
	}
	send() {
		this.hasReceived("timeout") || (this.startTimeout(), this.sent = !0, this.channel.socket.push({
			topic: this.channel.topic,
			event: this.event,
			payload: this.payload(),
			ref: this.ref,
			join_ref: this.channel.joinRef()
		}));
	}
	receive(e, t) {
		return this.hasReceived(e) && t(this.receivedResp.response), this.recHooks.push({
			status: e,
			callback: t
		}), this;
	}
	reset() {
		this.cancelRefEvent(), this.ref = null, this.refEvent = null, this.receivedResp = null, this.sent = !1;
	}
	destroy() {
		this.cancelRefEvent(), this.cancelTimeout();
	}
	matchReceive({ status: e, response: t, _ref: n }) {
		this.recHooks.filter((t) => t.status === e).forEach((e) => e.callback(t));
	}
	cancelRefEvent() {
		this.refEvent && this.channel.off(this.refEvent);
	}
	cancelTimeout() {
		clearTimeout(this.timeoutTimer), this.timeoutTimer = null;
	}
	startTimeout() {
		this.timeoutTimer && this.cancelTimeout(), this.ref = this.channel.socket.makeRef(), this.refEvent = this.channel.replyEventName(this.ref), this.channel.on(this.refEvent, (e) => {
			this.cancelRefEvent(), this.cancelTimeout(), this.receivedResp = e, this.matchReceive(e);
		}), this.timeoutTimer = setTimeout(() => {
			this.trigger("timeout", {});
		}, this.timeout);
	}
	hasReceived(e) {
		return this.receivedResp && this.receivedResp.status === e;
	}
	trigger(e, t) {
		this.channel.trigger(this.refEvent, {
			status: e,
			response: t
		});
	}
}, We = class {
	constructor(e, t) {
		this.callback = e, this.timerCalc = t, this.timer = void 0, this.tries = 0;
	}
	reset() {
		this.tries = 0, clearTimeout(this.timer);
	}
	scheduleTimeout() {
		clearTimeout(this.timer), this.timer = setTimeout(() => {
			this.tries += 1, this.callback();
		}, this.timerCalc(this.tries + 1));
	}
}, Ge = class {
	constructor(e, t, n) {
		this.state = D.closed, this.topic = e, this.params = Me(t || {}), this.socket = n, this.bindings = [], this.bindingRef = 0, this.timeout = this.socket.timeout, this.joinedOnce = !1, this.joinPush = new Ue(this, ze.join, this.params, this.timeout), this.pushBuffer = [], this.stateChangeRefs = [], this.rejoinTimer = new We(() => {
			this.socket.isConnected() && this.rejoin();
		}, this.socket.rejoinAfterMs), this.stateChangeRefs.push(this.socket.onError(() => this.rejoinTimer.reset())), this.stateChangeRefs.push(this.socket.onOpen(() => {
			this.rejoinTimer.reset(), this.isErrored() && this.rejoin();
		})), this.joinPush.receive("ok", () => {
			this.state = D.joined, this.rejoinTimer.reset(), this.pushBuffer.forEach((e) => e.send()), this.pushBuffer = [];
		}), this.joinPush.receive("error", (e) => {
			this.state = D.errored, this.socket.hasLogger() && this.socket.log("channel", `error ${this.topic}`, e), this.socket.isConnected() && this.rejoinTimer.scheduleTimeout();
		}), this.onClose(() => {
			this.rejoinTimer.reset(), this.socket.hasLogger() && this.socket.log("channel", `close ${this.topic}`), this.state = D.closed, this.socket.remove(this);
		}), this.onError((e) => {
			this.socket.hasLogger() && this.socket.log("channel", `error ${this.topic}`, e), this.isJoining() && this.joinPush.reset(), this.state = D.errored, this.socket.isConnected() && this.rejoinTimer.scheduleTimeout();
		}), this.joinPush.receive("timeout", () => {
			this.socket.hasLogger() && this.socket.log("channel", `timeout ${this.topic}`, this.joinPush.timeout), new Ue(this, ze.leave, Me({}), this.timeout).send(), this.state = D.errored, this.joinPush.reset(), this.socket.isConnected() && this.rejoinTimer.scheduleTimeout();
		}), this.on(ze.reply, (e, t) => {
			this.trigger(this.replyEventName(t), e);
		});
	}
	join(e = this.timeout) {
		if (this.joinedOnce) throw Error("tried to join multiple times. 'join' can only be called a single time per channel instance");
		return this.timeout = e, this.joinedOnce = !0, this.rejoin(), this.joinPush;
	}
	teardown() {
		this.pushBuffer.forEach((e) => e.destroy()), this.pushBuffer = [], this.rejoinTimer.reset(), this.joinPush.destroy(), this.state = D.closed, this.bindings = [];
	}
	onClose(e) {
		this.on(ze.close, e);
	}
	onError(e) {
		return this.on(ze.error, (t) => e(t));
	}
	on(e, t) {
		let n = this.bindingRef++;
		return this.bindings.push({
			event: e,
			ref: n,
			callback: t
		}), n;
	}
	off(e, t) {
		this.bindings = this.bindings.filter((n) => n.event !== e || t !== void 0 && t !== n.ref);
	}
	canPush() {
		return this.socket.isConnected() && this.isJoined();
	}
	push(e, t, n = this.timeout) {
		if (t ||= {}, !this.joinedOnce) throw Error(`tried to push '${e}' to '${this.topic}' before joining. Use channel.join() before pushing events`);
		let r = new Ue(this, e, function() {
			return t;
		}, n);
		return this.canPush() ? r.send() : (r.startTimeout(), this.pushBuffer.push(r)), r;
	}
	leave(e = this.timeout) {
		this.rejoinTimer.reset(), this.joinPush.cancelTimeout(), this.state = D.leaving;
		let t = () => {
			this.socket.hasLogger() && this.socket.log("channel", `leave ${this.topic}`), this.trigger(ze.close, "leave");
		}, n = new Ue(this, ze.leave, Me({}), e);
		return n.receive("ok", () => t()).receive("timeout", () => t()), n.send(), this.canPush() || n.trigger("ok", {}), n;
	}
	onMessage(e, t, n) {
		return t;
	}
	filterBindings(e, t, n) {
		return !0;
	}
	isMember(e, t, n, r) {
		return this.topic === e ? r && r !== this.joinRef() ? (this.socket.hasLogger() && this.socket.log("channel", "dropping outdated message", {
			topic: e,
			event: t,
			payload: n,
			joinRef: r
		}), !1) : !0 : !1;
	}
	joinRef() {
		return this.joinPush.ref;
	}
	rejoin(e = this.timeout) {
		this.isLeaving() || (this.socket.leaveOpenTopic(this.topic), this.state = D.joining, this.joinPush.resend(e));
	}
	trigger(e, t, n, r) {
		let i = this.onMessage(e, t, n, r);
		if (t && !i) throw Error("channel onMessage callbacks must return the payload, modified or unmodified");
		let a = this.bindings.filter((r) => r.event === e && this.filterBindings(r, t, n));
		for (let e = 0; e < a.length; e++) a[e].callback(i, n, r || this.joinRef());
	}
	replyEventName(e) {
		return `chan_reply_${e}`;
	}
	isClosed() {
		return this.state === D.closed;
	}
	isErrored() {
		return this.state === D.errored;
	}
	isJoined() {
		return this.state === D.joined;
	}
	isJoining() {
		return this.state === D.joining;
	}
	isLeaving() {
		return this.state === D.leaving;
	}
}, Ke = class {
	static request(e, t, n, r, i, a, o) {
		if (T.XDomainRequest) {
			let n = new T.XDomainRequest();
			return this.xdomainRequest(n, e, t, r, i, a, o);
		}
		if (T.XMLHttpRequest) {
			let s = new T.XMLHttpRequest();
			return this.xhrRequest(s, e, t, n, r, i, a, o);
		}
		if (T.fetch && T.AbortController) return this.fetchRequest(e, t, n, r, i, a, o);
		throw Error("No suitable XMLHttpRequest implementation found");
	}
	static fetchRequest(e, t, n, r, i, a, o) {
		let s = {
			method: e,
			headers: n,
			body: r
		}, c = null;
		return i && (c = new AbortController(), setTimeout(() => c.abort(), i), s.signal = c.signal), T.fetch(t, s).then((e) => e.text()).then((e) => this.parseJSON(e)).then((e) => o && o(e)).catch((e) => {
			e.name === "AbortError" && a ? a() : o && o(null);
		}), c;
	}
	static xdomainRequest(e, t, n, r, i, a, o) {
		return e.timeout = i, e.open(t, n), e.onload = () => {
			let t = this.parseJSON(e.responseText);
			o && o(t);
		}, a && (e.ontimeout = a), e.onprogress = () => {}, e.send(r), e;
	}
	static xhrRequest(e, t, n, r, i, a, o, s) {
		e.open(t, n, !0), e.timeout = a;
		for (let [t, n] of Object.entries(r)) e.setRequestHeader(t, n);
		return e.onerror = () => s && s(null), e.onreadystatechange = () => {
			e.readyState === Ve.complete && s && s(this.parseJSON(e.responseText));
		}, o && (e.ontimeout = o), e.send(i), e;
	}
	static parseJSON(e) {
		if (!e || e === "") return null;
		try {
			return JSON.parse(e);
		} catch {
			return console && console.log("failed to parse JSON response", e), null;
		}
	}
	static serialize(e, t) {
		let n = [];
		for (var r in e) {
			if (!Object.prototype.hasOwnProperty.call(e, r)) continue;
			let i = t ? `${t}[${r}]` : r, a = e[r];
			typeof a == "object" ? n.push(this.serialize(a, i)) : n.push(encodeURIComponent(i) + "=" + encodeURIComponent(a));
		}
		return n.join("&");
	}
	static appendParams(e, t) {
		return Object.keys(t).length === 0 ? e : `${e}${e.match(/\?/) ? "&" : "?"}${this.serialize(t)}`;
	}
}, qe = (e) => {
	let t = "", n = new Uint8Array(e), r = n.byteLength;
	for (let e = 0; e < r; e++) t += String.fromCharCode(n[e]);
	return btoa(t);
}, Je = class {
	constructor(e, t) {
		t && t.length === 2 && t[1].startsWith(He) && (this.authToken = atob(t[1].slice(He.length))), this.endPoint = null, this.token = null, this.skipHeartbeat = !0, this.reqs = /* @__PURE__ */ new Set(), this.awaitingBatchAck = !1, this.currentBatch = null, this.currentBatchTimer = null, this.batchBuffer = [], this.onopen = function() {}, this.onerror = function() {}, this.onmessage = function() {}, this.onclose = function() {}, this.pollEndpoint = this.normalizeEndpoint(e), this.readyState = E.connecting, setTimeout(() => this.poll(), 0);
	}
	normalizeEndpoint(e) {
		return e.replace("ws://", "http://").replace("wss://", "https://").replace(RegExp("(.*)/" + Be.websocket), "$1/" + Be.longpoll);
	}
	endpointURL() {
		return Ke.appendParams(this.pollEndpoint, { token: this.token });
	}
	closeAndRetry(e, t, n) {
		this.close(e, t, n), this.readyState = E.connecting;
	}
	ontimeout() {
		this.onerror("timeout"), this.closeAndRetry(1005, "timeout", !1);
	}
	isActive() {
		return this.readyState === E.open || this.readyState === E.connecting;
	}
	poll() {
		let e = { Accept: "application/json" };
		this.authToken && (e["X-Phoenix-AuthToken"] = this.authToken), this.ajax("GET", e, null, () => this.ontimeout(), (e) => {
			if (e) {
				var { status: t, token: n, messages: r } = e;
				if (t === 410 && this.token !== null) {
					this.onerror(410), this.closeAndRetry(3410, "session_gone", !1);
					return;
				}
				this.token = n;
			} else t = 0;
			switch (t) {
				case 200:
					r.forEach((e) => {
						setTimeout(() => this.onmessage({ data: e }), 0);
					}), this.poll();
					break;
				case 204:
					this.poll();
					break;
				case 410:
					this.readyState = E.open, this.onopen({}), this.poll();
					break;
				case 403:
					this.onerror(403), this.close(1008, "forbidden", !1);
					break;
				case 0:
				case 500:
					this.onerror(500), this.closeAndRetry(1011, "internal server error", 500);
					break;
				default: throw Error(`unhandled poll status ${t}`);
			}
		});
	}
	send(e) {
		typeof e != "string" && (e = qe(e)), this.currentBatch ? this.currentBatch.push(e) : this.awaitingBatchAck ? this.batchBuffer.push(e) : (this.currentBatch = [e], this.currentBatchTimer = setTimeout(() => {
			this.batchSend(this.currentBatch), this.currentBatch = null;
		}, 0));
	}
	batchSend(e, t = 0) {
		this.awaitingBatchAck = !0;
		let n = t + Re, r = e.slice(t, n);
		this.ajax("POST", { "Content-Type": "application/x-ndjson" }, r.join("\n"), () => this.onerror("timeout"), (t) => {
			!t || t.status !== 200 ? (this.awaitingBatchAck = !1, this.onerror(t && t.status), this.closeAndRetry(1011, "internal server error", !1)) : n < e.length ? this.batchSend(e, n) : this.batchBuffer.length > 0 ? (this.batchSend(this.batchBuffer), this.batchBuffer = []) : this.awaitingBatchAck = !1;
		});
	}
	close(e, t, n) {
		for (let e of this.reqs) e.abort();
		this.readyState = E.closed;
		let r = Object.assign({
			code: 1e3,
			reason: void 0,
			wasClean: !0
		}, {
			code: e,
			reason: t,
			wasClean: n
		});
		this.batchBuffer = [], clearTimeout(this.currentBatchTimer), this.currentBatchTimer = null, typeof CloseEvent < "u" ? this.onclose(new CloseEvent("close", r)) : this.onclose(r);
	}
	ajax(e, t, n, r, i) {
		let a;
		a = Ke.request(e, this.endpointURL(), t, n, this.timeout, () => {
			this.reqs.delete(a), r();
		}, (e) => {
			this.reqs.delete(a), this.isActive() && i(e);
		}), this.reqs.add(a);
	}
}, Ye = class e {
	constructor(t, n = {}) {
		let r = n.events || {
			state: "presence_state",
			diff: "presence_diff"
		};
		this.state = /* @__PURE__ */ Object.create(null), this.pendingDiffs = [], this.channel = t, this.joinRef = null, this.caller = {
			onJoin: function() {},
			onLeave: function() {},
			onSync: function() {}
		}, this.channel.on(r.state, (t) => {
			let { onJoin: n, onLeave: r, onSync: i } = this.caller;
			this.joinRef = this.channel.joinRef(), this.state = e.syncState(this.state, t, n, r), this.pendingDiffs.forEach((t) => {
				this.state = e.syncDiff(this.state, t, n, r);
			}), this.pendingDiffs = [], i();
		}), this.channel.on(r.diff, (t) => {
			let { onJoin: n, onLeave: r, onSync: i } = this.caller;
			this.inPendingSyncState() ? this.pendingDiffs.push(t) : (this.state = e.syncDiff(this.state, t, n, r), i());
		});
	}
	onJoin(e) {
		this.caller.onJoin = e;
	}
	onLeave(e) {
		this.caller.onLeave = e;
	}
	onSync(e) {
		this.caller.onSync = e;
	}
	list(t) {
		return e.list(this.state, t);
	}
	inPendingSyncState() {
		return !this.joinRef || this.joinRef !== this.channel.joinRef();
	}
	static syncState(e, t, n, r) {
		let i = this.toNullProtoObj(this.clone(e));
		t = this.toNullProtoObj(t);
		let a = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null);
		return this.map(i, (e, n) => {
			t[e] || (o[e] = n);
		}), this.map(t, (e, t) => {
			let n = i[e];
			if (n) {
				let r = t.metas.map((e) => e.phx_ref), i = n.metas.map((e) => e.phx_ref), s = t.metas.filter((e) => i.indexOf(e.phx_ref) < 0), c = n.metas.filter((e) => r.indexOf(e.phx_ref) < 0);
				s.length > 0 && (a[e] = t, a[e].metas = s), c.length > 0 && (o[e] = this.clone(n), o[e].metas = c);
			} else a[e] = t;
		}), this.syncDiff(i, {
			joins: a,
			leaves: o
		}, n, r);
	}
	static syncDiff(e, t, n, r) {
		e = this.toNullProtoObj(e);
		let { joins: i, leaves: a } = this.clone(t);
		return n ||= function() {}, r ||= function() {}, this.map(i, (t, r) => {
			let i = e[t];
			if (e[t] = this.clone(r), i) {
				let n = e[t].metas.map((e) => e.phx_ref), r = i.metas.filter((e) => n.indexOf(e.phx_ref) < 0);
				e[t].metas.unshift(...r);
			}
			n(t, i, r);
		}), this.map(a, (t, n) => {
			let i = e[t];
			if (!i) return;
			let a = n.metas.map((e) => e.phx_ref);
			i.metas = i.metas.filter((e) => a.indexOf(e.phx_ref) < 0), r(t, i, n), i.metas.length === 0 && delete e[t];
		}), e;
	}
	static list(e, t) {
		return t ||= function(e, t) {
			return t;
		}, this.map(e, (e, n) => t(e, n));
	}
	static map(e, t) {
		return Object.getOwnPropertyNames(e).map((n) => t(n, e[n]));
	}
	static toNullProtoObj(e) {
		if (Object.getPrototypeOf(e) === null) return e;
		let t = /* @__PURE__ */ Object.create(null);
		return Object.getOwnPropertyNames(e).forEach((n) => {
			t[n] = e[n];
		}), t;
	}
	static clone(e) {
		return JSON.parse(JSON.stringify(e));
	}
}, Xe = {
	HEADER_LENGTH: 1,
	META_LENGTH: 4,
	KINDS: {
		push: 0,
		reply: 1,
		broadcast: 2
	},
	encode(e, t) {
		if (e.payload.constructor === ArrayBuffer) return t(this.binaryEncode(e));
		{
			let n = [
				e.join_ref,
				e.ref,
				e.topic,
				e.event,
				e.payload
			];
			return t(JSON.stringify(n));
		}
	},
	decode(e, t) {
		if (e.constructor === ArrayBuffer) return t(this.binaryDecode(e));
		{
			let [n, r, i, a, o] = JSON.parse(e);
			return t({
				join_ref: n,
				ref: r,
				topic: i,
				event: a,
				payload: o
			});
		}
	},
	binaryEncode(e) {
		let { join_ref: t, ref: n, event: r, topic: i, payload: a } = e, o = new TextEncoder(), s = o.encode(t), c = o.encode(n), l = o.encode(i), u = o.encode(r);
		this.assertFieldSize(s.byteLength, "join_ref"), this.assertFieldSize(c.byteLength, "ref"), this.assertFieldSize(l.byteLength, "topic"), this.assertFieldSize(u.byteLength, "event");
		let d = this.META_LENGTH + s.byteLength + c.byteLength + l.byteLength + u.byteLength, f = new ArrayBuffer(this.HEADER_LENGTH + d), p = new Uint8Array(f), m = new DataView(f), h = 0;
		m.setUint8(h++, this.KINDS.push), m.setUint8(h++, s.byteLength), m.setUint8(h++, c.byteLength), m.setUint8(h++, l.byteLength), m.setUint8(h++, u.byteLength), p.set(s, h), h += s.byteLength, p.set(c, h), h += c.byteLength, p.set(l, h), h += l.byteLength, p.set(u, h), h += u.byteLength;
		var g = new Uint8Array(f.byteLength + a.byteLength);
		return g.set(p, 0), g.set(new Uint8Array(a), f.byteLength), g.buffer;
	},
	assertFieldSize(e, t) {
		if (e > 255) throw Error(`unable to convert ${t} to binary: must be less than or equal to 255 bytes, but is ${e} bytes`);
	},
	binaryDecode(e) {
		let t = new DataView(e), n = t.getUint8(0), r = new TextDecoder();
		switch (n) {
			case this.KINDS.push: return this.decodePush(e, t, r);
			case this.KINDS.reply: return this.decodeReply(e, t, r);
			case this.KINDS.broadcast: return this.decodeBroadcast(e, t, r);
		}
	},
	decodePush(e, t, n) {
		let r = t.getUint8(1), i = t.getUint8(2), a = t.getUint8(3), o = this.HEADER_LENGTH + this.META_LENGTH - 1, s = n.decode(e.slice(o, o + r));
		o += r;
		let c = n.decode(e.slice(o, o + i));
		o += i;
		let l = n.decode(e.slice(o, o + a));
		return o += a, {
			join_ref: s,
			ref: null,
			topic: c,
			event: l,
			payload: e.slice(o, e.byteLength)
		};
	},
	decodeReply(e, t, n) {
		let r = t.getUint8(1), i = t.getUint8(2), a = t.getUint8(3), o = t.getUint8(4), s = this.HEADER_LENGTH + this.META_LENGTH, c = n.decode(e.slice(s, s + r));
		s += r;
		let l = n.decode(e.slice(s, s + i));
		s += i;
		let u = n.decode(e.slice(s, s + a));
		s += a;
		let d = n.decode(e.slice(s, s + o));
		s += o;
		let f = {
			status: d,
			response: e.slice(s, e.byteLength)
		};
		return {
			join_ref: c,
			ref: l,
			topic: u,
			event: ze.reply,
			payload: f
		};
	},
	decodeBroadcast(e, t, n) {
		let r = t.getUint8(1), i = t.getUint8(2), a = this.HEADER_LENGTH + 2, o = n.decode(e.slice(a, a + r));
		a += r;
		let s = n.decode(e.slice(a, a + i));
		return a += i, {
			join_ref: null,
			ref: null,
			topic: o,
			event: s,
			payload: e.slice(a, e.byteLength)
		};
	}
}, Ze = class {
	constructor(e, t = {}) {
		this.stateChangeCallbacks = {
			open: [],
			close: [],
			error: [],
			message: []
		}, this.channels = [], this.sendBuffer = [], this.ref = 0, this.fallbackRef = null, this.timeout = t.timeout || Ie, this.transport = t.transport || T.WebSocket || Je, this.conn = void 0, this.primaryPassedHealthCheck = !1, this.longPollFallbackMs = t.longPollFallbackMs, this.fallbackTimer = null;
		let n = null;
		try {
			n = T && T.sessionStorage;
		} catch {}
		this.sessionStore = t.sessionStorage || n, this.establishedConnections = 0, this.defaultEncoder = Xe.encode.bind(Xe), this.defaultDecoder = Xe.decode.bind(Xe), this.closeWasClean = !0, this.disconnecting = !1, this.binaryType = t.binaryType || "arraybuffer", this.connectClock = 1, this.pageHidden = !1, this.encode = void 0, this.decode = void 0, this.transport === Je ? (this.encode = this.defaultEncoder, this.decode = this.defaultDecoder) : (this.encode = t.encode || this.defaultEncoder, this.decode = t.decode || this.defaultDecoder);
		let r = null;
		Pe && Pe.addEventListener && (Pe.addEventListener("pagehide", (e) => {
			this.conn && (this.disconnect(), r = this.connectClock);
		}), Pe.addEventListener("pageshow", (e) => {
			r === this.connectClock && (r = null, this.connect());
		}), Pe.addEventListener("visibilitychange", () => {
			document.visibilityState === "hidden" ? this.pageHidden = !0 : (this.pageHidden = !1, !this.isConnected() && !this.closeWasClean && this.teardown(() => this.connect()));
		})), this.heartbeatIntervalMs = t.heartbeatIntervalMs || 3e4, this.autoSendHeartbeat = t.autoSendHeartbeat ?? !0, this.heartbeatCallback = t.heartbeatCallback ?? (() => {}), this.rejoinAfterMs = (e) => t.rejoinAfterMs ? t.rejoinAfterMs(e) : [
			1e3,
			2e3,
			5e3
		][e - 1] || 1e4, this.reconnectAfterMs = (e) => t.reconnectAfterMs ? t.reconnectAfterMs(e) : [
			10,
			50,
			100,
			150,
			200,
			250,
			500,
			1e3,
			2e3
		][e - 1] || 5e3, this.logger = t.logger || null, !this.logger && t.debug && (this.logger = (e, t, n) => {
			console.log(`${e}: ${t}`, n);
		}), this.longpollerTimeout = t.longpollerTimeout || 2e4, this.params = Me(t.params || {}), this.endPoint = `${e}/${Be.websocket}`, this.vsn = t.vsn || Fe, this.heartbeatTimeoutTimer = null, this.heartbeatTimer = null, this.heartbeatSentAt = null, this.pendingHeartbeatRef = null, this.reconnectTimer = new We(() => {
			this.pageHidden ? (this.log("Not reconnecting as page is hidden!"), this.teardown()) : this.teardown(async () => {
				t.beforeReconnect && await t.beforeReconnect(), this.connect();
			});
		}, this.reconnectAfterMs), this.authToken = t.authToken && Me(t.authToken);
	}
	getLongPollTransport() {
		return Je;
	}
	replaceTransport(e) {
		this.connectClock++, this.closeWasClean = !0, clearTimeout(this.fallbackTimer), this.reconnectTimer.reset(), this.conn &&= (this.conn.close(), null), this.transport = e;
	}
	protocol() {
		return location.protocol.match(/^https/) ? "wss" : "ws";
	}
	endPointURL() {
		let e = Ke.appendParams(Ke.appendParams(this.endPoint, this.params()), { vsn: this.vsn });
		return e.charAt(0) === "/" ? e.charAt(1) === "/" ? `${this.protocol()}:${e}` : `${this.protocol()}://${location.host}${e}` : e;
	}
	disconnect(e, t, n) {
		this.connectClock++, this.disconnecting = !0, this.closeWasClean = !0, clearTimeout(this.fallbackTimer), this.reconnectTimer.reset(), this.teardown(() => {
			this.disconnecting = !1, e && e();
		}, t, n);
	}
	connect(e) {
		e && (console && console.log("passing params to connect is deprecated. Instead pass :params to the Socket constructor"), this.params = Me(e)), (!this.conn || this.disconnecting) && (this.longPollFallbackMs && this.transport !== Je ? this.connectWithFallback(Je, this.longPollFallbackMs) : this.transportConnect());
	}
	log(e, t, n) {
		this.logger && this.logger(e, t, n);
	}
	hasLogger() {
		return this.logger !== null;
	}
	onOpen(e) {
		let t = this.makeRef();
		return this.stateChangeCallbacks.open.push([t, e]), t;
	}
	onClose(e) {
		let t = this.makeRef();
		return this.stateChangeCallbacks.close.push([t, e]), t;
	}
	onError(e) {
		let t = this.makeRef();
		return this.stateChangeCallbacks.error.push([t, e]), t;
	}
	onMessage(e) {
		let t = this.makeRef();
		return this.stateChangeCallbacks.message.push([t, e]), t;
	}
	onHeartbeat(e) {
		this.heartbeatCallback = e;
	}
	ping(e) {
		if (!this.isConnected()) return !1;
		let t = this.makeRef(), n = Date.now();
		this.push({
			topic: "phoenix",
			event: "heartbeat",
			payload: {},
			ref: t
		});
		let r = this.onMessage((i) => {
			i.ref === t && (this.off([r]), e(Date.now() - n));
		});
		return !0;
	}
	transportName(e) {
		return e === Je ? "LongPoll" : e.name;
	}
	transportConnect() {
		this.connectClock++, this.closeWasClean = !1;
		let e;
		this.authToken && (e = ["phoenix", `${He}${btoa(this.authToken()).replace(/=/g, "")}`]), this.conn = new this.transport(this.endPointURL(), e), this.conn.binaryType = this.binaryType, this.conn.timeout = this.longpollerTimeout, this.conn.onopen = () => this.onConnOpen(), this.conn.onerror = (e) => this.onConnError(e), this.conn.onmessage = (e) => this.onConnMessage(e), this.conn.onclose = (e) => this.onConnClose(e);
	}
	getSession(e) {
		return this.sessionStore && this.sessionStore.getItem(e);
	}
	storeSession(e, t) {
		this.sessionStore && this.sessionStore.setItem(e, t);
	}
	connectWithFallback(e, t = 2500) {
		clearTimeout(this.fallbackTimer);
		let n = !1, r = !0, i, a, o = this.transportName(e), s = (t) => {
			this.log("transport", `falling back to ${o}...`, t), this.off([i, a]), r = !1, this.replaceTransport(e), this.transportConnect();
		};
		if (this.getSession(`phx:fallback:${o}`)) return s("memorized");
		this.fallbackTimer = setTimeout(s, t), a = this.onError((e) => {
			this.log("transport", "error", e), r && !n && (clearTimeout(this.fallbackTimer), s(e));
		}), this.fallbackRef && this.off([this.fallbackRef]), this.fallbackRef = this.onOpen(() => {
			if (n = !0, !r) {
				let t = this.transportName(e);
				return this.primaryPassedHealthCheck || this.storeSession(`phx:fallback:${t}`, "true"), this.log("transport", `established ${t} fallback`);
			}
			clearTimeout(this.fallbackTimer), this.fallbackTimer = setTimeout(s, t), this.ping((e) => {
				this.log("transport", "connected to primary after", e), this.primaryPassedHealthCheck = !0, clearTimeout(this.fallbackTimer);
			});
		}), this.transportConnect();
	}
	clearHeartbeats() {
		clearTimeout(this.heartbeatTimer), clearTimeout(this.heartbeatTimeoutTimer);
	}
	onConnOpen() {
		this.hasLogger() && this.log("transport", `connected to ${this.endPointURL()}`), this.closeWasClean = !1, this.disconnecting = !1, this.establishedConnections++, this.flushSendBuffer(), this.reconnectTimer.reset(), this.autoSendHeartbeat && this.resetHeartbeat(), this.triggerStateCallbacks("open");
	}
	heartbeatTimeout() {
		if (this.pendingHeartbeatRef) {
			this.pendingHeartbeatRef = null, this.heartbeatSentAt = null, this.hasLogger() && this.log("transport", "heartbeat timeout. Attempting to re-establish connection");
			try {
				this.heartbeatCallback("timeout");
			} catch (e) {
				this.log("error", "error in heartbeat callback", e);
			}
			this.triggerChanError(/* @__PURE__ */ Error("heartbeat timeout")), this.closeWasClean = !1, this.teardown(() => this.reconnectTimer.scheduleTimeout(), Le, "heartbeat timeout");
		}
	}
	resetHeartbeat() {
		this.conn && this.conn.skipHeartbeat || (this.pendingHeartbeatRef = null, this.clearHeartbeats(), this.heartbeatTimer = setTimeout(() => this.sendHeartbeat(), this.heartbeatIntervalMs));
	}
	teardown(e, t, n) {
		if (!this.conn) return e && e();
		let r = this.conn;
		this.waitForBufferDone(r, () => {
			t ? r.close(t, n || "") : r.close(), this.waitForSocketClosed(r, () => {
				this.conn === r && (this.conn.onopen = function() {}, this.conn.onerror = function() {}, this.conn.onmessage = function() {}, this.conn.onclose = function() {}, this.conn = null), e && e();
			});
		});
	}
	waitForBufferDone(e, t, n = 1) {
		n === 5 || !e.bufferedAmount ? t() : setTimeout(() => {
			this.waitForBufferDone(e, t, n + 1);
		}, 150 * n);
	}
	waitForSocketClosed(e, t, n = 1) {
		n === 5 || e.readyState === E.closed ? t() : setTimeout(() => {
			this.waitForSocketClosed(e, t, n + 1);
		}, 150 * n);
	}
	onConnClose(e) {
		this.conn && (this.conn.onclose = () => {}), this.hasLogger() && this.log("transport", "close", e), this.triggerChanError(e), this.clearHeartbeats(), this.closeWasClean || this.reconnectTimer.scheduleTimeout(), this.triggerStateCallbacks("close", e);
	}
	onConnError(e) {
		this.hasLogger() && this.log("transport", "error", e);
		let t = this.transport, n = this.establishedConnections;
		this.triggerStateCallbacks("error", e, t, n), (t === this.transport || n > 0) && this.triggerChanError(e);
	}
	triggerChanError(e) {
		this.channels.forEach((t) => {
			t.isErrored() || t.isLeaving() || t.isClosed() || t.trigger(ze.error, e);
		});
	}
	connectionState() {
		switch (this.conn && this.conn.readyState) {
			case E.connecting: return "connecting";
			case E.open: return "open";
			case E.closing: return "closing";
			default: return "closed";
		}
	}
	isConnected() {
		return this.connectionState() === "open";
	}
	remove(e) {
		this.off(e.stateChangeRefs), this.channels = this.channels.filter((t) => t !== e);
	}
	off(e) {
		for (let t in this.stateChangeCallbacks) this.stateChangeCallbacks[t] = this.stateChangeCallbacks[t].filter(([t]) => e.indexOf(t) === -1);
	}
	channel(e, t = {}) {
		let n = new Ge(e, t, this);
		return this.channels.push(n), n;
	}
	push(e) {
		if (this.hasLogger()) {
			let { topic: t, event: n, payload: r, ref: i, join_ref: a } = e;
			this.log("push", `${t} ${n} (${a}, ${i})`, r);
		}
		this.isConnected() ? this.encode(e, (e) => this.conn.send(e)) : this.sendBuffer.push(() => this.encode(e, (e) => this.conn.send(e)));
	}
	makeRef() {
		let e = this.ref + 1;
		return this.ref = e === this.ref ? 0 : e, this.ref.toString();
	}
	sendHeartbeat() {
		if (!this.isConnected()) try {
			this.heartbeatCallback("disconnected");
		} catch (e) {
			this.log("error", "error in heartbeat callback", e);
		}
		else if (this.pendingHeartbeatRef) this.heartbeatTimeout();
		else {
			this.pendingHeartbeatRef = this.makeRef(), this.heartbeatSentAt = Date.now(), this.push({
				topic: "phoenix",
				event: "heartbeat",
				payload: {},
				ref: this.pendingHeartbeatRef
			});
			try {
				this.heartbeatCallback("sent");
			} catch (e) {
				this.log("error", "error in heartbeat callback", e);
			}
			this.heartbeatTimeoutTimer = setTimeout(() => this.heartbeatTimeout(), this.heartbeatIntervalMs);
		}
	}
	flushSendBuffer() {
		this.isConnected() && this.sendBuffer.length > 0 && (this.sendBuffer.forEach((e) => e()), this.sendBuffer = []);
	}
	onConnMessage(e) {
		this.decode(e.data, (e) => {
			let { topic: t, event: n, payload: r, ref: i, join_ref: a } = e;
			if (i && i === this.pendingHeartbeatRef) {
				let e = this.heartbeatSentAt ? Date.now() - this.heartbeatSentAt : void 0;
				this.clearHeartbeats();
				try {
					this.heartbeatCallback(r.status === "ok" ? "ok" : "error", e);
				} catch (e) {
					this.log("error", "error in heartbeat callback", e);
				}
				this.pendingHeartbeatRef = null, this.heartbeatSentAt = null, this.autoSendHeartbeat && (this.heartbeatTimer = setTimeout(() => this.sendHeartbeat(), this.heartbeatIntervalMs));
			}
			this.hasLogger() && this.log("receive", `${r.status || ""} ${t} ${n} ${i && "(" + i + ")" || ""}`.trim(), r);
			for (let e = 0; e < this.channels.length; e++) {
				let o = this.channels[e];
				o.isMember(t, n, r, a) && o.trigger(n, r, i, a);
			}
			this.triggerStateCallbacks("message", e);
		});
	}
	triggerStateCallbacks(e, ...t) {
		try {
			this.stateChangeCallbacks[e].forEach(([n, r]) => {
				try {
					r(...t);
				} catch (t) {
					this.log("error", `error in ${e} callback`, t);
				}
			});
		} catch (t) {
			this.log("error", `error triggering ${e} callbacks`, t);
		}
	}
	leaveOpenTopic(e) {
		let t = this.channels.find((t) => t.topic === e && (t.isJoined() || t.isJoining()));
		t && (this.hasLogger() && this.log("transport", `leaving duplicate topic "${e}"`), t.leave());
	}
}, Qe = class e {
	constructor(t, n) {
		let r = tt(n);
		this.presence = new Ye(t.getChannel(), r), this.presence.onJoin((n, r, i) => {
			let a = e.onJoinPayload(n, r, i);
			t.getChannel().trigger("presence", a);
		}), this.presence.onLeave((n, r, i) => {
			let a = e.onLeavePayload(n, r, i);
			t.getChannel().trigger("presence", a);
		}), this.presence.onSync(() => {
			t.getChannel().trigger("presence", { event: "sync" });
		});
	}
	get state() {
		return e.transformState(this.presence.state);
	}
	static transformState(e) {
		return e = et(e), Object.getOwnPropertyNames(e).reduce((t, n) => (t[n] = $e(e[n]), t), {});
	}
	static onJoinPayload(e, t, n) {
		return {
			event: "join",
			key: e,
			currentPresences: nt(t),
			newPresences: $e(n)
		};
	}
	static onLeavePayload(e, t, n) {
		return {
			event: "leave",
			key: e,
			currentPresences: nt(t),
			leftPresences: $e(n)
		};
	}
};
function $e(e) {
	return e.metas.map((e) => {
		let t = Object.getOwnPropertyDescriptors(e), n = Object.defineProperties({}, t);
		return n.presence_ref = n.phx_ref, delete n.phx_ref, delete n.phx_ref_prev, n;
	});
}
function et(e) {
	return JSON.parse(JSON.stringify(e));
}
function tt(e) {
	return e?.events && { events: e.events };
}
function nt(e) {
	return e?.metas ? $e(e) : [];
}
// node_modules/@supabase/realtime-js/dist/module/RealtimePresence.js
var rt;
(function(e) {
	e.SYNC = "sync", e.JOIN = "join", e.LEAVE = "leave";
})(rt ||= {});
var it = class {
	get state() {
		return this.presenceAdapter.state;
	}
	constructor(e, t) {
		this.channel = e, this.presenceAdapter = new Qe(this.channel.channelAdapter, t);
	}
};
// node_modules/@supabase/realtime-js/dist/module/lib/normalizeChannelError.js
function at(e) {
	if (e instanceof Error) return e;
	if (typeof e == "string") return Error(e);
	if (e && typeof e == "object") {
		let t = e;
		if (typeof t.code == "number") {
			let n = typeof t.reason == "string" && t.reason ? ` (${t.reason})` : "";
			return Error(`socket closed: ${t.code}${n}`, { cause: e });
		}
		return Error("channel error: transport failure", { cause: e });
	}
	return /* @__PURE__ */ Error("channel error: connection lost");
}
// node_modules/@supabase/realtime-js/dist/module/phoenix/channelAdapter.js
var ot = class {
	constructor(e, t, n) {
		let r = st(n);
		this.channel = e.getSocket().channel(t, r), this.socket = e;
	}
	get state() {
		return this.channel.state;
	}
	set state(e) {
		this.channel.state = e;
	}
	get joinedOnce() {
		return this.channel.joinedOnce;
	}
	get joinPush() {
		return this.channel.joinPush;
	}
	get rejoinTimer() {
		return this.channel.rejoinTimer;
	}
	on(e, t) {
		return this.channel.on(e, t);
	}
	off(e, t) {
		this.channel.off(e, t);
	}
	subscribe(e) {
		return this.channel.join(e);
	}
	unsubscribe(e) {
		return this.channel.leave(e);
	}
	teardown() {
		this.channel.teardown();
	}
	onClose(e) {
		this.channel.onClose(e);
	}
	onError(e) {
		return this.channel.onError(e);
	}
	push(e, t, n) {
		let r;
		try {
			r = this.channel.push(e, t, n);
		} catch {
			throw Error(`tried to push '${e}' to '${this.channel.topic}' before joining. Use channel.subscribe() before pushing events`);
		}
		if (this.channel.pushBuffer.length > 100) {
			let e = this.channel.pushBuffer.shift();
			e.cancelTimeout(), this.socket.log("channel", `discarded push due to buffer overflow: ${e.event}`, e.payload());
		}
		return r;
	}
	updateJoinPayload(e) {
		let t = this.channel.joinPush.payload();
		this.channel.joinPush.payload = () => Object.assign(Object.assign({}, t), e);
	}
	canPush() {
		return this.socket.isConnected() && this.state === ve.joined;
	}
	isJoined() {
		return this.state === ve.joined;
	}
	isJoining() {
		return this.state === ve.joining;
	}
	isClosed() {
		return this.state === ve.closed;
	}
	isLeaving() {
		return this.state === ve.leaving;
	}
	updateFilterBindings(e) {
		this.channel.filterBindings = e;
	}
	updatePayloadTransform(e) {
		this.channel.onMessage = e;
	}
	getChannel() {
		return this.channel;
	}
};
function st(e) {
	return { config: Object.assign({
		broadcast: {
			ack: !1,
			self: !1
		},
		presence: {
			key: "",
			enabled: !1
		},
		private: !1
	}, e.config) };
}
// node_modules/@supabase/realtime-js/dist/module/RealtimePostgresFilterBuilder.js
var ct = /[,()"\\]/, lt = (e) => ct.test(e) || e !== e.trim(), ut = (e) => `"${e.replace(/\\/g, "\\\\").replace(/"/g, "\\\"")}"`, dt = (e) => {
	let t = e === null ? "null" : String(e);
	return lt(t) ? ut(t) : t;
}, ft = (e) => e === null ? "null" : String(e), pt = (e, t) => {
	if (e === "in") {
		let e = Array.isArray(t) ? t : [t];
		if (e.length === 0) throw Error("Realtime `in` filter requires at least one value.");
		return `in.(${Array.from(new Set(e)).map((e) => dt(e)).join(",")})`;
	}
	return e === "is" ? `is.${ft(t)}` : `${e}.${dt(t)}`;
}, mt = class {
	constructor() {
		this.filters = [];
	}
	add(e, t, n, r = !1) {
		let i = r ? "not." : "";
		return this.filters.push(`${e}=${i}${pt(t, n)}`), this;
	}
	eq(e, t) {
		return this.add(e, "eq", t);
	}
	neq(e, t) {
		return this.add(e, "neq", t);
	}
	gt(e, t) {
		return this.add(e, "gt", t);
	}
	gte(e, t) {
		return this.add(e, "gte", t);
	}
	lt(e, t) {
		return this.add(e, "lt", t);
	}
	lte(e, t) {
		return this.add(e, "lte", t);
	}
	in(e, t) {
		return this.add(e, "in", t);
	}
	like(e, t) {
		return this.add(e, "like", t);
	}
	ilike(e, t) {
		return this.add(e, "ilike", t);
	}
	match(e, t) {
		return this.add(e, "match", t);
	}
	imatch(e, t) {
		return this.add(e, "imatch", t);
	}
	is(e, t) {
		return this.add(e, "is", t);
	}
	isDistinct(e, t) {
		return this.add(e, "isdistinct", t);
	}
	not(e, t, n) {
		return this.add(e, t, n, !0);
	}
	build() {
		return this.filters.join(",");
	}
	toString() {
		return this.build();
	}
}, ht;
(function(e) {
	e.ALL = "*", e.INSERT = "INSERT", e.UPDATE = "UPDATE", e.DELETE = "DELETE";
})(ht ||= {});
var gt;
(function(e) {
	e.BROADCAST = "broadcast", e.PRESENCE = "presence", e.POSTGRES_CHANGES = "postgres_changes", e.SYSTEM = "system";
})(gt ||= {});
var _t;
(function(e) {
	e.SUBSCRIBED = "SUBSCRIBED", e.TIMED_OUT = "TIMED_OUT", e.CLOSED = "CLOSED", e.CHANNEL_ERROR = "CHANNEL_ERROR";
})(_t ||= {});
var vt = class e {
	get state() {
		return this.channelAdapter.state;
	}
	set state(e) {
		this.channelAdapter.state = e;
	}
	get joinedOnce() {
		return this.channelAdapter.joinedOnce;
	}
	get timeout() {
		return this.socket.timeout;
	}
	get joinPush() {
		return this.channelAdapter.joinPush;
	}
	get rejoinTimer() {
		return this.channelAdapter.rejoinTimer;
	}
	constructor(e, t = { config: {} }, n) {
		if (this.topic = e, this.params = t, this.socket = n, this.bindings = {}, this.subTopic = e.replace(/^realtime:/i, ""), this.params.config = Object.assign({
			broadcast: {
				ack: !1,
				self: !1
			},
			presence: {
				key: "",
				enabled: !1
			},
			private: !1
		}, t.config), this.channelAdapter = new ot(this.socket.socketAdapter, e, this.params), this.presence = new it(this), this._onClose(() => {
			this.socket._remove(this);
		}), this._updateFilterTransform(), this.broadcastEndpointURL = je(this.socket.socketAdapter.endPointURL()), this.private = this.params.config.private || !1, !this.private && this.params.config?.broadcast?.replay) throw Error(`tried to use replay on public channel '${this.topic}'. It must be a private channel.`);
	}
	subscribe(e, t = this.timeout) {
		if (this.socket.isConnected() || this.socket.connect(), this.channelAdapter.isClosed()) {
			let { config: { broadcast: n, presence: r, private: i, postgres_changes_options: a } } = this.params, o = this.bindings.postgres_changes?.map((e) => e.filter) ?? [], s = !!this.bindings[gt.PRESENCE] && this.bindings[gt.PRESENCE].length > 0 || this.params.config.presence?.enabled === !0, c = {}, l = Object.assign({
				broadcast: n,
				presence: Object.assign(Object.assign({}, r), { enabled: s }),
				postgres_changes: o,
				private: i
			}, a ? { postgres_changes_options: a } : {});
			this.socket.accessTokenValue && (c.access_token = this.socket.accessTokenValue), this._onError((t) => {
				e?.(_t.CHANNEL_ERROR, at(t));
			}), this._onClose(() => e?.(_t.CLOSED)), this.updateJoinPayload(Object.assign({ config: l }, c)), this._updateFilterMessage();
			let u = a?.wait && o.length > 0 ? Math.max(t, (a.timeout ?? ge) + _e) : t;
			this.channelAdapter.subscribe(u).receive("ok", async ({ postgres_changes: t }) => {
				this.socket._isManualToken() || this.socket.setAuth(), t === void 0 ? e?.(_t.SUBSCRIBED) : this._updatePostgresBindings(t, e);
			}).receive("error", (t) => {
				this.state = ve.errored;
				let n = Object.values(t).join(", ") || "error";
				e?.(_t.CHANNEL_ERROR, Error(n, { cause: t }));
			}).receive("timeout", () => {
				e?.(_t.TIMED_OUT);
			});
		}
		return this;
	}
	_updatePostgresBindings(t, n) {
		let r = this.bindings.postgres_changes, i = r?.length ?? 0, a = [];
		for (let o = 0; o < i; o++) {
			let i = r[o], { filter: { event: s, schema: c, table: l, filter: u } } = i, d = t && t[o];
			if (d && d.event === s && e.isFilterValueEqual(d.schema, c) && e.isFilterValueEqual(d.table, l) && e.isFilterValueEqual(d.filter, u)) a.push(Object.assign(Object.assign({}, i), { id: d.id }));
			else {
				this.unsubscribe(), this.state = ve.errored, n?.(_t.CHANNEL_ERROR, /* @__PURE__ */ Error("mismatch between server and client bindings for postgres changes"));
				return;
			}
		}
		this.bindings.postgres_changes = a, this.state != ve.errored && n && n(_t.SUBSCRIBED);
	}
	presenceState() {
		return this.presence.state;
	}
	async track(e, t = {}) {
		return await this.send({
			type: "presence",
			event: "track",
			payload: e
		}, t);
	}
	async untrack(e = {}) {
		return await this.send({
			type: "presence",
			event: "untrack"
		}, e);
	}
	on(e, t, n) {
		let r = this.channelAdapter.isJoined() || this.channelAdapter.isJoining(), i = e === gt.PRESENCE || e === gt.POSTGRES_CHANGES;
		if (r && i) throw this.socket.log("channel", `cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`), Error(`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`);
		return this._on(e, t, n);
	}
	async httpSend(e, t, n = {}) {
		if (t == null) return Promise.reject(/* @__PURE__ */ Error("Payload is required for httpSend()"));
		let r = t instanceof ArrayBuffer || ArrayBuffer.isView(t), i = {
			apikey: this.socket.apiKey ? this.socket.apiKey : "",
			"Content-Type": r ? "application/octet-stream" : "application/json"
		};
		this.socket.accessTokenValue && (i.Authorization = `Bearer ${this.socket.accessTokenValue}`);
		let a = new URL(this.broadcastEndpointURL);
		if (a.pathname += `/${encodeURIComponent(this.subTopic)}/events/${encodeURIComponent(e)}`, this.private && a.searchParams.set("private", "true"), n.persist) {
			if (!this.private) return Promise.reject(/* @__PURE__ */ Error("Realtime httpSend() cannot store a message on a public channel."));
			let e = typeof n.persist == "object" ? n.persist.ttl : void 0;
			e === void 0 ? a.searchParams.set("persist", "true") : a.searchParams.set("persist[ttl]", String(e));
		}
		let o = {
			method: "POST",
			headers: i,
			body: r ? t : JSON.stringify(t)
		}, s = await this._fetchWithTimeout(a.toString(), o, n.timeout ?? this.timeout);
		if (s.status === 202) return { success: !0 };
		if (s.status === 404) return Promise.reject(/* @__PURE__ */ Error("httpSend() requires Realtime server v2.97.0 or newer; the endpoint returned 404. Update your Supabase CLI to a recent version, or upgrade the Realtime server in your self-hosted setup. See https://github.com/supabase/supabase-js/blob/master/packages/core/realtime-js/migrations/httpsend-server-version.md"));
		let c = s.statusText;
		try {
			let e = await s.json();
			c = e.error || e.message || c;
		} catch {}
		return Promise.reject(Error(c));
	}
	async send(e, t = {}) {
		if (e.type === "broadcast" && e.persist && (!this.private || this.socket.vsn === "1.0.0")) {
			let e = this.private ? "Realtime send() cannot store a message with protocol 1.0.0. Use httpSend() or connect with vsn 2.0.0." : "Realtime send() cannot store a message on a public channel.";
			return this.socket.hasLogger() ? this.socket.log("channel", e) : console.error(e), "error";
		}
		if (!this.channelAdapter.canPush() && e.type === "broadcast") {
			let n = "Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.";
			this.socket.hasLogger() ? this.socket.log("channel", n) : console.warn(n);
			let { event: r, payload: i } = e;
			if (e.persist) {
				let e = "Realtime send() fell back to REST and cannot store this message. The batch endpoint does not support persistence. Use httpSend() or send after the channel is connected and subscribed.";
				return this.socket.hasLogger() ? this.socket.log("channel", e) : console.error(e), "error";
			}
			let a = {
				apikey: this.socket.apiKey ? this.socket.apiKey : "",
				"Content-Type": "application/json"
			};
			this.socket.accessTokenValue && (a.Authorization = `Bearer ${this.socket.accessTokenValue}`);
			let o = {
				method: "POST",
				headers: a,
				body: JSON.stringify({ messages: [{
					topic: this.subTopic,
					event: r,
					payload: i,
					private: this.private
				}] })
			};
			try {
				let e = await this._fetchWithTimeout(this.broadcastEndpointURL, o, t.timeout ?? this.timeout);
				return await e.body?.cancel(), e.ok ? "ok" : "error";
			} catch (e) {
				return e instanceof Error && e.name === "AbortError" ? "timed out" : "error";
			}
		}
		return new Promise((n) => {
			let r = this.channelAdapter.push(e.type, e, t.timeout || this.timeout);
			e.type === "broadcast" && !this.params?.config?.broadcast?.ack && n("ok"), r.receive("ok", () => n("ok")), r.receive("error", (t) => n(e.persist && typeof t?.error == "string" ? t.error : "error")), r.receive("timeout", () => n("timed out"));
		});
	}
	updateJoinPayload(e) {
		this.channelAdapter.updateJoinPayload(e);
	}
	async unsubscribe(e = this.timeout) {
		return new Promise((t) => {
			this.channelAdapter.unsubscribe(e).receive("ok", () => t("ok")).receive("timeout", () => t("timed out")).receive("error", () => t("error"));
		});
	}
	teardown() {
		this.channelAdapter.teardown();
	}
	async _fetchWithTimeout(e, t, n) {
		let r = new AbortController(), i = setTimeout(() => r.abort(), n), a = await this.socket.fetch(e, Object.assign(Object.assign({}, t), { signal: r.signal }));
		return clearTimeout(i), a;
	}
	_on(t, n, r) {
		let i = t.toLocaleLowerCase(), a = n?.filter;
		if ((a instanceof mt || typeof a == "object" && a && typeof a.build == "function") && (n = Object.assign(Object.assign({}, n), { filter: a.build() })), i === gt.POSTGRES_CHANGES && this.bindings[i]?.find((t) => e.isSamePostgresFilter(t.filter, n))) return this.socket.log("error", `duplicate \`postgres_changes\` binding for ${this.topic} ignored`, n), this;
		let o = this.channelAdapter.on(t, r), s = {
			type: i,
			filter: n,
			callback: r,
			ref: o
		};
		return this.bindings[i] ? this.bindings[i].push(s) : this.bindings[i] = [s], this._updateFilterMessage(), this;
	}
	_onClose(e) {
		this.channelAdapter.onClose(e);
	}
	_onError(e) {
		this.channelAdapter.onError(e);
	}
	_updateFilterMessage() {
		this.channelAdapter.updateFilterBindings((e, t, n) => {
			let r = e.event.toLocaleLowerCase();
			if (this._notThisChannelEvent(r, n)) return !1;
			let i = this.bindings[r]?.find((t) => t.ref === e.ref);
			if (!i) return !0;
			if ([
				"broadcast",
				"presence",
				"postgres_changes"
			].includes(r)) {
				if ("id" in i) {
					let e = i.id, n = i.filter?.event;
					return e && t.ids?.includes(e) && (n === "*" || n?.toLocaleLowerCase() === t.data?.type.toLocaleLowerCase());
				}
				{
					let e = (i?.filter?.event)?.toLocaleLowerCase();
					return e === "*" || e === (t?.event)?.toLocaleLowerCase();
				}
			}
			return i.type.toLocaleLowerCase() === r;
		});
	}
	_notThisChannelEvent(e, t) {
		let { close: n, error: r, leave: i, join: a } = ye;
		return t && [
			n,
			r,
			i,
			a
		].includes(e) && t !== this.joinPush.ref;
	}
	_updateFilterTransform() {
		this.channelAdapter.updatePayloadTransform((e, t, n) => {
			if (typeof t == "object" && "ids" in t) {
				let e = t.data, { schema: n, table: r, commit_timestamp: i, type: a, errors: o } = e;
				return Object.assign(Object.assign({}, {
					schema: n,
					table: r,
					commit_timestamp: i,
					eventType: a,
					new: {},
					old: {},
					errors: o
				}), this._getPayloadRecords(e));
			}
			return t;
		});
	}
	copyBindings(e) {
		if (this.joinedOnce) throw Error("cannot copy bindings into joined channel");
		for (let t in e.bindings) for (let n of e.bindings[t]) this._on(n.type, n.filter, n.callback);
	}
	static isFilterValueEqual(e, t) {
		return (e ?? void 0) === (t ?? void 0);
	}
	static isSamePostgresFilter(t, n) {
		let r = (t?.select)?.join() ?? void 0, i = (n?.select)?.join() ?? void 0;
		return t?.event === n?.event && e.isFilterValueEqual(t?.schema, n?.schema) && e.isFilterValueEqual(t?.table, n?.table) && e.isFilterValueEqual(t?.filter, n?.filter) && r === i;
	}
	_getPayloadRecords(e) {
		let t = {
			new: {},
			old: {}
		};
		return (e.type === "INSERT" || e.type === "UPDATE") && (t.new = Se(e.columns, e.record)), (e.type === "UPDATE" || e.type === "DELETE") && (t.old = Se(e.columns, e.old_record)), t;
	}
}, yt = class {
	constructor(e, t) {
		this.socket = new Ze(e, t);
	}
	get timeout() {
		return this.socket.timeout;
	}
	get endPoint() {
		return this.socket.endPoint;
	}
	get transport() {
		return this.socket.transport;
	}
	get heartbeatIntervalMs() {
		return this.socket.heartbeatIntervalMs;
	}
	get heartbeatCallback() {
		return this.socket.heartbeatCallback;
	}
	set heartbeatCallback(e) {
		this.socket.heartbeatCallback = e;
	}
	get heartbeatTimer() {
		return this.socket.heartbeatTimer;
	}
	get pendingHeartbeatRef() {
		return this.socket.pendingHeartbeatRef;
	}
	get reconnectTimer() {
		return this.socket.reconnectTimer;
	}
	get vsn() {
		return this.socket.vsn;
	}
	get encode() {
		return this.socket.encode;
	}
	get decode() {
		return this.socket.decode;
	}
	get reconnectAfterMs() {
		return this.socket.reconnectAfterMs;
	}
	get sendBuffer() {
		return this.socket.sendBuffer;
	}
	get stateChangeCallbacks() {
		return this.socket.stateChangeCallbacks;
	}
	connect() {
		this.socket.connect();
	}
	disconnect(e, t, n, r = 1e4) {
		return new Promise((i) => {
			setTimeout(() => i("timeout"), r), this.socket.disconnect(() => {
				e(), i("ok");
			}, t, n);
		});
	}
	push(e) {
		this.socket.push(e);
	}
	log(e, t, n) {
		this.socket.log(e, t, n);
	}
	hasLogger() {
		return this.socket.hasLogger();
	}
	makeRef() {
		return this.socket.makeRef();
	}
	onOpen(e) {
		this.socket.onOpen(e);
	}
	onClose(e) {
		this.socket.onClose(e);
	}
	onError(e) {
		this.socket.onError(e);
	}
	onMessage(e) {
		this.socket.onMessage(e);
	}
	isConnected() {
		return this.socket.isConnected();
	}
	isConnecting() {
		return this.socket.connectionState() == be.connecting;
	}
	isDisconnecting() {
		return this.socket.connectionState() == be.closing;
	}
	connectionState() {
		return this.socket.connectionState();
	}
	endPointURL() {
		return this.socket.endPointURL();
	}
	sendHeartbeat() {
		this.socket.sendHeartbeat();
	}
	getSocket() {
		return this.socket;
	}
}, bt = {
	HEARTBEAT_INTERVAL: 25e3,
	RECONNECT_DELAY: 10,
	HEARTBEAT_TIMEOUT_FALLBACK: 100
}, xt = [
	1e3,
	2e3,
	5e3,
	1e4
], St = 1e4;
function Ct() {
	let e = /* @__PURE__ */ new Map();
	return {
		get length() {
			return e.size;
		},
		clear() {
			e.clear();
		},
		getItem(t) {
			return e.has(t) ? e.get(t) : null;
		},
		key(t) {
			return Array.from(e.keys())[t] ?? null;
		},
		removeItem(t) {
			e.delete(t);
		},
		setItem(t, n) {
			e.set(t, String(n));
		}
	};
}
function wt() {
	try {
		if (typeof globalThis < "u" && globalThis.sessionStorage) return globalThis.sessionStorage;
	} catch {}
	return Ct();
}
var Tt = "\n  addEventListener(\"message\", (e) => {\n    if (e.data.event === \"start\") {\n      setInterval(() => postMessage({ event: \"keepAlive\" }), e.data.interval);\n    }\n  });", Et = class {
	get endPoint() {
		return this.socketAdapter.endPoint;
	}
	get timeout() {
		return this.socketAdapter.timeout;
	}
	get transport() {
		return this.socketAdapter.transport;
	}
	get heartbeatCallback() {
		return this.socketAdapter.heartbeatCallback;
	}
	get heartbeatIntervalMs() {
		return this.socketAdapter.heartbeatIntervalMs;
	}
	get heartbeatTimer() {
		return this.worker ? this._workerHeartbeatTimer : this.socketAdapter.heartbeatTimer;
	}
	get pendingHeartbeatRef() {
		return this.worker ? this._pendingWorkerHeartbeatRef : this.socketAdapter.pendingHeartbeatRef;
	}
	get reconnectTimer() {
		return this.socketAdapter.reconnectTimer;
	}
	get vsn() {
		return this.socketAdapter.vsn;
	}
	get encode() {
		return this.socketAdapter.encode;
	}
	get decode() {
		return this.socketAdapter.decode;
	}
	get reconnectAfterMs() {
		return this.socketAdapter.reconnectAfterMs;
	}
	get sendBuffer() {
		return this.socketAdapter.sendBuffer;
	}
	get stateChangeCallbacks() {
		return this.socketAdapter.stateChangeCallbacks;
	}
	constructor(e, t) {
		if (this.channels = [], this.accessTokenValue = null, this.accessToken = null, this.apiKey = null, this.httpEndpoint = "", this.headers = {}, this.params = {}, this.ref = 0, this.serializer = new xe(), this._manuallySetToken = !1, this._authPromise = null, this._authGeneration = 0, this._workerHeartbeatTimer = void 0, this._pendingWorkerHeartbeatRef = null, this._pendingDisconnectTimer = null, this._disconnectOnEmptyChannelsAfterMs = 0, this._resolveFetch = (e) => e ? (...t) => e(...t) : (...e) => fetch(...e), !t?.params?.apikey) throw Error("API key is required to connect to Realtime");
		this.apiKey = t.params.apikey;
		let n = this._initializeOptions(t);
		this.socketAdapter = new yt(e, n), this.httpEndpoint = je(e), this.fetch = this._resolveFetch(t?.fetch);
	}
	connect() {
		if (!(this.isConnecting() || this.isDisconnecting() || this.isConnected())) {
			this.accessToken && !this._authPromise && this._setAuthSafely("connect"), this._setupConnectionHandlers();
			try {
				this.socketAdapter.connect();
			} catch (e) {
				let t = e.message;
				throw Error(`WebSocket not available: ${t}`);
			}
			this._handleNodeJsRaceCondition();
		}
	}
	endpointURL() {
		return this.socketAdapter.endPointURL();
	}
	async disconnect(e, t) {
		return this._cancelPendingDisconnect(), this.isDisconnecting() ? "ok" : await this.socketAdapter.disconnect(() => {
			clearInterval(this._workerHeartbeatTimer), this._terminateWorker();
		}, e, t);
	}
	getChannels() {
		return this.channels;
	}
	async removeChannel(e) {
		let t = await e.unsubscribe();
		return t === "ok" && e.teardown(), t;
	}
	async removeAllChannels() {
		let e = this.channels.map(async (e) => {
			let t = await e.unsubscribe();
			return e.teardown(), t;
		}), t = await Promise.all(e);
		return await this.disconnect(), t;
	}
	log(e, t, n) {
		this.socketAdapter.log(e, t, n);
	}
	hasLogger() {
		return this.socketAdapter.hasLogger();
	}
	connectionState() {
		return this.socketAdapter.connectionState() || be.closed;
	}
	isConnected() {
		return this.socketAdapter.isConnected();
	}
	isConnecting() {
		return this.socketAdapter.isConnecting();
	}
	isDisconnecting() {
		return this.socketAdapter.isDisconnecting();
	}
	channel(e, t = { config: {} }) {
		let n = `realtime:${e}`, r = this.getChannels().find((e) => e.topic === n);
		if (r) return r;
		{
			let n = new vt(`realtime:${e}`, t, this);
			return this._cancelPendingDisconnect(), this.channels.push(n), n;
		}
	}
	push(e) {
		this.socketAdapter.push(e);
	}
	async setAuth(e = null) {
		let t = ++this._authGeneration, n = this._performAuth(e, t);
		t === this._authGeneration && (this._authPromise = n);
		try {
			await n;
		} finally {
			this._authPromise === n && (this._authPromise = null);
		}
	}
	_isManualToken() {
		return this._manuallySetToken;
	}
	async sendHeartbeat() {
		this.socketAdapter.sendHeartbeat();
	}
	onHeartbeat(e) {
		this.socketAdapter.heartbeatCallback = this._wrapHeartbeatCallback(e);
	}
	_makeRef() {
		return this.socketAdapter.makeRef();
	}
	_remove(e) {
		this.channels = this.channels.filter((t) => t.topic !== e.topic), this.channels.length === 0 && (this.log("transport", "no channels remaining, scheduling disconnect"), this._schedulePendingDisconnect());
	}
	_schedulePendingDisconnect() {
		this._cancelPendingDisconnect(), this._disconnectOnEmptyChannelsAfterMs === 0 ? (this.log("transport", "disconnecting immediately - no channels"), this.disconnect()) : (this._pendingDisconnectTimer = setTimeout(() => {
			this._pendingDisconnectTimer = null, this.channels.length === 0 && (this.log("transport", "deferred disconnect fired - no channels, disconnecting"), this.disconnect());
		}, this._disconnectOnEmptyChannelsAfterMs), this.log("transport", `deferred disconnect scheduled in ${this._disconnectOnEmptyChannelsAfterMs}ms`));
	}
	_cancelPendingDisconnect() {
		this._pendingDisconnectTimer !== null && (this.log("transport", "pending disconnect cancelled - channel activity detected"), clearTimeout(this._pendingDisconnectTimer), this._pendingDisconnectTimer = null);
	}
	async _performAuth(e, t) {
		let n, r = !1;
		if (e) n = e, r = !0;
		else if (this.accessToken) try {
			n = await this.accessToken();
		} catch (e) {
			this.log("error", "Error fetching access token from callback", e), n = this.accessTokenValue;
		}
		else n = this.accessTokenValue;
		t === this._authGeneration && (this.accessToken ? this._manuallySetToken = !1 : r && (this._manuallySetToken = !0), this.accessTokenValue != n && (this.accessTokenValue = n, this.channels.forEach((e) => {
			let t = {
				access_token: n,
				version: de
			};
			e.updateJoinPayload(t), e.joinedOnce && e.channelAdapter.isJoined() && e.channelAdapter.push(ye.access_token, { access_token: n });
		})));
	}
	async _waitForAuthIfNeeded() {
		this._authPromise && await this._authPromise;
	}
	_setAuthSafely(e = "general") {
		this._isManualToken() || this.setAuth().catch((t) => {
			this.log("error", `Error setting auth in ${e}`, t);
		});
	}
	_setupConnectionHandlers() {
		this.socketAdapter.onOpen(() => {
			(this._authPromise || (this.accessToken && !this.accessTokenValue ? this.setAuth() : Promise.resolve())).catch((e) => {
				this.log("error", "error waiting for auth on connect", e);
			}), this.worker && !this.workerRef && this._startWorkerHeartbeat();
		}), this.socketAdapter.onClose(() => {
			this.worker && this.workerRef && this._terminateWorker();
		}), this.socketAdapter.onMessage((e) => {
			e.ref && e.ref === this._pendingWorkerHeartbeatRef && (this._pendingWorkerHeartbeatRef = null);
		});
	}
	_handleNodeJsRaceCondition() {
		this.socketAdapter.isConnected() && this.socketAdapter.getSocket().onConnOpen();
	}
	_wrapHeartbeatCallback(e) {
		return (t, n) => {
			t !== "disconnected" && (t == "sent" && this._setAuthSafely(), e && e(t, n));
		};
	}
	_startWorkerHeartbeat() {
		this.workerUrl ? this.log("worker", `starting worker for from ${this.workerUrl}`) : this.log("worker", "starting default worker");
		let e = this._workerObjectUrl(this.workerUrl);
		this.workerRef = new Worker(e), this.workerRef.onerror = (e) => {
			this.log("worker", "worker error", e.message), this._terminateWorker(), this.disconnect();
		}, this.workerRef.onmessage = (e) => {
			e.data.event === "keepAlive" && this.sendHeartbeat();
		}, this.workerRef.postMessage({
			event: "start",
			interval: this.heartbeatIntervalMs
		});
	}
	_terminateWorker() {
		this.workerRef &&= (this.log("worker", "terminating worker"), this.workerRef.terminate(), void 0);
	}
	_workerObjectUrl(e) {
		let t;
		if (e) t = e;
		else {
			let e = new Blob([Tt], { type: "application/javascript" });
			t = URL.createObjectURL(e);
		}
		return t;
	}
	_initializeOptions(e) {
		this.worker = e?.worker ?? !1, this.accessToken = e?.accessToken ?? null;
		let t = {};
		t.timeout = e?.timeout ?? he, t.heartbeatIntervalMs = e?.heartbeatIntervalMs ?? bt.HEARTBEAT_INTERVAL, this._disconnectOnEmptyChannelsAfterMs = e?.disconnectOnEmptyChannelsAfterMs ?? 2 * (e?.heartbeatIntervalMs ?? bt.HEARTBEAT_INTERVAL), t.transport = e?.transport ?? ue.getWebSocketConstructor(), t.params = e?.params, t.logger = e?.logger, t.heartbeatCallback = this._wrapHeartbeatCallback(e?.heartbeatCallback), t.sessionStorage = e?.sessionStorage ?? wt(), t.reconnectAfterMs = e?.reconnectAfterMs ?? ((e) => xt[e - 1] || St);
		let n, r, i = e?.vsn ?? me;
		switch (i) {
			case fe:
				n = (e, t) => t(JSON.stringify(e)), r = (e, t) => t(JSON.parse(e));
				break;
			case pe:
				n = this.serializer.encode.bind(this.serializer), r = this.serializer.decode.bind(this.serializer);
				break;
			default: throw Error(`Unsupported serializer version: ${i}`);
		}
		if (t.vsn = i, t.encode = e?.encode ?? n, t.decode = e?.decode ?? r, t.beforeReconnect = this._reconnectAuth.bind(this), (e?.logLevel || e?.log_level) && (this.logLevel = e.logLevel || e.log_level, t.params = Object.assign(Object.assign({}, t.params), { log_level: this.logLevel })), this.worker) {
			if (typeof window < "u" && !window.Worker) throw Error("Web Worker is not supported");
			this.workerUrl = e?.workerUrl, t.autoSendHeartbeat = !this.worker;
		}
		return t;
	}
	async _reconnectAuth() {
		await this._waitForAuthIfNeeded(), this.isConnected() || this.connect();
	}
}, Dt = class extends Error {
	constructor(e, t) {
		super(e), this.name = "IcebergError", this.status = t.status, this.icebergType = t.icebergType, this.icebergCode = t.icebergCode, this.details = t.details, this.isCommitStateUnknown = t.icebergType === "CommitStateUnknownException" || [
			500,
			502,
			504
		].includes(t.status) && t.icebergType?.includes("CommitState") === !0;
	}
	isNotFound() {
		return this.status === 404;
	}
	isConflict() {
		return this.status === 409;
	}
	isAuthenticationTimeout() {
		return this.status === 419;
	}
};
function Ot(e, t, n) {
	let r = new URL(t, e);
	if (n) for (let [e, t] of Object.entries(n)) t !== void 0 && r.searchParams.set(e, t);
	return r.toString();
}
async function kt(e) {
	return !e || e.type === "none" ? {} : e.type === "bearer" ? { Authorization: `Bearer ${e.token}` } : e.type === "header" ? { [e.name]: e.value } : e.type === "custom" ? await e.getHeaders() : {};
}
function At(e) {
	let t = e.fetchImpl ?? globalThis.fetch;
	return { async request({ method: n, path: r, query: i, body: a, headers: o }) {
		let s = Ot(e.baseUrl, r, i), c = await kt(e.auth), l = await t(s, {
			method: n,
			headers: {
				...a ? { "Content-Type": "application/json" } : {},
				...c,
				...o
			},
			body: a ? JSON.stringify(a) : void 0
		}), u = await l.text(), d = (l.headers.get("content-type") || "").includes("application/json"), f = d && u ? JSON.parse(u) : u;
		if (!l.ok) {
			let e = d ? f : void 0, t = e?.error;
			throw new Dt(t?.message ?? `Request failed with status ${l.status}`, {
				status: l.status,
				icebergType: t?.type,
				icebergCode: t?.code,
				details: e
			});
		}
		return {
			status: l.status,
			headers: l.headers,
			data: f
		};
	} };
}
function jt(e) {
	return e.join("");
}
var Mt = class {
	constructor(e, t = "") {
		this.client = e, this.prefix = t;
	}
	async listNamespaces(e) {
		let t = e ? { parent: jt(e.namespace) } : void 0;
		return (await this.client.request({
			method: "GET",
			path: `${this.prefix}/namespaces`,
			query: t
		})).data.namespaces.map((e) => ({ namespace: e }));
	}
	async createNamespace(e, t) {
		let n = {
			namespace: e.namespace,
			properties: t?.properties
		};
		return (await this.client.request({
			method: "POST",
			path: `${this.prefix}/namespaces`,
			body: n
		})).data;
	}
	async dropNamespace(e) {
		await this.client.request({
			method: "DELETE",
			path: `${this.prefix}/namespaces/${jt(e.namespace)}`
		});
	}
	async loadNamespaceMetadata(e) {
		return { properties: (await this.client.request({
			method: "GET",
			path: `${this.prefix}/namespaces/${jt(e.namespace)}`
		})).data.properties };
	}
	async namespaceExists(e) {
		try {
			return await this.client.request({
				method: "HEAD",
				path: `${this.prefix}/namespaces/${jt(e.namespace)}`
			}), !0;
		} catch (e) {
			if (e instanceof Dt && e.status === 404) return !1;
			throw e;
		}
	}
	async createNamespaceIfNotExists(e, t) {
		try {
			return await this.createNamespace(e, t);
		} catch (e) {
			if (e instanceof Dt && e.status === 409) return;
			throw e;
		}
	}
};
function Nt(e) {
	return e.join("");
}
var Pt = class {
	constructor(e, t = "", n) {
		this.client = e, this.prefix = t, this.accessDelegation = n;
	}
	async listTables(e) {
		return (await this.client.request({
			method: "GET",
			path: `${this.prefix}/namespaces/${Nt(e.namespace)}/tables`
		})).data.identifiers;
	}
	async createTable(e, t) {
		let n = {};
		return this.accessDelegation && (n["X-Iceberg-Access-Delegation"] = this.accessDelegation), (await this.client.request({
			method: "POST",
			path: `${this.prefix}/namespaces/${Nt(e.namespace)}/tables`,
			body: t,
			headers: n
		})).data.metadata;
	}
	async updateTable(e, t) {
		let n = await this.client.request({
			method: "POST",
			path: `${this.prefix}/namespaces/${Nt(e.namespace)}/tables/${e.name}`,
			body: t
		});
		return {
			"metadata-location": n.data["metadata-location"],
			metadata: n.data.metadata
		};
	}
	async dropTable(e, t) {
		await this.client.request({
			method: "DELETE",
			path: `${this.prefix}/namespaces/${Nt(e.namespace)}/tables/${e.name}`,
			query: { purgeRequested: String(t?.purge ?? !1) }
		});
	}
	async loadTable(e) {
		let t = {};
		return this.accessDelegation && (t["X-Iceberg-Access-Delegation"] = this.accessDelegation), (await this.client.request({
			method: "GET",
			path: `${this.prefix}/namespaces/${Nt(e.namespace)}/tables/${e.name}`,
			headers: t
		})).data.metadata;
	}
	async tableExists(e) {
		let t = {};
		this.accessDelegation && (t["X-Iceberg-Access-Delegation"] = this.accessDelegation);
		try {
			return await this.client.request({
				method: "HEAD",
				path: `${this.prefix}/namespaces/${Nt(e.namespace)}/tables/${e.name}`,
				headers: t
			}), !0;
		} catch (e) {
			if (e instanceof Dt && e.status === 404) return !1;
			throw e;
		}
	}
	async createTableIfNotExists(e, t) {
		try {
			return await this.createTable(e, t);
		} catch (n) {
			if (n instanceof Dt && n.status === 409) return await this.loadTable({
				namespace: e.namespace,
				name: t.name
			});
			throw n;
		}
	}
}, Ft = class {
	constructor(e) {
		let t = "v1";
		e.catalogName && (t += `/${e.catalogName}`);
		let n = e.baseUrl.endsWith("/") ? e.baseUrl : `${e.baseUrl}/`;
		this.client = At({
			baseUrl: n,
			auth: e.auth,
			fetchImpl: e.fetch
		}), this.accessDelegation = e.accessDelegation?.join(","), this.namespaceOps = new Mt(this.client, t), this.tableOps = new Pt(this.client, t, this.accessDelegation);
	}
	async listNamespaces(e) {
		return this.namespaceOps.listNamespaces(e);
	}
	async createNamespace(e, t) {
		return this.namespaceOps.createNamespace(e, t);
	}
	async dropNamespace(e) {
		await this.namespaceOps.dropNamespace(e);
	}
	async loadNamespaceMetadata(e) {
		return this.namespaceOps.loadNamespaceMetadata(e);
	}
	async listTables(e) {
		return this.tableOps.listTables(e);
	}
	async createTable(e, t) {
		return this.tableOps.createTable(e, t);
	}
	async updateTable(e, t) {
		return this.tableOps.updateTable(e, t);
	}
	async dropTable(e, t) {
		await this.tableOps.dropTable(e, t);
	}
	async loadTable(e) {
		return this.tableOps.loadTable(e);
	}
	async namespaceExists(e) {
		return this.namespaceOps.namespaceExists(e);
	}
	async tableExists(e) {
		return this.tableOps.tableExists(e);
	}
	async createNamespaceIfNotExists(e, t) {
		return this.namespaceOps.createNamespaceIfNotExists(e, t);
	}
	async createTableIfNotExists(e, t) {
		return this.tableOps.createTableIfNotExists(e, t);
	}
};
// node_modules/@supabase/storage-js/dist/index.mjs
function It(e) {
	"@babel/helpers - typeof";
	return It = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, It(e);
}
function Lt(e, t) {
	if (It(e) != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (It(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function Rt(e) {
	var t = Lt(e, "string");
	return It(t) == "symbol" ? t : t + "";
}
function zt(e, t, n) {
	return (t = Rt(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Bt(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function O(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Bt(Object(n), !0).forEach(function(t) {
			zt(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Bt(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var Vt = class extends Error {
	constructor(e, t = "storage", n, r) {
		super(e), this.__isStorageError = !0, this.namespace = t, this.name = t === "vectors" ? "StorageVectorsError" : "StorageError", this.status = n, this.statusCode = r;
	}
	toJSON() {
		return {
			name: this.name,
			message: this.message,
			status: this.status,
			statusCode: this.statusCode
		};
	}
};
function Ht(e) {
	return typeof e == "object" && !!e && "__isStorageError" in e;
}
var Ut = class extends Vt {
	constructor(e, t, n, r = "storage", i) {
		super(e, r, t, n), this.name = r === "vectors" ? "StorageVectorsApiError" : "StorageApiError", this.status = t, this.statusCode = n, this.code = i;
	}
	toJSON() {
		return O(O({}, super.toJSON()), {}, { code: this.code });
	}
}, Wt = class extends Vt {
	constructor(e, t, n = "storage") {
		super(e, n), this.name = n === "vectors" ? "StorageVectorsUnknownError" : "StorageUnknownError", this.originalError = t;
	}
};
function Gt(e, t, n) {
	let r = O({}, e), i = t.toLowerCase();
	for (let e of Object.keys(r)) e.toLowerCase() === i && delete r[e];
	return r[i] = n, r;
}
function Kt(e) {
	let t = {};
	for (let [n, r] of Object.entries(e)) t[n.toLowerCase()] = r;
	return t;
}
var qt = (e) => e ? (...t) => e(...t) : (...e) => fetch(...e), Jt = (e) => {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(Symbol.toStringTag in e) && !(Symbol.iterator in e);
}, Yt = (e) => {
	if (Array.isArray(e)) return e.map((e) => Yt(e));
	if (typeof e == "function" || e !== Object(e)) return e;
	let t = {};
	return Object.entries(e).forEach(([e, n]) => {
		let r = e.replace(/([-_][a-z])/gi, (e) => e.toUpperCase().replace(/[-_]/g, ""));
		t[r] = Yt(n);
	}), t;
}, Xt = (e) => !e || typeof e != "string" || e.length === 0 || e.length > 100 || e.trim() !== e || e.includes("/") || e.includes("\\") ? !1 : /^[\w!.\*'() &$@=;:+,?-]+$/.test(e), Zt = (e) => e.split("/").map(encodeURIComponent).join("/"), Qt = (e) => {
	if (typeof e == "object" && e) {
		let t = e;
		if (typeof t.msg == "string") return t.msg;
		if (typeof t.message == "string") return t.message;
		if (typeof t.error_description == "string") return t.error_description;
		if (typeof t.error == "string") return t.error;
		if (typeof t.error == "object" && t.error !== null) {
			let e = t.error;
			if (typeof e.message == "string") return e.message;
		}
	}
	return JSON.stringify(e);
}, $t = async (e, t, n, r) => {
	if (typeof e == "object" && e && "json" in e && typeof e.json == "function") {
		let n = e, i = parseInt(String(n.status), 10);
		Number.isFinite(i) || (i = 500), n.json().then((e) => {
			let n = e?.statusCode || e?.code || i + "";
			t(new Ut(Qt(e), i, n, r, e?.code));
		}).catch(() => {
			let e = i + "";
			t(new Ut(n.statusText || `HTTP ${i} error`, i, e, r));
		});
	} else t(new Wt(Qt(e), e, r));
}, en = (e, t, n, r) => {
	let i = {
		method: e,
		headers: t?.headers || {}
	};
	if (e === "GET" || e === "HEAD" || !r) return O(O({}, i), n);
	if (Jt(r)) {
		let e = t?.headers || {}, n;
		for (let [t, r] of Object.entries(e)) t.toLowerCase() === "content-type" && (n = r);
		i.headers = Gt(e, "Content-Type", n ?? "application/json"), i.body = JSON.stringify(r);
	} else i.body = r;
	return t?.duplex && (i.duplex = t.duplex), O(O({}, i), n);
};
async function tn(e, t, n, r, i, a, o) {
	return new Promise((s, c) => {
		e(n, en(t, r, i, a)).then((e) => {
			if (!e.ok) throw e;
			if (r?.noResolveJson) return e;
			if (o === "vectors") {
				let t = e.headers.get("content-type");
				if (e.headers.get("content-length") === "0" || e.status === 204 || !t || !t.includes("application/json")) return {};
			}
			return e.json();
		}).then((e) => s(e)).catch((e) => $t(e, c, r, o));
	});
}
function nn(e = "storage") {
	return {
		get: async (t, n, r, i) => tn(t, "GET", n, r, i, void 0, e),
		post: async (t, n, r, i, a) => tn(t, "POST", n, i, a, r, e),
		put: async (t, n, r, i, a) => tn(t, "PUT", n, i, a, r, e),
		head: async (t, n, r, i) => tn(t, "HEAD", n, O(O({}, r), {}, { noResolveJson: !0 }), i, void 0, e),
		remove: async (t, n, r, i, a) => tn(t, "DELETE", n, i, a, r, e)
	};
}
var { get: rn, post: k, put: an, head: on, remove: sn } = nn("storage"), A = nn("vectors"), cn = class {
	constructor(e, t = {}, n, r = "storage") {
		this.shouldThrowOnError = !1, this.url = e, this.headers = Kt(t), this.fetch = qt(n), this.namespace = r;
	}
	throwOnError() {
		return this.shouldThrowOnError = !0, this;
	}
	setHeader(e, t) {
		return this.headers = Gt(this.headers, e, t), this;
	}
	async handleOperation(e) {
		var t = this;
		try {
			return {
				data: await e(),
				error: null
			};
		} catch (e) {
			if (t.shouldThrowOnError) throw e;
			if (Ht(e)) return {
				data: null,
				error: e
			};
			throw e;
		}
	}
}, ln = Symbol.toStringTag, un = class {
	constructor(e, t) {
		this.downloadFn = e, this.shouldThrowOnError = t, this[ln] = "StreamDownloadBuilder", this.promise = null;
	}
	then(e, t) {
		return this.getPromise().then(e, t);
	}
	catch(e) {
		return this.getPromise().catch(e);
	}
	finally(e) {
		return this.getPromise().finally(e);
	}
	getPromise() {
		return this.promise ||= this.execute(), this.promise;
	}
	async execute() {
		var e = this;
		try {
			return {
				data: (await e.downloadFn()).body,
				error: null
			};
		} catch (t) {
			if (e.shouldThrowOnError) throw t;
			if (Ht(t)) return {
				data: null,
				error: t
			};
			throw t;
		}
	}
}, dn = Symbol.toStringTag, fn = class {
	constructor(e, t) {
		this.downloadFn = e, this.shouldThrowOnError = t, this[dn] = "BlobDownloadBuilder", this.promise = null;
	}
	asStream() {
		return new un(this.downloadFn, this.shouldThrowOnError);
	}
	then(e, t) {
		return this.getPromise().then(e, t);
	}
	catch(e) {
		return this.getPromise().catch(e);
	}
	finally(e) {
		return this.getPromise().finally(e);
	}
	getPromise() {
		return this.promise ||= this.execute(), this.promise;
	}
	async execute() {
		var e = this;
		try {
			return {
				data: await (await e.downloadFn()).blob(),
				error: null
			};
		} catch (t) {
			if (e.shouldThrowOnError) throw t;
			if (Ht(t)) return {
				data: null,
				error: t
			};
			throw t;
		}
	}
};
function pn(e, t) {
	let n = new URL(e), r = t.pathname.endsWith("/") ? t.pathname : `${t.pathname}/`;
	if (n.origin !== t.origin || !n.pathname.startsWith(r)) throw new Vt("Object path escapes the intended bucket endpoint");
	return n.href;
}
var mn = {
	limit: 100,
	offset: 0,
	sortBy: {
		column: "name",
		order: "asc"
	}
}, hn = {
	cacheControl: "3600",
	contentType: "text/plain;charset=UTF-8",
	upsert: !1
};
function gn(e) {
	let t = Object.fromEntries(Object.entries(e ?? {}).filter(([, e]) => e !== void 0));
	return O(O({}, hn), t);
}
var _n = class extends cn {
	constructor(e, t = {}, n, r) {
		super(e, t, r, "storage"), this.bucketId = n;
	}
	async uploadOrUpdate(e, t, n, r) {
		var i = this;
		return i.handleOperation(async () => {
			let a, o = gn(r), s = O(O({}, i.headers), e === "POST" && { "x-upsert": String(o.upsert) }), c = o.metadata;
			if (typeof Blob < "u" && n instanceof Blob || typeof FormData < "u" && n instanceof FormData ? a = i.prepareUploadFormData(n, o) : (a = n, s["cache-control"] = `max-age=${o.cacheControl}`, s["content-type"] = o.contentType, o.contentEncoding && (s["content-encoding"] = o.contentEncoding), c && (s["x-metadata"] = i.toBase64(i.encodeMetadata(c))), (typeof ReadableStream < "u" && a instanceof ReadableStream || a && typeof a == "object" && "pipe" in a && typeof a.pipe == "function") && !o.duplex && (o.duplex = "half")), r?.headers) for (let [e, t] of Object.entries(r.headers)) s = Gt(s, e, t);
			let l = i._removeEmptyFolders(t), u = await (e == "PUT" ? an : k)(i.fetch, i._getRequestUrl("object", l), a, O({ headers: s }, o?.duplex ? { duplex: o.duplex } : {}));
			return {
				path: l,
				id: u.Id,
				fullPath: u.Key
			};
		});
	}
	async upload(e, t, n) {
		return this.uploadOrUpdate("POST", e, t, n);
	}
	async uploadToSignedUrl(e, t, n, r) {
		var i = this;
		let a = i._removeEmptyFolders(e);
		return i.handleOperation(async () => {
			let e = new URL(i._getRequestUrl("object/upload/sign", a));
			e.searchParams.set("token", t);
			let o, s = gn(r), c = O(O({}, i.headers), { "x-upsert": String(s.upsert) }), l = s.metadata;
			if (typeof Blob < "u" && n instanceof Blob || typeof FormData < "u" && n instanceof FormData ? o = i.prepareUploadFormData(n, s) : (o = n, c["cache-control"] = `max-age=${s.cacheControl}`, c["content-type"] = s.contentType, s.contentEncoding && (c["content-encoding"] = s.contentEncoding), l && (c["x-metadata"] = i.toBase64(i.encodeMetadata(l))), (typeof ReadableStream < "u" && o instanceof ReadableStream || o && typeof o == "object" && "pipe" in o && typeof o.pipe == "function") && !s.duplex && (s.duplex = "half")), r?.headers) for (let [e, t] of Object.entries(r.headers)) c = Gt(c, e, t);
			return {
				path: a,
				fullPath: (await an(i.fetch, e.toString(), o, O({ headers: c }, s?.duplex ? { duplex: s.duplex } : {}))).Key
			};
		});
	}
	async createSignedUploadUrl(e, t) {
		var n = this;
		return n.handleOperation(async () => {
			let r = O({}, n.headers);
			t?.upsert && (r["x-upsert"] = "true");
			let i = await k(n.fetch, n._getRequestUrl("object/upload/sign", e), {}, { headers: r }), a = new URL(n.url + i.url), o = a.searchParams.get("token");
			if (!o) throw new Vt("No token returned by API");
			return {
				signedUrl: a.toString(),
				path: e,
				token: o
			};
		});
	}
	async update(e, t, n) {
		return this.uploadOrUpdate("PUT", e, t, n);
	}
	async move(e, t, n) {
		var r = this;
		return r.handleOperation(async () => await k(r.fetch, `${r.url}/object/move`, {
			bucketId: r.bucketId,
			sourceKey: e,
			destinationKey: t,
			destinationBucket: n?.destinationBucket,
			sourceVersionId: n?.sourceVersionId
		}, { headers: r.headers }));
	}
	async copy(e, t, n) {
		var r = this;
		return r.handleOperation(async () => {
			let i = n;
			return { path: (await k(r.fetch, `${r.url}/object/copy`, {
				bucketId: r.bucketId,
				sourceKey: e,
				destinationKey: t,
				destinationBucket: n?.destinationBucket,
				sourceVersionId: n?.sourceVersionId,
				copyMetadata: typeof i?.copyMetadata == "boolean" ? i.copyMetadata : void 0,
				metadata: i?.copyMetadata === !1 ? i.metadata : void 0
			}, { headers: r.headers })).Key };
		});
	}
	async createSignedUrl(e, t, n) {
		var r = this;
		return r.handleOperation(async () => {
			let i = typeof n?.transform == "object" && n.transform !== null && Object.keys(n.transform).length > 0, a = await k(r.fetch, r._getRequestUrl("object/sign", e), O(O({ expiresIn: t }, i ? { transform: n.transform } : {}), n?.versionId == null ? {} : { versionId: n.versionId }), { headers: r.headers }), o = new URLSearchParams();
			n?.download && o.set("download", n.download === !0 ? "" : n.download), n?.cacheNonce != null && o.set("cacheNonce", String(n.cacheNonce));
			let s = o.toString();
			return { signedUrl: encodeURI(`${r.url}${a.signedURL}${s ? `&${s}` : ""}`) };
		});
	}
	async createSignedUrls(e, t, n) {
		var r = this;
		return r.handleOperation(async () => {
			let i = await k(r.fetch, `${r.url}/object/sign/${r.bucketId}`, {
				expiresIn: t,
				paths: e
			}, { headers: r.headers }), a = new URLSearchParams();
			n?.download && a.set("download", n.download === !0 ? "" : n.download), n?.cacheNonce != null && a.set("cacheNonce", String(n.cacheNonce));
			let o = a.toString();
			return i.map((e) => O(O({}, e), {}, { signedUrl: e.signedURL ? encodeURI(`${r.url}${e.signedURL}${o ? `&${o}` : ""}`) : null }));
		});
	}
	download(e, t, n) {
		let r = typeof t?.transform == "object" && t.transform !== null && Object.keys(t.transform).length > 0 ? "render/image/authenticated" : "object", i = new URLSearchParams();
		t?.transform && this.applyTransformOptsToQuery(i, t.transform), t?.cacheNonce != null && i.set("cacheNonce", String(t.cacheNonce)), t?.versionId != null && i.set("versionId", String(t.versionId));
		let a = i.toString();
		return new fn(() => rn(this.fetch, this._getRequestUrl(r, e, { queryString: a }), {
			headers: this.headers,
			noResolveJson: !0
		}, n), this.shouldThrowOnError);
	}
	async info(e, t) {
		var n = this;
		let r = new URLSearchParams();
		t?.versionId != null && r.set("versionId", String(t.versionId));
		let i = r.toString();
		return n.handleOperation(async () => Yt(await rn(n.fetch, n._getRequestUrl("object/info", e, { queryString: i }), { headers: n.headers })));
	}
	async exists(e) {
		let { error: t } = await this.info(e);
		if (!t) return {
			data: !0,
			error: null
		};
		if (t instanceof Ut && (t.code === "NoSuchKey" || t.status === 404 && t.code === void 0)) return {
			data: !1,
			error: t
		};
		throw t;
	}
	getPublicUrl(e, t) {
		let n = this._getFinalPath(e), r = new URLSearchParams();
		t?.download && r.set("download", t.download === !0 ? "" : t.download), t?.transform && this.applyTransformOptsToQuery(r, t.transform), t?.cacheNonce != null && r.set("cacheNonce", String(t.cacheNonce)), t?.versionId != null && r.set("versionId", String(t.versionId));
		let i = r.toString(), a = typeof t?.transform == "object" && t.transform !== null && Object.keys(t.transform).length > 0 ? "render/image" : "object";
		return { data: { publicUrl: encodeURI(`${this.url}/${a}/public/${n}`) + (i ? `?${i}` : "") } };
	}
	async remove(e) {
		var t = this;
		return t.handleOperation(async () => await sn(t.fetch, `${t.url}/object/${t.bucketId}`, { prefixes: e }, { headers: t.headers }));
	}
	async purgeCache(e, t, n) {
		var r = this;
		return r.handleOperation(async () => {
			let i = new URLSearchParams();
			t?.transformations && i.set("transformations", "true");
			let a = i.toString();
			return await sn(r.fetch, r._getRequestUrl("cdn", e, {
				encodePath: !0,
				queryString: a
			}), {}, { headers: r.headers }, n);
		});
	}
	async list(e, t, n) {
		var r = this;
		return r.handleOperation(async () => {
			let i = t?.sortBy ? O(O({}, mn.sortBy), t.sortBy) : mn.sortBy, a = O(O(O({}, mn), t), {}, {
				sortBy: i,
				prefix: e || ""
			});
			return await k(r.fetch, `${r.url}/object/list/${r.bucketId}`, a, { headers: r.headers }, n);
		});
	}
	async listV2(e, t) {
		var n = this;
		return n.handleOperation(async () => {
			let r = O({}, e);
			return await k(n.fetch, `${n.url}/object/list-v2/${n.bucketId}`, r, { headers: n.headers }, t);
		});
	}
	prepareUploadFormData(e, t) {
		let n = new FormData(), r = [];
		e instanceof FormData ? e.forEach((e, t) => {
			typeof e == "string" ? n.append(t, e) : r.push([t, e]);
		}) : r.push(["", e]), n.has("cacheControl") || n.append("cacheControl", t.cacheControl), t.metadata && !n.has("metadata") && n.append("metadata", this.encodeMetadata(t.metadata)), t.contentEncoding && !n.has("contentEncoding") && n.append("contentEncoding", t.contentEncoding);
		for (let [e, t] of r) n.append(e, t);
		return n;
	}
	encodeMetadata(e) {
		return JSON.stringify(e);
	}
	toBase64(e) {
		return typeof Buffer < "u" ? Buffer.from(e).toString("base64") : btoa(e);
	}
	_getRequestUrl(e, t, { encodePath: n = !1, queryString: r = "" } = {}) {
		let i = this._getFinalPath(t), a = n ? Zt(String(this.bucketId)) : this.bucketId, o = `${this.url}/${e}/${n ? Zt(i) : i}${r ? `?${r}` : ""}`, s = new URL(`${this.url}/${e}/`), c = pn(o, s), l = new URL(`${this.url}/${e}/${a}/`);
		if (l.pathname.startsWith(s.pathname)) {
			let e = l.pathname.slice(s.pathname.length).split("/")[0];
			e && (l.pathname = `${s.pathname}${e}/`);
		}
		return pn(c, l);
	}
	_getFinalPath(e) {
		return `${this.bucketId}/${e.replace(/^\/+/, "")}`;
	}
	_removeEmptyFolders(e) {
		return e.replace(/^\/|\/$/g, "").replace(/\/+/g, "/");
	}
	applyTransformOptsToQuery(e, t) {
		return t.width && e.set("width", t.width.toString()), t.height && e.set("height", t.height.toString()), t.resize && e.set("resize", t.resize), t.format && e.set("format", t.format), t.quality && e.set("quality", t.quality.toString()), e;
	}
}, vn = { "X-Client-Info": "storage-js/2.120.0" }, yn = class extends cn {
	constructor(e, t = {}, n, r) {
		let i = new URL(e);
		r?.useNewHostname && /supabase\.(co|in|red)$/.test(i.hostname) && !i.hostname.includes("storage.supabase.") && (i.hostname = i.hostname.replace("supabase.", "storage.supabase."));
		let a = i.href.replace(/\/$/, ""), o = O(O({}, vn), t);
		super(a, o, n, "storage");
	}
	async listBuckets(e) {
		var t = this;
		return t.handleOperation(async () => {
			let n = t.listBucketOptionsToQueryString(e);
			return await rn(t.fetch, `${t.url}/bucket${n}`, { headers: t.headers });
		});
	}
	async getBucket(e) {
		var t = this;
		return t.handleOperation(async () => await rn(t.fetch, `${t.url}/bucket/${e}`, { headers: t.headers }));
	}
	async createBucket(e, t = { public: !1 }) {
		var n = this;
		return n.handleOperation(async () => await k(n.fetch, `${n.url}/bucket`, {
			id: e,
			name: e,
			type: t.type,
			public: t.public,
			file_size_limit: t.fileSizeLimit,
			allowed_mime_types: t.allowedMimeTypes,
			versioning_status: t.versioningStatus
		}, { headers: n.headers }));
	}
	async updateBucket(e, t) {
		var n = this;
		return n.handleOperation(async () => await an(n.fetch, `${n.url}/bucket/${e}`, {
			id: e,
			name: e,
			public: t.public,
			file_size_limit: t.fileSizeLimit,
			allowed_mime_types: t.allowedMimeTypes,
			versioning_status: t.versioningStatus
		}, { headers: n.headers }));
	}
	async emptyBucket(e) {
		var t = this;
		return t.handleOperation(async () => await k(t.fetch, `${t.url}/bucket/${e}/empty`, {}, { headers: t.headers }));
	}
	async deleteBucket(e) {
		var t = this;
		return t.handleOperation(async () => await sn(t.fetch, `${t.url}/bucket/${e}`, {}, { headers: t.headers }));
	}
	async getBucketLifecycle(e) {
		var t = this;
		return t.handleOperation(async () => await rn(t.fetch, t.bucketLifecycleUrl(e), { headers: t.headers }));
	}
	async updateBucketLifecycle(e, t) {
		var n = this;
		return n.handleOperation(async () => await an(n.fetch, n.bucketLifecycleUrl(e), t, { headers: n.headers }));
	}
	async deleteBucketLifecycle(e) {
		var t = this;
		return t.handleOperation(async () => await sn(t.fetch, t.bucketLifecycleUrl(e), {}, { headers: t.headers }));
	}
	async purgeBucketCache(e, t, n) {
		var r = this;
		return r.handleOperation(async () => {
			let i = new URLSearchParams();
			t?.transformations && i.set("transformations", "true");
			let a = i.toString();
			return await sn(r.fetch, `${r.url}/cdn/${Zt(e)}${a ? `?${a}` : ""}`, {}, { headers: r.headers }, n);
		});
	}
	bucketLifecycleUrl(e) {
		return `${this.url}/bucket/${Zt(e)}/lifecycle`;
	}
	listBucketOptionsToQueryString(e) {
		let t = {};
		return e && ("limit" in e && (t.limit = String(e.limit)), "offset" in e && (t.offset = String(e.offset)), e.search && (t.search = e.search), e.sortColumn && (t.sortColumn = e.sortColumn), e.sortOrder && (t.sortOrder = e.sortOrder)), Object.keys(t).length > 0 ? "?" + new URLSearchParams(t).toString() : "";
	}
}, bn = class extends cn {
	constructor(e, t = {}, n) {
		let r = e.replace(/\/$/, ""), i = O(O({}, vn), t);
		super(r, i, n, "storage");
	}
	async createBucket(e) {
		var t = this;
		return t.handleOperation(async () => await k(t.fetch, `${t.url}/bucket`, { name: e }, { headers: t.headers }));
	}
	async listBuckets(e) {
		var t = this;
		return t.handleOperation(async () => {
			let n = new URLSearchParams();
			e?.limit !== void 0 && n.set("limit", e.limit.toString()), e?.offset !== void 0 && n.set("offset", e.offset.toString()), e?.sortColumn && n.set("sortColumn", e.sortColumn), e?.sortOrder && n.set("sortOrder", e.sortOrder), e?.search && n.set("search", e.search);
			let r = n.toString(), i = r ? `${t.url}/bucket?${r}` : `${t.url}/bucket`;
			return await rn(t.fetch, i, { headers: t.headers });
		});
	}
	async deleteBucket(e) {
		var t = this;
		return t.handleOperation(async () => await sn(t.fetch, `${t.url}/bucket/${e}`, {}, { headers: t.headers }));
	}
	from(e) {
		var t = this;
		if (!Xt(e)) throw new Vt("Invalid bucket name: File, folder, and bucket names must follow AWS object key naming guidelines and should avoid the use of any other characters.");
		let n = new Ft({
			baseUrl: this.url,
			catalogName: e,
			auth: {
				type: "custom",
				getHeaders: async () => t.headers
			},
			fetch: this.fetch
		}), r = this.shouldThrowOnError;
		return new Proxy(n, { get(e, t) {
			let n = e[t];
			return typeof n == "function" ? async (...t) => {
				try {
					return {
						data: await n.apply(e, t),
						error: null
					};
				} catch (e) {
					if (r) throw e;
					return {
						data: null,
						error: e
					};
				}
			} : n;
		} });
	}
}, xn = class extends cn {
	constructor(e, t = {}, n) {
		let r = e.replace(/\/$/, ""), i = O(O({}, vn), {}, { "Content-Type": "application/json" }, t);
		super(r, i, n, "vectors");
	}
	async createIndex(e) {
		var t = this;
		return t.handleOperation(async () => await A.post(t.fetch, `${t.url}/CreateIndex`, e, { headers: t.headers }) || {});
	}
	async getIndex(e, t) {
		var n = this;
		return n.handleOperation(async () => await A.post(n.fetch, `${n.url}/GetIndex`, {
			vectorBucketName: e,
			indexName: t
		}, { headers: n.headers }));
	}
	async listIndexes(e) {
		var t = this;
		return t.handleOperation(async () => await A.post(t.fetch, `${t.url}/ListIndexes`, e, { headers: t.headers }));
	}
	async deleteIndex(e, t) {
		var n = this;
		return n.handleOperation(async () => await A.post(n.fetch, `${n.url}/DeleteIndex`, {
			vectorBucketName: e,
			indexName: t
		}, { headers: n.headers }) || {});
	}
}, Sn = class extends cn {
	constructor(e, t = {}, n) {
		let r = e.replace(/\/$/, ""), i = O(O({}, vn), {}, { "Content-Type": "application/json" }, t);
		super(r, i, n, "vectors");
	}
	async putVectors(e) {
		var t = this;
		if (e.vectors.length < 1 || e.vectors.length > 500) throw Error("Vector batch size must be between 1 and 500 items");
		return t.handleOperation(async () => await A.post(t.fetch, `${t.url}/PutVectors`, e, { headers: t.headers }) || {});
	}
	async getVectors(e) {
		var t = this;
		return t.handleOperation(async () => await A.post(t.fetch, `${t.url}/GetVectors`, e, { headers: t.headers }));
	}
	async listVectors(e) {
		var t = this;
		if (e.segmentCount !== void 0) {
			if (e.segmentCount < 1 || e.segmentCount > 16) throw Error("segmentCount must be between 1 and 16");
			if (e.segmentIndex !== void 0 && (e.segmentIndex < 0 || e.segmentIndex >= e.segmentCount)) throw Error(`segmentIndex must be between 0 and ${e.segmentCount - 1}`);
		}
		return t.handleOperation(async () => await A.post(t.fetch, `${t.url}/ListVectors`, e, { headers: t.headers }));
	}
	async queryVectors(e) {
		var t = this;
		return t.handleOperation(async () => await A.post(t.fetch, `${t.url}/QueryVectors`, e, { headers: t.headers }));
	}
	async deleteVectors(e) {
		var t = this;
		if (e.keys.length < 1 || e.keys.length > 500) throw Error("Keys batch size must be between 1 and 500 items");
		return t.handleOperation(async () => await A.post(t.fetch, `${t.url}/DeleteVectors`, e, { headers: t.headers }) || {});
	}
}, Cn = class extends cn {
	constructor(e, t = {}, n) {
		let r = e.replace(/\/$/, ""), i = O(O({}, vn), {}, { "Content-Type": "application/json" }, t);
		super(r, i, n, "vectors");
	}
	async createBucket(e) {
		var t = this;
		return t.handleOperation(async () => await A.post(t.fetch, `${t.url}/CreateVectorBucket`, { vectorBucketName: e }, { headers: t.headers }) || {});
	}
	async getBucket(e) {
		var t = this;
		return t.handleOperation(async () => await A.post(t.fetch, `${t.url}/GetVectorBucket`, { vectorBucketName: e }, { headers: t.headers }));
	}
	async listBuckets(e = {}) {
		var t = this;
		return t.handleOperation(async () => await A.post(t.fetch, `${t.url}/ListVectorBuckets`, e, { headers: t.headers }));
	}
	async deleteBucket(e) {
		var t = this;
		return t.handleOperation(async () => await A.post(t.fetch, `${t.url}/DeleteVectorBucket`, { vectorBucketName: e }, { headers: t.headers }) || {});
	}
}, wn = class extends Cn {
	constructor(e, t = {}) {
		super(e, t.headers || {}, t.fetch);
	}
	from(e) {
		return new Tn(this.url, this.headers, e, this.fetch);
	}
	async createBucket(e) {
		var t = () => super.createBucket, n = this;
		return t().call(n, e);
	}
	async getBucket(e) {
		var t = () => super.getBucket, n = this;
		return t().call(n, e);
	}
	async listBuckets(e = {}) {
		var t = () => super.listBuckets, n = this;
		return t().call(n, e);
	}
	async deleteBucket(e) {
		var t = () => super.deleteBucket, n = this;
		return t().call(n, e);
	}
}, Tn = class extends xn {
	constructor(e, t, n, r) {
		super(e, t, r), this.vectorBucketName = n;
	}
	async createIndex(e) {
		var t = () => super.createIndex, n = this;
		return t().call(n, O(O({}, e), {}, { vectorBucketName: n.vectorBucketName }));
	}
	async listIndexes(e = {}) {
		var t = () => super.listIndexes, n = this;
		return t().call(n, O(O({}, e), {}, { vectorBucketName: n.vectorBucketName }));
	}
	async getIndex(e) {
		var t = () => super.getIndex, n = this;
		return t().call(n, n.vectorBucketName, e);
	}
	async deleteIndex(e) {
		var t = () => super.deleteIndex, n = this;
		return t().call(n, n.vectorBucketName, e);
	}
	index(e) {
		return new En(this.url, this.headers, this.vectorBucketName, e, this.fetch);
	}
}, En = class extends Sn {
	constructor(e, t, n, r, i) {
		super(e, t, i), this.vectorBucketName = n, this.indexName = r;
	}
	async putVectors(e) {
		var t = () => super.putVectors, n = this;
		return t().call(n, O(O({}, e), {}, {
			vectorBucketName: n.vectorBucketName,
			indexName: n.indexName
		}));
	}
	async getVectors(e) {
		var t = () => super.getVectors, n = this;
		return t().call(n, O(O({}, e), {}, {
			vectorBucketName: n.vectorBucketName,
			indexName: n.indexName
		}));
	}
	async listVectors(e = {}) {
		var t = () => super.listVectors, n = this;
		return t().call(n, O(O({}, e), {}, {
			vectorBucketName: n.vectorBucketName,
			indexName: n.indexName
		}));
	}
	async queryVectors(e) {
		var t = () => super.queryVectors, n = this;
		return t().call(n, O(O({}, e), {}, {
			vectorBucketName: n.vectorBucketName,
			indexName: n.indexName
		}));
	}
	async deleteVectors(e) {
		var t = () => super.deleteVectors, n = this;
		return t().call(n, O(O({}, e), {}, {
			vectorBucketName: n.vectorBucketName,
			indexName: n.indexName
		}));
	}
}, Dn = class extends yn {
	constructor(e, t = {}, n, r) {
		super(e, t, n, r);
	}
	from(e) {
		return new _n(this.url, this.headers, e, this.fetch);
	}
	get vectors() {
		return new wn(this.url + "/vector", {
			headers: this.headers,
			fetch: this.fetch
		});
	}
	get analytics() {
		return new bn(this.url + "/iceberg", this.headers, this.fetch);
	}
}, On = "2.120.0", kn = 3e4, An = 3 * kn, jn = 2 * kn, Mn = "http://localhost:9999", Nn = "supabase.auth.token", Pn = { "X-Client-Info": `gotrue-js/${On}` }, Fn = "X-Supabase-Api-Version", In = { "2024-01-01": {
	timestamp: Date.parse("2024-01-01T00:00:00.0Z"),
	name: "2024-01-01"
} }, Ln = /^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i, Rn = "sb_flow_id", zn = class extends Error {
	constructor(e, t, n) {
		super(e), this.__isAuthError = !0, this.name = "AuthError", this.status = t, this.code = n;
	}
	toJSON() {
		return {
			name: this.name,
			message: this.message,
			status: this.status,
			code: this.code
		};
	}
};
function j(e) {
	return typeof e == "object" && !!e && "__isAuthError" in e;
}
var Bn = class extends zn {
	constructor(e, t, n) {
		super(e, t, n), this.name = "AuthApiError", this.status = t, this.code = n;
	}
};
function Vn(e) {
	return j(e) && e.name === "AuthApiError";
}
var M = class extends zn {
	constructor(e, t) {
		super(e), this.name = "AuthUnknownError", this.originalError = t;
	}
}, N = class extends zn {
	constructor(e, t, n, r) {
		super(e, n, r), this.name = t, this.status = n;
	}
}, P = class extends N {
	constructor() {
		super("Auth session missing!", "AuthSessionMissingError", 400, void 0);
	}
};
function Hn(e) {
	return j(e) && e.name === "AuthSessionMissingError";
}
var Un = class extends N {
	constructor() {
		super("Auth session or user missing", "AuthInvalidTokenResponseError", 500, void 0);
	}
}, Wn = class extends N {
	constructor(e) {
		super(e, "AuthInvalidCredentialsError", 400, void 0);
	}
}, Gn = class extends N {
	constructor(e, t = null) {
		super(e, "AuthImplicitGrantRedirectError", 500, void 0), this.details = null, this.details = t;
	}
	toJSON() {
		return Object.assign(Object.assign({}, super.toJSON()), { details: this.details });
	}
};
function Kn(e) {
	return j(e) && e.name === "AuthImplicitGrantRedirectError";
}
var qn = class extends N {
	constructor(e, t = null) {
		super(e, "AuthPKCEGrantCodeExchangeError", 500, void 0), this.details = null, this.details = t;
	}
	toJSON() {
		return Object.assign(Object.assign({}, super.toJSON()), { details: this.details });
	}
}, Jn = class extends N {
	constructor() {
		super("PKCE code verifier not found in storage. This can happen if the auth flow was initiated in a different browser or device, or if the storage was cleared. For SSR frameworks (Next.js, SvelteKit, etc.), use @supabase/ssr on both the server and client to store the code verifier in cookies.", "AuthPKCECodeVerifierMissingError", 400, "pkce_code_verifier_not_found");
	}
}, Yn = class extends N {
	constructor(e, t) {
		super(e, "AuthRetryableFetchError", t, void 0);
	}
};
function Xn(e) {
	return j(e) && e.name === "AuthRetryableFetchError";
}
var Zn = class extends N {
	constructor(e = "Refresh result discarded: session state changed mid-flight (e.g., concurrent signOut)") {
		super(e, "AuthRefreshDiscardedError", 409, void 0);
	}
};
function Qn(e) {
	return j(e) && e.name === "AuthRefreshDiscardedError";
}
var $n = class extends N {
	constructor(e, t, n) {
		super(e, "AuthWeakPasswordError", t, "weak_password"), this.reasons = n;
	}
	toJSON() {
		return Object.assign(Object.assign({}, super.toJSON()), { reasons: this.reasons });
	}
}, er = class extends N {
	constructor(e) {
		super(e, "AuthInvalidJwtError", 400, "invalid_jwt");
	}
}, tr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".split(""), nr = " 	\n\r=".split(""), rr = (() => {
	let e = Array(128);
	for (let t = 0; t < e.length; t += 1) e[t] = -1;
	for (let t = 0; t < nr.length; t += 1) e[nr[t].charCodeAt(0)] = -2;
	for (let t = 0; t < tr.length; t += 1) e[tr[t].charCodeAt(0)] = t;
	return e;
})();
function ir(e, t, n) {
	if (e !== null) for (t.queue = t.queue << 8 | e, t.queuedBits += 8; t.queuedBits >= 6;) n(tr[t.queue >> t.queuedBits - 6 & 63]), t.queuedBits -= 6;
	else if (t.queuedBits > 0) for (t.queue <<= 6 - t.queuedBits, t.queuedBits = 6; t.queuedBits >= 6;) n(tr[t.queue >> t.queuedBits - 6 & 63]), t.queuedBits -= 6;
}
function ar(e, t, n) {
	let r = rr[e];
	if (r > -1) for (t.queue = t.queue << 6 | r, t.queuedBits += 6; t.queuedBits >= 8;) n(t.queue >> t.queuedBits - 8 & 255), t.queuedBits -= 8;
	else if (r === -2) return;
	else throw Error(`Invalid Base64-URL character "${String.fromCharCode(e)}"`);
}
function or(e) {
	let t = [], n = (e) => {
		t.push(String.fromCodePoint(e));
	}, r = {
		utf8seq: 0,
		codepoint: 0
	}, i = {
		queue: 0,
		queuedBits: 0
	}, a = (e) => {
		lr(e, r, n);
	};
	for (let t = 0; t < e.length; t += 1) ar(e.charCodeAt(t), i, a);
	return t.join("");
}
function sr(e, t) {
	if (e <= 127) t(e);
	else if (e <= 2047) t(192 | e >> 6), t(128 | e & 63);
	else if (e <= 65535) t(224 | e >> 12), t(128 | e >> 6 & 63), t(128 | e & 63);
	else if (e <= 1114111) t(240 | e >> 18), t(128 | e >> 12 & 63), t(128 | e >> 6 & 63), t(128 | e & 63);
	else throw Error(`Unrecognized Unicode codepoint: ${e.toString(16)}`);
}
function cr(e, t) {
	for (let n = 0; n < e.length; n += 1) {
		let r = e.charCodeAt(n);
		if (r > 55295 && r <= 56319) {
			let t = (r - 55296) * 1024 & 65535;
			r = (e.charCodeAt(n + 1) - 56320 & 65535 | t) + 65536, n += 1;
		}
		sr(r, t);
	}
}
function lr(e, t, n) {
	if (t.utf8seq === 0) {
		if (e <= 127) {
			n(e);
			return;
		}
		for (let n = 1; n < 6; n += 1) if (!(e >> 7 - n & 1)) {
			t.utf8seq = n;
			break;
		}
		if (t.utf8seq === 2) t.codepoint = e & 31;
		else if (t.utf8seq === 3) t.codepoint = e & 15;
		else if (t.utf8seq === 4) t.codepoint = e & 7;
		else throw Error("Invalid UTF-8 sequence");
		--t.utf8seq;
	} else if (t.utf8seq > 0) {
		if (e <= 127) throw Error("Invalid UTF-8 sequence");
		t.codepoint = t.codepoint << 6 | e & 63, --t.utf8seq, t.utf8seq === 0 && n(t.codepoint);
	}
}
function ur(e) {
	let t = [], n = {
		queue: 0,
		queuedBits: 0
	}, r = (e) => {
		t.push(e);
	};
	for (let t = 0; t < e.length; t += 1) ar(e.charCodeAt(t), n, r);
	return new Uint8Array(t);
}
function dr(e) {
	let t = [];
	return cr(e, (e) => t.push(e)), new Uint8Array(t);
}
function fr(e) {
	let t = [], n = {
		queue: 0,
		queuedBits: 0
	}, r = (e) => {
		t.push(e);
	};
	return e.forEach((e) => ir(e, n, r)), ir(null, n, r), t.join("");
}
// node_modules/@supabase/auth-js/dist/module/lib/helpers.js
function pr(e) {
	return Math.round(Date.now() / 1e3) + e;
}
function mr() {
	return Symbol("auth-callback");
}
var F = () => typeof window < "u" && typeof document < "u", hr = {
	tested: !1,
	writable: !1
}, gr = () => {
	if (!F()) return !1;
	try {
		if (typeof globalThis.localStorage != "object") return !1;
	} catch {
		return !1;
	}
	if (hr.tested) return hr.writable;
	let e = `lswt-${Math.random()}${Math.random()}`;
	try {
		globalThis.localStorage.setItem(e, e), globalThis.localStorage.removeItem(e), hr.tested = !0, hr.writable = !0;
	} catch {
		hr.tested = !0, hr.writable = !1;
	}
	return hr.writable;
};
function _r(e) {
	let t = {}, n = new URL(e);
	if (n.hash && n.hash[0] === "#") try {
		new URLSearchParams(n.hash.substring(1)).forEach((e, n) => {
			t[n] = e;
		});
	} catch {}
	return n.searchParams.forEach((e, n) => {
		t[n] = e;
	}), t;
}
var vr = (e) => e ? (...t) => e(...t) : (...e) => fetch(...e), yr = (e) => typeof e == "object" && !!e && "status" in e && "ok" in e && "json" in e && typeof e.json == "function", I = async (e, t, n) => {
	await e.setItem(t, JSON.stringify(n));
}, L = async (e, t) => {
	let n = await e.getItem(t);
	if (!n) return null;
	try {
		return JSON.parse(n);
	} catch {
		return null;
	}
}, R = async (e, t) => {
	await e.removeItem(t);
}, br = class e {
	constructor() {
		this.promise = new e.promiseConstructor((e, t) => {
			this.resolve = e, this.reject = t;
		});
	}
};
br.promiseConstructor = Promise;
function xr(e) {
	let t = e.split(".");
	if (t.length !== 3) throw new er("Invalid JWT structure");
	for (let e = 0; e < t.length; e++) if (!Ln.test(t[e])) throw new er("JWT not in base64url format");
	return {
		header: JSON.parse(or(t[0])),
		payload: JSON.parse(or(t[1])),
		signature: ur(t[2]),
		raw: {
			header: t[0],
			payload: t[1]
		}
	};
}
async function Sr(e) {
	return await new Promise((t) => {
		setTimeout(() => t(null), e);
	});
}
function Cr(e, t) {
	return new Promise((n, r) => {
		(async () => {
			for (let i = 0; i < 1e400; i++) try {
				let r = await e(i);
				if (!t(i, null, r)) {
					n(r);
					return;
				}
			} catch (e) {
				if (!t(i, e)) {
					r(e);
					return;
				}
			}
		})();
	});
}
function wr(e) {
	return ("0" + e.toString(16)).substr(-2);
}
function Tr() {
	let e = /* @__PURE__ */ new Uint32Array(56);
	if (typeof crypto > "u") {
		let e = "";
		for (let t = 0; t < 56; t++) e += "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~".charAt(Math.floor(Math.random() * 66));
		return e;
	}
	return crypto.getRandomValues(e), Array.from(e, wr).join("");
}
async function Er(e) {
	let t = new TextEncoder().encode(e), n = await crypto.subtle.digest("SHA-256", t), r = new Uint8Array(n);
	return Array.from(r).map((e) => String.fromCharCode(e)).join("");
}
async function Dr(e) {
	if (typeof crypto > "u" || crypto.subtle === void 0 || typeof TextEncoder > "u") return console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."), e;
	let t = await Er(e);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
var Or = /^[a-zA-Z0-9_-]{8,64}$/;
function kr(e) {
	return typeof e == "string" && Or.test(e) ? e : null;
}
function Ar() {
	if (typeof crypto < "u" && typeof crypto.getRandomValues == "function") {
		let e = /* @__PURE__ */ new Uint8Array(16);
		return crypto.getRandomValues(e), Array.from(e, wr).join("");
	}
	let e = "";
	for (let t = 0; t < 32; t++) e += Math.floor(Math.random() * 16).toString(16);
	return e;
}
var jr = (e, t) => `${e}-flow-${t}-code-verifier`, Mr = (e) => `${e}-flows-code-verifier`;
async function Nr(e, t) {
	let n = await L(e, Mr(t));
	return Array.isArray(n) ? n.filter((e) => kr(e) !== null) : [];
}
async function Pr(e, t, n, r, i) {
	await I(e, jr(t, n), r);
	let a = (await Nr(e, t)).filter((e) => e !== n);
	for (a.push(n); a.length > 5;) {
		let n = a.shift();
		await R(e, jr(t, n)), i?.(n);
	}
	await I(e, Mr(t), a), await I(e, `${t}-code-verifier`, r);
}
async function Fr(e, t, n) {
	if (n) {
		let r = await L(e, jr(t, n));
		return {
			verifier: typeof r == "string" ? r : null,
			flowId: n
		};
	}
	let r = await L(e, `${t}-code-verifier`);
	return {
		verifier: typeof r == "string" ? r : null,
		flowId: null
	};
}
async function z(e, t, n) {
	let r = `${t}-code-verifier`;
	if (!n) {
		await R(e, r);
		return;
	}
	let i = jr(t, n), a = await L(e, i);
	await R(e, i);
	let o = await Nr(e, t), s = o.filter((e) => e !== n);
	s.length !== o.length && (s.length > 0 ? await I(e, Mr(t), s) : await R(e, Mr(t))), a != null && a === await L(e, r) && await R(e, r);
}
async function Ir(e, t) {
	let n = await Nr(e, t);
	for (let r of n) await R(e, jr(t, r));
	await R(e, Mr(t)), await R(e, `${t}-code-verifier`);
}
function Lr(e, t) {
	let n = e.indexOf("#"), r = n === -1 ? e : e.slice(0, n), i = n === -1 ? "" : e.slice(n), a = r.indexOf("?");
	if (a !== -1) {
		let e = r.slice(0, a), t = r.slice(a + 1).split("&").filter((e) => e !== "" && e !== "sb_flow_id" && !e.startsWith("sb_flow_id="));
		r = t.length > 0 ? `${e}?${t.join("&")}` : e;
	}
	let o = r.includes("?") ? "&" : "?";
	return `${r}${o}${Rn}=${encodeURIComponent(t)}${i}`;
}
async function Rr(e, t, n = !1, r) {
	let i = Tr(), a = i;
	n && (a += "/recovery");
	let o = Ar();
	await Pr(e, t, o, a, r);
	let s = await Dr(i);
	return [
		s,
		i === s ? "plain" : "s256",
		o
	];
}
var zr = /^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;
function Br(e) {
	let t = e.headers.get(Fn);
	if (!t || !t.match(zr)) return null;
	try {
		return /* @__PURE__ */ new Date(`${t}T00:00:00.0Z`);
	} catch {
		return null;
	}
}
function Vr(e) {
	if (!e) throw Error("Missing exp claim");
	if (e <= Math.floor(Date.now() / 1e3)) throw Error("JWT has expired");
}
function Hr(e) {
	switch (e) {
		case "RS256": return {
			name: "RSASSA-PKCS1-v1_5",
			hash: { name: "SHA-256" }
		};
		case "ES256": return {
			name: "ECDSA",
			namedCurve: "P-256",
			hash: { name: "SHA-256" }
		};
		default: throw Error("Invalid alg claim");
	}
}
var Ur = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function Wr(e) {
	if (!Ur.test(e)) throw Error("@supabase/auth-js: Expected parameter to be UUID but is not");
}
function Gr(e) {
	if (!e.recoveryCodes) throw Error("@supabase/auth-js: the MFA recovery codes API is experimental and disabled by default. Enable it by passing `auth: { experimental: { recoveryCodes: true } }` to createClient (or to the GoTrueClient constructor).");
}
function Kr() {
	return new Proxy({}, {
		get: (e, t) => {
			if (t === "__isUserNotAvailableProxy") return !0;
			if (typeof t == "symbol") {
				let e = t.toString();
				if (e === "Symbol(Symbol.toPrimitive)" || e === "Symbol(Symbol.toStringTag)" || e === "Symbol(util.inspect.custom)") return;
			}
			throw Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Accessing the "${t}" property of the session object is not supported. Please use getUser() instead.`);
		},
		set: (e, t) => {
			throw Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Setting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`);
		},
		deleteProperty: (e, t) => {
			throw Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Deleting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`);
		}
	});
}
function qr(e, t) {
	return new Proxy(e, { get: (e, n, r) => {
		if (n === "__isInsecureUserWarningProxy") return !0;
		if (typeof n == "symbol") {
			let t = n.toString();
			if (t === "Symbol(Symbol.toPrimitive)" || t === "Symbol(Symbol.toStringTag)" || t === "Symbol(util.inspect.custom)" || t === "Symbol(nodejs.util.inspect.custom)") return Reflect.get(e, n, r);
		}
		return !t.value && typeof n == "string" && (console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."), t.value = !0), Reflect.get(e, n, r);
	} });
}
function Jr(e) {
	return JSON.parse(JSON.stringify(e));
}
// node_modules/@supabase/auth-js/dist/module/lib/fetch.js
var Yr = (e) => {
	if (typeof e == "object" && e) {
		let t = e;
		if (typeof t.msg == "string") return t.msg;
		if (typeof t.message == "string") return t.message;
		if (typeof t.error_description == "string") return t.error_description;
		if (typeof t.error == "string") return t.error;
	}
	return JSON.stringify(e);
}, Xr = [
	500,
	501,
	502,
	503,
	504,
	520,
	521,
	522,
	523,
	524,
	525,
	526,
	527,
	528,
	529,
	530
];
async function Zr(e) {
	if (!yr(e)) throw new Yn(Yr(e), 0);
	let t;
	try {
		t = await e.json();
	} catch (t) {
		throw Xr.includes(e.status) ? new Yn(e.statusText || `HTTP ${e.status}`, e.status) : new M(Yr(t), t);
	}
	if (Xr.includes(e.status)) throw new Yn(Yr(t), e.status);
	let n, r = Br(e);
	if (r && r.getTime() >= In["2024-01-01"].timestamp && typeof t == "object" && t && typeof t.code == "string" ? n = t.code : typeof t == "object" && t && typeof t.error_code == "string" && (n = t.error_code), !n) {
		if (typeof t == "object" && t && typeof t.weak_password == "object" && t.weak_password && Array.isArray(t.weak_password.reasons) && t.weak_password.reasons.length && t.weak_password.reasons.reduce((e, t) => e && typeof t == "string", !0)) throw new $n(Yr(t), e.status, t.weak_password.reasons);
	} else if (n === "weak_password") throw new $n(Yr(t), e.status, t.weak_password?.reasons || []);
	else if (n === "session_not_found") throw new P();
	throw new Bn(Yr(t), e.status || 500, n);
}
var Qr = (e, t, n, r) => {
	let i = {
		method: e,
		headers: t?.headers || {}
	};
	return e === "GET" ? i : (i.headers = Object.assign({ "Content-Type": "application/json;charset=UTF-8" }, t?.headers), i.body = JSON.stringify(r), Object.assign(Object.assign({}, i), n));
};
async function B(e, t, n, r) {
	let i = Object.assign({}, r?.headers);
	i["X-Supabase-Api-Version"] || (i[Fn] = In["2024-01-01"].name), r?.jwt && (i.Authorization = `Bearer ${r.jwt}`);
	let a = r?.query ?? {};
	r?.redirectTo && (a.redirect_to = r.redirectTo);
	let o = await $r(e, t, n + (Object.keys(a).length ? "?" + new URLSearchParams(a).toString() : ""), {
		headers: i,
		noResolveJson: r?.noResolveJson
	}, {}, r?.body);
	return r?.xform ? r?.xform(o) : {
		data: Object.assign({}, o),
		error: null
	};
}
async function $r(e, t, n, r, i, a) {
	let o = Qr(t, r, i, a), s;
	try {
		s = await e(n, Object.assign({}, o));
	} catch (e) {
		throw new Yn(Yr(e), 0);
	}
	if (s.ok || await Zr(s), r?.noResolveJson) return s;
	try {
		return await s.json();
	} catch (e) {
		await Zr(e);
	}
}
function V(e) {
	let t = null;
	ai(e) && (t = Object.assign({}, e), e.expires_at || (t.expires_at = pr(e.expires_in)));
	let n = e.user ?? (typeof e?.id == "string" ? e : null);
	return {
		data: {
			session: t,
			user: n
		},
		error: null
	};
}
function ei(e) {
	let t = V(e);
	return !t.error && e.weak_password && typeof e.weak_password == "object" && Array.isArray(e.weak_password.reasons) && e.weak_password.reasons.length && e.weak_password.message && typeof e.weak_password.message == "string" && e.weak_password.reasons.reduce((e, t) => e && typeof t == "string", !0) && (t.data.weak_password = e.weak_password), t;
}
function ti(e) {
	return {
		data: { user: e.user ?? e },
		error: null
	};
}
function ni(e) {
	return {
		data: e,
		error: null
	};
}
function ri(e) {
	let { action_link: t, email_otp: r, hashed_token: i, redirect_to: a, verification_type: o } = e, s = n(e, [
		"action_link",
		"email_otp",
		"hashed_token",
		"redirect_to",
		"verification_type"
	]);
	return {
		data: {
			properties: {
				action_link: t,
				email_otp: r,
				hashed_token: i,
				redirect_to: a,
				verification_type: o
			},
			user: Object.assign({}, s)
		},
		error: null
	};
}
function ii(e) {
	return e;
}
function ai(e) {
	return !!e.access_token && !!e.refresh_token && !!e.expires_in;
}
// node_modules/@supabase/auth-js/dist/module/lib/types.js
var oi = [
	"global",
	"local",
	"others"
], si = class {
	constructor({ url: e = "", headers: t = {}, fetch: n, experimental: r }) {
		this.url = e, this.headers = t, this.fetch = vr(n), this.experimental = r ?? {}, this.mfa = {
			listFactors: this._listFactors.bind(this),
			deleteFactor: this._deleteFactor.bind(this)
		}, this.oauth = {
			listClients: this._listOAuthClients.bind(this),
			createClient: this._createOAuthClient.bind(this),
			getClient: this._getOAuthClient.bind(this),
			updateClient: this._updateOAuthClient.bind(this),
			deleteClient: this._deleteOAuthClient.bind(this),
			regenerateClientSecret: this._regenerateOAuthClientSecret.bind(this)
		}, this.customProviders = {
			listProviders: this._listCustomProviders.bind(this),
			createProvider: this._createCustomProvider.bind(this),
			getProvider: this._getCustomProvider.bind(this),
			updateProvider: this._updateCustomProvider.bind(this),
			deleteProvider: this._deleteCustomProvider.bind(this)
		}, this.passkey = {
			listPasskeys: this._adminListPasskeys.bind(this),
			deletePasskey: this._adminDeletePasskey.bind(this)
		};
	}
	async signOut(e, t = oi[0]) {
		if (oi.indexOf(t) < 0) throw Error(`@supabase/auth-js: Parameter scope must be one of ${oi.join(", ")}`);
		try {
			return await B(this.fetch, "POST", `${this.url}/logout?scope=${t}`, {
				headers: this.headers,
				jwt: e,
				noResolveJson: !0
			}), {
				data: null,
				error: null
			};
		} catch (e) {
			if (j(e)) return {
				data: null,
				error: e
			};
			throw e;
		}
	}
	async inviteUserByEmail(e, t = {}) {
		try {
			return await B(this.fetch, "POST", `${this.url}/invite`, {
				body: {
					email: e,
					data: t.data
				},
				headers: this.headers,
				redirectTo: t.redirectTo,
				xform: ti
			});
		} catch (e) {
			if (j(e)) return {
				data: { user: null },
				error: e
			};
			throw e;
		}
	}
	async generateLink(e) {
		try {
			let { options: t } = e, r = n(e, ["options"]), i = Object.assign(Object.assign({}, r), t);
			return "newEmail" in r && (i.new_email = r?.newEmail, delete i.newEmail), await B(this.fetch, "POST", `${this.url}/admin/generate_link`, {
				body: i,
				headers: this.headers,
				xform: ri,
				redirectTo: t?.redirectTo
			});
		} catch (e) {
			if (j(e)) return {
				data: {
					properties: null,
					user: null
				},
				error: e
			};
			throw e;
		}
	}
	async createUser(e) {
		try {
			return await B(this.fetch, "POST", `${this.url}/admin/users`, {
				body: e,
				headers: this.headers,
				xform: ti
			});
		} catch (e) {
			if (j(e)) return {
				data: { user: null },
				error: e
			};
			throw e;
		}
	}
	async listUsers(e) {
		try {
			let t = {
				nextPage: null,
				lastPage: 0,
				total: 0
			}, n = await B(this.fetch, "GET", `${this.url}/admin/users`, {
				headers: this.headers,
				noResolveJson: !0,
				query: {
					page: (e?.page)?.toString() ?? "",
					per_page: (e?.perPage)?.toString() ?? ""
				},
				xform: ii
			});
			if (n.error) throw n.error;
			let r = await n.json(), i = n.headers.get("x-total-count") ?? 0, a = n.headers.get("link")?.split(",") ?? [];
			return a.length > 0 && (a.forEach((e) => {
				let n = parseInt(e.split(";")[0].split("=")[1].substring(0, 1)), r = JSON.parse(e.split(";")[1].split("=")[1]);
				t[`${r}Page`] = n;
			}), t.total = parseInt(i)), {
				data: Object.assign(Object.assign({}, r), t),
				error: null
			};
		} catch (e) {
			if (j(e)) return {
				data: { users: [] },
				error: e
			};
			throw e;
		}
	}
	async getUserById(e) {
		Wr(e);
		try {
			return await B(this.fetch, "GET", `${this.url}/admin/users/${e}`, {
				headers: this.headers,
				xform: ti
			});
		} catch (e) {
			if (j(e)) return {
				data: { user: null },
				error: e
			};
			throw e;
		}
	}
	async updateUserById(e, t) {
		Wr(e);
		try {
			return await B(this.fetch, "PUT", `${this.url}/admin/users/${e}`, {
				body: t,
				headers: this.headers,
				xform: ti
			});
		} catch (e) {
			if (j(e)) return {
				data: { user: null },
				error: e
			};
			throw e;
		}
	}
	async deleteUser(e, t = !1) {
		Wr(e);
		try {
			let { data: n, error: r } = await this.getUserById(e);
			return r ? {
				data: { user: null },
				error: r
			} : (await B(this.fetch, "DELETE", `${this.url}/admin/users/${e}`, {
				headers: this.headers,
				body: { should_soft_delete: t },
				noResolveJson: !0
			}), {
				data: n,
				error: null
			});
		} catch (e) {
			if (j(e)) return {
				data: { user: null },
				error: e
			};
			throw e;
		}
	}
	async _listFactors(e) {
		Wr(e.userId);
		try {
			let { data: t, error: n } = await B(this.fetch, "GET", `${this.url}/admin/users/${e.userId}/factors`, {
				headers: this.headers,
				xform: (e) => ({
					data: { factors: e },
					error: null
				})
			});
			return {
				data: t,
				error: n
			};
		} catch (e) {
			if (j(e)) return {
				data: null,
				error: e
			};
			throw e;
		}
	}
	async _deleteFactor(e) {
		Wr(e.userId), Wr(e.id);
		try {
			return {
				data: await B(this.fetch, "DELETE", `${this.url}/admin/users/${e.userId}/factors/${e.id}`, { headers: this.headers }),
				error: null
			};
		} catch (e) {
			if (j(e)) return {
				data: null,
				error: e
			};
			throw e;
		}
	}
	async _listOAuthClients(e) {
		try {
			let t = {
				nextPage: null,
				lastPage: 0,
				total: 0
			}, n = await B(this.fetch, "GET", `${this.url}/admin/oauth/clients`, {
				headers: this.headers,
				noResolveJson: !0,
				query: {
					page: (e?.page)?.toString() ?? "",
					per_page: (e?.perPage)?.toString() ?? ""
				},
				xform: ii
			});
			if (n.error) throw n.error;
			let r = await n.json(), i = n.headers.get("x-total-count") ?? 0, a = n.headers.get("link")?.split(",") ?? [];
			return a.length > 0 && (a.forEach((e) => {
				let n = parseInt(e.split(";")[0].split("=")[1].substring(0, 1)), r = JSON.parse(e.split(";")[1].split("=")[1]);
				t[`${r}Page`] = n;
			}), t.total = parseInt(i)), {
				data: Object.assign(Object.assign({}, r), t),
				error: null
			};
		} catch (e) {
			if (j(e)) return {
				data: { clients: [] },
				error: e
			};
			throw e;
		}
	}
	async _createOAuthClient(e) {
		try {
			return await B(this.fetch, "POST", `${this.url}/admin/oauth/clients`, {
				body: e,
				headers: this.headers,
				xform: (e) => ({
					data: e,
					error: null
				})
			});
		} catch (e) {
			if (j(e)) return {
				data: null,
				error: e
			};
			throw e;
		}
	}
	async _getOAuthClient(e) {
		try {
			return await B(this.fetch, "GET", `${this.url}/admin/oauth/clients/${e}`, {
				headers: this.headers,
				xform: (e) => ({
					data: e,
					error: null
				})
			});
		} catch (e) {
			if (j(e)) return {
				data: null,
				error: e
			};
			throw e;
		}
	}
	async _updateOAuthClient(e, t) {
		try {
			return await B(this.fetch, "PUT", `${this.url}/admin/oauth/clients/${e}`, {
				body: t,
				headers: this.headers,
				xform: (e) => ({
					data: e,
					error: null
				})
			});
		} catch (e) {
			if (j(e)) return {
				data: null,
				error: e
			};
			throw e;
		}
	}
	async _deleteOAuthClient(e) {
		try {
			return await B(this.fetch, "DELETE", `${this.url}/admin/oauth/clients/${e}`, {
				headers: this.headers,
				noResolveJson: !0
			}), {
				data: null,
				error: null
			};
		} catch (e) {
			if (j(e)) return {
				data: null,
				error: e
			};
			throw e;
		}
	}
	async _regenerateOAuthClientSecret(e) {
		try {
			return await B(this.fetch, "POST", `${this.url}/admin/oauth/clients/${e}/regenerate_secret`, {
				headers: this.headers,
				xform: (e) => ({
					data: e,
					error: null
				})
			});
		} catch (e) {
			if (j(e)) return {
				data: null,
				error: e
			};
			throw e;
		}
	}
	async _listCustomProviders(e) {
		try {
			let t = {};
			return e?.type && (t.type = e.type), await B(this.fetch, "GET", `${this.url}/admin/custom-providers`, {
				headers: this.headers,
				query: t,
				xform: (e) => ({
					data: { providers: e?.providers ?? [] },
					error: null
				})
			});
		} catch (e) {
			if (j(e)) return {
				data: { providers: [] },
				error: e
			};
			throw e;
		}
	}
	async _createCustomProvider(e) {
		try {
			return await B(this.fetch, "POST", `${this.url}/admin/custom-providers`, {
				body: e,
				headers: this.headers,
				xform: (e) => ({
					data: e,
					error: null
				})
			});
		} catch (e) {
			if (j(e)) return {
				data: null,
				error: e
			};
			throw e;
		}
	}
	async _getCustomProvider(e) {
		try {
			return await B(this.fetch, "GET", `${this.url}/admin/custom-providers/${e}`, {
				headers: this.headers,
				xform: (e) => ({
					data: e,
					error: null
				})
			});
		} catch (e) {
			if (j(e)) return {
				data: null,
				error: e
			};
			throw e;
		}
	}
	async _updateCustomProvider(e, t) {
		try {
			return await B(this.fetch, "PUT", `${this.url}/admin/custom-providers/${e}`, {
				body: t,
				headers: this.headers,
				xform: (e) => ({
					data: e,
					error: null
				})
			});
		} catch (e) {
			if (j(e)) return {
				data: null,
				error: e
			};
			throw e;
		}
	}
	async _deleteCustomProvider(e) {
		try {
			return await B(this.fetch, "DELETE", `${this.url}/admin/custom-providers/${e}`, {
				headers: this.headers,
				noResolveJson: !0
			}), {
				data: null,
				error: null
			};
		} catch (e) {
			if (j(e)) return {
				data: null,
				error: e
			};
			throw e;
		}
	}
	async _adminListPasskeys(e) {
		Wr(e.userId);
		try {
			return await B(this.fetch, "GET", `${this.url}/admin/users/${e.userId}/passkeys`, {
				headers: this.headers,
				xform: (e) => ({
					data: e,
					error: null
				})
			});
		} catch (e) {
			if (j(e)) return {
				data: null,
				error: e
			};
			throw e;
		}
	}
	async _adminDeletePasskey(e) {
		Wr(e.userId), Wr(e.passkeyId);
		try {
			return await B(this.fetch, "DELETE", `${this.url}/admin/users/${e.userId}/passkeys/${e.passkeyId}`, {
				headers: this.headers,
				noResolveJson: !0
			}), {
				data: null,
				error: null
			};
		} catch (e) {
			if (j(e)) return {
				data: null,
				error: e
			};
			throw e;
		}
	}
};
// node_modules/@supabase/auth-js/dist/module/lib/local-storage.js
function ci(e = {}) {
	return {
		getItem: (t) => e[t] || null,
		setItem: (t, n) => {
			e[t] = n;
		},
		removeItem: (t) => {
			delete e[t];
		}
	};
}
globalThis && gr() && globalThis.localStorage && globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug");
var li = class extends Error {
	constructor(e) {
		super(e), this.isAcquireTimeout = !0;
	}
};
// node_modules/@supabase/auth-js/dist/module/lib/polyfills.js
function ui() {
	if (typeof globalThis != "object") try {
		Object.defineProperty(Object.prototype, "__magic__", {
			get: function() {
				return this;
			},
			configurable: !0
		}), __magic__.globalThis = __magic__, delete Object.prototype.__magic__;
	} catch {
		typeof self < "u" && (self.globalThis = self);
	}
}
// node_modules/@supabase/auth-js/dist/module/lib/web3/ethereum.js
function di(e) {
	if (!/^0x[a-fA-F0-9]{40}$/.test(e)) throw Error(`@supabase/auth-js: Address "${e}" is invalid.`);
	return e.toLowerCase();
}
function fi(e) {
	return parseInt(e, 16);
}
function pi(e) {
	let t = new TextEncoder().encode(e);
	return "0x" + Array.from(t, (e) => e.toString(16).padStart(2, "0")).join("");
}
function mi(e) {
	let { chainId: t, domain: n, expirationTime: r, issuedAt: i = /* @__PURE__ */ new Date(), nonce: a, notBefore: o, requestId: s, resources: c, scheme: l, uri: u, version: d } = e;
	if (!Number.isInteger(t)) throw Error(`@supabase/auth-js: Invalid SIWE message field "chainId". Chain ID must be a EIP-155 chain ID. Provided value: ${t}`);
	if (!n) throw Error("@supabase/auth-js: Invalid SIWE message field \"domain\". Domain must be provided.");
	if (a && a.length < 8) throw Error(`@supabase/auth-js: Invalid SIWE message field "nonce". Nonce must be at least 8 characters. Provided value: ${a}`);
	if (!u) throw Error("@supabase/auth-js: Invalid SIWE message field \"uri\". URI must be provided.");
	if (d !== "1") throw Error(`@supabase/auth-js: Invalid SIWE message field "version". Version must be '1'. Provided value: ${d}`);
	if (e.statement?.includes("\n")) throw Error(`@supabase/auth-js: Invalid SIWE message field "statement". Statement must not include '\\n'. Provided value: ${e.statement}`);
	let f = di(e.address), p = `${l ? `${l}://${n}` : n} wants you to sign in with your Ethereum account:\n${f}\n\n${e.statement ? `${e.statement}\n` : ""}`, m = `URI: ${u}\nVersion: ${d}\nChain ID: ${t}${a ? `\nNonce: ${a}` : ""}\nIssued At: ${i.toISOString()}`;
	if (r && (m += `\nExpiration Time: ${r.toISOString()}`), o && (m += `\nNot Before: ${o.toISOString()}`), s && (m += `\nRequest ID: ${s}`), c) {
		let e = "\nResources:";
		for (let t of c) {
			if (!t || typeof t != "string") throw Error(`@supabase/auth-js: Invalid SIWE message field "resources". Every resource must be a valid string. Provided value: ${t}`);
			e += `\n- ${t}`;
		}
		m += e;
	}
	return `${p}\n${m}`;
}
// node_modules/@supabase/auth-js/dist/module/lib/webauthn.errors.js
var H = class extends Error {
	constructor({ message: e, code: t, cause: n, name: r }) {
		super(e, { cause: n }), this.__isWebAuthnError = !0, this.name = r ?? (n instanceof Error ? n.name : void 0) ?? "Unknown Error", this.code = t;
	}
	toJSON() {
		return {
			name: this.name,
			message: this.message,
			code: this.code
		};
	}
}, hi = class extends H {
	constructor(e, t) {
		super({
			code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
			cause: t,
			message: e
		}), this.name = "WebAuthnUnknownError", this.originalError = t;
	}
};
function gi({ error: e, options: t }) {
	let { publicKey: n } = t;
	if (!n) throw Error("options was missing required publicKey property");
	if (e.name === "AbortError") {
		if (t.signal instanceof AbortSignal) return new H({
			message: "Registration ceremony was sent an abort signal",
			code: "ERROR_CEREMONY_ABORTED",
			cause: e
		});
	} else if (e.name === "ConstraintError") {
		if (n.authenticatorSelection?.requireResidentKey === !0) return new H({
			message: "Discoverable credentials were required but no available authenticator supported it",
			code: "ERROR_AUTHENTICATOR_MISSING_DISCOVERABLE_CREDENTIAL_SUPPORT",
			cause: e
		});
		if (t.mediation === "conditional" && n.authenticatorSelection?.userVerification === "required") return new H({
			message: "User verification was required during automatic registration but it could not be performed",
			code: "ERROR_AUTO_REGISTER_USER_VERIFICATION_FAILURE",
			cause: e
		});
		if (n.authenticatorSelection?.userVerification === "required") return new H({
			message: "User verification was required but no available authenticator supported it",
			code: "ERROR_AUTHENTICATOR_MISSING_USER_VERIFICATION_SUPPORT",
			cause: e
		});
	} else if (e.name === "InvalidStateError") return new H({
		message: "The authenticator was previously registered",
		code: "ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED",
		cause: e
	});
	else if (e.name === "NotAllowedError") return new H({
		message: e.message,
		code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
		cause: e
	});
	else if (e.name === "NotSupportedError") return n.pubKeyCredParams.filter((e) => e.type === "public-key").length === 0 ? new H({
		message: "No entry in pubKeyCredParams was of type \"public-key\"",
		code: "ERROR_MALFORMED_PUBKEYCREDPARAMS",
		cause: e
	}) : new H({
		message: "No available authenticator supported any of the specified pubKeyCredParams algorithms",
		code: "ERROR_AUTHENTICATOR_NO_SUPPORTED_PUBKEYCREDPARAMS_ALG",
		cause: e
	});
	else if (e.name === "SecurityError") {
		let t = window.location.hostname;
		if (!Ci(t)) return new H({
			message: `${window.location.hostname} is an invalid domain`,
			code: "ERROR_INVALID_DOMAIN",
			cause: e
		});
		if (n.rp.id !== t) return new H({
			message: `The RP ID "${n.rp.id}" is invalid for this domain`,
			code: "ERROR_INVALID_RP_ID",
			cause: e
		});
	} else if (e.name === "TypeError") {
		if (n.user.id.byteLength < 1 || n.user.id.byteLength > 64) return new H({
			message: "User ID was not between 1 and 64 characters",
			code: "ERROR_INVALID_USER_ID_LENGTH",
			cause: e
		});
	} else if (e.name === "UnknownError") return new H({
		message: "The authenticator was unable to process the specified options, or could not create a new credential",
		code: "ERROR_AUTHENTICATOR_GENERAL_ERROR",
		cause: e
	});
	return new H({
		message: "a Non-Webauthn related error has occurred",
		code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
		cause: e
	});
}
function _i({ error: e, options: t }) {
	let { publicKey: n } = t;
	if (!n) throw Error("options was missing required publicKey property");
	if (e.name === "AbortError") {
		if (t.signal instanceof AbortSignal) return new H({
			message: "Authentication ceremony was sent an abort signal",
			code: "ERROR_CEREMONY_ABORTED",
			cause: e
		});
	} else if (e.name === "NotAllowedError") return new H({
		message: e.message,
		code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
		cause: e
	});
	else if (e.name === "SecurityError") {
		let t = window.location.hostname;
		if (!Ci(t)) return new H({
			message: `${window.location.hostname} is an invalid domain`,
			code: "ERROR_INVALID_DOMAIN",
			cause: e
		});
		if (n.rpId !== t) return new H({
			message: `The RP ID "${n.rpId}" is invalid for this domain`,
			code: "ERROR_INVALID_RP_ID",
			cause: e
		});
	} else if (e.name === "UnknownError") return new H({
		message: "The authenticator was unable to process the specified options, or could not create a new assertion signature",
		code: "ERROR_AUTHENTICATOR_GENERAL_ERROR",
		cause: e
	});
	return new H({
		message: "a Non-Webauthn related error has occurred",
		code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
		cause: e
	});
}
var vi = new class {
	createNewAbortSignal() {
		if (this.controller) {
			let e = /* @__PURE__ */ Error("Cancelling existing WebAuthn API call for new one");
			e.name = "AbortError", this.controller.abort(e);
		}
		let e = new AbortController();
		return this.controller = e, e.signal;
	}
	cancelCeremony() {
		if (this.controller) {
			let e = /* @__PURE__ */ Error("Manually cancelling existing WebAuthn API call");
			e.name = "AbortError", this.controller.abort(e), this.controller = void 0;
		}
	}
}();
function yi(e) {
	if (!e) throw Error("Credential creation options are required");
	if (typeof PublicKeyCredential < "u" && "parseCreationOptionsFromJSON" in PublicKeyCredential && typeof PublicKeyCredential.parseCreationOptionsFromJSON == "function") return PublicKeyCredential.parseCreationOptionsFromJSON(e);
	let { challenge: t, user: r, excludeCredentials: i } = e, a = n(e, [
		"challenge",
		"user",
		"excludeCredentials"
	]), o = ur(t).buffer, s = Object.assign(Object.assign({}, r), { id: ur(r.id).buffer }), c = Object.assign(Object.assign({}, a), {
		challenge: o,
		user: s
	});
	if (i && i.length > 0) {
		c.excludeCredentials = Array(i.length);
		for (let e = 0; e < i.length; e++) {
			let t = i[e];
			c.excludeCredentials[e] = Object.assign(Object.assign({}, t), {
				id: ur(t.id).buffer,
				type: t.type || "public-key",
				transports: t.transports
			});
		}
	}
	return c;
}
function bi(e) {
	if (!e) throw Error("Credential request options are required");
	if (typeof PublicKeyCredential < "u" && "parseRequestOptionsFromJSON" in PublicKeyCredential && typeof PublicKeyCredential.parseRequestOptionsFromJSON == "function") return PublicKeyCredential.parseRequestOptionsFromJSON(e);
	let { challenge: t, allowCredentials: r } = e, i = n(e, ["challenge", "allowCredentials"]), a = ur(t).buffer, o = Object.assign(Object.assign({}, i), { challenge: a });
	if (r && r.length > 0) {
		o.allowCredentials = Array(r.length);
		for (let e = 0; e < r.length; e++) {
			let t = r[e];
			o.allowCredentials[e] = Object.assign(Object.assign({}, t), {
				id: ur(t.id).buffer,
				type: t.type || "public-key",
				transports: t.transports
			});
		}
	}
	return o;
}
function xi(e) {
	if ("toJSON" in e && typeof e.toJSON == "function") return e.toJSON();
	let t = e;
	return {
		id: e.id,
		rawId: e.id,
		response: {
			attestationObject: fr(new Uint8Array(e.response.attestationObject)),
			clientDataJSON: fr(new Uint8Array(e.response.clientDataJSON))
		},
		type: "public-key",
		clientExtensionResults: e.getClientExtensionResults(),
		authenticatorAttachment: t.authenticatorAttachment ?? void 0
	};
}
function Si(e) {
	if ("toJSON" in e && typeof e.toJSON == "function") return e.toJSON();
	let t = e, n = e.getClientExtensionResults(), r = e.response;
	return {
		id: e.id,
		rawId: e.id,
		response: {
			authenticatorData: fr(new Uint8Array(r.authenticatorData)),
			clientDataJSON: fr(new Uint8Array(r.clientDataJSON)),
			signature: fr(new Uint8Array(r.signature)),
			userHandle: r.userHandle ? fr(new Uint8Array(r.userHandle)) : void 0
		},
		type: "public-key",
		clientExtensionResults: n,
		authenticatorAttachment: t.authenticatorAttachment ?? void 0
	};
}
function Ci(e) {
	return e === "localhost" || /^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i.test(e);
}
function wi() {
	return !!(F() && "PublicKeyCredential" in window && window.PublicKeyCredential && "credentials" in navigator && typeof (navigator == null ? void 0 : navigator.credentials)?.create == "function" && typeof (navigator == null ? void 0 : navigator.credentials)?.get == "function");
}
async function Ti(e) {
	try {
		let t = await navigator.credentials.create(e);
		return t ? t instanceof PublicKeyCredential ? {
			data: t,
			error: null
		} : {
			data: null,
			error: new hi("Browser returned unexpected credential type", t)
		} : {
			data: null,
			error: new hi("Empty credential response", t)
		};
	} catch (t) {
		return {
			data: null,
			error: gi({
				error: t,
				options: e
			})
		};
	}
}
async function Ei(e) {
	try {
		let t = await navigator.credentials.get(e);
		return t ? t instanceof PublicKeyCredential ? {
			data: t,
			error: null
		} : {
			data: null,
			error: new hi("Browser returned unexpected credential type", t)
		} : {
			data: null,
			error: new hi("Empty credential response", t)
		};
	} catch (t) {
		return {
			data: null,
			error: _i({
				error: t,
				options: e
			})
		};
	}
}
var Di = {
	hints: ["security-key"],
	authenticatorSelection: {
		authenticatorAttachment: "cross-platform",
		requireResidentKey: !1,
		userVerification: "preferred",
		residentKey: "discouraged"
	},
	attestation: "direct"
}, Oi = {
	userVerification: "preferred",
	hints: ["security-key"],
	attestation: "direct"
};
function ki(...e) {
	let t = (e) => typeof e == "object" && !!e && !Array.isArray(e), n = (e) => e instanceof ArrayBuffer || ArrayBuffer.isView(e), r = {};
	for (let i of e) if (i) for (let e in i) {
		let a = i[e];
		if (a !== void 0) {
			if (Array.isArray(a)) r[e] = a;
			else if (n(a)) r[e] = a;
			else if (t(a)) {
				let n = r[e];
				r[e] = t(n) ? ki(n, a) : ki(a);
			} else r[e] = a;
		}
	}
	return r;
}
function Ai(e, t) {
	return ki(Di, e, t || {});
}
function ji(e, t) {
	return ki(Oi, e, t || {});
}
var Mi = class {
	constructor(e) {
		this.client = e, this.enroll = this._enroll.bind(this), this.challenge = this._challenge.bind(this), this.verify = this._verify.bind(this), this.authenticate = this._authenticate.bind(this), this.register = this._register.bind(this);
	}
	async _enroll(e) {
		return this.client.mfa.enroll(Object.assign(Object.assign({}, e), { factorType: "webauthn" }));
	}
	async _challenge({ factorId: e, webauthn: t, friendlyName: n, signal: r }, i) {
		try {
			let { data: a, error: o } = await this.client.mfa.challenge({
				factorId: e,
				webauthn: t
			});
			if (!a) return {
				data: null,
				error: o
			};
			let s = r ?? vi.createNewAbortSignal();
			if (a.webauthn.type === "create") {
				let { user: e } = a.webauthn.credential_options.publicKey;
				if (!e.name) {
					let t = n;
					if (t) e.name = `${e.id}:${t}`;
					else {
						let t = (await this.client.getUser()).data.user, n = t?.user_metadata?.name || t?.email || t?.id || "User";
						e.name = `${e.id}:${n}`;
					}
				}
				e.displayName ||= e.name;
			}
			switch (a.webauthn.type) {
				case "create": {
					let { data: t, error: n } = await Ti({
						publicKey: Ai(a.webauthn.credential_options.publicKey, i?.create),
						signal: s
					});
					return t ? {
						data: {
							factorId: e,
							challengeId: a.id,
							webauthn: {
								type: a.webauthn.type,
								credential_response: t
							}
						},
						error: null
					} : {
						data: null,
						error: n
					};
				}
				case "request": {
					let t = ji(a.webauthn.credential_options.publicKey, i?.request), { data: n, error: r } = await Ei(Object.assign(Object.assign({}, a.webauthn.credential_options), {
						publicKey: t,
						signal: s
					}));
					return n ? {
						data: {
							factorId: e,
							challengeId: a.id,
							webauthn: {
								type: a.webauthn.type,
								credential_response: n
							}
						},
						error: null
					} : {
						data: null,
						error: r
					};
				}
			}
		} catch (e) {
			return j(e) ? {
				data: null,
				error: e
			} : {
				data: null,
				error: new M("Unexpected error in challenge", e)
			};
		}
	}
	async _verify({ challengeId: e, factorId: t, webauthn: n }) {
		return this.client.mfa.verify({
			factorId: t,
			challengeId: e,
			webauthn: n
		});
	}
	async _authenticate({ factorId: e, webauthn: { rpId: t = typeof window < "u" ? window.location.hostname : void 0, rpOrigins: n = typeof window < "u" ? [window.location.origin] : void 0, signal: r } = {} }, i) {
		if (!t) return {
			data: null,
			error: new zn("rpId is required for WebAuthn authentication")
		};
		try {
			if (!wi()) return {
				data: null,
				error: new M("Browser does not support WebAuthn", null)
			};
			let { data: a, error: o } = await this.challenge({
				factorId: e,
				webauthn: {
					rpId: t,
					rpOrigins: n
				},
				signal: r
			}, { request: i });
			if (!a) return {
				data: null,
				error: o
			};
			let { webauthn: s } = a;
			return this._verify({
				factorId: e,
				challengeId: a.challengeId,
				webauthn: {
					type: s.type,
					rpId: t,
					rpOrigins: n,
					credential_response: s.credential_response
				}
			});
		} catch (e) {
			return j(e) ? {
				data: null,
				error: e
			} : {
				data: null,
				error: new M("Unexpected error in authenticate", e)
			};
		}
	}
	async _register({ friendlyName: e, webauthn: { rpId: t = typeof window < "u" ? window.location.hostname : void 0, rpOrigins: n = typeof window < "u" ? [window.location.origin] : void 0, signal: r } = {} }, i) {
		if (!t) return {
			data: null,
			error: new zn("rpId is required for WebAuthn registration")
		};
		try {
			if (!wi()) return {
				data: null,
				error: new M("Browser does not support WebAuthn", null)
			};
			let { data: a, error: o } = await this._enroll({ friendlyName: e });
			if (!a) return await this.client.mfa.listFactors().then((t) => t.data?.all.find((t) => t.factor_type === "webauthn" && t.friendly_name === e && t.status === "unverified")).then((e) => e ? this.client.mfa.unenroll({ factorId: e?.id }) : void 0), {
				data: null,
				error: o
			};
			let { data: s, error: c } = await this._challenge({
				factorId: a.id,
				friendlyName: a.friendly_name,
				webauthn: {
					rpId: t,
					rpOrigins: n
				},
				signal: r
			}, { create: i });
			return s ? this._verify({
				factorId: a.id,
				challengeId: s.challengeId,
				webauthn: {
					rpId: t,
					rpOrigins: n,
					type: s.webauthn.type,
					credential_response: s.webauthn.credential_response
				}
			}) : {
				data: null,
				error: c
			};
		} catch (e) {
			return j(e) ? {
				data: null,
				error: e
			} : {
				data: null,
				error: new M("Unexpected error in register", e)
			};
		}
	}
};
// node_modules/@supabase/auth-js/dist/module/GoTrueClient.js
ui();
var Ni = {
	url: Mn,
	storageKey: Nn,
	autoRefreshToken: !0,
	persistSession: !0,
	detectSessionInUrl: !0,
	headers: Pn,
	flowType: "implicit",
	debug: !1,
	hasCustomAuthorizationHeader: !1,
	throwOnError: !1,
	lockAcquireTimeout: 5e3,
	skipAutoInitialize: !1,
	experimental: {}
}, Pi = {}, Fi = !1, Ii = class e {
	get jwks() {
		return Pi[this.storageKey]?.jwks ?? { keys: [] };
	}
	set jwks(e) {
		Pi[this.storageKey] = Object.assign(Object.assign({}, Pi[this.storageKey]), { jwks: e });
	}
	get jwks_cached_at() {
		return Pi[this.storageKey]?.cachedAt ?? -(2 ** 53 - 1);
	}
	set jwks_cached_at(e) {
		Pi[this.storageKey] = Object.assign(Object.assign({}, Pi[this.storageKey]), { cachedAt: e });
	}
	constructor(t) {
		var n;
		this.userStorage = null, this.memoryStorage = null, this.stateChangeEmitters = /* @__PURE__ */ new Map(), this.autoRefreshTicker = null, this.autoRefreshTickTimeout = null, this.visibilityChangedCallback = null, this.refreshingDeferred = null, this.lastRefreshFailure = null, this._sessionRemovalEpoch = 0, this.initializePromise = null, this._pendingInitNotifications = null, this.detectSessionInUrl = !0, this.hasCustomAuthorizationHeader = !1, this.suppressGetSessionWarning = !1, this.lock = null, this.lockAcquired = !1, this.pendingInLock = [], this.broadcastChannel = null, this.logger = console.log;
		let r = Object.assign(Object.assign({}, Ni), t);
		if (this.storageKey = r.storageKey, this.instanceID = e.nextInstanceID[this.storageKey] ?? 0, e.nextInstanceID[this.storageKey] = this.instanceID + 1, this.logDebugMessages = !!r.debug, typeof r.debug == "function" && (this.logger = r.debug), this.instanceID > 0 && F()) {
			let e = `${this._logPrefix()} Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.`;
			console.warn(e), this.logDebugMessages && console.trace(e);
		}
		if (this.persistSession = r.persistSession, this.autoRefreshToken = r.autoRefreshToken, this.experimental = r.experimental ?? {}, this.admin = new si({
			url: r.url,
			headers: r.headers,
			fetch: r.fetch,
			experimental: this.experimental
		}), this.url = r.url, this.headers = r.headers, this.fetch = vr(r.fetch), this.detectSessionInUrl = r.detectSessionInUrl, this.flowType = r.flowType, this.hasCustomAuthorizationHeader = r.hasCustomAuthorizationHeader, this.throwOnError = r.throwOnError, this.lockAcquireTimeout = r.lockAcquireTimeout, r.lock != null && (this.lock = r.lock, Fi || (Fi = !0, console.warn(`${this._logPrefix()} The "lock" option is deprecated and will be removed in v3. The client now coordinates session refreshes without a lock, so most apps can drop the option. See https://github.com/supabase/supabase-js/blob/master/packages/core/auth-js/migrations/lockless-coordination.md`))), this.jwks || (this.jwks = { keys: [] }, this.jwks_cached_at = -(2 ** 53 - 1)), this.mfa = {
			verify: this._verify.bind(this),
			enroll: this._enroll.bind(this),
			unenroll: this._unenroll.bind(this),
			challenge: this._challenge.bind(this),
			listFactors: this._listFactors.bind(this),
			challengeAndVerify: this._challengeAndVerify.bind(this),
			getAuthenticatorAssuranceLevel: this._getAuthenticatorAssuranceLevel.bind(this),
			webauthn: new Mi(this),
			recoveryCodes: {
				getStatus: this._getRecoveryCodesStatus.bind(this),
				generate: this._generateRecoveryCodes.bind(this),
				verify: this._verifyRecoveryCode.bind(this),
				regenerate: this._regenerateRecoveryCodes.bind(this),
				unenroll: this._unenrollRecoveryCodes.bind(this)
			}
		}, this.oauth = {
			getAuthorizationDetails: this._getAuthorizationDetails.bind(this),
			approveAuthorization: this._approveAuthorization.bind(this),
			denyAuthorization: this._denyAuthorization.bind(this),
			listGrants: this._listOAuthGrants.bind(this),
			revokeGrant: this._revokeOAuthGrant.bind(this)
		}, this.passkey = {
			startRegistration: this._startPasskeyRegistration.bind(this),
			verifyRegistration: this._verifyPasskeyRegistration.bind(this),
			startAuthentication: this._startPasskeyAuthentication.bind(this),
			verifyAuthentication: this._verifyPasskeyAuthentication.bind(this),
			list: this._listPasskeys.bind(this),
			update: this._updatePasskey.bind(this),
			delete: this._deletePasskey.bind(this)
		}, this.persistSession ? (r.storage ? this.storage = r.storage : gr() ? this.storage = globalThis.localStorage : (this.memoryStorage = {}, this.storage = ci(this.memoryStorage)), r.userStorage && (this.userStorage = r.userStorage)) : (this.memoryStorage = {}, this.storage = ci(this.memoryStorage)), F() && globalThis.BroadcastChannel && this.persistSession && this.storageKey) {
			try {
				this.broadcastChannel = new globalThis.BroadcastChannel(this.storageKey);
			} catch (e) {
				console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available", e);
			}
			(n = this.broadcastChannel) == null || n.addEventListener("message", async (e) => {
				this._debug("received broadcast notification from other tab or client", e), (e.data.event === "TOKEN_REFRESHED" || e.data.event === "SIGNED_IN") && (this.lastRefreshFailure = null);
				try {
					await this._notifyAllSubscribers(e.data.event, e.data.session, !1);
				} catch (e) {
					this._debug("#broadcastChannel", "error", e);
				}
			});
		}
		r.skipAutoInitialize || this.initialize().catch((e) => {
			this._debug("#initialize()", "error", e);
		});
	}
	isThrowOnErrorEnabled() {
		return this.throwOnError;
	}
	_returnResult(e) {
		if (this.throwOnError && e && e.error) throw e.error;
		return e;
	}
	_logPrefix() {
		return `GoTrueClient@${this.storageKey}:${this.instanceID} (${On}) ${(/* @__PURE__ */ new Date()).toISOString()}`;
	}
	_debug(...e) {
		return this.logDebugMessages && this.logger(this._logPrefix(), ...e), this;
	}
	async initialize() {
		if (this.initializePromise) return await this.initializePromise;
		this._pendingInitNotifications = [], this.initializePromise = (async () => this.lock == null ? await this._initialize() : await this._acquireLock(this.lockAcquireTimeout, async () => await this._initialize()))();
		let e = await this.initializePromise, t = this._pendingInitNotifications ?? [];
		this._pendingInitNotifications = null;
		for (let e of t) await this._notifyAllSubscribers(e.event, e.session, e.broadcast);
		return e;
	}
	async _initialize() {
		try {
			let e = {}, t = "none";
			if (F() && (e = _r(window.location.href), this._isImplicitGrantCallback(e) ? t = "implicit" : await this._isPKCECallback(e) && (t = "pkce")), F() && this.detectSessionInUrl && t !== "none") {
				let { data: n, error: r } = await this._getSessionFromURL(e, t);
				if (r) {
					if (this._debug("#_initialize()", "error detecting session from URL", r), Kn(r)) {
						let e = r.details?.code;
						if (e === "identity_already_exists" || e === "identity_not_found" || e === "single_identity_not_deletable") return { error: r };
					}
					return { error: r };
				}
				let { session: i, redirectType: a } = n;
				return this._debug("#_initialize()", "detected session in URL", i, "redirect type", a), await this._saveSession(i), setTimeout(async () => {
					a === "recovery" ? await this._notifyAllSubscribers("PASSWORD_RECOVERY", i) : await this._notifyAllSubscribers("SIGNED_IN", i);
				}, 0), { error: null };
			}
			return await this._recoverAndRefresh(), { error: null };
		} catch (e) {
			return j(e) ? this._returnResult({ error: e }) : this._returnResult({ error: new M("Unexpected error during initialization", e) });
		} finally {
			await this._handleVisibilityChange(), this._debug("#_initialize()", "end");
		}
	}
	async signInAnonymously(e) {
		try {
			let { data: t, error: n } = await B(this.fetch, "POST", `${this.url}/signup`, {
				headers: this.headers,
				body: {
					data: e?.options?.data ?? {},
					gotrue_meta_security: { captcha_token: e?.options?.captchaToken }
				},
				xform: V
			});
			if (n || !t) return this._returnResult({
				data: {
					user: null,
					session: null
				},
				error: n
			});
			let r = t.session, i = t.user;
			return t.session && (await this._saveSession(t.session), await this._notifyAllSubscribers("SIGNED_IN", r)), this._returnResult({
				data: {
					user: i,
					session: r
				},
				error: null
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: {
					user: null,
					session: null
				},
				error: e
			});
			throw e;
		}
	}
	async signUp(e) {
		let t = null;
		try {
			let n;
			if ("email" in e) {
				let { email: r, password: i, options: a } = e, o = null, s = null;
				this.flowType === "pkce" && ([o, s, t] = await this._getCodeChallengeAndMethod()), n = await B(this.fetch, "POST", `${this.url}/signup`, {
					headers: this.headers,
					redirectTo: this._maybeAppendFlowIdToRedirect(a?.emailRedirectTo, t),
					body: {
						email: r,
						password: i,
						data: a?.data ?? {},
						gotrue_meta_security: { captcha_token: a?.captchaToken },
						code_challenge: o,
						code_challenge_method: s
					},
					xform: V
				});
			} else if ("phone" in e) {
				let { phone: t, password: r, options: i } = e;
				n = await B(this.fetch, "POST", `${this.url}/signup`, {
					headers: this.headers,
					body: {
						phone: t,
						password: r,
						data: i?.data ?? {},
						channel: i?.channel ?? "sms",
						gotrue_meta_security: { captcha_token: i?.captchaToken }
					},
					xform: V
				});
			} else throw new Wn("You must provide either an email or phone number and a password");
			let { data: r, error: i } = n;
			if (i || !r) return await z(this.storage, this.storageKey, t), this._returnResult({
				data: {
					user: null,
					session: null
				},
				error: i
			});
			let a = r.session, o = r.user;
			return r.session && (await this._saveSession(r.session), await this._notifyAllSubscribers("SIGNED_IN", a)), this._returnResult({
				data: {
					user: o,
					session: a
				},
				error: null
			});
		} catch (e) {
			if (await z(this.storage, this.storageKey, t), j(e)) return this._returnResult({
				data: {
					user: null,
					session: null
				},
				error: e
			});
			throw e;
		}
	}
	async signInWithPassword(e) {
		try {
			let t;
			if ("email" in e) {
				let { email: n, password: r, options: i } = e;
				t = await B(this.fetch, "POST", `${this.url}/token?grant_type=password`, {
					headers: this.headers,
					body: {
						email: n,
						password: r,
						gotrue_meta_security: { captcha_token: i?.captchaToken }
					},
					xform: ei
				});
			} else if ("phone" in e) {
				let { phone: n, password: r, options: i } = e;
				t = await B(this.fetch, "POST", `${this.url}/token?grant_type=password`, {
					headers: this.headers,
					body: {
						phone: n,
						password: r,
						gotrue_meta_security: { captcha_token: i?.captchaToken }
					},
					xform: ei
				});
			} else throw new Wn("You must provide either an email or phone number and a password");
			let { data: n, error: r } = t;
			if (r) return this._returnResult({
				data: {
					user: null,
					session: null
				},
				error: r
			});
			if (!n || !n.session || !n.user) {
				let e = new Un();
				return this._returnResult({
					data: {
						user: null,
						session: null
					},
					error: e
				});
			}
			return n.session && (await this._saveSession(n.session), await this._notifyAllSubscribers("SIGNED_IN", n.session)), this._returnResult({
				data: Object.assign({
					user: n.user,
					session: n.session
				}, n.weak_password ? { weakPassword: n.weak_password } : null),
				error: r
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: {
					user: null,
					session: null
				},
				error: e
			});
			throw e;
		}
	}
	async signInWithOAuth(e) {
		return await this._handleProviderSignIn(e.provider, {
			redirectTo: e.options?.redirectTo,
			scopes: e.options?.scopes,
			queryParams: e.options?.queryParams,
			skipBrowserRedirect: e.options?.skipBrowserRedirect
		});
	}
	async exchangeCodeForSession(e, t) {
		return await this.initializePromise, this.lock == null ? this._exchangeCodeForSession(e, t) : this._acquireLock(this.lockAcquireTimeout, async () => this._exchangeCodeForSession(e, t));
	}
	async signInWithWeb3(e) {
		let { chain: t } = e;
		switch (t) {
			case "ethereum": return await this.signInWithEthereum(e);
			case "solana": return await this.signInWithSolana(e);
			default: throw Error(`@supabase/auth-js: Unsupported chain "${t}"`);
		}
	}
	async signInWithEthereum(e) {
		let t, n;
		if ("message" in e) t = e.message, n = e.signature;
		else {
			let { chain: r, wallet: i, statement: a, options: o } = e, s;
			if (!F()) {
				if (typeof i != "object" || !o?.url) throw Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");
				s = i;
			} else if (typeof i == "object") s = i;
			else {
				let e = window;
				if ("ethereum" in e && typeof e.ethereum == "object" && "request" in e.ethereum && typeof e.ethereum.request == "function") s = e.ethereum;
				else throw Error("@supabase/auth-js: No compatible Ethereum wallet interface on the window object (window.ethereum) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'ethereum', wallet: resolvedUserWallet }) instead.");
			}
			let c = new URL(o?.url ?? window.location.href), l = await s.request({ method: "eth_requestAccounts" }).then((e) => e).catch(() => {
				throw Error("@supabase/auth-js: Wallet method eth_requestAccounts is missing or invalid");
			});
			if (!l || l.length === 0) throw Error("@supabase/auth-js: No accounts available. Please ensure the wallet is connected.");
			let u = di(l[0]), d = o?.signInWithEthereum?.chainId;
			d ||= fi(await s.request({ method: "eth_chainId" })), t = mi({
				domain: c.host,
				address: u,
				statement: a,
				uri: c.href,
				version: "1",
				chainId: d,
				nonce: o?.signInWithEthereum?.nonce,
				issuedAt: o?.signInWithEthereum?.issuedAt ?? /* @__PURE__ */ new Date(),
				expirationTime: o?.signInWithEthereum?.expirationTime,
				notBefore: o?.signInWithEthereum?.notBefore,
				requestId: o?.signInWithEthereum?.requestId,
				resources: o?.signInWithEthereum?.resources
			}), n = await s.request({
				method: "personal_sign",
				params: [pi(t), u]
			});
		}
		try {
			let { data: r, error: i } = await B(this.fetch, "POST", `${this.url}/token?grant_type=web3`, {
				headers: this.headers,
				body: Object.assign({
					chain: "ethereum",
					message: t,
					signature: n
				}, e.options?.captchaToken ? { gotrue_meta_security: { captcha_token: e.options?.captchaToken } } : null),
				xform: V
			});
			if (i) throw i;
			if (!r || !r.session || !r.user) {
				let e = new Un();
				return this._returnResult({
					data: {
						user: null,
						session: null
					},
					error: e
				});
			}
			return r.session && (await this._saveSession(r.session), await this._notifyAllSubscribers("SIGNED_IN", r.session)), this._returnResult({
				data: Object.assign({}, r),
				error: i
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: {
					user: null,
					session: null
				},
				error: e
			});
			throw e;
		}
	}
	async signInWithSolana(e) {
		let t, n;
		if ("message" in e) t = e.message, n = e.signature;
		else {
			let { chain: r, wallet: i, statement: a, options: o } = e, s;
			if (!F()) {
				if (typeof i != "object" || !o?.url) throw Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");
				s = i;
			} else if (typeof i == "object") s = i;
			else {
				let e = window;
				if ("solana" in e && typeof e.solana == "object" && ("signIn" in e.solana && typeof e.solana.signIn == "function" || "signMessage" in e.solana && typeof e.solana.signMessage == "function")) s = e.solana;
				else throw Error("@supabase/auth-js: No compatible Solana wallet interface on the window object (window.solana) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'solana', wallet: resolvedUserWallet }) instead.");
			}
			let c = new URL(o?.url ?? window.location.href);
			if ("signIn" in s && s.signIn) {
				let e = await s.signIn(Object.assign(Object.assign(Object.assign({ issuedAt: (/* @__PURE__ */ new Date()).toISOString() }, o?.signInWithSolana), {
					version: "1",
					domain: c.host,
					uri: c.href
				}), a ? { statement: a } : null)), r;
				if (Array.isArray(e) && e[0] && typeof e[0] == "object") r = e[0];
				else if (e && typeof e == "object" && "signedMessage" in e && "signature" in e) r = e;
				else throw Error("@supabase/auth-js: Wallet method signIn() returned unrecognized value");
				if ("signedMessage" in r && "signature" in r && (typeof r.signedMessage == "string" || r.signedMessage instanceof Uint8Array) && r.signature instanceof Uint8Array) t = typeof r.signedMessage == "string" ? r.signedMessage : new TextDecoder().decode(r.signedMessage), n = r.signature;
				else throw Error("@supabase/auth-js: Wallet method signIn() API returned object without signedMessage and signature fields");
			} else {
				if (!("signMessage" in s) || typeof s.signMessage != "function" || !("publicKey" in s) || typeof s != "object" || !s.publicKey || !("toBase58" in s.publicKey) || typeof s.publicKey.toBase58 != "function") throw Error("@supabase/auth-js: Wallet does not have a compatible signMessage() and publicKey.toBase58() API");
				t = [
					`${c.host} wants you to sign in with your Solana account:`,
					s.publicKey.toBase58(),
					...a ? [
						"",
						a,
						""
					] : [""],
					"Version: 1",
					`URI: ${c.href}`,
					`Issued At: ${o?.signInWithSolana?.issuedAt ?? (/* @__PURE__ */ new Date()).toISOString()}`,
					...o?.signInWithSolana?.notBefore ? [`Not Before: ${o.signInWithSolana.notBefore}`] : [],
					...o?.signInWithSolana?.expirationTime ? [`Expiration Time: ${o.signInWithSolana.expirationTime}`] : [],
					...o?.signInWithSolana?.chainId ? [`Chain ID: ${o.signInWithSolana.chainId}`] : [],
					...o?.signInWithSolana?.nonce ? [`Nonce: ${o.signInWithSolana.nonce}`] : [],
					...o?.signInWithSolana?.requestId ? [`Request ID: ${o.signInWithSolana.requestId}`] : [],
					...o?.signInWithSolana?.resources?.length ? ["Resources:", ...o.signInWithSolana.resources.map((e) => `- ${e}`)] : []
				].join("\n");
				let e = await s.signMessage(new TextEncoder().encode(t), "utf8");
				if (!e || !(e instanceof Uint8Array)) throw Error("@supabase/auth-js: Wallet signMessage() API returned an recognized value");
				n = e;
			}
		}
		try {
			let { data: r, error: i } = await B(this.fetch, "POST", `${this.url}/token?grant_type=web3`, {
				headers: this.headers,
				body: Object.assign({
					chain: "solana",
					message: t,
					signature: fr(n)
				}, e.options?.captchaToken ? { gotrue_meta_security: { captcha_token: e.options?.captchaToken } } : null),
				xform: V
			});
			if (i) throw i;
			if (!r || !r.session || !r.user) {
				let e = new Un();
				return this._returnResult({
					data: {
						user: null,
						session: null
					},
					error: e
				});
			}
			return r.session && (await this._saveSession(r.session), await this._notifyAllSubscribers("SIGNED_IN", r.session)), this._returnResult({
				data: Object.assign({}, r),
				error: i
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: {
					user: null,
					session: null
				},
				error: e
			});
			throw e;
		}
	}
	async _exchangeCodeForSession(e, t) {
		let n = t?.flowId != null, r = n ? kr(t?.flowId) : F() ? kr(_r(window.location.href)[Rn]) : null;
		n && !r && this._debug("#_exchangeCodeForSession()", "provided flowId is not a valid flow id", t?.flowId);
		let { verifier: i, flowId: a } = n && !r ? {
			verifier: null,
			flowId: null
		} : await Fr(this.storage, this.storageKey, r), [o, s] = (i ?? "").split("/");
		try {
			if (!o && this.flowType === "pkce") throw new Jn();
			let { data: t, error: n } = await B(this.fetch, "POST", `${this.url}/token?grant_type=pkce`, {
				headers: this.headers,
				body: {
					auth_code: e,
					code_verifier: o
				},
				xform: V
			});
			if (await z(this.storage, this.storageKey, a), n) throw n;
			if (!t || !t.session || !t.user) {
				let e = new Un();
				return this._returnResult({
					data: {
						user: null,
						session: null,
						redirectType: null
					},
					error: e
				});
			}
			return t.session && (await this._saveSession(t.session), await this._notifyAllSubscribers(s === "recovery" ? "PASSWORD_RECOVERY" : "SIGNED_IN", t.session)), this._returnResult({
				data: Object.assign(Object.assign({}, t), { redirectType: s ?? null }),
				error: n
			});
		} catch (e) {
			if (await z(this.storage, this.storageKey, a), j(e)) return this._returnResult({
				data: {
					user: null,
					session: null,
					redirectType: null
				},
				error: e
			});
			throw e;
		}
	}
	async signInWithIdToken(e) {
		try {
			let { options: t, provider: n, token: r, access_token: i, nonce: a } = e, { data: o, error: s } = await B(this.fetch, "POST", `${this.url}/token?grant_type=id_token`, {
				headers: this.headers,
				body: {
					provider: n,
					id_token: r,
					access_token: i,
					nonce: a,
					gotrue_meta_security: { captcha_token: t?.captchaToken }
				},
				xform: V
			});
			if (s) return this._returnResult({
				data: {
					user: null,
					session: null
				},
				error: s
			});
			if (!o || !o.session || !o.user) {
				let e = new Un();
				return this._returnResult({
					data: {
						user: null,
						session: null
					},
					error: e
				});
			}
			return o.session && (await this._saveSession(o.session), await this._notifyAllSubscribers("SIGNED_IN", o.session)), this._returnResult({
				data: o,
				error: s
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: {
					user: null,
					session: null
				},
				error: e
			});
			throw e;
		}
	}
	async signInWithOtp(e) {
		let t = null;
		try {
			if ("email" in e) {
				let { email: n, options: r } = e, i = null, a = null;
				this.flowType === "pkce" && ([i, a, t] = await this._getCodeChallengeAndMethod());
				let { error: o } = await B(this.fetch, "POST", `${this.url}/otp`, {
					headers: this.headers,
					body: {
						email: n,
						data: r?.data ?? {},
						create_user: r?.shouldCreateUser ?? !0,
						gotrue_meta_security: { captcha_token: r?.captchaToken },
						code_challenge: i,
						code_challenge_method: a
					},
					redirectTo: this._maybeAppendFlowIdToRedirect(r?.emailRedirectTo, t)
				});
				return this._returnResult({
					data: {
						user: null,
						session: null
					},
					error: o
				});
			}
			if ("phone" in e) {
				let { phone: t, options: n } = e, { data: r, error: i } = await B(this.fetch, "POST", `${this.url}/otp`, {
					headers: this.headers,
					body: {
						phone: t,
						data: n?.data ?? {},
						create_user: n?.shouldCreateUser ?? !0,
						gotrue_meta_security: { captcha_token: n?.captchaToken },
						channel: n?.channel ?? "sms"
					}
				});
				return this._returnResult({
					data: {
						user: null,
						session: null,
						messageId: r?.message_id
					},
					error: i
				});
			}
			throw new Wn("You must provide either an email or phone number.");
		} catch (e) {
			if (await z(this.storage, this.storageKey, t), j(e)) return this._returnResult({
				data: {
					user: null,
					session: null
				},
				error: e
			});
			throw e;
		}
	}
	async verifyOtp(e) {
		try {
			let t, n;
			"options" in e && (t = e.options?.redirectTo, n = e.options?.captchaToken);
			let { data: r, error: i } = await B(this.fetch, "POST", `${this.url}/verify`, {
				headers: this.headers,
				body: Object.assign(Object.assign({}, e), { gotrue_meta_security: { captcha_token: n } }),
				redirectTo: t,
				xform: V
			});
			if (i) throw i;
			if (!r) throw /* @__PURE__ */ Error("An error occurred on token verification.");
			let a = r.session, o = r.user;
			return a?.access_token && (await this._saveSession(a), await this._notifyAllSubscribers(e.type == "recovery" ? "PASSWORD_RECOVERY" : "SIGNED_IN", a)), this._returnResult({
				data: {
					user: o,
					session: a
				},
				error: null
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: {
					user: null,
					session: null
				},
				error: e
			});
			throw e;
		}
	}
	async signInWithSSO(e) {
		let t = null;
		try {
			let n = null, r = null;
			this.flowType === "pkce" && ([n, r, t] = await this._getCodeChallengeAndMethod());
			let i = await B(this.fetch, "POST", `${this.url}/sso`, {
				body: Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, "providerId" in e ? { provider_id: e.providerId } : null), "domain" in e ? { domain: e.domain } : null), { redirect_to: this._maybeAppendFlowIdToRedirect(e.options?.redirectTo, t) }), e?.options?.captchaToken ? { gotrue_meta_security: { captcha_token: e.options.captchaToken } } : null), {
					skip_http_redirect: !0,
					code_challenge: n,
					code_challenge_method: r
				}),
				headers: this.headers,
				xform: ni
			});
			return i.data?.url && F() && !e.options?.skipBrowserRedirect && window.location.assign(i.data.url), this._returnResult(i);
		} catch (e) {
			if (await z(this.storage, this.storageKey, t), j(e)) return this._returnResult({
				data: null,
				error: e
			});
			throw e;
		}
	}
	async reauthenticate() {
		return await this.initializePromise, this.lock == null ? await this._reauthenticate() : await this._acquireLock(this.lockAcquireTimeout, async () => await this._reauthenticate());
	}
	async _reauthenticate() {
		try {
			return await this._useSession(async (e) => {
				let { data: { session: t }, error: n } = e;
				if (n) throw n;
				if (!t) throw new P();
				let { error: r } = await B(this.fetch, "GET", `${this.url}/reauthenticate`, {
					headers: this.headers,
					jwt: t.access_token
				});
				return this._returnResult({
					data: {
						user: null,
						session: null
					},
					error: r
				});
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: {
					user: null,
					session: null
				},
				error: e
			});
			throw e;
		}
	}
	async resend(e) {
		let t = null;
		try {
			let n = `${this.url}/resend`;
			if ("email" in e) {
				let { email: r, type: i, options: a } = e, o = null, s = null;
				this.flowType === "pkce" && ([o, s, t] = await this._getCodeChallengeAndMethod());
				let { error: c } = await B(this.fetch, "POST", n, {
					headers: this.headers,
					body: {
						email: r,
						type: i,
						gotrue_meta_security: { captcha_token: a?.captchaToken },
						code_challenge: o,
						code_challenge_method: s
					},
					redirectTo: this._maybeAppendFlowIdToRedirect(a?.emailRedirectTo, t)
				});
				return c && await z(this.storage, this.storageKey, t), this._returnResult({
					data: {
						user: null,
						session: null
					},
					error: c
				});
			}
			if ("phone" in e) {
				let { phone: t, type: r, options: i } = e, { data: a, error: o } = await B(this.fetch, "POST", n, {
					headers: this.headers,
					body: {
						phone: t,
						type: r,
						gotrue_meta_security: { captcha_token: i?.captchaToken }
					}
				});
				return this._returnResult({
					data: {
						user: null,
						session: null,
						messageId: a?.message_id
					},
					error: o
				});
			}
			throw new Wn("You must provide either an email or phone number and a type");
		} catch (e) {
			if (await z(this.storage, this.storageKey, t), j(e)) return this._returnResult({
				data: {
					user: null,
					session: null
				},
				error: e
			});
			throw e;
		}
	}
	async getSession() {
		return await this.initializePromise, this.lock == null ? await this._useSession(async (e) => e) : await this._acquireLock(this.lockAcquireTimeout, async () => this._useSession(async (e) => e));
	}
	async _acquireLock(e, t) {
		this._debug("#_acquireLock", "begin", e);
		try {
			if (this.lockAcquired) {
				let e = this.pendingInLock.length ? this.pendingInLock[this.pendingInLock.length - 1] : Promise.resolve(), n = (async () => (await e, await t()))();
				return this.pendingInLock.push((async () => {
					try {
						await n;
					} catch {}
				})()), n;
			}
			return await this.lock(`lock:${this.storageKey}`, e, async () => {
				this._debug("#_acquireLock", "lock acquired for storage key", this.storageKey);
				try {
					this.lockAcquired = !0;
					let e = t();
					for (this.pendingInLock.push((async () => {
						try {
							await e;
						} catch {}
					})()), await e; this.pendingInLock.length;) {
						let e = [...this.pendingInLock];
						await Promise.all(e), this.pendingInLock.splice(0, e.length);
					}
					return await e;
				} finally {
					this._debug("#_acquireLock", "lock released for storage key", this.storageKey), this.lockAcquired = !1;
				}
			});
		} finally {
			this._debug("#_acquireLock", "end");
		}
	}
	async _useSession(e) {
		this._debug("#_useSession", "begin");
		try {
			return await e(await this.__loadSession());
		} finally {
			this._debug("#_useSession", "end");
		}
	}
	async __loadSession() {
		this._debug("#__loadSession()", "begin"), this.lock != null && !this.lockAcquired && this._debug("#__loadSession()", "used outside of an acquired lock!", (/* @__PURE__ */ Error()).stack);
		try {
			let e = null, t = await L(this.storage, this.storageKey);
			if (this._debug("#getSession()", "session from storage", t), t !== null && (this._isValidSession(t) ? e = t : (this._debug("#getSession()", "session from storage is not valid"), await this._removeSession())), !e) return {
				data: { session: null },
				error: null
			};
			let n = e.expires_at ? e.expires_at * 1e3 - Date.now() < An : !1;
			if (this._debug("#__loadSession()", `session has${n ? "" : " not"} expired`, "expires_at", e.expires_at), !n) return {
				data: { session: await this._hydrateSessionUser(e) },
				error: null
			};
			let { data: r, error: i } = await this._callRefreshToken(e.refresh_token);
			if (i) {
				let e = await L(this.storage, this.storageKey);
				return e && this._isValidSession(e) && e.expires_at && e.expires_at * 1e3 > Date.now() ? this._returnResult({
					data: { session: await this._hydrateSessionUser(e) },
					error: null
				}) : this._returnResult({
					data: { session: null },
					error: i
				});
			}
			return this._returnResult({
				data: { session: r },
				error: null
			});
		} finally {
			this._debug("#__loadSession()", "end");
		}
	}
	async _hydrateSessionUser(e) {
		if (this.userStorage) {
			let t = await L(this.userStorage, this.storageKey + "-user");
			e.user = t?.user ? t.user : Kr();
		}
		if (this.storage.isServer && e.user && !e.user.__isUserNotAvailableProxy) {
			let t = { value: this.suppressGetSessionWarning };
			e.user = qr(e.user, t), t.value && (this.suppressGetSessionWarning = !0);
		}
		return e;
	}
	async getUser(e) {
		if (e) return await this._getUser(e);
		await this.initializePromise;
		let t;
		return t = this.lock == null ? await this._getUser() : await this._acquireLock(this.lockAcquireTimeout, async () => await this._getUser()), t.data.user && (this.suppressGetSessionWarning = !0), t;
	}
	async _getUser(e) {
		try {
			return e ? await B(this.fetch, "GET", `${this.url}/user`, {
				headers: this.headers,
				jwt: e,
				xform: ti
			}) : await this._useSession(async (e) => {
				let { data: t, error: n } = e;
				if (n) throw n;
				return !t.session?.access_token && !this.hasCustomAuthorizationHeader ? {
					data: { user: null },
					error: new P()
				} : await B(this.fetch, "GET", `${this.url}/user`, {
					headers: this.headers,
					jwt: t.session?.access_token ?? void 0,
					xform: ti
				});
			});
		} catch (e) {
			if (j(e)) return Hn(e) && await this._removeSession(), this._returnResult({
				data: { user: null },
				error: e
			});
			throw e;
		}
	}
	async updateUser(e, t = {}) {
		return await this.initializePromise, this.lock == null ? await this._updateUser(e, t) : await this._acquireLock(this.lockAcquireTimeout, async () => await this._updateUser(e, t));
	}
	async _updateUser(e, t = {}) {
		let n = null;
		try {
			return await this._useSession(async (r) => {
				let { data: i, error: a } = r;
				if (a) throw a;
				if (!i.session) throw new P();
				let o = i.session, s = null, c = null;
				this.flowType === "pkce" && e.email != null && ([s, c, n] = await this._getCodeChallengeAndMethod());
				let { data: l, error: u } = await B(this.fetch, "PUT", `${this.url}/user`, {
					headers: this.headers,
					redirectTo: this._maybeAppendFlowIdToRedirect(t?.emailRedirectTo, n),
					body: Object.assign(Object.assign({}, e), {
						code_challenge: s,
						code_challenge_method: c
					}),
					jwt: o.access_token,
					xform: ti
				});
				if (u) throw u;
				return o.user = l.user, await this._saveSession(o), await this._notifyAllSubscribers("USER_UPDATED", o), this._returnResult({
					data: { user: o.user },
					error: null
				});
			});
		} catch (e) {
			if (await z(this.storage, this.storageKey, n), j(e)) return this._returnResult({
				data: { user: null },
				error: e
			});
			throw e;
		}
	}
	async setSession(e) {
		return await this.initializePromise, this.lock == null ? await this._setSession(e) : await this._acquireLock(this.lockAcquireTimeout, async () => await this._setSession(e));
	}
	async _setSession(e) {
		try {
			if (!e.access_token || !e.refresh_token) throw new P();
			let t = Date.now() / 1e3, n = t, r = !0, i = null, { payload: a } = xr(e.access_token);
			if (a.exp && (n = a.exp, r = n <= t), r) {
				let { data: t, error: n } = await this._callRefreshToken(e.refresh_token);
				if (n) return this._returnResult({
					data: {
						user: null,
						session: null
					},
					error: n
				});
				if (!t) return {
					data: {
						user: null,
						session: null
					},
					error: null
				};
				i = t;
			} else {
				let { data: r, error: a } = await this._getUser(e.access_token);
				if (a) return this._returnResult({
					data: {
						user: null,
						session: null
					},
					error: a
				});
				i = {
					access_token: e.access_token,
					refresh_token: e.refresh_token,
					user: r.user,
					token_type: "bearer",
					expires_in: n - t,
					expires_at: n
				}, await this._saveSession(i), await this._notifyAllSubscribers("SIGNED_IN", i);
			}
			return this._returnResult({
				data: {
					user: i.user,
					session: i
				},
				error: null
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: {
					session: null,
					user: null
				},
				error: e
			});
			throw e;
		}
	}
	async refreshSession(e) {
		return await this.initializePromise, this.lock == null ? await this._refreshSession(e) : await this._acquireLock(this.lockAcquireTimeout, async () => await this._refreshSession(e));
	}
	async _refreshSession(e) {
		try {
			return await this._useSession(async (t) => {
				if (!e) {
					let { data: n, error: r } = t;
					if (r) throw r;
					e = n.session ?? void 0;
				}
				if (!e?.refresh_token) throw new P();
				let { data: n, error: r } = await this._callRefreshToken(e.refresh_token);
				return r ? this._returnResult({
					data: {
						user: null,
						session: null
					},
					error: r
				}) : n ? this._returnResult({
					data: {
						user: n.user,
						session: n
					},
					error: null
				}) : this._returnResult({
					data: {
						user: null,
						session: null
					},
					error: null
				});
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: {
					user: null,
					session: null
				},
				error: e
			});
			throw e;
		}
	}
	async _getSessionFromURL(e, t) {
		try {
			if (!F()) throw new Gn("No browser detected.");
			if (e.error || e.error_description || e.error_code) throw new Gn(e.error_description || "Error in URL with unspecified error_description", {
				error: e.error || "unspecified_error",
				code: e.error_code || "unspecified_code"
			});
			switch (t) {
				case "implicit":
					if (this.flowType === "pkce") throw new qn("Not a valid PKCE flow url.");
					break;
				case "pkce": if (this.flowType === "implicit") throw new Gn("Not a valid implicit grant flow url.");
			}
			if (t === "pkce") {
				if (this._debug("#_initialize()", "begin", "is PKCE flow", !0), !e.code) throw new qn("No code detected.");
				let { data: t, error: n } = await this._exchangeCodeForSession(e.code, { flowId: e[Rn] });
				if (n) throw n;
				let r = new URL(window.location.href);
				return r.searchParams.delete("code"), r.searchParams.delete(Rn), window.history.replaceState(window.history.state, "", r.toString()), {
					data: {
						session: t.session,
						redirectType: t.redirectType ?? null
					},
					error: null
				};
			}
			let { provider_token: n, provider_refresh_token: r, access_token: i, refresh_token: a, expires_in: o, expires_at: s, token_type: c } = e;
			if (!i || !o || !a || !c) throw new Gn("No session defined in URL");
			let l = Math.round(Date.now() / 1e3), u = parseInt(o), d = l + u;
			s && (d = parseInt(s));
			let f = d - l;
			f * 1e3 <= 3e4 && console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${f}s, should have been closer to ${u}s`);
			let p = d - u;
			l - p >= 120 ? console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale", p, d, l) : l - p < 0 && console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew", p, d, l);
			let { data: m, error: h } = await this._getUser(i);
			if (h) throw h;
			let g = {
				provider_token: n,
				provider_refresh_token: r,
				access_token: i,
				expires_in: u,
				expires_at: d,
				refresh_token: a,
				token_type: c,
				user: m.user
			};
			return window.location.hash = "", this._debug("#_getSessionFromURL()", "clearing window.location.hash"), this._returnResult({
				data: {
					session: g,
					redirectType: e.type
				},
				error: null
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: {
					session: null,
					redirectType: null
				},
				error: e
			});
			throw e;
		}
	}
	_isImplicitGrantCallback(e) {
		return typeof this.detectSessionInUrl == "function" ? this.detectSessionInUrl(new URL(window.location.href), e) : !!(e.access_token || e.error || e.error_description || e.error_code);
	}
	async _isPKCECallback(e) {
		if (!e.code) return !1;
		let t = kr(e[Rn]);
		return t && await L(this.storage, jr(this.storageKey, t)) ? !0 : !!await L(this.storage, `${this.storageKey}-code-verifier`);
	}
	async signOut(e = { scope: "global" }) {
		return await this.initializePromise, this.lock == null ? await this._signOut(e) : await this._acquireLock(this.lockAcquireTimeout, async () => await this._signOut(e));
	}
	async _signOut({ scope: e = "global" } = {}) {
		return await this._useSession(async (t) => {
			let n = async () => {
				await this._removeSession();
			}, { data: r, error: i } = t;
			if (i && !Hn(i)) return e === "local" && Xn(i) && await n(), this._returnResult({ error: i });
			let a = r.session?.access_token, o = null, s = (e) => {
				if (o) throw o.thrown;
				return e;
			};
			if (e === "local") try {
				await n();
			} catch (e) {
				o = { thrown: e };
			}
			if (a) {
				let { error: t } = await this.admin.signOut(a, e);
				if (t && !(Vn(t) && (t.status === 404 || t.status === 401 || t.status === 403) || Hn(t))) return s(this._returnResult({ error: t }));
			}
			return e === "global" && await n(), s(this._returnResult({ error: null }));
		});
	}
	onAuthStateChange(e) {
		let t = mr(), n = {
			id: t,
			callback: e,
			unsubscribe: () => {
				this._debug("#unsubscribe()", "state change callback with id removed", t), this.stateChangeEmitters.delete(t);
			}
		};
		return this._debug("#onAuthStateChange()", "registered callback with id", t), this.stateChangeEmitters.set(t, n), (async () => {
			await this.initializePromise, this.lock == null ? await this._emitInitialSession(t) : await this._acquireLock(this.lockAcquireTimeout, async () => {
				this._emitInitialSession(t);
			});
		})(), { data: { subscription: n } };
	}
	async _emitInitialSession(e) {
		return await this._useSession(async (t) => {
			try {
				let { data: { session: n }, error: r } = t;
				if (r) throw r;
				await this.stateChangeEmitters.get(e)?.callback("INITIAL_SESSION", n), this._debug("INITIAL_SESSION", "callback id", e, "session", n);
			} catch (t) {
				if (await this.stateChangeEmitters.get(e)?.callback("INITIAL_SESSION", null), this._debug("INITIAL_SESSION", "callback id", e, "error", t), Qn(t)) return;
				Hn(t) || Xn(t) || Vn(t) && (t.code === "refresh_token_not_found" || t.code === "refresh_token_already_used" || t.code === "session_expired") ? console.warn(t) : console.error(t);
			}
		});
	}
	async resetPasswordForEmail(e, t = {}) {
		let n = null, r = null, i = null;
		this.flowType === "pkce" && ([n, r, i] = await this._getCodeChallengeAndMethod(!0));
		try {
			return await B(this.fetch, "POST", `${this.url}/recover`, {
				body: {
					email: e,
					code_challenge: n,
					code_challenge_method: r,
					gotrue_meta_security: { captcha_token: t.captchaToken }
				},
				headers: this.headers,
				redirectTo: this._maybeAppendFlowIdToRedirect(t.redirectTo, i)
			});
		} catch (e) {
			if (await z(this.storage, this.storageKey, i), j(e)) return this._returnResult({
				data: null,
				error: e
			});
			throw e;
		}
	}
	async getUserIdentities() {
		try {
			let { data: e, error: t } = await this.getUser();
			if (t) throw t;
			return this._returnResult({
				data: { identities: e.user.identities ?? [] },
				error: null
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: null,
				error: e
			});
			throw e;
		}
	}
	async linkIdentity(e) {
		return "token" in e ? this.linkIdentityIdToken(e) : this.linkIdentityOAuth(e);
	}
	async linkIdentityOAuth(e) {
		let t = null;
		try {
			let { data: n, error: r } = await this._useSession(async (n) => {
				let { data: r, error: i } = n;
				if (i) throw i;
				let { url: a, flowId: o } = await this._getUrlForProvider(`${this.url}/user/identities/authorize`, e.provider, {
					redirectTo: e.options?.redirectTo,
					scopes: e.options?.scopes,
					queryParams: e.options?.queryParams,
					skipBrowserRedirect: !0
				});
				return t = o, await B(this.fetch, "GET", a, {
					headers: this.headers,
					jwt: r.session?.access_token ?? void 0
				});
			});
			if (r) throw r;
			return F() && !e.options?.skipBrowserRedirect && window.location.assign(n?.url), this._returnResult({
				data: {
					provider: e.provider,
					url: n?.url,
					flowId: t
				},
				error: null
			});
		} catch (n) {
			if (j(n)) return this._returnResult({
				data: {
					provider: e.provider,
					url: null,
					flowId: t
				},
				error: n
			});
			throw n;
		}
	}
	async linkIdentityIdToken(e) {
		return await this._useSession(async (t) => {
			try {
				let { error: n, data: { session: r } } = t;
				if (n) throw n;
				let { options: i, provider: a, token: o, access_token: s, nonce: c } = e, { data: l, error: u } = await B(this.fetch, "POST", `${this.url}/token?grant_type=id_token`, {
					headers: this.headers,
					jwt: r?.access_token ?? void 0,
					body: {
						provider: a,
						id_token: o,
						access_token: s,
						nonce: c,
						link_identity: !0,
						gotrue_meta_security: { captcha_token: i?.captchaToken }
					},
					xform: V
				});
				return u ? this._returnResult({
					data: {
						user: null,
						session: null
					},
					error: u
				}) : !l || !l.session || !l.user ? this._returnResult({
					data: {
						user: null,
						session: null
					},
					error: new Un()
				}) : (l.session && (await this._saveSession(l.session), await this._notifyAllSubscribers("USER_UPDATED", l.session)), this._returnResult({
					data: l,
					error: u
				}));
			} catch (e) {
				if (await z(this.storage, this.storageKey, null), j(e)) return this._returnResult({
					data: {
						user: null,
						session: null
					},
					error: e
				});
				throw e;
			}
		});
	}
	async unlinkIdentity(e) {
		try {
			return await this._useSession(async (t) => {
				let { data: n, error: r } = t;
				if (r) throw r;
				return await B(this.fetch, "DELETE", `${this.url}/user/identities/${e.identity_id}`, {
					headers: this.headers,
					jwt: n.session?.access_token ?? void 0
				});
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: null,
				error: e
			});
			throw e;
		}
	}
	async _refreshAccessToken(e) {
		let t = "#_refreshAccessToken()";
		this._debug(t, "begin");
		try {
			let n = Date.now();
			return await Cr(async (n) => (n > 0 && await Sr(200 * 2 ** (n - 1)), this._debug(t, "refreshing attempt", n), await B(this.fetch, "POST", `${this.url}/token?grant_type=refresh_token`, {
				body: { refresh_token: e },
				headers: this.headers,
				xform: V
			})), (e, t) => {
				let r = 200 * 2 ** e;
				return t && Xn(t) && Date.now() + r - n < 3e4;
			});
		} catch (e) {
			if (this._debug(t, "error", e), j(e)) return this._returnResult({
				data: {
					session: null,
					user: null
				},
				error: e
			});
			throw e;
		} finally {
			this._debug(t, "end");
		}
	}
	_isValidSession(e) {
		return typeof e == "object" && !!e && "access_token" in e && "refresh_token" in e && "expires_at" in e;
	}
	async _handleProviderSignIn(e, t) {
		let { url: n, flowId: r } = await this._getUrlForProvider(`${this.url}/authorize`, e, {
			redirectTo: t.redirectTo,
			scopes: t.scopes,
			queryParams: t.queryParams
		});
		return this._debug("#_handleProviderSignIn()", "provider", e, "options", t, "url", n), F() && !t.skipBrowserRedirect && window.location.assign(n), {
			data: {
				provider: e,
				url: n,
				flowId: r
			},
			error: null
		};
	}
	async _recoverAndRefresh() {
		let e = "#_recoverAndRefresh()";
		this._debug(e, "begin");
		try {
			let t = await L(this.storage, this.storageKey);
			if (t && this.userStorage) {
				let e = await L(this.userStorage, this.storageKey + "-user");
				!this.storage.isServer && Object.is(this.storage, this.userStorage) && !e && (e = { user: t.user }, await I(this.userStorage, this.storageKey + "-user", e)), t.user = e?.user ?? Kr();
			} else if (t && !t.user && !t.user) {
				let e = await L(this.storage, this.storageKey + "-user");
				e && e?.user ? (t.user = e.user, await R(this.storage, this.storageKey + "-user"), await I(this.storage, this.storageKey, t)) : t.user = Kr();
			}
			if (this._debug(e, "session from storage", t), !this._isValidSession(t)) {
				this._debug(e, "session is not valid"), t !== null && await this._removeSession();
				return;
			}
			let n = (t.expires_at ?? 1e400) * 1e3 - Date.now() < An;
			if (this._debug(e, `session has${n ? "" : " not"} expired with margin of ${An}s`), n) {
				if (this.autoRefreshToken && t.refresh_token) {
					let { error: n } = await this._callRefreshToken(t.refresh_token);
					n && (Qn(n) ? this._debug(e, "refresh discarded by commit guard", n) : this._debug(e, "refresh failed", n));
				}
			} else if (t.user && t.user.__isUserNotAvailableProxy === !0) try {
				let { data: n, error: r } = await this._getUser(t.access_token);
				!r && n?.user ? (t.user = n.user, await this._saveSession(t), await this._notifyAllSubscribers("SIGNED_IN", t)) : this._debug(e, "could not get user data, skipping SIGNED_IN notification");
			} catch (t) {
				console.error("Error getting user data:", t), this._debug(e, "error getting user data, skipping SIGNED_IN notification", t);
			}
			else await this._notifyAllSubscribers("SIGNED_IN", t);
		} catch (t) {
			this._debug(e, "error", t), Xn(t) ? console.warn(t) : console.error(t);
			return;
		} finally {
			this._debug(e, "end");
		}
	}
	async _callRefreshToken(e) {
		var t, n;
		if (!e) throw new P();
		if (this.refreshingDeferred) return this.refreshingDeferred.promise;
		if (this.lastRefreshFailure && this.lastRefreshFailure.refreshToken === e && Date.now() < this.lastRefreshFailure.expiresAt) return this._debug("#_callRefreshToken()", "returning cached failure (cooldown active)"), this.lastRefreshFailure.result;
		let r = "#_callRefreshToken()";
		this._debug(r, "begin");
		try {
			this.refreshingDeferred = new br(), this.refreshingDeferred.promise.then(void 0, () => {});
			let t = await L(this.storage, this.storageKey), { data: n, error: i } = await this._refreshAccessToken(e);
			if (i) throw i;
			if (!n.session) throw new P();
			let a = await L(this.storage, this.storageKey);
			if (t !== null && (a === null || a.refresh_token !== t.refresh_token)) {
				this._debug(r, "commit guard: storage changed since refresh started, discarding rotated tokens", {
					startedWith: "present",
					nowHolds: a ? "replaced" : "cleared"
				});
				let e = {
					data: null,
					error: new Zn()
				};
				return this.refreshingDeferred.resolve(e), e;
			}
			let o = this._sessionRemovalEpoch;
			if (await this._saveSession(n.session), this._sessionRemovalEpoch !== o) {
				this._debug(r, "commit guard (post-save): _removeSession ran during _saveSession, undoing write"), await R(this.storage, this.storageKey), this.userStorage && await R(this.userStorage, this.storageKey + "-user");
				let e = {
					data: null,
					error: new Zn()
				};
				return this.refreshingDeferred.resolve(e), e;
			}
			await this._notifyAllSubscribers("TOKEN_REFRESHED", n.session);
			let s = {
				data: n.session,
				error: null
			};
			return this.lastRefreshFailure = null, this.refreshingDeferred.resolve(s), s;
		} catch (i) {
			if (this._debug(r, "error", i), j(i)) {
				let n = {
					data: null,
					error: i
				};
				if (!Xn(i)) {
					let e = await L(this.storage, this.storageKey);
					e?.expires_at && e.expires_at * 1e3 > Date.now() ? this._debug(r, "proactive refresh failed, access token still valid — preserving session") : await this._removeSession();
				}
				return this.lastRefreshFailure = {
					refreshToken: e,
					result: n,
					expiresAt: Date.now() + jn
				}, (t = this.refreshingDeferred) == null || t.resolve(n), n;
			}
			throw (n = this.refreshingDeferred) == null || n.reject(i), i;
		} finally {
			this.refreshingDeferred = null, this._debug(r, "end");
		}
	}
	async _notifyAllSubscribers(e, t, n = !0) {
		if (this._pendingInitNotifications !== null && n) {
			this._pendingInitNotifications.push({
				event: e,
				session: t,
				broadcast: n
			});
			return;
		}
		let r = `#_notifyAllSubscribers(${e})`;
		this._debug(r, "begin", t, `broadcast = ${n}`);
		try {
			this.broadcastChannel && n && this.broadcastChannel.postMessage({
				event: e,
				session: t
			});
			let r = [], i = Array.from(this.stateChangeEmitters.values()).map(async (n) => {
				try {
					await n.callback(e, t);
				} catch (e) {
					r.push(e);
				}
			});
			if (await Promise.all(i), r.length > 0) {
				for (let e = 0; e < r.length; e += 1) console.error(r[e]);
				throw r[0];
			}
		} finally {
			this._debug(r, "end");
		}
	}
	async _saveSession(e) {
		this._debug("#_saveSession()", e), this.suppressGetSessionWarning = !0;
		let t = Object.assign({}, e), n = t.user && t.user.__isUserNotAvailableProxy === !0;
		if (this.userStorage) {
			!n && t.user && await I(this.userStorage, this.storageKey + "-user", { user: t.user });
			let e = Object.assign({}, t);
			delete e.user;
			let r = Jr(e);
			await I(this.storage, this.storageKey, r);
		} else {
			let e = Jr(t);
			await I(this.storage, this.storageKey, e);
		}
	}
	async _removeSession() {
		this._sessionRemovalEpoch += 1, this._debug("#_removeSession()"), this.lastRefreshFailure = null, this.suppressGetSessionWarning = !1, await R(this.storage, this.storageKey), await Ir(this.storage, this.storageKey), await R(this.storage, this.storageKey + "-user"), this.userStorage && await R(this.userStorage, this.storageKey + "-user"), await this._notifyAllSubscribers("SIGNED_OUT", null);
	}
	_removeVisibilityChangedCallback() {
		this._debug("#_removeVisibilityChangedCallback()");
		let e = this.visibilityChangedCallback;
		this.visibilityChangedCallback = null;
		try {
			e && F() && window != null && window.removeEventListener && window.removeEventListener("visibilitychange", e);
		} catch (e) {
			console.error("removing visibilitychange callback failed", e);
		}
	}
	async _startAutoRefresh() {
		await this._stopAutoRefresh(), this._debug("#_startAutoRefresh()");
		let e = setInterval(() => this._autoRefreshTokenTick(), kn);
		this.autoRefreshTicker = e, e && typeof e == "object" && typeof e.unref == "function" ? e.unref() : typeof Deno < "u" && typeof Deno.unrefTimer == "function" && Deno.unrefTimer(e);
		let t = setTimeout(async () => {
			await this.initializePromise, await this._autoRefreshTokenTick();
		}, 0);
		this.autoRefreshTickTimeout = t, t && typeof t == "object" && typeof t.unref == "function" ? t.unref() : typeof Deno < "u" && typeof Deno.unrefTimer == "function" && Deno.unrefTimer(t);
	}
	async _stopAutoRefresh() {
		this._debug("#_stopAutoRefresh()");
		let e = this.autoRefreshTicker;
		this.autoRefreshTicker = null, e && clearInterval(e);
		let t = this.autoRefreshTickTimeout;
		this.autoRefreshTickTimeout = null, t && clearTimeout(t);
	}
	async startAutoRefresh() {
		this._removeVisibilityChangedCallback(), await this._startAutoRefresh();
	}
	async stopAutoRefresh() {
		this._removeVisibilityChangedCallback(), await this._stopAutoRefresh();
	}
	async dispose() {
		var e;
		this._removeVisibilityChangedCallback(), await this._stopAutoRefresh(), (e = this.broadcastChannel) == null || e.close(), this.broadcastChannel = null, this.stateChangeEmitters.clear();
	}
	async _autoRefreshTokenTick() {
		if (this._debug("#_autoRefreshTokenTick()", "begin"), this.lock != null) try {
			await this._acquireLock(0, async () => {
				try {
					let e = Date.now();
					try {
						return await this._useSession(async (t) => {
							let { data: { session: n } } = t;
							if (!n || !n.refresh_token || !n.expires_at) {
								this._debug("#_autoRefreshTokenTick()", "no session");
								return;
							}
							let r = Math.floor((n.expires_at * 1e3 - e) / kn);
							this._debug("#_autoRefreshTokenTick()", `access token expires in ${r} ticks, a tick lasts ${kn}ms, refresh threshold is 3 ticks`), r <= 3 && await this._callRefreshToken(n.refresh_token);
						});
					} catch (e) {
						console.error("Auto refresh tick failed with error. This is likely a transient error.", e);
					}
				} finally {
					this._debug("#_autoRefreshTokenTick()", "end");
				}
			});
		} catch (e) {
			if (e instanceof li) this._debug("auto refresh token tick lock not available");
			else throw e;
		}
		else if (this.refreshingDeferred !== null) this._debug("#_autoRefreshTokenTick()", "refresh already in flight, skipping");
		else try {
			let e = Date.now();
			try {
				await this._useSession(async (t) => {
					let { data: { session: n } } = t;
					if (!n || !n.refresh_token || !n.expires_at) {
						this._debug("#_autoRefreshTokenTick()", "no session");
						return;
					}
					let r = Math.floor((n.expires_at * 1e3 - e) / kn);
					this._debug("#_autoRefreshTokenTick()", `access token expires in ${r} ticks, a tick lasts ${kn}ms, refresh threshold is 3 ticks`), r <= 3 && await this._callRefreshToken(n.refresh_token);
				});
			} catch (e) {
				console.error("Auto refresh tick failed with error. This is likely a transient error.", e);
			}
		} finally {
			this._debug("#_autoRefreshTokenTick()", "end");
		}
	}
	async _handleVisibilityChange() {
		if (this._debug("#_handleVisibilityChange()"), !F() || !(window != null && window.addEventListener)) return this.autoRefreshToken && this.startAutoRefresh(), !1;
		try {
			this.visibilityChangedCallback = async () => {
				try {
					await this._onVisibilityChanged(!1);
				} catch (e) {
					this._debug("#visibilityChangedCallback", "error", e);
				}
			}, window == null || window.addEventListener("visibilitychange", this.visibilityChangedCallback), await this._onVisibilityChanged(!0);
		} catch (e) {
			console.error("_handleVisibilityChange", e);
		}
	}
	async _onVisibilityChanged(e) {
		let t = `#_onVisibilityChanged(${e})`;
		if (this._debug(t, "visibilityState", document.visibilityState), document.visibilityState === "visible") {
			if (this.autoRefreshToken && this._startAutoRefresh(), !e) {
				if (await this.initializePromise, this.lock != null) await this._acquireLock(this.lockAcquireTimeout, async () => {
					document.visibilityState === "visible" ? await this._recoverAndRefresh() : this._debug(t, "acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting");
				});
				else {
					if (document.visibilityState !== "visible") {
						this._debug(t, "visibilityState is no longer visible, skipping recovery");
						return;
					}
					await this._recoverAndRefresh();
				}
			}
		} else document.visibilityState === "hidden" && this.autoRefreshToken && this._stopAutoRefresh();
	}
	async _getUrlForProvider(e, t, n) {
		let r = n?.redirectTo, i = null, a = null, o = null;
		this.flowType === "pkce" && ([i, a, o] = await this._getCodeChallengeAndMethod(), r = this._maybeAppendFlowIdToRedirect(r, o));
		let s = [`provider=${encodeURIComponent(t)}`];
		if (r && s.push(`redirect_to=${encodeURIComponent(r)}`), n?.scopes && s.push(`scopes=${encodeURIComponent(n.scopes)}`), i != null && a != null) {
			let e = new URLSearchParams({
				code_challenge: `${encodeURIComponent(i)}`,
				code_challenge_method: `${encodeURIComponent(a)}`
			});
			s.push(e.toString());
		}
		if (n?.queryParams) {
			let e = new URLSearchParams(n.queryParams);
			s.push(e.toString());
		}
		return n?.skipBrowserRedirect && s.push(`skip_http_redirect=${n.skipBrowserRedirect}`), {
			url: `${e}?${s.join("&")}`,
			flowId: o
		};
	}
	_maybeAppendFlowIdToRedirect(e, t) {
		return !e || !t || !this.experimental.appendPkceFlowIdToRedirects ? e ?? void 0 : Lr(e, t);
	}
	async _getCodeChallengeAndMethod(e = !1) {
		return Rr(this.storage, this.storageKey, e, (e) => this._debug("#_getCodeChallengeAndMethod()", "evicted oldest pending PKCE verifier slot", e));
	}
	async _unenroll(e) {
		try {
			return await this._useSession(async (t) => {
				let { data: n, error: r } = t;
				return r ? this._returnResult({
					data: null,
					error: r
				}) : await B(this.fetch, "DELETE", `${this.url}/factors/${e.factorId}`, {
					headers: this.headers,
					jwt: n?.session?.access_token
				});
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: null,
				error: e
			});
			throw e;
		}
	}
	async _enroll(e) {
		try {
			return await this._useSession(async (t) => {
				let { data: n, error: r } = t;
				if (r) return this._returnResult({
					data: null,
					error: r
				});
				let i = Object.assign({
					friendly_name: e.friendlyName,
					factor_type: e.factorType
				}, e.factorType === "phone" ? { phone: e.phone } : e.factorType === "totp" ? { issuer: e.issuer } : {}), { data: a, error: o } = await B(this.fetch, "POST", `${this.url}/factors`, {
					body: i,
					headers: this.headers,
					jwt: n?.session?.access_token
				});
				return o ? this._returnResult({
					data: null,
					error: o
				}) : (e.factorType === "totp" && a.type === "totp" && a?.totp?.qr_code && (a.totp.qr_code = `data:image/svg+xml;utf-8,${a.totp.qr_code}`), this._returnResult({
					data: a,
					error: null
				}));
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: null,
				error: e
			});
			throw e;
		}
	}
	async _verify(e) {
		let t = async () => {
			try {
				return await this._useSession(async (t) => {
					let { data: n, error: r } = t;
					if (r) return this._returnResult({
						data: null,
						error: r
					});
					let i = Object.assign({ challenge_id: e.challengeId }, "webauthn" in e ? { webauthn: Object.assign(Object.assign({}, e.webauthn), { credential_response: e.webauthn.type === "create" ? xi(e.webauthn.credential_response) : Si(e.webauthn.credential_response) }) } : { code: e.code }), { data: a, error: o } = await B(this.fetch, "POST", `${this.url}/factors/${e.factorId}/verify`, {
						body: i,
						headers: this.headers,
						jwt: n?.session?.access_token
					});
					return o ? this._returnResult({
						data: null,
						error: o
					}) : (await this._saveSession(Object.assign({ expires_at: Math.round(Date.now() / 1e3) + a.expires_in }, a)), await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED", a), this._returnResult({
						data: a,
						error: o
					}));
				});
			} catch (e) {
				if (j(e)) return this._returnResult({
					data: null,
					error: e
				});
				throw e;
			}
		};
		return this.lock == null ? t() : this._acquireLock(this.lockAcquireTimeout, t);
	}
	async _challenge(e) {
		let t = async () => {
			try {
				return await this._useSession(async (t) => {
					let { data: n, error: r } = t;
					if (r) return this._returnResult({
						data: null,
						error: r
					});
					let i = await B(this.fetch, "POST", `${this.url}/factors/${e.factorId}/challenge`, {
						body: e,
						headers: this.headers,
						jwt: n?.session?.access_token
					});
					if (i.error) return i;
					let { data: a } = i;
					if (a.type !== "webauthn") return {
						data: a,
						error: null
					};
					switch (a.webauthn.type) {
						case "create": return {
							data: Object.assign(Object.assign({}, a), { webauthn: Object.assign(Object.assign({}, a.webauthn), { credential_options: Object.assign(Object.assign({}, a.webauthn.credential_options), { publicKey: yi(a.webauthn.credential_options.publicKey) }) }) }),
							error: null
						};
						case "request": return {
							data: Object.assign(Object.assign({}, a), { webauthn: Object.assign(Object.assign({}, a.webauthn), { credential_options: Object.assign(Object.assign({}, a.webauthn.credential_options), { publicKey: bi(a.webauthn.credential_options.publicKey) }) }) }),
							error: null
						};
					}
				});
			} catch (e) {
				if (j(e)) return this._returnResult({
					data: null,
					error: e
				});
				throw e;
			}
		};
		return this.lock == null ? t() : this._acquireLock(this.lockAcquireTimeout, t);
	}
	async _challengeAndVerify(e) {
		let { data: t, error: n } = await this._challenge({ factorId: e.factorId });
		return n ? this._returnResult({
			data: null,
			error: n
		}) : await this._verify({
			factorId: e.factorId,
			challengeId: t.id,
			code: e.code
		});
	}
	async _listFactors() {
		let { data: { user: e }, error: t } = await this.getUser();
		if (t) return {
			data: null,
			error: t
		};
		let n = {
			all: [],
			phone: [],
			totp: [],
			webauthn: [],
			recovery_code: []
		};
		for (let t of e?.factors ?? []) n.all.push(t), t.status === "verified" && t.factor_type in n && Array.isArray(n[t.factor_type]) && n[t.factor_type].push(t);
		return {
			data: n,
			error: null
		};
	}
	async _getAuthenticatorAssuranceLevel(e) {
		if (e) try {
			let { payload: t } = xr(e), n = null;
			t.aal && (n = t.aal);
			let r = n, { data: { user: i }, error: a } = await this.getUser(e);
			if (a) return this._returnResult({
				data: null,
				error: a
			});
			((i?.factors)?.filter((e) => e.status === "verified") ?? []).length > 0 && (r = "aal2");
			let o = t.amr || [];
			return {
				data: {
					currentLevel: n,
					nextLevel: r,
					currentAuthenticationMethods: o
				},
				error: null
			};
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: null,
				error: e
			});
			throw e;
		}
		let { data: { session: t }, error: n } = await this.getSession();
		if (n) return this._returnResult({
			data: null,
			error: n
		});
		if (!t) return {
			data: {
				currentLevel: null,
				nextLevel: null,
				currentAuthenticationMethods: []
			},
			error: null
		};
		let { payload: r } = xr(t.access_token), i = null;
		r.aal && (i = r.aal);
		let a = i;
		(t.user.factors?.filter((e) => e.status === "verified") ?? []).length > 0 && (a = "aal2");
		let o = r.amr || [];
		return {
			data: {
				currentLevel: i,
				nextLevel: a,
				currentAuthenticationMethods: o
			},
			error: null
		};
	}
	async _getRecoveryCodesStatus() {
		Gr(this.experimental);
		try {
			return await this._useSession(async (e) => {
				let { data: t, error: n } = e;
				if (n) return this._returnResult({
					data: null,
					error: n
				});
				let { data: r, error: i } = await B(this.fetch, "GET", `${this.url}/factors/recovery-codes`, {
					headers: this.headers,
					jwt: t?.session?.access_token
				});
				return i ? this._returnResult({
					data: null,
					error: i
				}) : this._returnResult({
					data: r,
					error: null
				});
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: null,
				error: e
			});
			throw e;
		}
	}
	async _generateRecoveryCodes(e) {
		Gr(this.experimental);
		try {
			return await this._useSession(async (t) => {
				let { data: n, error: r } = t;
				if (r) return this._returnResult({
					data: null,
					error: r
				});
				let { data: i, error: a } = await B(this.fetch, "POST", `${this.url}/factors/recovery-codes`, {
					body: e?.friendlyName ? { friendly_name: e.friendlyName } : void 0,
					headers: this.headers,
					jwt: n?.session?.access_token
				});
				return a ? this._returnResult({
					data: null,
					error: a
				}) : this._returnResult({
					data: i,
					error: null
				});
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: null,
				error: e
			});
			throw e;
		}
	}
	async _verifyRecoveryCode(e) {
		Gr(this.experimental);
		let t = async () => {
			try {
				return await this._useSession(async (t) => {
					let { data: n, error: r } = t;
					if (r) return this._returnResult({
						data: null,
						error: r
					});
					let { data: i, error: a } = await B(this.fetch, "POST", `${this.url}/factors/recovery-codes/verify`, {
						body: { code: e.code },
						headers: this.headers,
						jwt: n?.session?.access_token
					});
					if (a) return this._returnResult({
						data: null,
						error: a
					});
					let o = Object.assign({ expires_at: pr(i.expires_in) }, i);
					return await this._saveSession(o), await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED", o), this._returnResult({
						data: i,
						error: null
					});
				});
			} catch (e) {
				if (j(e)) return this._returnResult({
					data: null,
					error: e
				});
				throw e;
			}
		};
		return this.lock == null ? t() : this._acquireLock(this.lockAcquireTimeout, t);
	}
	async _regenerateRecoveryCodes() {
		Gr(this.experimental);
		try {
			return await this._useSession(async (e) => {
				let { data: t, error: n } = e;
				if (n) return this._returnResult({
					data: null,
					error: n
				});
				let { data: r, error: i } = await B(this.fetch, "POST", `${this.url}/factors/recovery-codes/regenerate`, {
					headers: this.headers,
					jwt: t?.session?.access_token
				});
				return i ? this._returnResult({
					data: null,
					error: i
				}) : this._returnResult({
					data: r,
					error: null
				});
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: null,
				error: e
			});
			throw e;
		}
	}
	async _unenrollRecoveryCodes() {
		Gr(this.experimental);
		try {
			return await this._useSession(async (e) => {
				let { data: t, error: n } = e;
				if (n) return this._returnResult({
					data: null,
					error: n
				});
				let { data: r, error: i } = await B(this.fetch, "DELETE", `${this.url}/factors/recovery-codes`, {
					headers: this.headers,
					jwt: t?.session?.access_token
				});
				return i ? this._returnResult({
					data: null,
					error: i
				}) : this._returnResult({
					data: r,
					error: null
				});
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: null,
				error: e
			});
			throw e;
		}
	}
	async _getAuthorizationDetails(e) {
		try {
			return await this._useSession(async (t) => {
				let { data: { session: n }, error: r } = t;
				return r ? this._returnResult({
					data: null,
					error: r
				}) : n ? await B(this.fetch, "GET", `${this.url}/oauth/authorizations/${e}`, {
					headers: this.headers,
					jwt: n.access_token,
					xform: (e) => ({
						data: e,
						error: null
					})
				}) : this._returnResult({
					data: null,
					error: new P()
				});
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: null,
				error: e
			});
			throw e;
		}
	}
	async _approveAuthorization(e, t) {
		try {
			return await this._useSession(async (n) => {
				let { data: { session: r }, error: i } = n;
				if (i) return this._returnResult({
					data: null,
					error: i
				});
				if (!r) return this._returnResult({
					data: null,
					error: new P()
				});
				let a = await B(this.fetch, "POST", `${this.url}/oauth/authorizations/${e}/consent`, {
					headers: this.headers,
					jwt: r.access_token,
					body: { action: "approve" },
					xform: (e) => ({
						data: e,
						error: null
					})
				});
				return a.data && a.data.redirect_url && F() && !t?.skipBrowserRedirect && window.location.assign(a.data.redirect_url), a;
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: null,
				error: e
			});
			throw e;
		}
	}
	async _denyAuthorization(e, t) {
		try {
			return await this._useSession(async (n) => {
				let { data: { session: r }, error: i } = n;
				if (i) return this._returnResult({
					data: null,
					error: i
				});
				if (!r) return this._returnResult({
					data: null,
					error: new P()
				});
				let a = await B(this.fetch, "POST", `${this.url}/oauth/authorizations/${e}/consent`, {
					headers: this.headers,
					jwt: r.access_token,
					body: { action: "deny" },
					xform: (e) => ({
						data: e,
						error: null
					})
				});
				return a.data && a.data.redirect_url && F() && !t?.skipBrowserRedirect && window.location.assign(a.data.redirect_url), a;
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: null,
				error: e
			});
			throw e;
		}
	}
	async _listOAuthGrants() {
		try {
			return await this._useSession(async (e) => {
				let { data: { session: t }, error: n } = e;
				return n ? this._returnResult({
					data: null,
					error: n
				}) : t ? await B(this.fetch, "GET", `${this.url}/user/oauth/grants`, {
					headers: this.headers,
					jwt: t.access_token,
					xform: (e) => ({
						data: e,
						error: null
					})
				}) : this._returnResult({
					data: null,
					error: new P()
				});
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: null,
				error: e
			});
			throw e;
		}
	}
	async _revokeOAuthGrant(e) {
		try {
			return await this._useSession(async (t) => {
				let { data: { session: n }, error: r } = t;
				return r ? this._returnResult({
					data: null,
					error: r
				}) : n ? (await B(this.fetch, "DELETE", `${this.url}/user/oauth/grants`, {
					headers: this.headers,
					jwt: n.access_token,
					query: { client_id: e.clientId },
					noResolveJson: !0
				}), {
					data: {},
					error: null
				}) : this._returnResult({
					data: null,
					error: new P()
				});
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: null,
				error: e
			});
			throw e;
		}
	}
	async fetchJwk(e, t = { keys: [] }) {
		let n = t.keys.find((t) => t.kid === e);
		if (n) return n;
		let r = Date.now();
		if (n = this.jwks.keys.find((t) => t.kid === e), n && this.jwks_cached_at + 6e5 > r) return n;
		let { data: i, error: a } = await B(this.fetch, "GET", `${this.url}/.well-known/jwks.json`, { headers: this.headers });
		if (a) throw a;
		return !i.keys || i.keys.length === 0 || (this.jwks = i, this.jwks_cached_at = r, n = i.keys.find((t) => t.kid === e), !n) ? null : n;
	}
	async getClaims(e, t = {}) {
		try {
			let n = e;
			if (!n) {
				let { data: e, error: t } = await this.getSession();
				if (t || !e.session) return this._returnResult({
					data: null,
					error: t
				});
				n = e.session.access_token;
			}
			let { header: r, payload: i, signature: a, raw: { header: o, payload: s } } = xr(n);
			if (!t?.allowExpired) try {
				Vr(i.exp);
			} catch (e) {
				throw new er(e instanceof Error ? e.message : "JWT validation failed");
			}
			let c = !r.alg || r.alg.startsWith("HS") || !r.kid || !("crypto" in globalThis && "subtle" in globalThis.crypto) ? null : await this.fetchJwk(r.kid, t?.keys ? { keys: t.keys } : t?.jwks);
			if (!c) {
				let { error: e } = await this.getUser(n);
				if (e) throw e;
				return {
					data: {
						claims: i,
						header: r,
						signature: a
					},
					error: null
				};
			}
			let l = Hr(r.alg), u = await crypto.subtle.importKey("jwk", c, l, !0, ["verify"]);
			if (!await crypto.subtle.verify(l, u, a, dr(`${o}.${s}`))) throw new er("Invalid JWT signature");
			return {
				data: {
					claims: i,
					header: r,
					signature: a
				},
				error: null
			};
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: null,
				error: e
			});
			throw e;
		}
	}
	async signInWithPasskey(e) {
		try {
			if (!wi()) return this._returnResult({
				data: null,
				error: new M("Browser does not support WebAuthn", null)
			});
			let { data: t, error: n } = await this._startPasskeyAuthentication({ options: { captchaToken: e?.options?.captchaToken } });
			if (n || !t) return this._returnResult({
				data: null,
				error: n
			});
			let { data: r, error: i } = await Ei({
				publicKey: bi(t.options),
				signal: e?.options?.signal ?? vi.createNewAbortSignal(),
				mediation: e?.options?.mediation
			});
			if (i || !r) return this._returnResult({
				data: null,
				error: i ?? new M("WebAuthn ceremony failed", null)
			});
			let a = Si(r);
			return this._verifyPasskeyAuthentication({
				challengeId: t.challenge_id,
				credential: a
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: null,
				error: e
			});
			throw e;
		}
	}
	async registerPasskey(e) {
		try {
			if (!wi()) return this._returnResult({
				data: null,
				error: new M("Browser does not support WebAuthn", null)
			});
			let { data: t, error: n } = await this._startPasskeyRegistration();
			if (n || !t) return this._returnResult({
				data: null,
				error: n
			});
			let { data: r, error: i } = await Ti({
				publicKey: yi(t.options),
				signal: e?.options?.signal ?? vi.createNewAbortSignal()
			});
			if (i || !r) return this._returnResult({
				data: null,
				error: i ?? new M("WebAuthn ceremony failed", null)
			});
			let a = xi(r);
			return this._verifyPasskeyRegistration({
				challengeId: t.challenge_id,
				credential: a
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: null,
				error: e
			});
			throw e;
		}
	}
	async _startPasskeyRegistration() {
		try {
			return await this._useSession(async (e) => {
				let { data: { session: t }, error: n } = e;
				if (n) return this._returnResult({
					data: null,
					error: n
				});
				if (!t) return this._returnResult({
					data: null,
					error: new P()
				});
				let { data: r, error: i } = await B(this.fetch, "POST", `${this.url}/passkeys/registration/options`, {
					headers: this.headers,
					jwt: t.access_token,
					body: {}
				});
				return i ? this._returnResult({
					data: null,
					error: i
				}) : this._returnResult({
					data: r,
					error: null
				});
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: null,
				error: e
			});
			throw e;
		}
	}
	async _verifyPasskeyRegistration(e) {
		try {
			return await this._useSession(async (t) => {
				let { data: { session: n }, error: r } = t;
				if (r) return this._returnResult({
					data: null,
					error: r
				});
				if (!n) return this._returnResult({
					data: null,
					error: new P()
				});
				let { data: i, error: a } = await B(this.fetch, "POST", `${this.url}/passkeys/registration/verify`, {
					headers: this.headers,
					jwt: n.access_token,
					body: {
						challenge_id: e.challengeId,
						credential: e.credential
					}
				});
				return a ? this._returnResult({
					data: null,
					error: a
				}) : this._returnResult({
					data: i,
					error: null
				});
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: null,
				error: e
			});
			throw e;
		}
	}
	async _startPasskeyAuthentication(e) {
		try {
			let { data: t, error: n } = await B(this.fetch, "POST", `${this.url}/passkeys/authentication/options`, {
				headers: this.headers,
				body: { gotrue_meta_security: { captcha_token: e?.options?.captchaToken } }
			});
			return n ? this._returnResult({
				data: null,
				error: n
			}) : this._returnResult({
				data: t,
				error: null
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: null,
				error: e
			});
			throw e;
		}
	}
	async _verifyPasskeyAuthentication(e) {
		try {
			let { data: t, error: n } = await B(this.fetch, "POST", `${this.url}/passkeys/authentication/verify`, {
				headers: this.headers,
				body: {
					challenge_id: e.challengeId,
					credential: e.credential
				},
				xform: V
			});
			return n ? this._returnResult({
				data: null,
				error: n
			}) : (t.session && (await this._saveSession(t.session), await this._notifyAllSubscribers("SIGNED_IN", t.session)), this._returnResult({
				data: t,
				error: null
			}));
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: null,
				error: e
			});
			throw e;
		}
	}
	async _listPasskeys() {
		try {
			return await this._useSession(async (e) => {
				let { data: { session: t }, error: n } = e;
				if (n) return this._returnResult({
					data: null,
					error: n
				});
				if (!t) return this._returnResult({
					data: null,
					error: new P()
				});
				let { data: r, error: i } = await B(this.fetch, "GET", `${this.url}/passkeys`, {
					headers: this.headers,
					jwt: t.access_token,
					xform: (e) => ({
						data: e,
						error: null
					})
				});
				return i ? this._returnResult({
					data: null,
					error: i
				}) : this._returnResult({
					data: r,
					error: null
				});
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: null,
				error: e
			});
			throw e;
		}
	}
	async _updatePasskey(e) {
		try {
			return await this._useSession(async (t) => {
				let { data: { session: n }, error: r } = t;
				if (r) return this._returnResult({
					data: null,
					error: r
				});
				if (!n) return this._returnResult({
					data: null,
					error: new P()
				});
				let { data: i, error: a } = await B(this.fetch, "PATCH", `${this.url}/passkeys/${e.passkeyId}`, {
					headers: this.headers,
					jwt: n.access_token,
					body: { friendly_name: e.friendlyName }
				});
				return a ? this._returnResult({
					data: null,
					error: a
				}) : this._returnResult({
					data: i,
					error: null
				});
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: null,
				error: e
			});
			throw e;
		}
	}
	async _deletePasskey(e) {
		try {
			return await this._useSession(async (t) => {
				let { data: { session: n }, error: r } = t;
				if (r) return this._returnResult({
					data: null,
					error: r
				});
				if (!n) return this._returnResult({
					data: null,
					error: new P()
				});
				let { error: i } = await B(this.fetch, "DELETE", `${this.url}/passkeys/${e.passkeyId}`, {
					headers: this.headers,
					jwt: n.access_token,
					noResolveJson: !0
				});
				return i ? this._returnResult({
					data: null,
					error: i
				}) : this._returnResult({
					data: null,
					error: null
				});
			});
		} catch (e) {
			if (j(e)) return this._returnResult({
				data: null,
				error: e
			});
			throw e;
		}
	}
};
Ii.nextInstanceID = {};
// node_modules/@supabase/auth-js/dist/module/AuthClient.js
var Li = Ii, Ri = "2.120.0";
function zi(e) {
	"@babel/helpers - typeof";
	return zi = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, zi(e);
}
function Bi(e, t) {
	if (zi(e) != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (zi(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function Vi(e) {
	var t = Bi(e, "string");
	return zi(t) == "symbol" ? t : t + "";
}
function Hi(e, t, n) {
	return (t = Vi(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Ui(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function U(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Ui(Object(n), !0).forEach(function(t) {
			Hi(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ui(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Wi(e) {
	return typeof e == "string" && e.length > 0 ? e : void 0;
}
function Gi(e) {
	return typeof e.EdgeRuntime == "object" && e.EdgeRuntime !== null ? {
		platform: "edge-runtime",
		platformVersion: Wi(e.SUPABASE_VERSION)
	} : e.Netlify === void 0 ? {} : { platform: "netlify-edge" };
}
function Ki(e) {
	var t;
	let n = e == null || (t = e.match(/\bElectron\/([\w.-]+)/)) == null ? void 0 : t[1];
	return n ? {
		framework: "electron",
		frameworkVersion: n
	} : {};
}
function qi(e = globalThis) {
	let t = Wi(e.navigator?.userAgent);
	if (t === "Cloudflare-Workers") return { platform: "cloudflare-workers" };
	if (e.Deno !== void 0) return U(U({}, Gi(e)), {}, {
		runtime: "deno",
		runtimeVersion: Wi(e.Deno.version?.deno)
	});
	if (e.Bun !== void 0) return {
		runtime: "bun",
		runtimeVersion: Wi(e.Bun.version)
	};
	if (typeof e.EdgeRuntime == "string") return { platform: "vercel-edge-runtime" };
	if (e.navigator?.product === "ReactNative") return { framework: "react-native" };
	if (e.document !== void 0 || e.WorkerGlobalScope !== void 0) return U({ platform: "browser" }, Ki(t));
	let n = Wi(e.process?.versions?.electron);
	return U({
		runtime: "node",
		runtimeVersion: Wi(e.process?.version)?.replace(/^v/, "")
	}, n ? {
		framework: "electron",
		frameworkVersion: n
	} : {});
}
function Ji(e) {
	return [
		["platform", e.platform],
		["platform-version", e.platformVersion],
		["runtime", e.runtime],
		["runtime-version", e.runtimeVersion],
		["framework", e.framework],
		["framework-version", e.frameworkVersion]
	].filter(([, e]) => e).map(([e, t]) => `${e}=${t}`);
}
var Yi = "X-Client-Info", Xi = { headers: { [Yi]: [`supabase-js/${Ri}`, ...Ji(qi())].join("; ") } }, Zi = { schema: "public" }, Qi = {
	autoRefreshToken: !0,
	persistSession: !0,
	detectSessionInUrl: !0,
	flowType: "implicit"
}, $i = {}, ea = {
	enabled: !1,
	respectSamplingDecision: !0
};
function ta(e) {
	if (!e || typeof e != "string") return null;
	let t = e.split("-");
	if (t.length !== 4) return null;
	let [n, r, i, a] = t;
	if (n.length !== 2 || r.length !== 32 || i.length !== 16 || a.length !== 2) return null;
	let o = /^[0-9a-f]+$/i;
	return !o.test(n) || !o.test(r) || !o.test(i) || !o.test(a) || r === "00000000000000000000000000000000" || i === "0000000000000000" ? null : {
		version: n,
		traceId: r,
		parentId: i,
		traceFlags: a,
		isSampled: (parseInt(a, 16) & 1) == 1
	};
}
function na(e, t) {
	if (!e || !t || t.length === 0) return !1;
	let n;
	if (e instanceof URL) n = e;
	else try {
		n = new URL(e);
	} catch {
		return !1;
	}
	for (let e of t) try {
		if (typeof e == "string") {
			if (ra(n.hostname, e)) return !0;
		} else if (e instanceof RegExp) {
			if (e.test(n.hostname)) return !0;
		} else if (typeof e == "function" && e(n)) return !0;
	} catch {
		continue;
	}
	return !1;
}
function ra(e, t) {
	if (t === e) return !0;
	if (t.startsWith("*.")) {
		let n = t.slice(2);
		if (e.endsWith(n) && (e === n || e.endsWith("." + n))) return !0;
	}
	return !1;
}
function ia(e) {
	let t = [];
	try {
		let n = new URL(e);
		t.push(n.hostname);
	} catch {}
	return t.push("*.supabase.co", "*.supabase.in"), t.push("localhost", "127.0.0.1", "[::1]"), t;
}
var aa = (e) => e ? (...t) => e(...t) : (...e) => fetch(...e), oa = () => Headers, sa = (e) => e.startsWith("sb_publishable_") || e.startsWith("sb_secret_"), ca = "sb_temp_", la = /* @__PURE__ */ new Set(), ua = (e) => {
	if (!e.startsWith("sb_") || sa(e) || e.startsWith(ca)) return;
	let t = e.match(/^sb_[a-zA-Z0-9]+_/)?.[0] ?? "unknown";
	la.has(t) || (la.add(t), console.warn("@supabase/supabase-js: Unrecognized Supabase API key format. The client will proceed and send this key as-is; if you see authentication errors you may need to upgrade @supabase/supabase-js to a version that recognizes this key type."));
}, da = (e, t, n, r, i, a) => {
	let o = aa(r), s = oa(), c = i?.enabled === !0, l = i?.respectSamplingDecision !== !1, u = c ? ia(t) : null, d = !(a?.omitApiKeyAsBearer && sa(e));
	return async (t, r) => {
		let i = await n(), a = new s(r?.headers);
		if (a.has("apikey") || a.set("apikey", e), !a.has("Authorization")) {
			let t = i ?? (d ? e : null);
			t && a.set("Authorization", `Bearer ${t}`);
		}
		if (u) {
			let e = ma(t, u, l);
			e && (e.traceparent && !a.has("traceparent") && a.set("traceparent", e.traceparent), e.tracestate && !a.has("tracestate") && a.set("tracestate", e.tracestate), e.baggage && !a.has("baggage") && a.set("baggage", e.baggage));
		}
		return o(t, U(U({}, r), {}, { headers: a }));
	};
}, fa = !1, pa = !1;
function ma(e, n, r) {
	let i = t();
	if (!i) return fa || (fa = !0, console.warn("@supabase/supabase-js: tracePropagation is enabled but the tracing runtime is not loaded, so trace headers will not be attached. Add `import '@supabase/supabase-js/tracing'` at your application entry point (requires the OpenTelemetry API package to be installed). The CDN/UMD build does not support trace propagation.")), null;
	if (!na(typeof e == "string" || e instanceof URL ? e : e.url, n)) return null;
	let a = i();
	if (!a || !a.traceparent) {
		var o;
		if (a != null && (o = a.carrierKeys) != null && o.length && !pa) {
			pa = !0;
			let e = a.carrierKeys.includes("sentry-trace") ? " Sentry detected: set `propagateTraceparent: true` in Sentry.init() to emit it." : " Configure your tracing SDK to emit W3C trace context on outgoing requests.";
			console.warn(`@supabase/supabase-js: tracePropagation is enabled and a tracing SDK is active, but its propagator wrote [${a.carrierKeys.join(", ")}] and no W3C traceparent header, so trace headers will not be attached.` + e);
		}
		return null;
	}
	if (r) {
		let e = ta(a.traceparent);
		if (e && !e.isSampled) return { traceparent: a.traceparent };
	}
	return a;
}
function ha(e) {
	return typeof e == "boolean" ? { enabled: e } : e;
}
function ga(e) {
	return e.endsWith("/") ? e : e + "/";
}
var _a = !1;
function va(e) {
	_a || typeof e == "object" && e && "schema" in e && e.schema !== void 0 && (_a = !0, console.warn("@supabase/supabase-js: The \"schema\" option must be nested under \"db\", e.g. createClient(url, key, { db: { schema: 'myschema' } }). A top-level \"schema\" is ignored and queries go to the default schema."));
}
var ya = (e) => e.toLowerCase() === Yi.toLowerCase(), ba = /* @__PURE__ */ new Set([
	"platform",
	"platform-version",
	"platform-architecture",
	"runtime",
	"runtime-version",
	"framework",
	"framework-version",
	"features"
]);
function xa(e) {
	return e.replace(/[^\x20-\x7e]|[;%]/gu, (e) => Array.from(new TextEncoder().encode(e), (e) => "%" + e.toString(16).toUpperCase().padStart(2, "0")).join(""));
}
function Sa(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e.split(";").slice(1)) {
		let e = n.split("=")[0].trim().toLowerCase();
		e && t.add(e);
	}
	return t;
}
function Ca(e, t, n) {
	let r = Object.entries(n);
	if (r.length === 0) return e;
	let i = Object.keys(t ?? {}).reverse().find(ya), a = Object.keys(e).reverse().find(ya), o = String((i === void 0 ? void 0 : t?.[i]) ?? (a === void 0 ? void 0 : e[a]) ?? ""), s = Sa(o);
	for (let [e, t] of r) {
		if (!/^[A-Za-z0-9_-]+$/.test(e)) throw Error(`Invalid global.clientInfo key "${e}": expected only letters, numbers, underscores or hyphens.`);
		if (ba.has(e.toLowerCase())) throw Error(`Invalid global.clientInfo key "${e}": this parameter is reserved by the SDK.`);
		if (s.has(e.toLowerCase())) throw Error(`Invalid global.clientInfo key "${e}": the X-Client-Info header already has this parameter.`);
		if (typeof t != "string" || t.trim() === "") throw Error(`Invalid global.clientInfo value for "${e}": must be a non-empty string.`);
		s.add(e.toLowerCase()), o += `; ${e}=${xa(t.trim())}`;
	}
	let c = {};
	for (let [t, n] of Object.entries(e)) ya(t) || (c[t] = n);
	return c[Yi] = o, c;
}
function wa(e, t) {
	let { db: n, auth: r, realtime: i, global: a } = e, { db: o, auth: s, realtime: c, global: l } = t, u = ha(e.tracePropagation), d = ha(t.tracePropagation), f = {
		db: U(U({}, o), n),
		auth: U(U({}, s), r),
		realtime: U(U({}, c), i),
		storage: {},
		global: U(U(U({}, l), a), {}, { headers: Ca(U(U({}, l?.headers ?? {}), a?.headers ?? {}), a?.headers, a?.clientInfo ?? {}) }),
		tracePropagation: {
			enabled: u?.enabled ?? d?.enabled ?? !1,
			respectSamplingDecision: u?.respectSamplingDecision ?? d?.respectSamplingDecision ?? !0
		},
		accessToken: async () => ""
	};
	return e.accessToken ? f.accessToken = e.accessToken : delete f.accessToken, f;
}
function Ta(e) {
	let t = e?.trim();
	if (!t) throw Error("supabaseUrl is required.");
	if (!t.match(/^https?:\/\//i)) throw Error("Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL.");
	try {
		return new URL(ga(t));
	} catch {
		throw Error("Invalid supabaseUrl: Provided URL is malformed.");
	}
}
var Ea = class extends Li {
	constructor(e) {
		super(e);
	}
}, Da = class {
	constructor(e, t, n) {
		this.supabaseUrl = e, this.supabaseKey = t;
		let r = Ta(e);
		if (!t) throw Error("supabaseKey is required.");
		ua(t), va(n), this.realtimeUrl = new URL("realtime/v1", r), this.realtimeUrl.protocol = this.realtimeUrl.protocol.replace("http", "ws"), this.authUrl = new URL("auth/v1", r), this.storageUrl = new URL("storage/v1", r), this.functionsUrl = new URL("functions/v1", r);
		let i = `sb-${r.hostname.split(".")[0]}-auth-token`, a = {
			db: Zi,
			realtime: $i,
			auth: U(U({}, Qi), {}, { storageKey: i }),
			global: Xi,
			tracePropagation: ea
		}, o = wa(n ?? {}, a);
		this.settings = o, this.storageKey = o.auth.storageKey ?? "", this.headers = o.global.headers ?? {}, o.accessToken ? (this.accessToken = o.accessToken, this.auth = new Proxy({}, { get: (e, t) => {
			throw Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(t)} is not possible`);
		} })) : this.auth = this._initSupabaseAuthClient(o.auth ?? {}, this.headers, o.global.fetch), this.fetch = da(t, e, this._getSessionToken.bind(this), o.global.fetch, o.tracePropagation), this.functionsFetch = da(t, e, this._getSessionToken.bind(this), o.global.fetch, o.tracePropagation, { omitApiKeyAsBearer: !0 }), this.realtime = this._initRealtimeClient(U({
			headers: this.headers,
			accessToken: this._getAccessToken.bind(this),
			fetch: this.fetch
		}, o.realtime)), this.accessToken && Promise.resolve(this.accessToken()).then((e) => this.realtime.setAuth(e)).catch((e) => console.warn("Failed to set initial Realtime auth token:", e)), this.rest = new le(new URL("rest/v1", r).href, {
			headers: this.headers,
			schema: o.db.schema,
			fetch: aa(o.global.fetch),
			wrapFetch: (n) => da(t, e, this._getSessionToken.bind(this), n, o.tracePropagation),
			timeout: o.db.timeout,
			urlLengthLimit: o.db.urlLengthLimit,
			retry: o.db.retry
		}), this.storage = new Dn(this.storageUrl.href, this.headers, this.fetch, n?.storage), o.accessToken || this._listenForAuthEvents();
	}
	get functions() {
		return new u(this.functionsUrl.href, {
			headers: this.headers,
			customFetch: this.functionsFetch
		});
	}
	from(e, t) {
		return this.rest.from(e, t);
	}
	schema(e) {
		return this.rest.schema(e);
	}
	getOpenApiSpec() {
		return this.rest.getOpenApiSpec();
	}
	rpc(e, t = {}, n = {
		head: !1,
		get: !1,
		count: void 0
	}) {
		return this.rest.rpc(e, t, n);
	}
	channel(e, t = { config: {} }) {
		return this.realtime.channel(e, t);
	}
	getChannels() {
		return this.realtime.getChannels();
	}
	removeChannel(e) {
		return this.realtime.removeChannel(e);
	}
	removeAllChannels() {
		return this.realtime.removeAllChannels();
	}
	async _getSessionToken() {
		var e = this;
		if (e.accessToken) return await e.accessToken();
		let { data: t } = await e.auth.getSession();
		return t.session?.access_token ?? null;
	}
	async _getAccessToken() {
		var e = this;
		return await e._getSessionToken() ?? e.supabaseKey;
	}
	_initSupabaseAuthClient({ autoRefreshToken: e, persistSession: t, detectSessionInUrl: n, storage: r, userStorage: i, storageKey: a, flowType: o, lock: s, debug: c, throwOnError: l, experimental: u, lockAcquireTimeout: d, skipAutoInitialize: f }, p, m) {
		let h = {
			Authorization: `Bearer ${this.supabaseKey}`,
			apikey: `${this.supabaseKey}`
		};
		return new Ea({
			url: this.authUrl.href,
			headers: U(U({}, h), p),
			storageKey: a,
			autoRefreshToken: e,
			persistSession: t,
			detectSessionInUrl: n,
			storage: r,
			userStorage: i,
			flowType: o,
			lock: s,
			debug: c,
			throwOnError: l,
			experimental: u,
			fetch: m,
			lockAcquireTimeout: d,
			skipAutoInitialize: f,
			hasCustomAuthorizationHeader: Object.keys(this.headers).some((e) => e.toLowerCase() === "authorization")
		});
	}
	_initRealtimeClient(e) {
		return new Et(this.realtimeUrl.href, U(U({}, e), {}, { params: U(U({}, { apikey: this.supabaseKey }), e?.params) }));
	}
	_listenForAuthEvents() {
		return this.auth.onAuthStateChange((e, t) => {
			this._handleTokenChanged(e, "CLIENT", t?.access_token);
		});
	}
	_handleTokenChanged(e, t, n) {
		(e === "TOKEN_REFRESHED" || e === "SIGNED_IN" || e === "INITIAL_SESSION") && this.changedAccessToken !== n ? (this.changedAccessToken = n, this.realtime.setAuth(n)) : e === "SIGNED_OUT" && (this.realtime.setAuth(), t == "STORAGE" && this.auth.signOut(), this.changedAccessToken = void 0);
	}
}, Oa = (e, t, n) => new Da(e, t, n);
function ka() {
	if (typeof window < "u" || globalThis.Deno !== void 0) return !1;
	let e = globalThis.process;
	if (!e) return !1;
	let t = e.version;
	if (t == null) return !1;
	let n = t.match(/^v(\d+)\./);
	return n ? parseInt(n[1], 10) <= 20 : !1;
}
ka() && console.warn("⚠️  Node.js 20 and below are deprecated and will no longer be supported in future versions of @supabase/supabase-js. Please upgrade to Node.js 22 or later. For more information, visit: https://github.com/orgs/supabase/discussions/45715");
// live/participants.ts
var Aa = {
	patient: "חולי סוכרת",
	parent: "הורה",
	child: "ילד",
	doctor: "רופא",
	dietitian: "דיאטנית",
	nurse: "אחות / איש מקצוע"
}, ja = {
	active: ["פעיל", "p-ok"],
	suspended: ["מושהה", "p-warn"],
	revoked: ["בוטל", "p-bad"]
}, Ma = [
	["glucose", "סוכר"],
	["meals", "ארוחות"],
	["activity", "פעילות"],
	["insulin", "אינסולין"],
	["insights", "תובנות"],
	["reports", "דוחות"],
	["notes", "הערות"],
	["gallery", "מאכלים"]
], Na = {
	participants_blocked_shared_project: "יצירת משתתפים וקישורי התחברות נעולה בשרת: GlucoBuddy חולקת כרגע פרויקט Supabase עם דליה, ובבדיקת ההפרדה נמצא שמשתמש GlucoBuddy יכול לקרוא ולכתוב בחלק מטבלאות דליה. נדרשת החלטת בעלים (ראו PLAN-SEPARATE-PROJECT.md).",
	only_synthetic_while_locked: "במצב הנוכחי אפשר ליצור רק משתתפי ניסיון סינתטיים: דוא״ל ‎@example.invalid או טלפון ‎+97200… (אנשי קשר שלא יכולים לקבל הודעה). דוא״ל או טלפון אמיתיים ייפתחו רק אחרי ההפרדה.",
	contact_exists: "איש הקשר (דוא״ל / טלפון) כבר רשום במערכת. משתמש קיים של אורין קר / דליה לא מצורף אוטומטית.",
	bad_contact: "יש להזין דוא״ל או מספר טלפון תקין",
	email_required_for_link: "לשליחת הזמנה נדרשת כתובת דוא״ל (כניסה עם טלפון תתאפשר אחרי חיבור ספק SMS)",
	email_exists: "כתובת הדוא״ל כבר רשומה במערכת. משתמש קיים של אורין קר / דליה לא מצורף אוטומטית.",
	not_gb_only_account: "זהו חשבון אורין קר / דליה. קישור GlucoBuddy ניתן רק לחשבונות משתתפים של GlucoBuddy.",
	bad_email: "כתובת דוא״ל לא תקינה",
	bad_name: "שם לא תקין",
	child_required: "יש לבחור ילד",
	forbidden: "אין הרשאת ניהול",
	feature_off: "המערכת כבויה במתג",
	child_has_non_synthetic_readings: "לילד יש נתונים שאינם סינתטיים — לא נוספו נתוני ניסיון"
}, Pa = "font:inherit;border:1px solid var(--line);border-radius:8px;padding:6px 8px;background:#fff", Fa = (e) => `<div style="max-width:560px;margin:40px auto;padding:0 16px">${e}</div>`, W = (e) => document.getElementById(e), Ia = 2e4;
function La({ D: e, cfg: t, gbAuth: n, onDone: r, back: i }) {
	let a = document.getElementById("switcher");
	a && (a.innerHTML = ""), document.title = "GlucoBuddy AI — התחברות (STAGING)", document.getElementById("app").innerHTML = Fa(`<div class="card"><h2 style="margin-top:0">התחברות ל-GlucoBuddy</h2>
    <p class="small muted">כניסה אישית למשתתפים. אין צורך בחשבון אורין קר או דליה.</p>
    <form id="gb-login" class="grid" style="gap:10px">
      <label>דוא״ל<br><input type="text" inputmode="email" autocomplete="username" id="gb-email" style="width:100%" required></label>
      <label>סיסמה<br><input type="password" autocomplete="current-password" id="gb-pass" style="width:100%;${Pa}" required></label>
      <div class="row"><button class="btn" type="submit">כניסה</button><span id="gb-login-msg" class="small"></span></div>
    </form>
    <div class="small muted" style="margin-top:10px">שכחתם סיסמה או עוד לא הגדרתם? בקשו ממנהל המערכת קישור התחברות אישי חדש.</div>
    ${i ? "<div class=\"row\" style=\"margin-top:10px\"><button class=\"btn ghost\" type=\"button\" id=\"gb-login-back\">↩ חזרה לחשבון הדמו</button></div>" : `<div class="small muted" style="margin-top:6px">מנהלי מערכת: <a href="${t.daliaUrl}">כניסה דרך אורין קר</a>.</div>`}</div>`);
	let o = W("gb-login-back");
	o && (o.onclick = () => i());
	let s = !1;
	W("gb-login").onsubmit = async (t) => {
		if (t.preventDefault(), s) return;
		let i = W("gb-login-msg"), a = W("gb-login").querySelector("button[type=submit]");
		s = !0, a.disabled = !0, i.textContent = "מתחבר…";
		let o = (e) => {
			s = !1, a.disabled = !1, i.innerHTML = e;
		}, c, l = new Promise((e) => {
			c = setTimeout(() => e({ error: { message: "timeout" } }), Ia);
		}), u;
		try {
			u = await Promise.race([n.auth.signInWithPassword({
				email: W("gb-email").value.trim(),
				password: W("gb-pass").value
			}), l]);
		} catch {
			u = { error: { message: "network" } };
		} finally {
			clearTimeout(c);
		}
		if (u.error) {
			let t = String(u.error.message || ""), n = String(u.error.code || ""), r = Number(u.error.status || 0);
			return o(`<span class="pill p-bad">${t === "timeout" || t === "network" || /fetch|network/i.test(t) ? "אין תשובה מהשרת. בדקו את החיבור ונסו שוב." : r === 429 || /rate|too many/i.test(n + t) ? "יותר מדי ניסיונות התחברות. המתינו כמה דקות ונסו שוב." : /not.confirmed/i.test(n + t) ? "כתובת הדוא״ל עדיין לא אושרה. בקשו ממנהל המערכת קישור התחברות אישי." : /banned/i.test(n + t) ? "הכניסה לחשבון הזה חסומה כרגע. פנו למנהל המערכת." : /invalid.*(credentials|login)/i.test(n + t) ? "הדוא״ל או הסיסמה שגויים." : "הכניסה נכשלה: " + e.esc(t.slice(0, 120))}</span>`);
		}
		i.textContent = "נכנס…", r();
	};
}
async function Ra({ D: e, gbAuth: t, hash: n, onDone: r }) {
	let i = document.getElementById("app");
	i.innerHTML = Fa("<div class=\"card\">מאמת את הקישור…</div>");
	let a = await t.auth.verifyOtp({
		type: "magiclink",
		token_hash: n
	});
	a.error || !a.data.session ? i.innerHTML = Fa(`<div class="card"><h2 style="margin-top:0">הקישור אינו בתוקף</h2><p>הקישור כבר נוצל או שפג תוקפו (שעה אחת). בקשו ממנהל המערכת קישור חדש.</p><a class="btn ghost" href="${location.pathname}">למסך ההתחברות</a></div>`) : (i.innerHTML = Fa(`<div class="card"><h2 style="margin-top:0">ברוכים הבאים ל-GlucoBuddy</h2><p>החשבון האישי שלך: <b dir="ltr">${e.esc(a.data.session.user.email || "")}</b>. בחרו סיסמה לכניסות הבאות.</p>
    <form id="gb-setpass" class="grid" style="gap:10px">
      <label>סיסמה חדשה (10 תווים לפחות)<br><input type="password" autocomplete="new-password" id="gb-p1" style="width:100%;${Pa}" minlength="10" required></label>
      <label>אימות סיסמה<br><input type="password" autocomplete="new-password" id="gb-p2" style="width:100%;${Pa}" minlength="10" required></label>
      <div class="row"><button class="btn" type="submit">שמירה וכניסה</button><span id="gb-sp-msg" class="small"></span></div></form></div>`), W("gb-setpass").onsubmit = async (n) => {
		n.preventDefault();
		let i = W("gb-sp-msg"), a = W("gb-p1").value, o = W("gb-p2").value;
		if (a.length < 10) {
			i.innerHTML = "<span class=\"pill p-bad\">לפחות 10 תווים</span>";
			return;
		}
		if (a !== o) {
			i.innerHTML = "<span class=\"pill p-bad\">הסיסמאות אינן זהות</span>";
			return;
		}
		let s = await t.auth.updateUser({ password: a });
		s.error ? i.innerHTML = `<span class="pill p-bad">לא נשמר: ${e.esc(s.error.message)}</span>` : r();
	});
}
function za({ D: e, cfg: t, sb: n, meId: r }) {
	let i = [], a = [], o = null, s = !1, c = "", l = !0, u = null, d = "", f = "", p = async (e) => {
		let t = await n().functions.invoke("gb-participant", { body: e });
		if (t.error) {
			let e = "error";
			try {
				let n = await t.error.context.json();
				e = (n.error || e) + (n.detail ? ": " + n.detail : "");
			} catch {}
			throw Error(e);
		}
		return t.data;
	}, m = async (e, t = {}) => {
		let r = await n().rpc(e, t);
		if (r.error) throw Error(r.error.message);
		return r.data;
	}, h = (t) => {
		let n = String(t?.message || t);
		e.toast(Na[n] || "שגיאה: " + n);
	}, g = (e) => a.find((t) => t.id === e)?.name || "—", _ = (t = "") => `<option value="">— בחירת ילד —</option>${a.map((n) => `<option value="${n.id}" ${n.id === t ? "selected" : ""}>${e.esc(n.name)}</option>`).join("")}`, v = (e) => `<div class="row small">${Ma.map(([t, n]) => `<label><input type="checkbox" data-${e}="${t}:view" ${["glucose", "meals"].includes(t) ? "checked" : ""}> ${n}</label>`).join("")}</div>
    <div class="row small"><label><input type="checkbox" data-${e}x="meals:approve"> אישור ארוחות</label><label><input type="checkbox" data-${e}x="reports:export"> ייצוא דוחות</label><label><input type="checkbox" data-${e}x="notes:add"> הוספת הערות</label>
    <label>תוקף <input type="number" id="${e}-days" value="30" min="1" max="365" style="width:70px"> ימים</label></div>`, y = (e) => [...document.querySelectorAll(`[data-${e}]:checked,[data-${e}x]:checked`)].map((t) => t.dataset[e] || t.dataset[e + "x"]);
	function ee() {
		let e = window.__gbBuild;
		return `<div class="row space" style="margin-bottom:10px"><h2 style="margin:0">ניהול משתתפים</h2><button class="report-btn" type="button" id="gb-top-patient" style="width:auto">🩸 פתיחת משתמש חדש: חולי סוכרת</button></div><div id="gb-pm"><div class="card">טוען…</div></div>${e ? `<div class="small muted" style="margin-top:10px">גרסת אתר ${e.v} · פורסמה ${new Date(e.at).toLocaleString("he-IL")}</div>` : ""}`;
	}
	function b() {
		let t = document.getElementById("gb-pm");
		if (!t) return;
		let n = (t) => {
			let n = ja[t.status] || [t.status, "p-gray"], i = t.label === "child" ? (t.children || []).map((t) => `${e.esc(t.name)}${t.personal ? " <span class=\"pill p-blue\">מחיצה אישית</span>" : ""}`).join(", ") : "", a = t.label === "child" ? i || "—" : t.label === "patient" ? (t.children || []).map((t, n) => `${e.esc(t.name)}${n === 0 ? " <span class=\"pill p-blue\">מחיצה אישית</span>" : ""}`).join(", ") || "—" : t.label === "parent" ? (t.children || []).map((t) => e.esc(t.name)).join(", ") || "—" : (t.children || []).map((n) => `${e.esc(n.name)} <span class="small muted">(${(n.grants || []).length} הרשאות, עד ${String(n.expires_at || "").slice(0, 10).split("-").reverse().join("/")})</span> <button class="btn danger" data-revg="${t.user_id}|${n.id}" title="ביטול השיוך">✕</button>`).join("<br>") || "—", o = t.user_id === r(), s = (e) => new Date(e).toLocaleDateString("he-IL"), c = t.gb_only ? [
				t.synthetic ? "<span class=\"pill p-blue\">ניסיון סינתטי</span>" : "",
				t.signin_blocked ? "<span class=\"pill p-gray\">🔒 כניסה חסומה (חשבון ניסיון)</span>" : t.last_sign_in_at ? "<span class=\"pill p-ok\">✅ נכנס/ה</span>" : t.link_issued_at ? "<span class=\"pill p-warn\">📨 הוזמן/ה · ממתין לכניסה ראשונה</span>" : "<span class=\"pill p-gray\">טרם נשלחה הזמנה</span>",
				t.link_issued_at && !t.signin_blocked ? `<br>קישור אחרון הופק ${s(t.link_issued_at)}` : "",
				t.invite_prepared_at && t.signin_blocked ? `<br>📨 הזמנה מוכנה ${s(t.invite_prepared_at)} · לא נשלחה` : ""
			].join(" ") : "חשבון אורין קר";
			return `<tr><td><b>${e.esc(t.display_name)}</b>${t.is_admin ? " <span class=\"pill p-blue\">מנהל</span>" : ""}<div class="small muted" dir="ltr" style="text-align:right">${e.esc(t.email || t.phone || "")}</div>${t.invited_by ? `<div class="small muted">הוזמן ע״י ${e.esc(t.invited_by)}</div>` : ""}</td>
        <td>${Aa[t.label] || t.label}</td><td class="small">${a}</td><td><span class="pill ${n[1]}">${n[0]}</span></td>
        <td class="small">${c}${t.last_sign_in_at ? `<br>כניסה אחרונה ${s(t.last_sign_in_at)}` : ""}</td>
        <td><div class="row">${t.label === "patient" ? `<button class="btn" data-manage="${t.user_id}">ניהול חשבון</button>` : ""}${t.gb_only ? l ? `<button class="btn ghost" data-invite="${t.user_id}">📨 הכנת הזמנה</button>` : t.signin_blocked ? "" : `<button class="btn ghost" data-link="${t.user_id}">${t.last_sign_in_at ? "🔗 קישור כניסה חדש" : "📨 שליחת הזמנה"}</button>` : ""}
        ${o ? "" : t.status === "active" ? `<button class="btn ghost" data-st="${t.user_id}|suspended">השהיה</button><button class="btn danger" data-st="${t.user_id}|revoked">ביטול גישה</button>` : `<button class="btn" data-st="${t.user_id}|active">הפעלה</button>`}</div></td></tr>`;
		}, p = i.filter((e) => !e.gb_only), m = i.filter((e) => e.gb_only && !e.synthetic), h = i.filter((e) => e.gb_only && e.synthetic), g = (e) => `<div style="overflow-x:auto"><table><tr><th>משתתף</th><th>תפקיד</th><th>משפחה / מטופלים</th><th>גישה</th><th>התחברות</th><th></th></tr>${e.map(n).join("")}</table></div>`, y = `<h3>👤 חשבון הדמו שלך (${p.length})</h3><div class="small muted" style="margin-bottom:6px">נשאר פעיל עם כל הנתונים שלו. כניסה: דרך אורין קר (או "↩ חזרה לחשבון הדמו").</div>${g(p)}
      <h3 style="margin-top:16px">🆕 משתמשים חדשים (${m.length})</h3><div class="small muted" style="margin-bottom:6px">חשבונות GlucoBuddy אישיים עם מחיצה נפרדת. מתחילים ריקים, אלא אם סומן "מלא נתוני ניסיון".</div>${m.length ? g(m) : "<div class=\"small muted\">עוד אין. לחצו \"🩸 פתיחת משתמש חדש: חולי סוכרת\".</div>"}
      <details style="margin-top:16px"><summary class="small"><b>🧪 חשבונות ניסיון סינתטיים (${h.length})</b>: חסומים לכניסה, לבדיקות הפרדה בלבד</summary>${g(h)}</details>`, ee = a.map((t) => `<tr><td><b>${e.esc(t.name)}</b></td><td class="small">${(t.guardians || []).map(e.esc).join(", ") || "—"}</td><td>${t.has_login ? "<span class=\"pill p-ok\">יש</span>" : "<span class=\"pill p-gray\">אין</span>"}</td>
      <td class="small">${t.synthetic_readings} סינתטיים${t.other_readings ? ` · <span class="pill p-warn">${t.other_readings} אחרים</span>` : ""}</td>
      <td>${!t.synthetic_readings && !t.other_readings ? `<button class="btn ghost" data-seed="${t.id}">מלא נתוני ניסיון</button>` : ""}</td></tr>`).join(""), b = i.filter((e) => [
			"doctor",
			"dietitian",
			"nurse"
		].includes(e.label) && e.status === "active"), x = i.filter((e) => e.label === "parent" && e.status === "active");
		t.innerHTML = `${d ? f : ""}${c ? `<div class="locked" style="margin-bottom:14px"><b>🔒 ${e.esc(c)}</b></div>` : ""}
    ${l ? "<div class=\"locked\" style=\"margin-bottom:14px\"><b>🧪 מצב ניסיון סגור</b><div class=\"small\" style=\"margin-top:4px\">GlucoBuddy חולקת כרגע פרויקט Supabase עם דליה, ובבדיקת ההפרדה נמצאה חשיפה אפשרית לחלק מטבלאות דליה. לכן עד ההפרדה לפרויקט עצמאי: נוצרים רק משתתפי ניסיון סינתטיים (‎@example.invalid), הכניסה שלהם חסומה בשרת (אין סיסמה, אין קישור, החשבון חסום ב-Auth), וההזמנות מוכנות ונרשמות אך לא נשלחות לאף אחד.</div></div>" : ""}
    ${u ? `<div class="card" style="margin-bottom:14px;border-color:var(--navy)"><h3>📨 הזמנה מוכנה — ${e.esc(u.name)}</h3>
      <table><tr><th>חשבון</th><td dir="ltr" style="text-align:right">${e.esc(u.email)}</td></tr><tr><th>תפקיד</th><td>${e.esc(u.label)}</td></tr><tr><th>מחיצה / שיוך</th><td>${e.esc(u.family)}</td></tr>
      <tr><th>מצב</th><td><span class="pill p-gray">לא נשלחה</span> <span class="pill p-gray">🔒 כניסה חסומה עד ההפרדה</span></td></tr></table>
      <div class="small muted" style="margin-top:6px">אחרי המעבר לפרויקט עצמאי: לחיצה על "קישור התחברות" תפיק קישור אישי חד-פעמי, והמשתתף יבחר סיסמה בכניסה הראשונה.</div></div>` : ""}
    ${!l && !o ? "<div class=\"card\" style=\"margin-bottom:14px\"><h3>איך פותחים משתמש ושולחים הזמנה</h3>\n      <ol class=\"small\" style=\"margin:0;padding-inline-start:18px\"><li>לחצו <b>🩸 פתיחת משתמש חדש: חולי סוכרת</b>, הזינו שם וכתובת דוא״ל, ולחצו <b>יצירה והפקת קישור</b>.</li>\n      <li>נפתח חשבון GlucoBuddy אישי עם מחיצה נפרדת, ומופיע <b>קישור הזמנה אישי</b>: שלחו אותו בדוא״ל או בוואטסאפ בלחיצה, או העתיקו.</li>\n      <li>המשתמש פותח את הקישור, בוחר סיסמה ונכנס. מאז הוא נכנס בכתובת האתר עם דוא״ל וסיסמה.</li>\n      <li>מעקב בטבלת המשתתפים: <span class=\"pill p-warn\">📨 הוזמן/ה · ממתין לכניסה ראשונה</span> ← <span class=\"pill p-ok\">✅ נכנס/ה</span>. קישור שפג או אבד: <b>📨 שליחת הזמנה</b> מפיק קישור חדש.</li></ol></div>" : ""}
    ${o ? `<div class="card" style="margin-bottom:14px;border-color:var(--navy)"><h3>📨 הזמנה אישית מוכנה — ${e.esc(o.name)}</h3>
      <div class="row"><input type="text" id="gb-linkbox" readonly value="${e.esc(o.url)}" style="flex:1;min-width:0" dir="ltr"><button class="btn" id="gb-copy">העתקה</button></div>
      <div class="row" style="margin-top:8px">${o.email ? `<a class="btn" href="mailto:${encodeURIComponent(o.email)}?subject=%D7%94%D7%96%D7%9E%D7%A0%D7%94%20%D7%9C-GlucoBuddy%20AI&body=${encodeURIComponent(S(o))}">✉️ שליחה בדוא״ל</a>` : ""}
        <a class="btn ghost" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(S(o))}">💬 שליחה בוואטסאפ</a></div>
      <div class="small muted" style="margin-top:6px">הקישור חד-פעמי ובתוקף לזמן מוגבל. השליחה נעשית מהדוא״ל או מהוואטסאפ שלכם (המערכת לא שולחת בעצמה). בכניסה הראשונה המשתמש בוחר סיסמה. אם הקישור פג, לחצו שוב "📨 שליחת הזמנה" בטבלה.</div></div>` : ""}
    <div class="grid g2">
      <div class="card"><h3>➕ הוספת משתתף</h3>
        <button class="report-btn" type="button" id="gb-new-patient" style="margin-bottom:10px">🩸 פתיחת משתמש חדש: חולי סוכרת</button>
        <form id="gb-new" class="grid" style="gap:8px">
        <label>שם מלא<br><input type="text" id="n-name" style="width:100%" maxlength="80" required></label>
        <label>דוא״ל או טלפון<br><input type="text" inputmode="email" id="n-email" style="width:100%" dir="ltr" required ${l ? "placeholder=\"name@example.invalid / +97200…\"" : "placeholder=\"name@mail.com\""}></label>
        <label>תפקיד<br><select id="n-label">${Object.entries(Aa).map(([e, t]) => `<option value="${e}">${t}</option>`).join("")}</select></label>
        <div id="n-extra"></div>
        <div class="row"><button class="btn" type="submit" ${s ? "disabled" : ""}>${l ? "יצירה והכנת הזמנה" : "יצירה והפקת קישור"}</button></div>
        <div class="small muted">נוצר משתמש GlucoBuddy בלבד: בלי פרופיל, תפקיד או הרשאה בדליה / אורין קר. נתוני ניסיון סינתטיים בלבד.</div></form></div>
      <div class="card"><h3>🔗 שיוכים</h3>
        <div class="small muted">איש מקצוע רואה רק ילד שהוגדר לו כאן במפורש, ורק את התחומים שסומנו, עד תאריך התפוגה.</div>
        <div class="grid" style="gap:8px;margin-top:8px">
          <label>איש מקצוע<br><select id="a-pro"><option value="">— בחירה —</option>${b.map((t) => `<option value="${t.user_id}">${e.esc(t.display_name)} · ${Aa[t.label]}</option>`).join("")}</select></label>
          <label>ילד<br><select id="a-kid">${_()}</select></label>${v("ag")}
          <div class="row"><button class="btn" id="a-save">שיוך / עדכון הרשאות</button></div>
          <hr style="border:0;border-top:1px solid var(--line);width:100%">
          <label>הורה נוסף למשפחה קיימת<br><select id="g-par"><option value="">— הורה —</option>${x.map((t) => `<option value="${t.user_id}">${e.esc(t.display_name)}</option>`).join("")}</select></label>
          <label>ילד<br><select id="g-kid">${_()}</select></label>
          <div class="row"><button class="btn ghost" id="g-add">הוספה למשפחה</button><button class="btn danger" id="g-del">הסרה מהמשפחה</button></div>
        </div></div>
    </div>
    <div class="card" style="margin-top:14px">${y}</div>
    <div class="card" style="margin-top:14px"><h3>משפחות (${a.length})</h3><div style="overflow-x:auto"><table><tr><th>ילד</th><th>הורים</th><th>כניסת ילד</th><th>נתונים</th><th></th></tr>${ee}</table></div>
      <div class="small muted" style="margin-top:6px">כל משפחה מופרדת במסד הנתונים: הורה רואה רק את ילדיו, ילד רק את עצמו ורק מה שהותר לו, אנשי מקצוע רק מטופלים ששויכו במפורש. הבדיקה נעשית בשרת (RLS), גם בגישה ישירה ל-API.</div></div>`, re();
	}
	function x() {
		let e = W("n-label").value, t = W("n-extra");
		t.innerHTML = e === "patient" ? "<div class=\"card\" style=\"background:var(--sky-l)\"><b>חשבון אישי של חולה סוכרת</b><div class=\"small\" style=\"margin-top:4px\">נוצרת מחיצה אישית ונפרדת עם הנתונים וההגדרות שלו. המשתתף הוא מנהל החשבון: יוכל להוסיף ילד / מטופל, להזמין הורה נוסף ואנשי מקצוע (רופא, דיאטנית, אחות), ולקבוע מה כל אחד רואה: מדידות סוכר, יומן אכילה, דפוסים, דוחות ופעילות גופנית.</div></div>\n        <label class=\"small\"><input type=\"checkbox\" id=\"n-seed\"> מלא 14 ימי נתוני ניסיון סינתטיים (לא מסומן = חשבון ריק, כמו לקוח חדש)</label>" : e === "parent" ? `<div class="row small"><label><input type="radio" name="n-mode" value="new" checked> משפחה חדשה (מחיצה נפרדת)</label><label><input type="radio" name="n-mode" value="join"> הצטרפות למשפחה קיימת</label></div>
        <div id="n-new"><label>שם הילד במשפחה החדשה (נתוני ניסיון)<br><input type="text" id="n-child" style="width:100%" maxlength="80" placeholder="למשל: דני (ניסיון)"></label><label class="small"><input type="checkbox" id="n-seed" checked> מלא 14 ימי נתוני ניסיון סינתטיים</label></div>
        <div id="n-join" style="display:none"><label>משפחה (לפי שם הילד)<br><select id="n-kid">${_()}</select></label></div>` : e === "child" ? `<div class="row small"><label><input type="radio" name="n-mode" value="join" checked> ילד במשפחה קיימת</label><label><input type="radio" name="n-mode" value="new"> מחיצה אישית (ללא משפחה)</label></div>
        <div id="n-join"><label>הילד במשפחה<br><select id="n-kid">${_()}</select></label></div>
        <div id="n-new" style="display:none"><label class="small"><input type="checkbox" id="n-seed" checked> מלא 14 ימי נתוני ניסיון סינתטיים</label></div>` : `<label>מטופל ראשון (אפשר גם אחר כך)<br><select id="n-kid">${_()}</select></label>${v("ng")}`;
	}
	let te = () => document.querySelector("input[name=\"n-mode\"]:checked")?.value || "";
	function ne() {
		document.querySelectorAll("input[name=\"n-mode\"]").forEach((e) => e.onchange = () => {
			let e = te();
			W("n-new") && (W("n-new").style.display = e === "new" ? "" : "none"), W("n-join") && (W("n-join").style.display = e === "join" ? "" : "none");
		});
	}
	function re() {
		x(), ne(), W("n-label").onchange = () => {
			x(), ne();
		};
		let t = W("gb-top-patient");
		t && (t.onclick = () => W("gb-new-patient").onclick()), W("gb-new-patient").onclick = () => {
			W("n-label").value = "patient", x(), ne(), W("n-name").focus(), W("gb-new").scrollIntoView({ block: "nearest" });
		}, document.querySelectorAll("[data-manage]").forEach((e) => e.onclick = () => ie(e.dataset.manage));
		let n = W("gb-manage-close");
		n && (n.onclick = () => {
			d = "", b();
		});
		let r = W("gb-copy");
		r && (r.onclick = async () => {
			let t = W("gb-linkbox");
			t.select();
			try {
				await navigator.clipboard.writeText(t.value), e.toast("הקישור הועתק");
			} catch {
				e.toast("סמנו והעתיקו ידנית");
			}
		}), W("gb-new").onsubmit = async (t) => {
			if (t.preventDefault(), s) return;
			s = !0;
			let n = W("n-label").value, r = W("n-name").value.trim(), i = {
				action: "create",
				name: r,
				contact: W("n-email").value.trim(),
				label: n
			};
			i.email = i.contact;
			let a = te(), c = "";
			if (n === "patient" ? c = "מחיצה אישית (מנהל/ת החשבון)" : n === "parent" && a === "new" ? (i.new_child_name = (W("n-child")?.value || "").trim(), c = i.new_child_name ? `משפחה חדשה: ${i.new_child_name}` : "ללא ילד עדיין") : n === "child" && a === "new" ? (i.personal = !0, c = "מחיצה אישית") : (i.child_id = W("n-kid")?.value || null, c = i.child_id ? g(i.child_id) : "—", n !== "parent" && n !== "child" && (i.grants = y("ng"), i.days = Number(W("ng-days")?.value || 30), i.child_id && (c = `מטופל: ${c} (${i.grants.length} הרשאות, ${i.days} ימים)`))), (n === "parent" && a === "join" || n === "child" && a === "join") && !i.child_id) return s = !1, e.toast("בחרו משפחה");
			try {
				let t = await p(i);
				if (t.child_id && (a === "new" || n === "patient") && W("n-seed")?.checked) try {
					await p({
						action: "seed",
						child_id: t.child_id
					});
				} catch (e) {
					h(e);
				}
				l ? (await p({
					action: "invite",
					user_id: t.user_id
				}), o = null, u = {
					name: r,
					email: i.email,
					label: Aa[n],
					family: c
				}) : (u = null, await ae(t.user_id, r), o && String(i.contact).includes("@") && (o.email = String(i.contact).trim())), e.toast("המשתתף נוצר");
			} catch (e) {
				h(e);
			}
			s = !1, await C();
		}, document.querySelectorAll("[data-link]").forEach((e) => e.onclick = async () => {
			let t = i.find((t) => t.user_id === e.dataset.link);
			try {
				await ae(e.dataset.link, t?.display_name || ""), b();
			} catch (e) {
				h(e);
			}
		}), document.querySelectorAll("[data-invite]").forEach((t) => t.onclick = async () => {
			let n = i.find((e) => e.user_id === t.dataset.invite);
			try {
				await p({
					action: "invite",
					user_id: t.dataset.invite
				}), o = null, u = {
					name: n?.display_name || "",
					email: n?.email || "",
					label: Aa[n?.label] || "",
					family: (n?.children || []).map((e) => e.name).join(", ") || "—"
				}, e.toast("ההזמנה הוכנה (לא נשלחה)");
			} catch (e) {
				h(e);
			}
			C();
		}), document.querySelectorAll("[data-st]").forEach((t) => t.onclick = async () => {
			let [n, r] = t.dataset.st.split("|"), a = i.find((e) => e.user_id === n);
			if (r !== "revoked" || confirm(`לבטל את הגישה של ${a?.display_name}? הגישה תיחסם מיד.`)) {
				try {
					await m("gb_set_assignment_status", {
						p_user: n,
						p_status: r
					}), e.toast(r === "active" ? "הגישה הופעלה" : r === "suspended" ? "הגישה הושהתה" : "הגישה בוטלה");
				} catch (e) {
					h(e);
				}
				C();
			}
		}), document.querySelectorAll("[data-revg]").forEach((t) => t.onclick = async () => {
			let [n, r] = t.dataset.revg.split("|");
			if (confirm(`לבטל את השיוך ל-${g(r)}?`)) {
				try {
					await m("gb_admin_revoke_grants", {
						p_user: n,
						p_child: r
					}), e.toast("השיוך בוטל");
				} catch (e) {
					h(e);
				}
				C();
			}
		}), document.querySelectorAll("[data-seed]").forEach((t) => t.onclick = async () => {
			t.setAttribute("disabled", "");
			try {
				await p({
					action: "seed",
					child_id: t.dataset.seed
				}), e.toast("נוספו נתוני ניסיון סינתטיים");
			} catch (e) {
				h(e);
			}
			C();
		}), W("a-save").onclick = async () => {
			let t = W("a-pro").value, n = W("a-kid").value;
			if (!t || !n) return e.toast("בחרו איש מקצוע וילד");
			try {
				let r = await m("gb_admin_set_grants", {
					p_user: t,
					p_child: n,
					p_grants: y("ag"),
					p_days: Number(W("ag-days").value || 30)
				});
				e.toast(`נשמרו ${r} הרשאות`);
			} catch (e) {
				h(e);
			}
			C();
		};
		let a = async (t) => {
			let n = W("g-par").value, r = W("g-kid").value;
			if (!n || !r) return e.toast("בחרו הורה וילד");
			try {
				await m("gb_admin_set_guardian", {
					p_parent: n,
					p_child: r,
					p_on: t
				}), e.toast(t ? "נוסף למשפחה" : "הוסר מהמשפחה");
			} catch (e) {
				h(e);
			}
			C();
		};
		W("g-add").onclick = () => a(!0), W("g-del").onclick = () => a(!1);
	}
	async function ie(t) {
		let n = i.find((e) => e.user_id === t);
		if (!n) return;
		let r = (e) => new Date(e).toLocaleDateString("he-IL"), o = [];
		for (let t of n.children || []) {
			let r = {
				guardians: [],
				professionals: []
			};
			try {
				r = await m("gb_owner_team", { p_child: t.id });
			} catch {}
			let i = a.find((e) => e.id === t.id);
			o.push(`<tr><td><b>${e.esc(t.name)}</b>${t === n.children[0] ? " <span class=\"pill p-blue\">מחיצה אישית</span>" : ""}<div class="small muted">${i ? i.synthetic_readings + " מדידות סינתטיות" : ""}</div></td>
        <td class="small">${(r.guardians || []).map((t) => `${e.esc(t.name)}${t.is_self ? " (מנהל/ת)" : " · " + (Aa[t.label] || "")}`).join("<br>") || "—"}</td>
        <td class="small">${(r.professionals || []).map((t) => `${e.esc(t.name)} · ${Aa[t.label] || ""} ${t.revoked ? "<span class=\"pill p-bad\">בוטל</span>" : `<span class="pill p-ok">${(t.grants || []).length} תחומים</span>`}`).join("<br>") || "—"}</td></tr>`);
		}
		d = t, f = `<div class="card" style="margin-bottom:14px;border-color:var(--navy)"><div class="row space"><h3 style="margin:0">ניהול חשבון — ${e.esc(n.display_name)} · חולי סוכרת</h3><button class="btn ghost" id="gb-manage-close">סגירה</button></div>
      <table style="margin-top:8px"><tr><th>איש קשר</th><td dir="ltr" style="text-align:right">${e.esc(n.email || n.phone || "")}</td></tr>
      <tr><th>הזמנה</th><td>${n.link_issued_at ? `📨 קישור הופק ${r(n.link_issued_at)}` : n.invite_prepared_at ? `📨 מוכנה ${r(n.invite_prepared_at)} · <span class="pill p-gray">לא נשלחה</span>` : "<span class=\"pill p-gray\">טרם נשלחה</span>"}</td></tr>
      <tr><th>הרשמה וכניסה</th><td>${n.signin_blocked ? "<span class=\"pill p-gray\">🔒 חשבון ניסיון חסום לכניסה</span>" : n.last_sign_in_at ? "<span class=\"pill p-ok\">✅ נכנס/ה</span> " + r(n.last_sign_in_at) : "<span class=\"pill p-warn\">ממתין לכניסה ראשונה</span>"}</td></tr>
      <tr><th>גישה</th><td><span class="pill ${(ja[n.status] || ["", "p-gray"])[1]}">${(ja[n.status] || [n.status])[0]}</span></td></tr></table>
      <h3 style="margin-top:12px">המחיצה והצוות שהמשתתף מנהל</h3>
      <div style="overflow-x:auto"><table><tr><th>רשומה</th><th>מנהלים / הורים</th><th>אנשי מקצוע והרשאות</th></tr>${o.join("")}</table></div>
      <div class="small muted" style="margin-top:6px">המשתתף מנהל את הצוות בעצמו, בלשונית "הרשאות ושיתוף" בחשבון שלו: הוספת ילד / מטופל, הזמנת הורה נוסף ואנשי מקצוע, ובחירת מה כל אחד רואה. ההזמנות שלו מוכנות ולא נשלחות כל עוד הכניסה חסומה.</div></div>`, b(), document.getElementById("gb-pm")?.scrollIntoView({ block: "start" });
	}
	async function ae(e, t) {
		let n = await p({
			action: "link",
			user_id: e
		});
		o = {
			name: t,
			email: i.find((t) => t.user_id === e)?.email || "",
			url: `${location.origin}${location.pathname}?join=${encodeURIComponent(n.token_hash)}`
		};
	}
	function S(e) {
		return `שלום ${e.name},\nהוזמנת להצטרף ל-GlucoBuddy AI (סביבת ניסיון).\nלכניסה ובחירת סיסמה: ${e.url}\nהקישור אישי, חד-פעמי ובתוקף לזמן מוגבל.`;
	}
	async function C() {
		try {
			[i, a] = await Promise.all([m("gb_admin_list_participants"), m("gb_admin_list_children")]), c = "";
		} catch (e) {
			c = "לא ניתן לטעון את רשימת המשתתפים: " + (e?.message || e);
		}
		try {
			l = (await p({ action: "status" }))?.participants_allowed !== !0;
		} catch {
			l = !0;
		}
		b();
	}
	return {
		view: ee,
		load: C
	};
}
// live/team.ts
var Ba = {
	doctor: "רופא",
	dietitian: "דיאטנית",
	nurse: "אחות / איש מקצוע",
	parent: "הורה",
	patient: "חולי סוכרת"
}, Va = [
	["glucose.view", "מדידות סוכר"],
	["meals.view", "יומן אכילה"],
	["insights.view", "דפוסים"],
	["reports.view", "דוחות"],
	["activity.view", "פעילות גופנית"]
], Ha = {
	only_synthetic_while_locked: "במצב הנוכחי אפשר להזמין רק אנשי קשר לניסיון: ‎@example.invalid או טלפון ‎+97200…",
	contact_exists: "איש הקשר כבר רשום במערכת",
	bad_contact: "דוא״ל או טלפון לא תקינים",
	bad_name: "שם לא תקין",
	forbidden: "אין הרשאה לרשומה זו",
	already_has_data: "לרשומה כבר יש נתונים",
	email_required_for_link: "לשליחת קישור הזמנה נדרשת כתובת דוא״ל (כניסה בטלפון תתאפשר אחרי חיבור ספק SMS)"
}, Ua = (e) => `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`;
function Wa({ D: e, sb: t, reboot: n }) {
	let r = null, i = /* @__PURE__ */ new Set(), a = !1, o = async (e) => {
		let n = await t().functions.invoke("gb-participant", { body: e });
		if (n.error) {
			let e = "error";
			try {
				let t = await n.error.context.json();
				e = (t.error || e) + (t.detail ? ": " + t.detail : "");
			} catch {}
			throw Error(e);
		}
		return n.data;
	}, s = (t) => {
		let n = String(t?.message || t);
		e.toast(Ha[n.split(":")[0]] || "לא נשמר: " + n);
	};
	async function c(n) {
		for (let t of Object.keys(e.state.grants)) delete e.state.grants[t];
		for (let r of n) {
			let n = await t().rpc("gb_owner_team", { p_child: r });
			if (!n.error) for (let t of n.data.professionals || []) {
				let n = t.expires_at ? /* @__PURE__ */ new Date(new Date(t.expires_at).getTime() - 864e5) : /* @__PURE__ */ new Date();
				e.state.grants[`${t.user_id}~${r}`] = {
					childId: r,
					uid: t.user_id,
					label: `${t.name} · ${Ba[t.label] || "איש מקצוע"}`,
					expires: Ua(n),
					revoked: !!t.revoked,
					perms: Object.fromEntries((t.grants || []).map((e) => [e, 1]))
				};
			}
		}
	}
	function l() {
		i.add(e.state.parentChild), clearTimeout(r), r = setTimeout(async () => {
			let r = [...i];
			i.clear();
			let a = "";
			for (let n of r) {
				for (let r of Object.values(e.state.grants)) {
					if (r.childId !== n || !r.uid) continue;
					let e = r.revoked ? await t().rpc("gb_owner_revoke", {
						p_user: r.uid,
						p_child: n
					}) : await t().rpc("gb_owner_set_grants", {
						p_user: r.uid,
						p_child: n,
						p_grants: Object.keys(r.perms),
						p_expires: r.expires
					});
					e.error && (a = e.error.message);
				}
				let r = await t().from("gb_children").update({
					show_sugar: !!e.state.childSettings.showSugar,
					child_can_edit: !!e.state.childSettings.childCanEdit
				}).eq("id", n);
				r.error && (a = r.error.message);
			}
			a ? (e.toast("לא נשמר: " + (/expiry/.test(a) ? "תאריך התוקף חייב להיות בשנה הקרובה" : a)), n()) : e.toast("נשמר");
		}, 500);
	}
	function u() {
		let t = e.CHILDREN[e.state.parentChild]?.name || "";
		return `<div class="card" id="gb-invite-card" style="margin-top:14px"><h3>הזמנה לרשומה של ${e.esc(t)}</h3>
      <form id="gb-oi" class="grid" style="gap:8px">
        <label>שם<br><input type="text" id="oi-name" style="width:100%" maxlength="80" required></label>
        <label>דוא״ל או טלפון<br><input type="text" id="oi-contact" style="width:100%" dir="ltr" required placeholder="name@example.invalid"></label>
        <label>תפקיד<br><select id="oi-label"><option value="doctor">רופא</option><option value="dietitian">דיאטנית</option><option value="nurse">אחות / איש מקצוע</option><option value="parent">הורה נוסף</option></select></label>
        <div id="oi-areas"><div class="small muted">מה איש המקצוע רשאי לראות (כל השאר חסום):</div>
          <div class="row small">${Va.map(([e, t]) => `<label><input type="checkbox" data-oi="${e}" ${e === "glucose.view" ? "checked" : ""}> ${t}</label>`).join("")}</div>
          <label class="small">תוקף <input type="number" id="oi-days" value="30" min="1" max="365" style="width:70px"> ימים</label></div>
        <div class="row"><button class="btn" type="submit">הכנת הזמנה</button><button class="btn ghost" type="button" id="oi-cancel">ביטול</button></div>
        <div class="small muted">ההזמנה מוכנה ונשמרת, אך לא נשלחת. הכניסה של המוזמן חסומה עד שהמערכת תעבור לתשתית מבודדת. כרגע: אנשי קשר לניסיון בלבד.</div>
      </form></div>`;
	}
	function d() {
		return "<div class=\"card\" id=\"gb-child-card\" style=\"margin-top:14px\"><h3>הוספת ילד / מטופל לחשבון</h3>\n      <form id=\"gb-oc\" class=\"grid\" style=\"gap:8px\"><label>שם<br><input type=\"text\" id=\"oc-name\" style=\"width:100%\" maxlength=\"80\" required></label>\n      <label class=\"small\"><input type=\"checkbox\" id=\"oc-seed\"> מלא 14 ימי נתוני ניסיון סינתטיים (לא מסומן = מתחיל ריק)</label>\n      <div class=\"row\"><button class=\"btn\" type=\"submit\">הוספה</button><button class=\"btn ghost\" type=\"button\" id=\"oc-cancel\">ביטול</button></div></form></div>";
	}
	function f() {
		let e = document.getElementById("invite");
		e && (e.textContent = "+ הזמנת איש מקצוע או הורה נוסף", e.insertAdjacentHTML("afterend", " <button class=\"btn ghost\" id=\"gb-addchild\">+ הוספת ילד / מטופל</button>"), e.onclick = () => {
			document.getElementById("gb-child-card")?.remove(), document.getElementById("gb-invite-card") || (document.getElementById("gb-addchild").insertAdjacentHTML("afterend", u()), p());
		}, document.getElementById("gb-addchild").onclick = () => {
			document.getElementById("gb-invite-card")?.remove(), document.getElementById("gb-child-card") || (document.getElementById("gb-addchild").insertAdjacentHTML("afterend", d()), m());
		}, a && (a = !1, e.onclick()));
	}
	function p() {
		let t = (e) => document.getElementById(e), r = () => {
			t("oi-areas").style.display = t("oi-label").value === "parent" ? "none" : "";
		};
		t("oi-label").onchange = r, t("oi-cancel").onclick = () => t("gb-invite-card").remove(), t("gb-oi").onsubmit = async (r) => {
			r.preventDefault();
			let i = t("gb-oi").querySelector("button[type=submit]");
			i.disabled = !0;
			let a = [...document.querySelectorAll("[data-oi]:checked")].map((e) => e.dataset.oi);
			try {
				let r = await o({
					action: "owner_invite",
					child_id: e.state.parentChild,
					name: t("oi-name").value.trim(),
					contact: t("oi-contact").value.trim(),
					label: t("oi-label").value,
					grants: a,
					days: Number(t("oi-days").value || 30)
				});
				if (r.token_hash) {
					let n = `${location.origin}${location.pathname}?join=${encodeURIComponent(r.token_hash)}`, i = t("oi-name")?.value || "", a = String(t("oi-contact")?.value || "").trim(), o = `שלום ${i},\nהוזמנת להצטרף ל-GlucoBuddy AI (סביבת ניסיון).\nלכניסה ובחירת סיסמה: ${n}\nהקישור אישי, חד-פעמי ובתוקף לזמן מוגבל.`;
					t("gb-invite-card").innerHTML = `<h3>📨 הזמנה אישית מוכנה — ${e.esc(i)}</h3><div class="row"><input type="text" id="oi-link" readonly value="${e.esc(n)}" style="flex:1;min-width:0" dir="ltr"><button class="btn" id="oi-copy">העתקה</button></div>
            <div class="row" style="margin-top:8px">${a.includes("@") ? `<a class="btn" href="mailto:${encodeURIComponent(a)}?subject=%D7%94%D7%96%D7%9E%D7%A0%D7%94%20%D7%9C-GlucoBuddy%20AI&body=${encodeURIComponent(o)}">✉️ שליחה בדוא״ל</a>` : ""}<a class="btn ghost" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(o)}">💬 שליחה בוואטסאפ</a></div>
            <div class="small muted" style="margin-top:6px">חד-פעמי ובתוקף לזמן מוגבל. המוזמן בוחר סיסמה ונכנס ישירות ל-GlucoBuddy, ורואה רק את מה שהגדרתם לו.</div>`, t("oi-copy").onclick = async () => {
						t("oi-link").select();
						try {
							await navigator.clipboard.writeText(n), e.toast("הקישור הועתק");
						} catch {
							e.toast("סמנו והעתיקו ידנית");
						}
					};
					return;
				}
				e.toast("ההזמנה הוכנה ונשמרה (לא נשלחה). הכניסה חסומה עד ההפרדה."), n();
			} catch (e) {
				s(e), i.disabled = !1;
			}
		};
	}
	function m() {
		let r = (e) => document.getElementById(e);
		r("oc-cancel").onclick = () => r("gb-child-card").remove(), r("gb-oc").onsubmit = async (i) => {
			i.preventDefault();
			let a = r("gb-oc").querySelector("button[type=submit]");
			a.disabled = !0;
			let c = await t().rpc("gb_create_child_in", {
				p_name: r("oc-name").value.trim(),
				p_consent_version: "staging-synthetic-only",
				p_root: e.state.gbAccountRoot || null
			});
			if (c.error) e.toast("לא נשמר: " + c.error.message), a.disabled = !1;
			else {
				if (r("oc-seed").checked) try {
					await o({
						action: "owner_seed",
						child_id: c.data
					});
				} catch (e) {
					s(e);
				}
				e.state.parentChild = c.data, e.toast("נוסף לחשבון"), n();
			}
		};
	}
	return {
		loadGrants: c,
		schedulePersist: l,
		decorate: f
	};
}
// live/support.ts
var Ga = {
	patient: "משתמש חולה סוכרת",
	parent: "הורה",
	child: "ילד",
	doctor: "רופא",
	dietitian: "דיאטנית",
	nurse: "אחות / איש מקצוע"
}, Ka = {
	active: ["פעיל", "p-ok"],
	suspended: ["מושהה", "p-warn"],
	revoked: ["בוטל", "p-bad"]
};
function qa({ D: e, cfg: t, sb: n, adminName: r, onView: i }) {
	let a = String(t.daliaUrl).replace(/dashboard\/?$/, "user-management"), o = (e) => document.getElementById(e), s = async (e, t = {}) => {
		let r = await n().rpc(e, t);
		if (r.error) throw Error(r.error.message);
		return r.data;
	}, c = async (e) => {
		let t = await n().functions.invoke("gb-participant", { body: e });
		if (t.error) {
			let e = "error";
			try {
				e = (await t.error.context.json()).error || e;
			} catch {}
			throw Error(e);
		}
		return t.data;
	}, l = (e) => e ? new Date(e).toLocaleString("he-IL") : "", u = (t, n = "") => `<div class="locked" id="gb-support-banner" style="margin-bottom:14px"><div class="row space"><b>🛡️ מצב מנהל־על מזוהה: ${e.esc(r())}</b>
    <a class="btn ghost" href="${a}">↩ חזרה לניהול המשתמשים</a></div>
    <div class="small" style="margin-top:4px">אתה צופה בחשבון של <b>${e.esc(t)}</b>. אין התחזות: הכניסה היא בזהות שלך, כל פעולה נרשמת בשמך וגם ביומן הגישה של הלקוח.${n}</div></div>`;
	async function d(t) {
		let n = document.getElementById("app"), r = document.getElementById("switcher");
		r && (r.innerHTML = ""), n.innerHTML = "<div style=\"padding:40px;text-align:center\">טוען…</div>";
		let a, f;
		try {
			a = (await s("gb_admin_list_participants")).find((e) => e.user_id === t), f = await s("gb_support_overview", { p_owner: t });
		} catch (t) {
			n.innerHTML = `<div style="max-width:720px;margin:30px auto;padding:0 16px">${u("—")}<div class="card">לא ניתן לטעון: ${e.esc(t.message)}</div></div>`;
			return;
		}
		if (!a) {
			n.innerHTML = `<div style="max-width:720px;margin:30px auto;padding:0 16px">${u("—")}<div class="card">החשבון לא נמצא ב-GlucoBuddy.</div></div>`;
			return;
		}
		document.title = `GlucoBuddy AI — ניהול חשבון ${a.display_name} (מנהל־על)`;
		let p = {};
		for (let e of f.records) try {
			p[e.id] = await s("gb_owner_team", { p_child: e.id });
		} catch {
			p[e.id] = {
				guardians: [],
				professionals: []
			};
		}
		let m = Ka[a.status] || [a.status, "p-gray"], h = f.records.map((t) => {
			let n = p[t.id];
			return `<tr><td><b>${e.esc(t.name)}</b>${t.is_account ? " <span class=\"pill p-blue\">חשבון</span>" : t.account_root ? " <span class=\"small muted\">(בתוך חשבון)</span>" : ""}</td>
        <td class="small">${(n.guardians || []).map((t) => `${e.esc(t.name)}${t.is_self ? " (מנהל/ת)" : " · " + (Ga[t.label] || "")}`).join("<br>") || "—"}</td>
        <td class="small">${(n.professionals || []).map((n) => `${e.esc(n.name)} · ${Ga[n.label] || ""} ${n.revoked ? "<span class=\"pill p-bad\">בוטל</span>" : `<span class="pill p-ok">${(n.grants || []).length} תחומים</span> <button class="btn danger" data-sp-revoke="${n.user_id}|${t.id}">ביטול הרשאות</button>`}`).join("<br>") || "—"}</td></tr>`;
		}).join(""), g = f.consent_until;
		n.innerHTML = `<div style="max-width:980px;margin:20px auto;padding:0 16px">${u(`${a.display_name} (${a.email || a.phone || ""})`)}
      <div class="grid g2">
        <div class="card"><h3>החשבון</h3><table>
          <tr><th>סוג</th><td>${Ga[a.label] || a.label}</td></tr>
          <tr><th>גישה</th><td><span class="pill ${m[1]}">${m[0]}</span></td></tr>
          <tr><th>הזמנה וכניסה</th><td>${a.last_sign_in_at ? `<span class="pill p-ok">✅ נכנס/ה</span> ${l(a.last_sign_in_at)}` : a.link_issued_at ? "<span class=\"pill p-warn\">📨 הוזמן/ה · ממתין לכניסה</span>" : "<span class=\"pill p-gray\">טרם הוזמן</span>"}</td></tr>
        </table>
        <div class="row" style="margin-top:10px">
          ${a.gb_only ? "<button class=\"btn ghost\" id=\"sp-link\">📨 קישור הזמנה / כניסה חדש</button>" : "<span class=\"small muted\">חשבון אורין קר: נכנס עם פרטי ההתחברות של אורין קר</span>"}
          ${a.status === "active" ? "<button class=\"btn danger\" id=\"sp-suspend\">השעיה</button>" : "<button class=\"btn\" id=\"sp-activate\">הפעלה מחדש</button>"}
        </div><div id="sp-link-box"></div></div>
        <div class="card"><h3>צפייה בנתוני הלקוח</h3>
          ${f.session ? `<div class="small">צפייה פעילה עד ${l(f.session.expires_at)} · סיבה: ${e.esc(f.session.reason)}</div><div class="row" style="margin-top:8px"><button class="btn" id="sp-continue">המשך צפייה (קריאה בלבד)</button><button class="btn ghost" id="sp-end">סיום צפייה</button></div>` : g ? `<div class="small">הלקוח אישר גישת תמיכה עד <b>${l(g)}</b>.</div>
              <label class="small" style="display:block;margin-top:8px">סיבת הצפייה (תירשם ביומן הלקוח)<br><input type="text" id="sp-reason" style="width:100%" maxlength="300" placeholder="למשל: בדיקת תקלה בגרף לבקשת הלקוח"></label>
              <div class="row" style="margin-top:8px"><button class="btn" id="sp-start">פתיחת צפייה · קריאה בלבד · 60 דקות</button></div>` : "<div class=\"locked\"><b>🔒 אין הסכמת לקוח</b><div class=\"small\" style=\"margin-top:4px\">צפייה במידע הרפואי מחייבת הסכמה של הלקוח. הלקוח מאשר בחשבון שלו: \"הרשאות ושיתוף\" ← \"גישת תמיכה\". ניהול החשבון (סטטוס, הזמנות, הרשאות) זמין גם בלי הסכמה, בלי מידע רפואי.</div></div>"}
          <div class="small muted" style="margin-top:8px">במצב צפייה אין אפשרות לשנות נתונים רפואיים. הבדיקה נעשית בשרת ובמסד הנתונים.</div></div>
      </div>
      <div class="card" style="margin-top:14px"><h3>חשבונות, בני משפחה ואנשי מקצוע</h3><div style="overflow-x:auto"><table><tr><th>רשומה</th><th>מנהלים / הורים</th><th>אנשי מקצוע והרשאות</th></tr>${h || "<tr><td colspan=\"3\" class=\"muted\">אין רשומות</td></tr>"}</table></div></div>
    </div>`;
		let _ = async (n) => {
			try {
				await s("gb_set_assignment_status", {
					p_user: t,
					p_status: n
				}), e.toast(n === "active" ? "החשבון הופעל מחדש" : "החשבון הושעה");
			} catch (t) {
				e.toast("לא בוצע: " + t.message);
			}
			d(t);
		};
		o("sp-suspend") && (o("sp-suspend").onclick = () => {
			confirm(`להשעות את ${a.display_name}? הגישה תיחסם מיד.`) && _("suspended");
		}), o("sp-activate") && (o("sp-activate").onclick = () => _("active")), o("sp-link") && (o("sp-link").onclick = async () => {
			try {
				let n = await c({
					action: "link",
					user_id: t
				}), r = `${location.origin}${location.pathname}?join=${encodeURIComponent(n.token_hash)}`, i = `שלום ${a.display_name},\nקישור אישי לכניסה ל-GlucoBuddy AI: ${r}\nהקישור חד-פעמי ובתוקף לזמן מוגבל.`;
				o("sp-link-box").innerHTML = `<div class="row" style="margin-top:8px"><input type="text" readonly value="${e.esc(r)}" style="flex:1;min-width:0" dir="ltr">
          ${a.email ? `<a class="btn" href="mailto:${encodeURIComponent(a.email)}?subject=GlucoBuddy%20AI&body=${encodeURIComponent(i)}">✉️ דוא״ל</a>` : ""}<a class="btn ghost" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(i)}">💬 וואטסאפ</a></div>`;
			} catch (t) {
				e.toast("לא בוצע: " + t.message);
			}
		}), document.querySelectorAll("[data-sp-revoke]").forEach((n) => n.onclick = async () => {
			let [r, i] = n.dataset.spRevoke.split("|");
			if (confirm("לבטל את כל ההרשאות של איש המקצוע לרשומה זו?")) {
				try {
					await s("gb_admin_revoke_grants", {
						p_user: r,
						p_child: i
					}), e.toast("ההרשאות בוטלו");
				} catch (t) {
					e.toast("לא בוצע: " + t.message);
				}
				d(t);
			}
		});
		let v = (e) => i({
			uid: t,
			name: a.display_name,
			session: e,
			records: f.records.map((e) => e.id)
		});
		o("sp-start") && (o("sp-start").onclick = async () => {
			let n = String(o("sp-reason").value || "").trim();
			if (n.length < 5) return e.toast("נא לכתוב סיבה (5 תווים לפחות)");
			try {
				v(await s("gb_support_start", {
					p_owner: t,
					p_reason: n
				}));
			} catch (n) {
				e.toast(/no_customer_consent/.test(n.message) ? "אין הסכמת לקוח בתוקף" : "לא בוצע: " + n.message), d(t);
			}
		}), o("sp-continue") && (o("sp-continue").onclick = () => v(f.session.id)), o("sp-end") && (o("sp-end").onclick = async () => {
			try {
				await s("gb_support_end", { p_session: f.session.id });
			} catch {}
			d(t);
		});
	}
	return {
		manage: d,
		banner: u,
		usersUrl: a
	};
}
// live/accounts.ts
var Ja = (e) => `<div style="max-width:620px;margin:40px auto;padding:0 16px">${e}</div>`;
function Ya({ D: e, sb: t, offers: n, onDone: r }) {
	let i = document.getElementById("switcher");
	i && (i.innerHTML = ""), document.getElementById("app").innerHTML = Ja(`<div class="card"><h2 style="margin-top:0">חשבון GlucoBuddy נוסף ממתין לאישורך</h2>
    <p class="small">מנהל המערכת אישר פתיחת חשבון נוסף עבור כתובת הדוא״ל שלך. החשבון נפרד לחלוטין: נתונים, משפחה ואנשי מקצוע משלו. הכניסה נשארת עם אותם פרטי התחברות.</p>
    ${n.map((t) => `<div class="row space" style="padding:8px 0;border-top:1px solid var(--line)"><b>${e.esc(t.name)}</b>
      <div class="row"><button class="btn" data-acc="${t.id}">אישור ופתיחת החשבון</button><button class="btn danger" data-dec="${t.id}">דחייה</button></div></div>`).join("")}
    <div class="row" style="margin-top:10px"><button class="btn ghost" id="gb-offer-later">לא עכשיו</button></div></div>`), document.querySelectorAll("[data-acc]").forEach((n) => n.onclick = async () => {
		let i = await t().rpc("gb_accept_account_offer", { p_offer: n.dataset.acc });
		if (i.error) return e.toast("לא בוצע: " + i.error.message);
		e.toast("החשבון הנוסף נפתח"), e.state.gbAccount = i.data, r(!1);
	}), document.querySelectorAll("[data-dec]").forEach((n) => n.onclick = async () => {
		if (!confirm("לדחות את החשבון הנוסף?")) return;
		let i = await t().rpc("gb_decline_account_offer", { p_offer: n.dataset.dec });
		if (i.error) return e.toast("לא בוצע: " + i.error.message);
		r(!1);
	}), document.getElementById("gb-offer-later").onclick = () => r(!0);
}
function Xa({ D: e, accounts: t, onPick: n }) {
	let r = document.getElementById("switcher");
	r && (r.innerHTML = ""), document.title = "GlucoBuddy AI — בחירת חשבון (STAGING)", document.getElementById("app").innerHTML = Ja(`<div class="card"><h2 style="margin-top:0">בחירת חשבון</h2>
    <p class="small muted">לפרטי ההתחברות שלך משויכים כמה חשבונות GlucoBuddy נפרדים. הנתונים, המשפחה ואנשי המקצוע של כל חשבון נפרדים.</p>
    <div class="grid" style="gap:8px">${t.map((t) => `<button class="btn ghost" style="text-align:start;padding:12px" data-pick="${t.id}">🗂️ <b>${e.esc(t.name)}</b>${t.count > 1 ? ` <span class="small muted">· ${t.count} רשומות</span>` : ""}</button>`).join("")}</div></div>`), document.querySelectorAll("[data-pick]").forEach((e) => e.onclick = () => n(e.dataset.pick));
}
async function Za({ D: e, sb: t, anchor: n }) {
	let r = await t().rpc("gb_my_support_consent");
	if (r.error || !n?.isConnected) return;
	let i = r.data?.until, a = r.data?.sessions || [], o = (e) => new Date(e).toLocaleString("he-IL");
	n.insertAdjacentHTML("afterend", `<div class="card" id="gb-consent-card" style="margin-top:14px"><h3>🛡️ גישת תמיכה של מנהל המערכת</h3>
    <div class="small">${i ? `מאושרת עד <b>${o(i)}</b>. מנהל המערכת יכול לצפות בחשבון (קריאה בלבד) לצורך תמיכה ובדיקת תקלות, עם סיבה מתועדת.` : "לא מאושרת. מנהל המערכת יכול לנהל את החשבון (סטטוס, הזמנות), אבל לא לצפות במידע הרפואי."}</div>
    <div class="row" style="margin-top:8px">${i ? "<button class=\"btn danger\" id=\"gb-consent-off\">ביטול ההסכמה עכשיו</button>" : "<button class=\"btn\" id=\"gb-consent-on\">אישור גישת תמיכה ל-7 ימים</button>"}</div>
    ${a.length ? `<div class="small muted" style="margin-top:8px">צפיות אחרונות: ${a.map((t) => `${o(t.started_at)} (${e.esc(t.reason)})`).join(" · ")}</div>` : ""}
    <div class="small muted" style="margin-top:6px">כל צפייה נרשמת גם ב"יומן גישה ופעולות". אין אפשרות לשינוי נתונים רפואיים במצב תמיכה.</div></div>`);
	let s = async (r) => {
		let i = await t().rpc("gb_set_support_consent", { p_days: r });
		e.toast(i.error ? "לא נשמר: " + i.error.message : r ? "גישת התמיכה אושרה" : "ההסכמה בוטלה"), document.getElementById("gb-consent-card")?.remove(), Za({
			D: e,
			sb: t,
			anchor: n
		});
	}, c = document.getElementById("gb-consent-on");
	c && (c.onclick = () => s(7));
	let l = document.getElementById("gb-consent-off");
	l && (l.onclick = () => s(0));
}
async function Qa({ D: e, gbAuth: t, key: n, onDone: r }) {
	let i = document.getElementById("switcher");
	i && (i.innerHTML = ""), document.title = "GlucoBuddy AI — חשבון נוסף (STAGING)";
	let a = document.getElementById("app"), o = await t.rpc("gb_offer_preview", { p_key: n }), s = o.data || {};
	if (o.error || !s.ok) {
		a.innerHTML = Ja(`<div class="card"><h2 style="margin-top:0">הקישור אינו בתוקף</h2><p>${s.status === "accepted" ? "החשבון הזה כבר שויך." : s.expired ? "תוקף הקישור פג." : "הקישור שגוי או בוטל."} פנו למנהל המערכת לקישור חדש.</p><a class="btn ghost" href="${location.pathname}">לכניסה ל-GlucoBuddy</a></div>`);
		return;
	}
	let c = async (i) => {
		let a = await t.rpc("gb_claim_account_offer", { p_key: n });
		a.error ? i.innerHTML = /wrong_account/.test(a.error.message) ? `<span class="pill p-bad">המשתמש שהתחבר אינו בעל החשבון שאליו נשלח הקישור (${e.esc(s.email_hint || "")}). החשבון לא שויך.</span>` : `<span class="pill p-bad">לא בוצע: ${e.esc(a.error.message)}</span>` : (e.state.gbAccount = a.data, e.toast("החשבון הנוסף נפתח ושויך לפרטי ההתחברות שלך"), history.replaceState(null, "", location.pathname), r());
	}, l = async () => {
		let { data: { session: n } } = await t.auth.getSession(), r = `<h2 style="margin-top:0">חשבון GlucoBuddy נוסף: ${e.esc(s.name)}</h2>
      <p class="small">מנהל המערכת פתח עבורך חשבון נוסף ונפרד (נתונים, משפחה ואנשי מקצוע משלו). הוא ישויך לחשבון הקיים של <b dir="ltr">${e.esc(s.email_hint || "")}</b>, עם אותם פרטי התחברות.</p>`;
		n ? (a.innerHTML = Ja(`<div class="card">${r}<p class="small">מחובר/ת כעת כ-<b dir="ltr">${e.esc(n.user.email || "")}</b>.</p>
        <div class="row"><button class="btn" id="cl-ok">אישור שיוך החשבון</button><button class="btn ghost" id="cl-other">התחברות עם חשבון אחר</button></div><div id="cl-msg" class="small" style="margin-top:8px"></div></div>`), document.getElementById("cl-ok").onclick = () => c(document.getElementById("cl-msg")), document.getElementById("cl-other").onclick = async () => {
			await t.auth.signOut({ scope: "local" }), l();
		}) : (a.innerHTML = Ja(`<div class="card">${r}
      <p class="small">כדי לשייך, התחברו עם פרטי ההתחברות של החשבון הקיים:</p>
      <form id="cl-form" class="grid" style="gap:10px">
        <label>דוא״ל<br><input type="text" inputmode="email" autocomplete="username" id="cl-email" style="width:100%" dir="ltr" placeholder="${e.esc(s.email_hint || "")}" required></label>
        <label>סיסמה<br><input type="password" autocomplete="current-password" id="cl-pass" style="width:100%;font:inherit;border:1px solid var(--line);border-radius:8px;padding:6px 8px;background:#fff" required></label>
        <div class="row"><button class="btn" type="submit">כניסה ואישור שיוך</button></div><div id="cl-msg" class="small"></div>
      </form>
      <div class="small muted" style="margin-top:8px">עוד לא הגדרתם סיסמה לחשבון הקיים? פתחו קודם את קישור ההזמנה המקורי שקיבלתם, או בקשו ממנהל המערכת קישור הזמנה חדש.</div></div>`), document.getElementById("cl-form").onsubmit = async (e) => {
			e.preventDefault();
			let n = document.getElementById("cl-msg");
			n.textContent = "מתחבר…", (await t.auth.signInWithPassword({
				email: document.getElementById("cl-email").value.trim(),
				password: document.getElementById("cl-pass").value
			})).error ? n.innerHTML = "<span class=\"pill p-bad\">פרטי התחברות שגויים</span>" : c(n);
		});
	};
	l();
}
async function $a({ D: e, gbAuth: t, onBack: n }) {
	let { data: { session: r } } = await t.auth.getSession();
	if (!r) return n();
	let i = document.getElementById("switcher");
	i && (i.innerHTML = ""), document.title = "GlucoBuddy AI — החשבון שלי (STAGING)";
	let a = r.user.user_metadata || {}, o = "font:inherit;border:1px solid var(--line);border-radius:8px;padding:6px 8px;background:#fff";
	document.getElementById("app").innerHTML = Ja(`<div class="card"><div class="row space"><h2 style="margin:0">⚙️ החשבון שלי</h2><button class="btn ghost" id="as-back">↩ חזרה</button></div>
    <table style="margin-top:10px"><tr><th>שם</th><td>${e.esc(a.full_name || "")}</td></tr><tr><th>דוא״ל (שם המשתמש)</th><td dir="ltr" style="text-align:right">${e.esc(r.user.email || "")}</td></tr>
      ${a.contact_phone ? `<tr><th>טלפון</th><td dir="ltr" style="text-align:right">${e.esc(a.contact_phone)}</td></tr>` : ""}
      <tr><th>כתובת הכניסה</th><td dir="ltr" style="text-align:right">${e.esc(location.origin + location.pathname)}</td></tr></table></div>
    <div class="card" style="margin-top:14px"><h3>שינוי סיסמה</h3>
      <form id="as-form" class="grid" style="gap:10px">
        <label>סיסמה נוכחית<br><input type="password" autocomplete="current-password" id="as-cur" style="width:100%;${o}" required></label>
        <label>סיסמה חדשה (10 תווים לפחות, אותיות וספרות)<br><input type="password" autocomplete="new-password" id="as-new" style="width:100%;${o}" required></label>
        <label>אימות סיסמה חדשה<br><input type="password" autocomplete="new-password" id="as-new2" style="width:100%;${o}" required></label>
        <div class="row"><button class="btn" type="submit">שמירת הסיסמה החדשה</button><span id="as-msg" class="small"></span></div>
      </form><div class="small muted" style="margin-top:6px">הסיסמה נשמרת רק במנגנון האימות המאובטח. אף אחד, גם לא מנהל המערכת, לא יכול לראות אותה.</div></div>`), document.getElementById("as-back").onclick = () => n(), document.getElementById("as-form").onsubmit = async (n) => {
		n.preventDefault();
		let i = (e) => document.getElementById(e), a = i("as-msg"), o = i("as-cur").value, s = i("as-new").value, c = i("as-new2").value, l = s.length < 10 ? "סיסמה של 10 תווים לפחות" : !/[A-Za-z\u0590-\u05FF]/.test(s) || !/\d/.test(s) ? "הסיסמה צריכה לכלול אותיות וספרות" : s === c ? s === o ? "הסיסמה החדשה זהה לנוכחית" : "" : "הסיסמאות אינן זהות";
		if (l) {
			a.innerHTML = `<span class="pill p-bad">${l}</span>`;
			return;
		}
		if (a.textContent = "שומר…", (await t.auth.signInWithPassword({
			email: r.user.email,
			password: o
		})).error) {
			a.innerHTML = "<span class=\"pill p-bad\">הסיסמה הנוכחית שגויה</span>";
			return;
		}
		let u = await t.auth.updateUser({ password: s });
		i("as-cur").value = "", i("as-new").value = "", i("as-new2").value = "", a.innerHTML = u.error ? `<span class="pill p-bad">לא נשמר: ${e.esc(u.error.message)}</span>` : "<span class=\"pill p-ok\">הסיסמה עודכנה</span>";
	};
}
// live/live.ts
var G = window, K = G.GB_CONFIG, q = G.__gbDemo, J = Oa(K.url, K.anonKey, {
	db: { schema: "glucobuddy" },
	auth: {
		storageKey: "gb-participant-auth",
		persistSession: !0,
		autoRefreshToken: !0,
		detectSessionInUrl: !1
	}
}), eo = Oa(K.url, K.anonKey, {
	db: { schema: "glucobuddy" },
	auth: {
		persistSession: !0,
		autoRefreshToken: !0,
		detectSessionInUrl: !1
	}
}), Y = J, to = !1, no = !1, X = null, ro = "", io = !1, ao = 0, oo = {
	gb_guardian: {
		key: "parent",
		title: "הורה",
		icon: "👩"
	},
	gb_child: {
		key: "child",
		title: "ילד",
		icon: "🧒"
	},
	gb_clinician: {
		key: "doctor",
		title: "רופא",
		icon: "🩺"
	},
	gb_dietitian: {
		key: "diet",
		title: "דיאטנית",
		icon: "🥗"
	},
	gb_professional: {
		key: "diet",
		title: "איש מקצוע",
		icon: "🩺"
	}
}, so = {
	meal: {
		kind: "meal",
		ic: "🍽️"
	},
	activity: {
		kind: "sport",
		ic: "⚽"
	},
	sleep_start: {
		kind: "sleep",
		ic: "🌙"
	},
	sleep_end: {
		kind: "wake",
		ic: "☀️"
	},
	illness: {
		kind: "sick",
		ic: "🤒"
	}
}, co = {
	meal: "meal",
	sport: "activity",
	sleep: "sleep_start",
	wake: "sleep_end",
	sick: "illness"
}, lo = {
	approved: "מאושר",
	pending: "ממתין",
	rejected: "נדחה"
}, uo = (e) => String(e).padStart(2, "0"), fo = (e) => e.getHours() * 60 + e.getMinutes(), po = (e) => new Date(e.getFullYear(), e.getMonth(), e.getDate()), Z = "", mo = !1, ho = [], go = [];
function _o(e, t) {
	q.state.gbPatient = e;
	let n = {
		childId: e,
		label: "איש מקצוע",
		expires: "2099-12-31",
		revoked: !1,
		perms: {}
	};
	for (let r of t) r.user_id === Z && r.child_id === e && !r.revoked_at && (n.perms[`${r.domain}.${r.action}`] = 1, n.expires = String(r.expires_at).slice(0, 10));
	q.state.grants[Z] = n;
}
var vo = null, yo = {};
function bo(e, t, n = !0) {
	let r = document.getElementById("app");
	r.innerHTML = `<div style="max-width:560px;margin:40px auto;padding:0 16px"><div class="card"><h2 style="margin-top:0">${q.esc(e)}</h2><p>${q.esc(t)}</p>${n ? `<a class="btn" href="${K.daliaUrl}">↩ חזרה לאורין קר</a>` : ""}</div></div>`;
	let i = document.getElementById("switcher");
	i && (i.innerHTML = ""), document.title = "GlucoBuddy AI";
}
async function xo(e, t, n) {
	let r = [];
	for (let i = 0;; i += 1e3) {
		let a = Y.from("gb_readings").select("value_mgdl,measured_at,source").eq("child_id", e).gte("measured_at", t.toISOString());
		n && (a = a.lt("measured_at", n.toISOString()));
		let o = await a.order("measured_at").range(i, i + 999);
		if (o.error) throw o.error;
		if (r.push(...o.data || []), !o.data || o.data.length < 1e3) break;
	}
	return r;
}
async function So(e, t) {
	let n = 864e5, r = [];
	for (let e = t.getTime(); e < Date.now() - 2 * n; e += 2 * n) r.push(new Date(e));
	return r.length || r.push(t), (await Promise.all(r.map((t, n) => xo(e, t, r[n + 1] || null)))).flat();
}
function Co(e, t, n) {
	let r = [...Array(14)].map(() => Array(288).fill(null)), i = -1;
	for (let n of e) {
		let e = new Date(n.measured_at), a = 13 - Math.round((po(e).getTime() - t.getTime()) / -864e5);
		if (a < 0 || a > 13) continue;
		let o = Math.min(287, Math.floor(fo(e) / 5));
		r[a][o] = Math.round(Number(n.value_mgdl)), a === 13 && (i = Math.max(i, o));
	}
	let a = i >= 0 ? i : Math.floor(n / 5);
	return r[13] = r[13].map((e, t) => t <= a ? e : void 0), {
		cgm: r,
		today: r[13].slice(),
		lastSlot: i
	};
}
function wo(e) {
	let t = so[e.type] || {
		kind: e.type,
		ic: "•"
	}, n = new Date(e.occurred_at);
	return {
		id: e.id,
		dbId: e.id,
		childId: e.child_id,
		t: `${uo(n.getHours())}:${uo(n.getMinutes())}`,
		kind: t.kind,
		ic: e.payload?.ic || t.ic,
		text: e.payload?.text || t.kind,
		carbs: e.payload?.carbs_g ?? void 0,
		food: e.payload?.food,
		qty: e.payload?.qty,
		items: Array.isArray(e.payload?.items) ? e.payload.items : void 0,
		by: e.reported_by && e.reported_by === yo[e.child_id] ? "u-child" : e.reported_by,
		onBehalf: !!e.on_behalf,
		at: e.occurred_at,
		status: lo[e.status] || e.status,
		pending: e.status === "pending"
	};
}
async function To() {
	try {
		let e = (G.__gbBuild || {}).v;
		if (!e) return !1;
		let t = (await (await fetch(location.pathname + "?fresh=" + Date.now(), { cache: "no-store" })).text()).match(/live\.js\?v=([a-f0-9]+)/), n = "gb-reloaded-for";
		if (t && t[1] !== e && sessionStorage.getItem(n) !== t[1]) return sessionStorage.setItem(n, t[1]), location.reload(), !0;
	} catch {}
	return !1;
}
async function Q() {
	if (await To()) return;
	let e = new URLSearchParams(location.search).get("join");
	if (e) return Zo(e);
	let t = new URLSearchParams(location.search).get("account");
	if (t) return Qa({
		D: q,
		gbAuth: J,
		key: t,
		onDone: () => Q()
	});
	let { data: { session: n } } = await J.auth.getSession();
	Y = J, to = !1;
	let r = await eo.auth.getSession();
	if (no = !!r.data.session, !n && r.data.session && (n = r.data.session, Y = eo, to = !0), !n) return Xo();
	Z && Z !== n.user.id && ko(), Z = n.user.id;
	let i = await Y.rpc("gb_feature_state");
	if (i.error) return bo("לא ניתן לאמת את מצב המערכת", "החיבור למסד הנתונים של GlucoBuddy אינו זמין כרגע, ולכן המערכת מוצגת ככבויה. הגישה למידע חסומה.");
	if (!i.data?.enabled) return bo("המערכת כבויה", "GlucoBuddy כבויה כרגע במתג. הגישה למידע ולפעולות חסומה לכל המשתמשים.");
	if (!i.data?.label) return bo("אין שיוך", "המשתמש שלך אינו משויך לתפקיד ב-GlucoBuddy. פנו למנהל המערכת.");
	let a = await Y.from("gb_users").select("id,role,display_name").eq("id", Z).maybeSingle();
	if (a.error || !a.data) return bo("ההרשמה לא הושלמה", "המשתמש שלך משויך, אבל עדיין לא נוצר לו פרופיל GlucoBuddy.");
	let o = oo[a.data.role];
	if (!o) return bo("אין גישה", "לתפקיד שלך אין ממשק במערכת זו.");
	mo = i.data?.can_administer === !0;
	let s = new URLSearchParams(location.search).get("support");
	if (s) {
		if (!mo) return bo("אין הרשאה", "ניהול חשבון לקוח מותר למנהל־על מורשה בלבד. ההרשאה נבדקת בשרת.", !1);
		if (!X || X.uid !== s) return X = null, Qo.manage(s);
	} else X = null;
	if (!X && !io && (i.data?.label === "parent" || i.data?.label === "patient")) {
		let e = await Y.rpc("gb_my_pending_offers");
		if (!e.error && Array.isArray(e.data) && e.data.length) return Ya({
			D: q,
			sb: () => Y,
			offers: e.data,
			onDone: (e) => {
				io = e, Q();
			}
		});
	}
	let c = await Y.from("gb_children").select("id,display_name,show_sugar,child_can_edit,user_id,is_account,account_root").order("created_at");
	if (c.error) return bo("שגיאה בטעינה", c.error.message);
	let l = c.data || [];
	if (ao = 0, q.state.gbAccountRoot = null, X) l = l.filter((e) => X.records.includes(e.id));
	else if (o.key === "parent") {
		let e = l.filter((e) => e.is_account && !e.account_root);
		if (ao = e.length, e.length >= 2) {
			if (!e.some((e) => e.id === q.state.gbAccount)) return Xa({
				D: q,
				accounts: e.map((e) => ({
					id: e.id,
					name: e.display_name,
					count: 1 + l.filter((t) => t.account_root === e.id).length
				})),
				onPick: (e) => {
					q.state.gbAccount = e, q.state.parentChild = e, Q();
				}
			});
			l = l.filter((e) => e.id === q.state.gbAccount || e.account_root === q.state.gbAccount), q.state.gbAccountRoot = q.state.gbAccount;
		} else e.length === 1 && (q.state.gbAccountRoot = e[0].id);
	}
	let u = /* @__PURE__ */ new Date();
	for (let e of Object.keys(q.CHILDREN)) delete q.CHILDREN[e];
	for (let e of Object.keys(q.DATA)) delete q.DATA[e];
	for (let e of Object.keys(q.USERS)) delete q.USERS[e];
	let d = /* @__PURE__ */ new Date(po(u).getTime() - 11232e5), f = {}, p = await Promise.all(l.map((e) => So(e.id, d)));
	l.forEach((e, t) => {
		f[e.id] = p[t];
	});
	let m = Object.values(f).flat();
	vo = m.length ? new Date(m[m.length - 1].measured_at) : null;
	let h = po(vo && vo < po(u) ? vo : u), g = Math.round((u.getTime() - h.getTime()) / 6e4), _ = 0;
	for (let e of l) {
		let t = Co(f[e.id], h, g);
		t.lastSlot >= 0 && (_ = Math.max(_, t.lastSlot * 5)), q.DATA[e.id] = {
			cgm: t.cgm,
			today: t.today
		}, q.CHILDREN[e.id] = {
			id: e.id,
			name: e.display_name,
			age: null,
			f: !0,
			ic: "🧒"
		};
	}
	q.setClock(g, _);
	let v = l.map((e) => e.id);
	yo = Object.fromEntries(l.filter((e) => e.user_id).map((e) => [e.id, e.user_id]));
	let y = /* @__PURE__ */ new Date(h.getTime() - 864e5);
	y.setHours(0, 0, 0, 0), $ = h;
	let [ee, b, x, te] = v.length ? await Promise.all([
		Y.from("gb_events").select("id,child_id,type,occurred_at,payload,status,on_behalf,reported_by").in("child_id", v).gte("occurred_at", y.toISOString()).order("occurred_at"),
		Y.from("care_team_permissions").select("child_id,user_id,domain,action,expires_at,revoked_at").in("child_id", v),
		Y.from("gb_insulin_entries").select("child_id,units_delivered,kind,delivered_at").in("child_id", v).gte("delivered_at", h.toISOString()).order("delivered_at"),
		Y.from("gb_access_log").select("at,actor_id,child_id,what").order("at", { ascending: !1 }).limit(100)
	]) : [
		{ data: [] },
		{ data: [] },
		{ data: [] },
		{ data: [] }
	], ne = (ee.data || []).filter((e) => e.status !== "rejected" && !e.payload?.cancelled), re = ne.filter((e) => new Date(e.occurred_at) >= h);
	q.state.events = re.map(wo), q.state.gbYesterday = ne.filter((e) => new Date(e.occurred_at) < h).map(wo), await Mo([...q.state.events, ...q.state.gbYesterday]), Ao = {
		[Z]: a.data.display_name,
		...Object.fromEntries(l.filter((e) => e.user_id).map((e) => [e.user_id, e.display_name]))
	}, q.state.grants = {};
	for (let e of b.data || []) {
		let t = q.state.grants[e.user_id] ||= {
			childId: e.child_id,
			label: "איש מקצוע",
			expires: String(e.expires_at || "2099-12-31").slice(0, 10),
			revoked: !!e.revoked_at,
			perms: {}
		};
		t.perms[`${e.domain}.${e.action}`] = 1;
	}
	o.key === "parent" && await $o.loadGrants(v), q.state.gbFlags = Object.fromEntries(l.map((e) => [e.id, {
		showSugar: !!e.show_sugar,
		childCanEdit: !!e.child_can_edit
	}])), q.state.insulinBy = {};
	for (let e of x.data || []) {
		let t = new Date(e.delivered_at);
		(q.state.insulinBy[e.child_id] ||= []).push({
			t: `${uo(t.getHours())}:${uo(t.getMinutes())}`,
			type: e.kind === "bolus" ? "בולוס" : e.kind === "basal" ? "בזאלי" : "אחר",
			u: String(e.units_delivered)
		});
	}
	q.state.notes = [];
	let ie = {
		support_session_started: "מנהל המערכת פתח צפייה לצורך תמיכה (קריאה בלבד)",
		support_viewed: "צפייה במסך במצב תמיכה",
		support_session_ended: "צפיית התמיכה הסתיימה",
		support_consent_granted: "אושרה גישת תמיכה",
		support_consent_revoked: "בוטלה גישת תמיכה",
		additional_account_accepted: "נפתח חשבון נוסף (באישורך)"
	};
	q.state.audit = (te.data || []).map((e) => ({
		at: new Date(e.at).toLocaleString("he-IL"),
		actor: e.actor_id === Z ? a.data.display_name : /^support_(session|viewed)/.test(e.what) ? "מנהל המערכת (תמיכה)" : "—",
		role: "",
		child: q.CHILDREN[e.child_id]?.name || "—",
		action: ie[e.what] || e.what,
		result: "הותר"
	}));
	let ae = l[0]?.id, S = (e) => {
		let t = new Date(e);
		return `${uo(t.getHours())}:${uo(t.getMinutes())}`;
	}, C = (e, t) => ne.filter((n) => n.child_id === e && t(n)).pop();
	q.state.sport = Object.fromEntries(v.map((e) => {
		let t = C(e, (e) => e.type === "activity" && /^(התחיל|סיים) ספורט/.test(e.payload?.text || ""));
		return [e, t && /^התחיל ספורט/.test(t.payload.text) ? {
			active: !0,
			since: S(t.occurred_at)
		} : {
			active: !1,
			since: null
		}];
	})), q.state.sleep = Object.fromEntries(v.map((e) => {
		let t = C(e, (e) => e.type === "sleep_start" || e.type === "sleep_end");
		return [e, t?.type === "sleep_start" ? {
			active: !0,
			since: S(t.occurred_at)
		} : {
			active: !1,
			since: null
		}];
	})), ae && (q.state.childSettings.showSugar = !!l[0].show_sugar, q.state.childSettings.childCanEdit = !!l[0].child_can_edit);
	let oe = q.PARENT_TABS, se = oe.findIndex((e) => e.k === "participants"), ce = !X && mo && o.key === "parent";
	!ce && se >= 0 ? oe.splice(se, 1) : ce && se < 0 && oe.push({
		k: "participants",
		n: "ניהול משתתפים",
		ic: "👥"
	}), !ce && q.state.adultTab.parent === "participants" && (q.state.adultTab.parent = "overview"), go = b.data || [], ho = o.key === "parent" || o.key === "child" ? [] : [...new Set(go.filter((e) => e.user_id === Z && !e.revoked_at && new Date(e.expires_at) > u).map((e) => e.child_id))], ho.length > 1 && _o(ho.includes(q.state.gbPatient) ? q.state.gbPatient : ho[0], go);
	let le = l.find((e) => e.user_id === Z)?.id;
	if (q.USERS[o.key] = {
		id: Z,
		name: X ? X.name : a.data.display_name,
		title: X ? "צפייה כמנהל־על · קריאה בלבד" : i.data?.label === "patient" ? "חולי סוכרת · מנהל/ת החשבון" : o.title,
		role: o.key === "diet" ? "dietitian" : o.key,
		icon: o.icon,
		children: v,
		childId: le || ae
	}, q.state.current = o.key, q.state.parentChild = v.includes(q.state.parentChild) ? q.state.parentChild : ae, Do = "", o.key !== "parent" && o.key !== "child" && !q.state.grants[Z] && (q.state.grants[Z] = {
		childId: ae,
		label: a.data.display_name,
		expires: "1970-01-01",
		revoked: !0,
		perms: {}
	}), !ae) return bo("אין עדיין ילדים", "לא נמצאו ילדים המשויכים למשתמש שלך.");
	q.render();
}
var Eo = {
	guarded: G.guarded,
	addEvent: G.addEvent,
	lastValueCard: G.lastValueCard,
	kpis: G.kpis,
	render: G.render,
	openApprove: G.openApprove
};
G.renderSwitcher = () => {
	let e = document.getElementById("switcher"), t = q.USERS[q.state.current];
	if (X) {
		e.innerHTML = `<button aria-pressed="true">🛡️ ${q.esc(X.name)} · צפייה כמנהל־על</button><button class="cov-btn" id="gb-sp-end">סיום צפייה</button><a class="cov-btn" href="${Qo.usersUrl}" style="text-decoration:none">↩ ניהול המשתמשים</a>`, document.getElementById("gb-sp-end").onclick = async () => {
			try {
				await Y.rpc("gb_support_end", { p_session: X.session });
			} catch {}
			X = null, Q();
		};
		return;
	}
	let n = (ao >= 2 ? "<button class=\"cov-btn\" id=\"gb-switch-acc\">🔀 החלפת חשבון</button>" : "") + (to ? "" : "<button class=\"cov-btn\" id=\"gb-settings\">⚙️ החשבון שלי</button>") + (to ? `<button class="cov-btn" id="gb-other">🔑 כניסה לחשבון אחר</button><a class="cov-btn" href="${K.daliaUrl}" style="text-decoration:none">↩ אורין קר</a>` : `<button class="cov-btn" id="gb-logout">${no ? "↩ חזרה לחשבון הדמו" : "התנתקות"}</button>`);
	e.innerHTML = `${t ? `<button aria-pressed="true">${t.icon} ${q.esc(t.name)} · ${q.esc(t.title)}</button>` : ""}${n}`;
	let r = document.getElementById("gb-logout");
	r && (r.onclick = async () => {
		await J.auth.signOut({ scope: "local" }), location.reload();
	});
	let i = document.getElementById("gb-settings");
	i && (i.onclick = () => $a({
		D: q,
		gbAuth: J,
		onBack: () => Q()
	}));
	let a = document.getElementById("gb-switch-acc");
	a && (a.onclick = () => {
		q.state.gbAccount = null, Q();
	});
	let o = document.getElementById("gb-other");
	o && (o.onclick = () => La({
		D: q,
		cfg: K,
		gbAuth: J,
		onDone: () => Q(),
		back: () => Q()
	}));
};
var Do = "";
G.render = () => {
	Oo && q.state.childScreen !== "sportType" && Jo(), q.state._basket?.length && q.state.childScreen !== "gallery" && q.state.childScreen !== "galleryConfirm" && (q.state._basket = []), q.state.current === "parent" && q.state.gbFlags && Do !== q.state.parentChild && q.state.gbFlags[q.state.parentChild] && (Do = q.state.parentChild, Object.assign(q.state.childSettings, q.state.gbFlags[q.state.parentChild])), q.state.proxy && q.state.proxy.childId || (q.state.gbWhen = null), Eo.render();
	let e = q.USERS[q.state.current];
	document.title = `GlucoBuddy AI — ${e ? e.name : ""} (STAGING)`;
	let t = document.getElementById("main");
	if (document.querySelectorAll("[data-gbedit]").forEach((e) => e.onclick = () => Vo(e.dataset.gbedit)), document.querySelectorAll("[data-gbhist]").forEach((e) => e.onclick = () => Ho(e.dataset.gbhist)), document.querySelectorAll("[data-gbday]").forEach((e) => e.onclick = () => {
		q.state.gbDay = e.dataset.gbday, G.render();
	}), Go(), t && e && e.role !== "parent" && e.role !== "child" && ho.length > 1 && (t.insertAdjacentHTML("afterbegin", `<div class="kid-chips" aria-label="בחירת מטופל">${ho.map((e) => `<button data-gbpatient="${e}" aria-pressed="${q.state.gbPatient === e}">${q.CHILDREN[e]?.ic || "🧒"} ${q.esc(q.CHILDREN[e]?.name || "")}</button>`).join("")}</div>`), t.querySelectorAll("[data-gbpatient]").forEach((e) => e.onclick = () => {
		_o(e.dataset.gbpatient, go), G.render();
	})), t && e?.role === "parent" && q.state.adultTab.parent === "participants" && (t.querySelector(".kid-chips")?.remove(), es.load()), X) {
		let e = document.getElementById("app");
		e && !document.getElementById("gb-support-banner") && e.insertAdjacentHTML("afterbegin", Qo.banner(X.name, " <b>מצב צפייה: קריאה בלבד.</b>"));
		let t = q.state.adultTab.parent || "overview";
		ro !== t && (ro = t, Y.rpc("gb_support_log_view", {
			p_session: X.session,
			p_what: t
		}).then((e) => {
			e.error && (q.toast("תם זמן הצפייה"), X = null, Q());
		}));
	} else t && e?.role === "parent" && q.state.adultTab.parent === "perms" && ($o.decorate(), Za({
		D: q,
		sb: () => Y,
		anchor: document.getElementById("gb-addchild")
	}));
}, G.syncCard = () => {
	let e = G.lastReading();
	return `<div class="card"><h3>מצב סנכרון</h3><table><tr><th>מקור</th><th>נתון אחרון</th><th>מצב</th></tr>${e ? `<tr><td>נתוני ניסיון סינתטיים</td><td>${q.hhmm(e.min)} · ${q.ageText(q.nowMin() - e.min)}</td><td><span class="pill p-gray">⏳ לא עדכני</span></td></tr>` : "<tr><td>נתוני ניסיון סינתטיים</td><td>—</td><td><span class=\"pill p-gray\">אין נתונים</span></td></tr>"}<tr><td>Dexcom</td><td>—</td><td><span class="pill p-warn">לא מחובר</span></td></tr></table>
  <div class="small muted" style="margin-top:6px">STAGING: מוצגים נתוני ניסיון סינתטיים בלבד. הנתון האחרון אינו מדידה חיה ואינו משמש להמלצות.</div></div>`;
}, G.lastValueCard = () => G.lastReading() ? Eo.lastValueCard() : "<div class=\"card stale-box\"><div class=\"small muted\">ערך אחרון שהתקבל</div><div style=\"font-size:20px;font-weight:800;color:#4b5263\">אין נתוני סוכר להיום</div></div>", G.kpis = (e, t) => e ? Eo.kpis(e, t) : `<div class="card small muted">אין מספיק נתונים לחישוב מדדים (${q.esc(t)}).</div>`, G.addEvent = (e) => {
	if (X) return q.toast("מצב תמיכה: קריאה בלבד. לא נשמר שינוי."), null;
	let t = !!(q.state.proxy && q.state.proxy.childId);
	if (t && q.state.gbWhen && !q.state.gbWhen.hm) return q.toast("בחרו שעה, או \"עכשיו\" — לא נשמר"), null;
	let n = t ? Wo() : null;
	if (n && n.getTime() > Date.now() + 6e4) return q.toast("אי אפשר לבחור שעה עתידית — לא נשמר"), null;
	let r = Eo.addEvent(e);
	if (!r) return r;
	n && (r.at = n.toISOString(), r.t = Uo(n), r.kind === "sport" && q.state.sport[r.childId]?.active && (q.state.sport[r.childId].since = r.t), r.kind === "sleep" && q.state.sleep[r.childId]?.active && (q.state.sleep[r.childId].since = r.t), n < $ && (q.state.events = q.state.events.filter((e) => e !== r), (q.state.gbYesterday ||= []).push(r), r.yesterday = !0));
	let i = co[r.kind];
	return i ? r.kind === "sport" && r.text === "התחיל ספורט" ? (r.deferred = !0, r.at = r.at || (/* @__PURE__ */ new Date()).toISOString(), Oo = r, r) : (qo(r, i), r) : (q.state.events = q.state.events.filter((e) => e !== r), q.toast("סוג דיווח זה עדיין לא נשמר במסד הנתונים — לא נשמר"), r);
};
var Oo = null, $ = /* @__PURE__ */ new Date();
function ko() {
	Object.assign(q.state.adultTab, { parent: "overview" }), q.state.gbAccount = null, q.state.gbPatient = null, q.state.proxy = null, q.state.childScreen = "home", q.state.modal = null, q.state.gbDay = "t", q.state.gbWhen = null, q.state._basket = [], ro = "", Do = "", Oo = null;
	let e = document.getElementById("modal-root");
	e && (e.innerHTML = "");
}
var Ao = {}, jo = "id,event_id,changed_at,changed_by,old_occurred_at,new_occurred_at,old_payload,new_payload,old_status,new_status";
async function Mo(e) {
	let t = e.map((e) => e.dbId).filter(Boolean);
	if (!t.length) return;
	let n = await Y.from("gb_event_revisions").select(jo).in("event_id", t).order("id");
	if (!n.error) for (let t of e) t.revs = (n.data || []).filter((e) => e.event_id === t.dbId);
}
var No = (e) => e.old_status === e.new_status && !e.new_payload?.cancelled, Po = (e) => Ao[e] || "משתתף אחר", Fo = (e) => {
	let t = new Date(e);
	return `${t < $ ? t.getTime() >= $.getTime() - 864e5 ? "אתמול " : t.toLocaleDateString("he-IL") + " " : ""}${Uo(t)}`;
}, Io = () => q.state.current === "parent" && !X && !(q.state.proxy && q.state.proxy.childId);
function Lo(e) {
	let t = (e.revs || []).filter(No), n = t[t.length - 1];
	return `${Io() && e.dbId ? `<button class="btn ghost" data-gbedit="${e.id}" style="margin-inline-start:4px">✏️ ערוך</button>` : ""}${n ? `<div class="small muted" style="margin-top:4px">נערך ע״י ${q.esc(Po(n.changed_by))} · ${Fo(n.changed_at)}</div>` : ""}${(e.revs || []).length ? `<button class="btn ghost" data-gbhist="${e.id}" style="margin-top:4px">היסטוריה</button>` : ""}`;
}
var Ro = (e) => [...q.state.events, ...q.state.gbYesterday || []].find((t) => t.id === e || t.dbId === e), zo = (e) => String(e.name).split(" — ")[0];
function Bo() {
	let e = document.getElementById("modal-root");
	e && (e.innerHTML = ""), G.render();
}
function Vo(e) {
	let t = Ro(e);
	if (!t || !Io()) return;
	let n = document.getElementById("modal-root"), r = new Date(t.at || Date.now()), i = r < $, a = t.kind === "meal" ? t.items?.length ? t.items : t.food ? [{
		food: t.food,
		qty: t.qty
	}] : [] : [];
	n.innerHTML = `<div class="modal-bg" role="dialog" aria-modal="true" aria-label="עריכת דיווח"><div class="modal" style="max-width:560px"><div class="row space"><h2 style="margin:0;color:var(--navy)">עריכת דיווח · ${t.t}</h2><button class="btn ghost" id="gb-eclose">סגור</button></div>
    <div class="small muted" style="margin:8px 0">${q.esc(t.text)} · כל שינוי נשמר בהיסטוריית הדיווח (מה היה, מי שינה ומתי).</div>
    <div class="row" style="margin-top:6px"><label>מתי <select id="gb-eday"><option value="t" ${i ? "" : "selected"}>היום</option><option value="y" ${i ? "selected" : ""}>אתמול</option></select></label><input type="time" id="gb-etime" aria-label="שעה" value="${Uo(r)}"></div>
    ${a.length ? "<div id=\"gb-erows\"></div><div class=\"row\" style=\"margin-top:10px\"><button class=\"btn ghost\" id=\"gb-eadd\">➕ הוסף מאכל</button><span id=\"gb-etotal\" class=\"small\"></span></div>" : t.kind === "meal" ? "<div class=\"small muted\" style=\"margin-top:8px\">בדיווח הזה אין עדיין מאכל וכמות. הכמות נקבעת באישור הארוחה.</div>" : ""}
    <div class="row" style="margin-top:12px"><button class="btn" id="gb-esave">שמור שינויים</button></div>
    ${t.kind === "meal" ? "<div class=\"small muted\" style=\"margin-top:8px\">חישוב פחמימות אינו הוראה למתן אינסולין.</div>" : ""}</div></div>`, document.getElementById("gb-eclose").onclick = Bo;
	let o = [], s = document.getElementById("gb-erows"), c = 0, l = () => {
		let e = o.map((e) => e.upd()), t = document.getElementById("gb-etotal");
		t && (t.innerHTML = o.length > 1 ? e.every(Boolean) ? `<b>סך הכול ${Math.round(e.reduce((e, t) => e + t.carbs, 0) * 10) / 10} גרם פחמימות</b> · ${o.length} מאכלים` : "<span class=\"muted\">חסרה כמות באחד המאכלים — סך הכול לא מחושב</span>" : ""), s?.querySelectorAll("[data-edelrow]").forEach((e) => e.style.display = o.length < 2 ? "none" : "");
		let n = document.getElementById("gb-eadd");
		n && (n.style.display = o.length >= 8 ? "none" : "");
	}, u = (e, t) => {
		if (!s) return;
		let n = "ecalc" + ++c;
		s.insertAdjacentHTML("beforeend", `<div data-erow="${n}" style="margin-top:10px">${o.length ? "<hr style=\"border:none;border-top:1px solid var(--line);margin:0 0 10px\">" : ""}${G.calcForm(n, e)}<button class="btn ghost" data-edelrow="${n}" style="margin-top:6px">✕ הסר מאכל</button></div>`);
		let r = s.querySelector(`[data-erow="${n}"]`), i = document.getElementById(n + "-q");
		t != null && (i.value = String(t));
		let a = { upd: G.bindCalc(n) };
		o.push(a), r.addEventListener("input", l), r.addEventListener("change", l), r.querySelector("[data-edelrow]").onclick = () => {
			o.length < 2 || (o.splice(o.indexOf(a), 1), r.remove(), l());
		}, l();
	};
	a.slice(0, 8).forEach((e) => u(e.food, e.qty));
	let d = document.getElementById("gb-eadd");
	d && (d.onclick = () => {
		o.length < 8 && u("pizza", null);
	}), document.getElementById("gb-esave").onclick = async () => {
		let e = document.getElementById("gb-eday").value, n = document.getElementById("gb-etime").value;
		if (!n) {
			q.toast("בחרו שעה — לא נשמר");
			return;
		}
		let [r, i] = n.split(":").map(Number), s = new Date(e === "y" ? $.getTime() - 864e5 : $.getTime());
		if (s.setHours(r, i, 0, 0), s.getTime() > Date.now() + 6e4) {
			q.toast("אי אפשר לבחור שעה עתידית — לא נשמר");
			return;
		}
		let c = {
			text: t.text,
			ic: t.ic,
			carbs: t.carbs,
			food: t.food,
			qty: t.qty,
			items: t.items
		};
		if (o.length) {
			let e = o.map((e) => e.upd());
			if (!e.every(Boolean)) {
				q.toast("חסרה כמות — לא נשמר");
				return;
			}
			let t = (e) => ` ×${e.qty}${e.food.mode === "g" ? " גרם" : ""}`;
			JSON.stringify(e.map((e) => [e.food.id, Number(e.qty)])) === JSON.stringify(a.map((e) => [e.food, Number(e.qty)])) || (e.length === 1 ? Object.assign(c, {
				carbs: e[0].carbs,
				text: e[0].food.name + t(e[0]),
				food: e[0].food.id,
				qty: e[0].qty,
				items: void 0,
				ic: e[0].food.ic
			}) : Object.assign(c, {
				items: e.map((e) => ({
					food: e.food.id,
					qty: e.qty,
					carbs: e.carbs
				})),
				carbs: Math.round(e.reduce((e, t) => e + t.carbs, 0) * 10) / 10,
				text: e.map((e) => zo(e.food) + t(e)).join(" + "),
				food: void 0,
				qty: void 0,
				ic: e[0].food.ic
			}));
		}
		let l = Ko(c), u = Math.floor(s.getTime() / 6e4) === Math.floor(new Date(t.at).getTime() / 6e4), d = JSON.stringify(l) === JSON.stringify(Ko(t));
		if (u && d) {
			q.toast("לא שונה דבר");
			return;
		}
		let f = { payload: l };
		u || (f.occurred_at = s.toISOString());
		let p = await Y.from("gb_events").update(f).eq("id", t.dbId).select("id,occurred_at").single();
		if (p.error) {
			q.toast(/duplicate|unique/i.test(p.error.message) ? "כבר קיים דיווח זהה באותה שעה — לא נשמר" : "השינוי לא נשמר: " + p.error.message);
			return;
		}
		Object.assign(t, c), t.at = p.data.occurred_at, t.t = Uo(new Date(t.at));
		let m = new Date(t.at) < $;
		q.state.events = q.state.events.filter((e) => e !== t), q.state.gbYesterday = (q.state.gbYesterday || []).filter((e) => e !== t), (m ? q.state.gbYesterday : q.state.events).push(t), await Mo([t]), Bo(), q.toast("השינוי נשמר");
	};
}
function Ho(e) {
	let t = Ro(e);
	if (!t) return;
	let n = document.getElementById("modal-root"), r = (e, t, n) => `${Fo(t)} · ${q.esc(e?.text || "")}${e?.carbs_g == null ? "" : ` · ${e.carbs_g} גרם`}${n ? ` · ${n === "approved" ? "מאושר" : n === "pending" ? "ממתין" : "נדחה"}` : ""}`, i = (t.revs || []).slice().reverse().map((e) => `<tr><td>${Fo(e.changed_at)}</td><td>${q.esc(Po(e.changed_by))}</td><td>${No(e) ? "עריכה" : e.new_payload?.cancelled ? "ביטול" : e.new_status === "approved" ? "אישור" : e.new_status === "rejected" ? "דחייה" : "שינוי"}</td><td>${r(e.old_payload, e.old_occurred_at, e.old_status)}</td><td>${r(e.new_payload, e.new_occurred_at, e.new_status)}</td></tr>`).join("");
	n.innerHTML = `<div class="modal-bg" role="dialog" aria-modal="true" aria-label="היסטוריית דיווח"><div class="modal" style="max-width:720px"><div class="row space"><h2 style="margin:0;color:var(--navy)">היסטוריית הדיווח</h2><button class="btn ghost" id="gb-hclose">סגור</button></div>
    <div class="small muted" style="margin:8px 0">${q.esc(t.text)} · כל שינוי נשמר כאן, ואי אפשר למחוק או לשנות את ההיסטוריה.</div>
    <div class="chart-wrap"><table style="min-width:560px"><tr><th>מתי</th><th>מי</th><th>פעולה</th><th>לפני</th><th>אחרי</th></tr>${i}</table></div></div></div>`, document.getElementById("gb-hclose").onclick = Bo;
}
var Uo = (e) => `${uo(e.getHours())}:${uo(e.getMinutes())}`;
function Wo() {
	let e = q.state.gbWhen;
	if (!e || !e.hm) return null;
	let [t, n] = String(e.hm).split(":").map(Number), r = new Date(e.day === "y" ? $.getTime() - 864e5 : $.getTime());
	return r.setHours(t, n, 0, 0), r;
}
function Go() {
	let e = document.querySelector(".proxy-bar");
	if (!e || X) return;
	let t = q.state.gbWhen || {
		day: "now",
		hm: ""
	};
	e.insertAdjacentHTML("afterend", `<div class="gb-when small" role="group" aria-label="מתי זה קרה" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;margin:8px 0">
    <b>🕐 מתי?</b><select id="gb-when-day" aria-label="יום"><option value="now" ${t.day === "now" ? "selected" : ""}>עכשיו</option><option value="t" ${t.day === "t" ? "selected" : ""}>היום, בשעה…</option><option value="y" ${t.day === "y" ? "selected" : ""}>אתמול, בשעה…</option></select>
    ${t.day === "now" ? "" : `<input type="time" id="gb-when-t" aria-label="שעה" value="${t.hm || ""}">`}
    ${t.day === "now" ? "" : `<span class="muted">${t.hm ? "הדיווח הבא יישמר לשעה שנבחרה" : "בחרו שעה"}</span>`}</div>`);
	let n = document.getElementById("gb-when-day"), r = document.getElementById("gb-when-t");
	n.onchange = () => {
		q.state.gbWhen = n.value === "now" ? null : {
			day: n.value,
			hm: q.state.gbWhen?.hm || ""
		}, G.render();
	}, r && (r.onchange = () => {
		q.state.gbWhen = {
			day: n.value,
			hm: r.value
		}, G.render();
	});
}
function Ko(e) {
	let t = {
		text: e.text,
		ic: e.ic
	};
	return e.carbs != null && (t.carbs_g = e.carbs), Array.isArray(e.items) && e.items.length ? t.items = e.items.map((e) => ({
		food: e.food,
		qty: e.qty,
		carbs: e.carbs
	})) : e.food && (t.food = e.food, t.qty = e.qty), t;
}
function qo(e, t) {
	let n = Ko(e);
	e.saved = Y.from("gb_events").insert({
		child_id: e.childId,
		type: t,
		occurred_at: e.at || (/* @__PURE__ */ new Date()).toISOString(),
		payload: n
	}).select("id,status,occurred_at").single().then((t) => t.error ? (q.state.events = q.state.events.filter((t) => t !== e), q.toast("לא נשמר: " + t.error.message), G.render(), !1) : (e.dbId = t.data.id, e.at = t.data.occurred_at, e.status = lo[t.data.status] || e.status, e.pending = t.data.status === "pending", !0));
}
function Jo() {
	let e = Oo;
	Oo = null, e && e.deferred && (e.deferred = !1, qo(e, "activity"));
}
G.__gbLive = {
	editCell: Lo,
	approveEvent(e) {
		if (X) {
			q.toast("מצב תמיכה: קריאה בלבד."), Q();
			return;
		}
		let t = e.dbId || e.id;
		Y.from("gb_events").update({
			status: "approved",
			payload: Ko(e)
		}).eq("id", t).select("id").single().then((t) => {
			t.error ? (q.toast("האישור לא נשמר: " + t.error.message), Q()) : Mo([e]).then(() => G.render());
		});
	},
	sportChosen() {
		Jo();
	},
	async cancelEvent(e) {
		if (X) return q.toast("מצב תמיכה: קריאה בלבד."), !1;
		if (!e) return !1;
		if (e.deferred) return e.deferred = !1, Oo = null, !0;
		if (e.saved && !await e.saved) return !0;
		let t = e.dbId || e.id, n = q.state.current === "child" && !q.state.proxy ? await Y.from("gb_events").update({ payload: {
			...Ko(e),
			cancelled: !0,
			cancelled_at: (/* @__PURE__ */ new Date()).toISOString()
		} }).eq("id", t).select("id").single() : await Y.from("gb_events").update({ status: "rejected" }).eq("id", t).select("id").single();
		return n.error ? (q.toast("הביטול לא נשמר: " + n.error.message), !1) : (q.state.events = q.state.events.filter((t) => t !== e), q.state.gbYesterday && (q.state.gbYesterday = q.state.gbYesterday.filter((t) => t !== e)), !0);
	}
}, G.openApprove = (e) => {
	let t = [...q.state.events, ...q.state.gbYesterday || []].find((t) => t.id === e || t.dbId === e);
	if (!t || t.kind === "meal") return Eo.openApprove(e);
	X ? q.toast("מצב תמיכה: קריאה בלבד.") : Y.from("gb_events").update({ status: "approved" }).eq("id", t.dbId || t.id).select("id").single().then((e) => {
		e.error ? q.toast("האישור לא נשמר: " + e.error.message) : (t.pending = !1, t.status = "מאושר", q.toast("הדיווח אושר"), Mo([t]).then(() => G.render()));
	});
};
var Yo = {
	"notes.add": "הוספת הערות",
	"gallery.edit": "עריכת מאגר המאכלים",
	"reports.export": "ייצוא דוחות",
	"connections.connections": "חיבור ספקים"
};
G.guarded = (e, t, n, r) => {
	if (X) return q.toast("מצב תמיכה: קריאה בלבד. לא ניתן לשנות נתונים או הרשאות מכאן."), G.render(), !1;
	let i = Yo[`${e}.${t}`];
	if (i) return q.toast(`${i}: עדיין לא מחובר למסד הנתונים ב-STAGING — לא נשמר שינוי`), G.render(), !1;
	let a = Eo.guarded(e, t, n, r);
	return a && `${e}.${t}` == "users.users" && q.state.current === "parent" && (q.state.gbFlags && (q.state.gbFlags[q.state.parentChild] = {
		showSugar: !!q.state.childSettings.showSugar,
		childCanEdit: !!q.state.childSettings.childCanEdit
	}), $o.schedulePersist()), a;
};
function Xo() {
	return La({
		D: q,
		cfg: K,
		gbAuth: J,
		onDone: () => is()
	});
}
function Zo(e) {
	return Ra({
		D: q,
		gbAuth: J,
		hash: e,
		onDone: () => {
			history.replaceState(null, "", location.pathname), is();
		}
	});
}
var Qo = qa({
	D: q,
	cfg: K,
	sb: () => Y,
	adminName: () => "מנהל המערכת",
	onView: (e) => {
		X = e, ro = "", q.state.parentChild = e.records[0], q.state.adultTab.parent = "overview", Q();
	}
}), $o = Wa({
	D: q,
	sb: () => Y,
	reboot: () => Q()
}), es = za({
	D: q,
	cfg: K,
	sb: () => Y,
	meId: () => Z,
	viaOrin: () => to
});
G.__gbLive.participantsView = () => es.view();
var ts = 25e3, ns = 0;
function rs(e, t) {
	let n = document.getElementById("app"), r = document.getElementById("switcher");
	r && (r.innerHTML = ""), document.title = "GlucoBuddy AI", n.innerHTML = `<div style="max-width:560px;margin:40px auto;padding:0 16px"><div class="card" id="gb-fail"><h2 style="margin-top:0">${e ? "הטעינה נמשכת יותר מהרגיל" : "לא הצלחנו לטעון את GlucoBuddy"}</h2>
    <p>${e ? "השרת לא ענה בזמן. ייתכן שהחיבור לאינטרנט חלש כרגע." : "אירעה שגיאה בזמן הטעינה."} הנתונים שלך לא נפגעו.</p>
    <div class="row"><button class="btn" type="button" id="gb-retry">נסו שוב</button><button class="btn ghost" type="button" id="gb-relogin">כניסה מחדש</button></div>
    ${t ? `<p class="small muted" style="margin-top:10px">פרטים: ${q.esc(t)}</p>` : ""}</div></div>`, document.getElementById("gb-retry").onclick = () => location.reload(), document.getElementById("gb-relogin").onclick = async () => {
		try {
			await J.auth.signOut({ scope: "local" });
		} catch {}
		location.reload();
	};
}
async function is() {
	let e = ++ns, t = !1, n = setTimeout(() => {
		!t && e === ns && rs(!0, "");
	}, ts);
	try {
		await Q();
	} catch (t) {
		e === ns && rs(!1, String(t?.message || t).slice(0, 200));
	} finally {
		t = !0, clearTimeout(n);
	}
}
is();
