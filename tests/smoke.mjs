import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";

const files = {
  html: "index.html",
  css: "styles.css",
  app: "app.js",
  vercel: "vercel.json",
  tutorApi: "api/tutor.js",
  checkoutApi: "api/create-checkout-session.js"
};

const [html, css, app, vercel] = await Promise.all([
  readFile(files.html, "utf8"),
  readFile(files.css, "utf8"),
  readFile(files.app, "utf8"),
  readFile(files.vercel, "utf8")
]);

const syntaxTargets = [files.app, files.tutorApi, files.checkoutApi, "tests/smoke.mjs"];
for (const target of syntaxTargets) {
  const result = spawnSync("node", ["--check", target], { encoding: "utf8" });
  assert(result.status === 0, `Syntax check failed for ${target}\n${result.stderr}`);
}

for (const [name, content] of Object.entries({ html, css, app, vercel })) {
  const nonAscii = [...content].find((char) => char.charCodeAt(0) > 127);
  assert(!nonAscii, `${name} contains non-ASCII character ${JSON.stringify(nonAscii)}`);
}

JSON.parse(vercel);
assert(vercel.includes("Content-Security-Policy"), "Vercel security headers are missing CSP");

const requiredIds = extractBindElementIds(app);
const htmlIds = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
const missingIds = requiredIds.filter((id) => !htmlIds.has(id));
assert(!missingIds.length, `Missing HTML ids: ${missingIds.join(", ")}`);

const routes = evaluateConstArray(app, "routes");
for (const route of routes) {
  assert(html.includes(`id="${route.id}View"`), `Route "${route.id}" has no matching view`);
  assert(route.label && route.title && route.eyebrow, `Route "${route.id}" is missing display copy`);
}

const questionBank = evaluateConstArray(app, "questionBank");
assert(questionBank.length >= 12, "Question bank should include at least 12 questions");
const questionIds = new Set();
for (const question of questionBank) {
  assert(!questionIds.has(question.id), `Duplicate question id: ${question.id}`);
  questionIds.add(question.id);
  assert(["Math", "Reading", "Writing"].includes(question.domain), `Bad domain for ${question.id}`);
  assert(["Foundations", "Medium", "Advanced"].includes(question.difficulty), `Bad difficulty for ${question.id}`);
  assert(question.choices.length === 4, `${question.id} must have exactly 4 choices`);
  assert(Number.isInteger(question.answer), `${question.id} answer index must be an integer`);
  assert(question.answer >= 0 && question.answer < question.choices.length, `${question.id} answer index is out of range`);
  assert(question.explanation.length > 30, `${question.id} needs a useful explanation`);
  assert(question.source === "Original Superscore practice", `${question.id} must use original question content`);
}

const trustedResources = evaluateConstArray(app, "trustedResources");
assert(trustedResources.length >= 4, "Resource list should include at least 4 trusted resources");
for (const resource of trustedResources) {
  assert(resource.url.startsWith("https://"), `Resource URL must be HTTPS: ${resource.name}`);
}

assert(css.includes("@media (max-width: 680px)"), "Mobile breakpoint is missing");
assert(css.includes(".focus-mode"), "Focus mode styles are missing");
assert(app.includes("localStorage"), "Local profile/progress storage is missing");
assert(app.includes("/api/tutor"), "Tutor endpoint integration is missing");
assert(app.includes("/api/create-checkout-session"), "Checkout endpoint integration is missing");

console.log("Static smoke test passed");

function extractBindElementIds(source) {
  const match = source.match(/function bindElements\(\) \{[\s\S]*?\[([\s\S]*?)\]\.forEach/);
  assert(match, "Could not find bindElements id list");
  return [...match[1].matchAll(/"([^"]+)"/g)].map((item) => item[1]);
}

function evaluateConstArray(source, name) {
  const match = source.match(new RegExp(`const ${name} = (\\[[\\s\\S]*?\\]);\\n\\n`));
  assert(match, `Could not find ${name}`);
  return Function(`"use strict"; return ${match[1]};`)();
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}
