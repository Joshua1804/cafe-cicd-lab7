// Build step: copy src/ -> dist/ and stamp the build version into the page.
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const src = path.join(root, "src");
const dist = path.join(root, "dist");
const version = process.env.BUILD_VERSION || "local-" + new Date().toISOString().slice(0, 10);

fs.rmSync(dist, { recursive: true, force: true });
fs.cpSync(src, dist, { recursive: true });

const indexPath = path.join(dist, "index.html");
fs.writeFileSync(indexPath, fs.readFileSync(indexPath, "utf8").replace("__BUILD_VERSION__", version));

console.log(`Built ${fs.readdirSync(dist).length} files into dist/ (version ${version})`);
