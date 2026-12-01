// Automated tests run by both Jenkins and GitHub Actions (npm test).
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");

const src = path.join(__dirname, "..", "src");
const read = (f) => fs.readFileSync(path.join(src, f), "utf8");

test("required site files exist", () => {
  for (const f of ["index.html", "style.css", "app.js", "menu.json"]) {
    assert.ok(fs.existsSync(path.join(src, f)), `${f} is missing`);
  }
});

test("index.html has title and menu section", () => {
  const html = read("index.html");
  assert.match(html, /<title>.*Café.*<\/title>/);
  assert.match(html, /id="menu"/);
  assert.match(html, /__BUILD_VERSION__/);
});

test("menu.json is valid and every item has a positive price", () => {
  const menu = JSON.parse(read("menu.json"));
  assert.ok(menu.length >= 3, "menu should have at least 3 items");
  for (const item of menu) {
    assert.ok(item.name && item.desc, "item needs name and desc");
    assert.ok(item.price > 0, `${item.name} needs a positive price`);
  }
});
