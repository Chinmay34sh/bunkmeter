// Optional: run the same tests in a terminal (needs Node.js).
//   node tests/run-in-terminal.js
// No Node.js? Just open tests/tests.html in your browser instead.

Object.assign(global, require("../js/calc.js"));
const { test, expect, results } = require("./mini-test.js");
global.test = test;
global.expect = expect;

require("./calc.test.js");

let failed = 0;
for (const r of results) {
  if (r.passed) {
    console.log("PASS  " + r.name);
  } else {
    failed++;
    console.log("FAIL  " + r.name);
    console.log("      " + r.message);
  }
}
console.log("\n" + (results.length - failed) + " passed, " + failed + " failed");
process.exitCode = failed ? 1 : 0;
