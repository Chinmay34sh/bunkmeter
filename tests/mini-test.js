// mini-test.js: a tiny test tool, so you need nothing installed.
// You write:   test("what should happen", () => { expect(actual).toBe(expected); });
// You do NOT need to change this file.

const results = [];

function test(name, fn) {
  try {
    fn();
    results.push({ name, passed: true });
  } catch (err) {
    results.push({ name, passed: false, message: err.message });
  }
}

function show(value) {
  return typeof value === "string" ? '"' + value + '"' : String(value);
}

function expect(actual) {
  return {
    toBe(expected) {
      if (!Object.is(actual, expected)) {
        throw new Error("Expected " + show(expected) + " but got " + show(actual));
      }
    },
  };
}

const MiniTest = { test, expect, results };
if (typeof window !== "undefined") Object.assign(window, MiniTest);
if (typeof module !== "undefined") module.exports = MiniTest;
