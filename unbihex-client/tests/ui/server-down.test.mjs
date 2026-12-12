import assert from "node:assert/strict";
import test from "node:test";

import { serverDownText } from "../../app/ui/entities/server/down.js";

test("the notice names the server, or the whole auto-select group", () => {
  assert.equal(serverDownText({ since: 1, server_name: "DE-1", pool: false }), "Server “DE-1” is not responding");
  assert.equal(serverDownText({ since: 1, server_name: "", pool: true }), "No auto-select server is responding");
});
