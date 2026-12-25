const test = require("node:test");
const assert = require("node:assert/strict");
const {launch} = require("./modes");

test("unknown modes cannot open programs", async () => {
  let calls = 0;
  await assert.rejects(launch("custom", () => calls++), /Unknown/);
  assert.equal(calls, 0);
});
test("one missing app does not stop other requests", async () => {
  const calls = [];
  const result = await launch("coding", target => {
    calls.push(target);
    if (target === "Code.exe") throw Error();
  });
  assert.deepEqual(calls, ["Cursor.exe", "Code.exe", "wt.exe"]);
  assert.match(result, /Code.exe/);
});
