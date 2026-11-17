import { n as createServerFn } from "../server.js";
import { t as createSsrRpc } from "./createSsrRpc-CcJyb_3Y.js";

//#region src/utils/posts.tsx
var fetchPost = createServerFn({ method: "POST" }).inputValidator((d) => d).handler(createSsrRpc("0029094260fc8f554fa3ac223696de0e9591567ec6420250e896c91244c812c5"));
createServerFn().handler(createSsrRpc("cbb8ca69048418e62742f2c511faa56326b80ace384144a35bb3e0bf5e8124be"));

//#endregion
export { fetchPost as t };
