import { n as createServerFn } from "../server.js";
import { t as createSsrRpc } from "./createSsrRpc-CcJyb_3Y.js";

//#region src/api/protokollMessungen.tsx
var fetchMessungenServerFn = createServerFn().inputValidator(({ typ, messstelle }) => ({
	typ,
	messstelle
})).handler(createSsrRpc("2c6fc19fc3492d0d789f136dc345853f9879eccb08d8646ddb58b75919f4a676"));
var fetchProtokolleMessstellenForRegionServerFn = createServerFn().inputValidator(({ typ, region }) => ({
	typ,
	region
})).handler(createSsrRpc("a4e1f673a650518d7a73f2cb6d5229168383c38dcde6eec455685b5241535bf0"));

//#endregion
export { fetchMessungenServerFn as t, fetchProtokolleMessstellenForRegionServerFn as n };
