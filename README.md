# BunkMeter 🎓

**Can I skip class and still sit the exam?**

BunkMeter is a tiny web page for college students. You type how many classes you attended and how many were held. It tells you:

- your attendance percentage
- whether you can sit the exam (most colleges need 70%)
- how many more classes you can skip, or how many you must attend

It is a practice project for learning open source contribution. It has real bugs on purpose. See the **Issues** tab.

## Run it (no install needed)

1. Get the code (see below).
2. Open the `bunkmeter` folder.
3. Double-click **`index.html`**. It opens in your browser.

## Run the tests (no install needed)

Double-click **`tests/tests.html`**. You will see a green or red list.

- ✅ green = this works
- ❌ red = this is broken, with the reason

Changed a file? Save it, then **refresh** the test page.

Have Node.js? You can also run: `node tests/run-in-terminal.js`

## Get the code: pick ONE way

**A. GitHub website + VS Code**
1. On GitHub, click **Fork** (top right). You now have your own copy.
2. On your copy, click the green **Code** button, then **Open with GitHub Desktop** or **Download ZIP**.
3. Open the folder in VS Code: **File → Open Folder**.

**B. Browser only (GitHub Codespaces)**
1. On your fork, click **Code → Codespaces → Create codespace on main**.
2. In the terminal at the bottom, type: `python3 -m http.server 8000`
3. Click **Open in Browser** when it pops up. Add `/tests/tests.html` to the address to see the tests.

**C. Terminal**
```
git clone https://github.com/YOUR-USERNAME/bunkmeter.git
cd bunkmeter
```
Then open `index.html` from your file explorer.

## Project files

| File | What it does |
|---|---|
| `index.html` | The page you see |
| `style.css` | Colours and layout |
| `js/app.js` | Reads what you type, shows the result |
| `js/calc.js` | All the maths |
| `tests/calc.test.js` | Tests for the maths |
| `tests/tests.html` | Open this to run the tests |

More detail: [ARCHITECTURE.md](ARCHITECTURE.md). Want to help? Read [CONTRIBUTING.md](CONTRIBUTING.md) first.

## License

MIT. See [LICENSE](LICENSE).
