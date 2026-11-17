globalThis.__nitro_main__ = import.meta.url;
import { i as serve, r as NodeResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
import { i as toEventHandler, n as defineHandler, o as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import "./_libs/hookable.mjs";
import { i as withoutTrailingSlash, n as joinURL, r as withLeadingSlash, t as decodePath } from "./_libs/ufo.mjs";
import { promises } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs").then((n) => n.c)) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region ../../node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region ../../node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/favicon-16x16.png": {
		"type": "image/png",
		"etag": "\"340-GSBMkU3R13NnICO2UG+wPm8sJhM\"",
		"mtime": "2026-11-10T18:22:33.178Z",
		"size": 832,
		"path": "../public/favicon-16x16.png"
	},
	"/favicon-32x32.png": {
		"type": "image/png",
		"etag": "\"843-o7V/FkCz36zCpGs0pydBZ+gbsCw\"",
		"mtime": "2026-11-10T18:22:33.178Z",
		"size": 2115,
		"path": "../public/favicon-32x32.png"
	},
	"/apple-touch-icon.png": {
		"type": "image/png",
		"etag": "\"6a6e-DDBGYLGi+sElNLs2+1QICHz5lS4\"",
		"mtime": "2026-11-10T18:22:33.178Z",
		"size": 27246,
		"path": "../public/apple-touch-icon.png"
	},
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"5e3-23JXQ+bzISswdmRT9DhqqHtr9xM\"",
		"mtime": "2026-11-10T18:22:33.178Z",
		"size": 1507,
		"path": "../public/favicon.png"
	},
	"/site.webmanifest": {
		"type": "application/manifest+json",
		"etag": "\"168-OLZYaPbcgi7SF/odatSUJ7DocfI\"",
		"mtime": "2026-11-10T18:22:33.178Z",
		"size": 360,
		"path": "../public/site.webmanifest"
	},
	"/assets/LoadingError-Ds4oFdbs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"18e4-NMvB1H6Kjcbh1jk8AGUGOuaB7RI\"",
		"mtime": "2026-11-10T18:22:31.979Z",
		"size": 6372,
		"path": "../public/assets/LoadingError-Ds4oFdbs.js"
	},
	"/assets/PostError-CKn-ZFuE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a3-8HDjvBsIZ+lq5kW2HsGPSl6UXOY\"",
		"mtime": "2026-11-10T18:22:31.979Z",
		"size": 163,
		"path": "../public/assets/PostError-CKn-ZFuE.js"
	},
	"/assets/_authenticated-CWolI4d6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9b-Gi2byO4EIY2xVKjIt4+12r7ZOXc\"",
		"mtime": "2026-11-10T18:22:31.979Z",
		"size": 155,
		"path": "../public/assets/_authenticated-CWolI4d6.js"
	},
	"/assets/_nested-layout-C6xHTfGe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21d-OhAcqK79aBSawOYnq5Y0gaPzCVg\"",
		"mtime": "2026-11-10T18:22:31.979Z",
		"size": 541,
		"path": "../public/assets/_nested-layout-C6xHTfGe.js"
	},
	"/assets/_pathlessLayout-DfNRXAa7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"126-sBMf2KYKfSV2hiftn4buQ1XCQQc\"",
		"mtime": "2026-11-10T18:22:31.979Z",
		"size": 294,
		"path": "../public/assets/_pathlessLayout-DfNRXAa7.js"
	},
	"/assets/app-CKKluzDy.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"18bac-SJualoUtPTS55GKuD4ParkYx0VE\"",
		"mtime": "2026-11-10T18:22:31.981Z",
		"size": 101292,
		"path": "../public/assets/app-CKKluzDy.css"
	},
	"/assets/authMiddleware-DjtYRI69.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"134-8AEiVMu7G6enlm7GZSrcF6vdNAo\"",
		"mtime": "2026-11-10T18:22:31.979Z",
		"size": 308,
		"path": "../public/assets/authMiddleware-DjtYRI69.js"
	},
	"/assets/badge-CcIU9X4p.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ae3-MxJ4PdCLmlQZyPRUmobuJIMQyes\"",
		"mtime": "2026-11-10T18:22:31.979Z",
		"size": 2787,
		"path": "../public/assets/badge-CcIU9X4p.js"
	},
	"/assets/calendar-BkUUbVn4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11bd6-dXGjhv5kwaXbdkomRGR4r6F2k0A\"",
		"mtime": "2026-11-10T18:22:31.979Z",
		"size": 72662,
		"path": "../public/assets/calendar-BkUUbVn4.js"
	},
	"/assets/card-B_L5eFyY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"160f-1NqCZJLcE9u+/LC0Gaq3DEkCJow\"",
		"mtime": "2026-11-10T18:22:31.979Z",
		"size": 5647,
		"path": "../public/assets/card-B_L5eFyY.js"
	},
	"/assets/command-B2Mzj6Tt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"117e0-AbiL8kQu8DxcQLxjqxkGqtURQ/0\"",
		"mtime": "2026-11-10T18:22:31.979Z",
		"size": 71648,
		"path": "../public/assets/command-B2Mzj6Tt.js"
	},
	"/assets/createBaseUIEventDetails-CijcWz-k.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a577-5Ng+fCE2UmodwEHLpXR6LUH2eNE\"",
		"mtime": "2026-11-10T18:22:31.979Z",
		"size": 42359,
		"path": "../public/assets/createBaseUIEventDetails-CijcWz-k.js"
	},
	"/assets/createServerFn-JK-Bc2Gr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8e4a-SU+ZIXsnfN9K8UIw8o9j9fg3JHo\"",
		"mtime": "2026-11-10T18:22:31.979Z",
		"size": 36426,
		"path": "../public/assets/createServerFn-JK-Bc2Gr.js"
	},
	"/assets/deferred-C_QmBL6F.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3ce-GH4AvA1m0KCsOGP6P4+s8qAdGdo\"",
		"mtime": "2026-11-10T18:22:31.979Z",
		"size": 974,
		"path": "../public/assets/deferred-C_QmBL6F.js"
	},
	"/assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2": {
		"type": "font/woff2",
		"etag": "\"1cfc-yYSDXNlt/tTRaj6rJo8ZMqvY7pQ\"",
		"mtime": "2026-11-10T18:22:31.981Z",
		"size": 7420,
		"path": "../public/assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2"
	},
	"/assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2": {
		"type": "font/woff2",
		"etag": "\"3aec-5kpQSZEtAzzU5kdiuro3Zr2YR54\"",
		"mtime": "2026-11-10T18:22:31.981Z",
		"size": 15084,
		"path": "../public/assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2"
	},
	"/assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2": {
		"type": "font/woff2",
		"etag": "\"4080-mZu3Z7sOWqglha+kefNbUA9Pp+Q\"",
		"mtime": "2026-11-10T18:22:31.981Z",
		"size": 16512,
		"path": "../public/assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2"
	},
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"3c2e-R2UvDwRFCsnzRE8fcnOLMp5+Svo\"",
		"mtime": "2026-11-10T18:22:33.178Z",
		"size": 15406,
		"path": "../public/favicon.ico"
	},
	"/android-chrome-192x192.png": {
		"type": "image/png",
		"etag": "\"750c-oU2mem0jjZ8XbVMelLzRr7WdVPI\"",
		"mtime": "2026-11-10T18:22:33.178Z",
		"size": 29964,
		"path": "../public/android-chrome-192x192.png"
	},
	"/android-chrome-512x512.png": {
		"type": "image/png",
		"etag": "\"1aad7-TxqzM3JFMTytpE8GX+/4lMPNyzQ\"",
		"mtime": "2026-11-10T18:22:33.178Z",
		"size": 109271,
		"path": "../public/android-chrome-512x512.png"
	},
	"/assets/geist-latin-wght-normal-BgDaEnEv.woff2": {
		"type": "font/woff2",
		"etag": "\"72d8-9J+D7/6th5UzRxIgoFX9awJv47A\"",
		"mtime": "2026-11-10T18:22:31.981Z",
		"size": 29400,
		"path": "../public/assets/geist-latin-wght-normal-BgDaEnEv.woff2"
	},
	"/assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2": {
		"type": "font/woff2",
		"etag": "\"1f44-6MZ7/PEEOeDVF0eHI650KpwKQV8\"",
		"mtime": "2026-11-10T18:22:31.981Z",
		"size": 8004,
		"path": "../public/assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2"
	},
	"/assets/invariant-CgFvOqN2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c2-OtvVxjJzKVqOT1XQL6Tnz3B8fGk\"",
		"mtime": "2026-11-10T18:22:31.979Z",
		"size": 450,
		"path": "../public/assets/invariant-CgFvOqN2.js"
	},
	"/assets/jsx-runtime-Cx0BB4qO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"440-7GwVHNgO4EUMk3cR4Bh6KGJPPX4\"",
		"mtime": "2026-11-10T18:22:31.980Z",
		"size": 1088,
		"path": "../public/assets/jsx-runtime-Cx0BB4qO.js"
	},
	"/assets/link-Bde9EcOE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"23bf-ZkG31RypYB8rNVOOC7mFVcvp0n4\"",
		"mtime": "2026-11-10T18:22:31.980Z",
		"size": 9151,
		"path": "../public/assets/link-Bde9EcOE.js"
	},
	"/assets/listen-nullwerte-Bgpdg7ID.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"147b-T75ov6Lw9bpt2B6L6fgpiGVRs5g\"",
		"mtime": "2026-11-10T18:22:31.980Z",
		"size": 5243,
		"path": "../public/assets/listen-nullwerte-Bgpdg7ID.js"
	},
	"/assets/login-BN0HRGL8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7c5-l8Lg5YAMt3jhOKsvknkOI5q+z24\"",
		"mtime": "2026-11-10T18:22:31.980Z",
		"size": 1989,
		"path": "../public/assets/login-BN0HRGL8.js"
	},
	"/assets/logo-rmr-neu-mxvYLbeu.jpg": {
		"type": "image/jpeg",
		"etag": "\"bbb8-a2e8bpjtZX4cFAgoupxqYGWa304\"",
		"mtime": "2026-11-10T18:22:31.981Z",
		"size": 48056,
		"path": "../public/assets/logo-rmr-neu-mxvYLbeu.jpg"
	},
	"/assets/matchContext-CaGsJUDZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"be-3pttF8uJmEdpv1uBNjSh1grzwoU\"",
		"mtime": "2026-11-10T18:22:31.980Z",
		"size": 190,
		"path": "../public/assets/matchContext-CaGsJUDZ.js"
	},
	"/assets/listen-messwerte-Cv5gB1L8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"501e-eyTeG/4imd8TAo5bTCYokoQEglw\"",
		"mtime": "2026-11-10T18:22:31.980Z",
		"size": 20510,
		"path": "../public/assets/listen-messwerte-Cv5gB1L8.js"
	},
	"/assets/messprotokolle-C9TEkLeR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2ec5-0Uf6uj3hcDTke6nHJDA86kvlv60\"",
		"mtime": "2026-11-10T18:22:31.980Z",
		"size": 11973,
		"path": "../public/assets/messprotokolle-C9TEkLeR.js"
	},
	"/assets/messkoffer-B6IzaAKG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"121d2-LguBFnQA1EXxNNlTJF+/hnnuaOA\"",
		"mtime": "2026-11-10T18:22:31.980Z",
		"size": 74194,
		"path": "../public/assets/messkoffer-B6IzaAKG.js"
	},
	"/assets/middleware-Xc9nWV1H.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14169-UbxcyufeIus1uAxR00z3sY7n9wc\"",
		"mtime": "2026-11-10T18:22:31.980Z",
		"size": 82281,
		"path": "../public/assets/middleware-Xc9nWV1H.js"
	},
	"/assets/paths-D_ZhZyAi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"aa-SuW+kjR/A1ttyYcIuj+tAJTtcI8\"",
		"mtime": "2026-11-10T18:22:31.980Z",
		"size": 170,
		"path": "../public/assets/paths-D_ZhZyAi.js"
	},
	"/assets/posts._postId-DdDe8D-3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"50-fINLzTm46OjG2cmY+/toxgDNEDw\"",
		"mtime": "2026-11-10T18:22:31.980Z",
		"size": 80,
		"path": "../public/assets/posts._postId-DdDe8D-3.js"
	},
	"/assets/posts._postId-ZVBQZmdX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"af-IJN9TWwNPa8LNFoMfU3ye3eI8x8\"",
		"mtime": "2026-11-10T18:22:31.980Z",
		"size": 175,
		"path": "../public/assets/posts._postId-ZVBQZmdX.js"
	},
	"/assets/not-found-DIgawKw1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"37-RTB6YH5iXRKeXz1Sn6ZQ+vS0lnc\"",
		"mtime": "2026-11-10T18:22:31.980Z",
		"size": 55,
		"path": "../public/assets/not-found-DIgawKw1.js"
	},
	"/assets/posts._postId-h8hEsz37.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"244-r5gMpAbvMITgeGaTrEVLXvljmqs\"",
		"mtime": "2026-11-10T18:22:31.980Z",
		"size": 580,
		"path": "../public/assets/posts._postId-h8hEsz37.js"
	},
	"/assets/posts.index-BmC7cYI6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8f-9MqfXLt5RgHwjHKziyzMTWcTFfY\"",
		"mtime": "2026-11-10T18:22:31.980Z",
		"size": 143,
		"path": "../public/assets/posts.index-BmC7cYI6.js"
	},
	"/assets/posts_._postId.deep-DdDe8D-3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"50-fINLzTm46OjG2cmY+/toxgDNEDw\"",
		"mtime": "2026-11-10T18:22:31.980Z",
		"size": 80,
		"path": "../public/assets/posts_._postId.deep-DdDe8D-3.js"
	},
	"/assets/posts_._postId.deep-T4BeJZcz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ec-noTylBmYv3htcQF7as8pwJnBra8\"",
		"mtime": "2026-11-10T18:22:31.980Z",
		"size": 492,
		"path": "../public/assets/posts_._postId.deep-T4BeJZcz.js"
	},
	"/assets/queryKeys-B7qfASYU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bb-f3QYzpOz9X4S/zi046HeT/AxmNE\"",
		"mtime": "2026-11-10T18:22:31.980Z",
		"size": 187,
		"path": "../public/assets/queryKeys-B7qfASYU.js"
	},
	"/assets/index-C6jHzqWX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"76813-BVQmNEnQ3xXRMZGGd0yiMqnDx1U\"",
		"mtime": "2026-11-10T18:22:31.978Z",
		"size": 485395,
		"path": "../public/assets/index-C6jHzqWX.js"
	},
	"/assets/react-IDFlRUvQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ebf-PQYSBtujZ+B7ZEkn39u0GdGYlnY\"",
		"mtime": "2026-11-10T18:22:31.980Z",
		"size": 7871,
		"path": "../public/assets/react-IDFlRUvQ.js"
	},
	"/assets/route-a-DsiLRMrh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"87-ftrkcj1pm3DUqObSO4dWZrtE1Ag\"",
		"mtime": "2026-11-10T18:22:31.980Z",
		"size": 135,
		"path": "../public/assets/route-a-DsiLRMrh.js"
	},
	"/assets/route-b-DLy6a_Rp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"87-Fj8kBryJ9JBHZHn7pna4CwN6Yt0\"",
		"mtime": "2026-11-10T18:22:31.980Z",
		"size": 135,
		"path": "../public/assets/route-b-DLy6a_Rp.js"
	},
	"/assets/table-BcqbJVby.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"42c8-nWt1rHaMKqwDFOnobJSX9ZwUUN4\"",
		"mtime": "2026-11-10T18:22:31.981Z",
		"size": 17096,
		"path": "../public/assets/table-BcqbJVby.js"
	},
	"/assets/useSelector-C0As56nz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b7-Lkg9P3qRo4TkCblgbCOW+lHHZ4Q\"",
		"mtime": "2026-11-10T18:22:31.981Z",
		"size": 695,
		"path": "../public/assets/useSelector-C0As56nz.js"
	},
	"/assets/users-sQtBUJul.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b8-dIYWTjhkgU/NP5c5cfUi0la+seU\"",
		"mtime": "2026-11-10T18:22:31.981Z",
		"size": 696,
		"path": "../public/assets/users-sQtBUJul.js"
	},
	"/assets/users._userId-As0el65l.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b8-7HZ8nBdt7tZZ2F+HM/FwFzjRsMc\"",
		"mtime": "2026-11-10T18:22:31.981Z",
		"size": 184,
		"path": "../public/assets/users._userId-As0el65l.js"
	},
	"/assets/users._userId-B0S5KOPM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"af-zH1acXu+eIOy2bRLUxzmF8nJdTo\"",
		"mtime": "2026-11-10T18:22:31.981Z",
		"size": 175,
		"path": "../public/assets/users._userId-B0S5KOPM.js"
	},
	"/assets/users._userId-CzMpzJYi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f0-zUqLhF4x26xrebaGnww8W8ST/rM\"",
		"mtime": "2026-11-10T18:22:31.981Z",
		"size": 496,
		"path": "../public/assets/users._userId-CzMpzJYi.js"
	},
	"/assets/users.index-BQfDpLcd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10b-zb5XHSl5eBApIZrxMrWWvJqSKB4\"",
		"mtime": "2026-11-10T18:22:31.981Z",
		"size": 267,
		"path": "../public/assets/users.index-BQfDpLcd.js"
	},
	"/assets/with-selector-fWNmc9Af.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"67d-QZxTJ8yPKdEi1NbRFny8rC4a7zY\"",
		"mtime": "2026-11-10T18:22:31.981Z",
		"size": 1661,
		"path": "../public/assets/with-selector-fWNmc9Af.js"
	},
	"/assets/x-BvRFaB1c.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"38ce-u3yC1+RX0dcib46+Z3k/I/ZV0qk\"",
		"mtime": "2026-11-10T18:22:31.981Z",
		"size": 14542,
		"path": "../public/assets/x-BvRFaB1c.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets-node
function readAsset(id) {
	const serverDir = dirname(fileURLToPath(globalThis.__nitro_main__));
	return promises.readFile(resolve(serverDir, public_assets_data_default[id].path));
}
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
function getAsset(id) {
	return public_assets_data_default[id];
}
//#endregion
//#region ../../node_modules/nitro/dist/runtime/internal/static.mjs
var METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
var EncodingMap = {
	gzip: ".gz",
	br: ".br",
	zstd: ".zst"
};
var static_default = defineHandler((event) => {
	if (event.req.method && !METHODS.has(event.req.method)) return;
	let id = decodePath(withLeadingSlash(withoutTrailingSlash(event.url.pathname)));
	let asset;
	const encodings = [...(event.req.headers.get("accept-encoding") || "").split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(), ""];
	for (const encoding of encodings) for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
		const _asset = getAsset(_id);
		if (_asset) {
			asset = _asset;
			id = _id;
			break;
		}
	}
	if (!asset) {
		if (isPublicAssetURL(id)) {
			event.res.headers.delete("Cache-Control");
			throw new HTTPError({ status: 404 });
		}
		return;
	}
	if (encodings.length > 1) event.res.headers.append("Vary", "Accept-Encoding");
	if (event.req.headers.get("if-none-match") === asset.etag) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	const ifModifiedSinceH = event.req.headers.get("if-modified-since");
	const mtimeDate = new Date(asset.mtime);
	if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	if (asset.type) event.res.headers.set("Content-Type", asset.type);
	if (asset.etag && !event.res.headers.has("ETag")) event.res.headers.set("ETag", asset.etag);
	if (asset.mtime && !event.res.headers.has("Last-Modified")) event.res.headers.set("Last-Modified", mtimeDate.toUTCString());
	if (asset.encoding && !event.res.headers.has("Content-Encoding")) event.res.headers.set("Content-Encoding", asset.encoding);
	if (asset.size > 0 && !event.res.headers.has("Content-Length")) event.res.headers.set("Content-Length", asset.size.toString());
	return readAsset(id);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_UZT_0I = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_UZT_0I
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
var globalMiddleware = [toEventHandler(static_default)].filter(Boolean);
//#endregion
//#region ../../node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function createNitroApp() {
	const hooks = void 0;
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~middleware"].push(...globalMiddleware);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		{
			const routeRules = getRouteRules(method, pathname);
			event.context.routeRules = routeRules?.routeRules;
			if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		}
		middleware.push(...h3App["~middleware"]);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	for (const rule of Object.values(routeRules)) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region ../../node_modules/nitro/dist/runtime/internal/error/hooks.mjs
function _captureError(error, type) {
	console.error(`[${type}]`, error);
	useNitroApp().captureError?.(error, { tags: [type] });
}
function trapUnhandledErrors() {
	process.on("unhandledRejection", (error) => _captureError(error, "unhandledRejection"));
	process.on("uncaughtException", (error) => _captureError(error, "uncaughtException"));
}
//#endregion
//#region ../../node_modules/nitro/dist/presets/node/runtime/node-server.mjs
var _parsedPort = Number.parseInt(process.env.NITRO_PORT ?? process.env.PORT ?? "");
var port = Number.isNaN(_parsedPort) ? 3e3 : _parsedPort;
var host = process.env.NITRO_HOST || process.env.HOST;
var cert = process.env.NITRO_SSL_CERT;
var key = process.env.NITRO_SSL_KEY;
var nitroApp = useNitroApp();
serve({
	port,
	hostname: host,
	tls: cert && key ? {
		cert,
		key
	} : void 0,
	fetch: nitroApp.fetch
});
trapUnhandledErrors();
var node_server_default = {};
//#endregion
export { node_server_default as default };
