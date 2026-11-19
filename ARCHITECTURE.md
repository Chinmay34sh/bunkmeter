# How BunkMeter works

## What happens when you click "Check"

```
index.html          you type 30 and 40, click Check
    │
    ▼
js/app.js           readInputs()  → attended = 30, total = 40
    │
    ▼
js/calc.js          attendancePercent(30, 40)  → 75
                    isEligible(75)             → true or false
                    formatPercent(75)          → "75%"
                    classesYouCanBunk / classesYouMustAttend
    │
    ▼
js/app.js           showResult()  → writes the answer on the page
```

## The rule of this project

- **`calc.js` only does maths.** It never touches the page. That makes it easy to test.
- **`app.js` only talks to the page.** It reads inputs and shows results. It asks `calc.js` for every number.

So:
- A **wrong number** on the page? The bug is probably in `js/calc.js`.
- A **button or display** problem? Look in `js/app.js` or `index.html`.

## Tests

- `tests/calc.test.js`: one `test(...)` per thing that should be true.
- `tests/mini-test.js`: the tiny test tool. You don't need to change it.
- `tests/tests.html`: open it in a browser to run all tests.
