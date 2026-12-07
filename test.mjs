import assert from "node:assert";
import { version } from "./index.js";
assert.ok(version);
console.log("ok", version);
