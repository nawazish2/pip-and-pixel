import { test } from "node:test";
import { strict as assert } from "node:assert";
import { execFileSync } from "node:child_process";
const search = (...args) =>
  JSON.parse(
    execFileSync(process.execPath, ["scripts/search.mjs", ...args], {
      encoding: "utf8",
    }),
  );
test("catalog and animations", () => {
  assert.equal(search().length, 250);
  const moving = search("--motion");
  assert.equal(moving.length, 95);
  assert(moving.every((icon) => icon.motion.svg && icon.motion.description));
});
test("keyword, category and motion filters combine", () => {
  assert.deepEqual(
    search("BELL").map((i) => i.id),
    ["bell-off", "notification"],
  );
  assert.deepEqual(
    search("favorite", "--category", "social", "--motion").map((i) => i.id),
    ["heart", "star"],
  );
  assert.deepEqual(search("favorite", "--category", "navigation"), []);
  assert.deepEqual(
    search("pen tool").map((i) => i.name),
    ["Pen tool"],
  );
  assert.deepEqual(search("zzzzzzz"), []);
});

test("new collections are searchable by use case", () => {
  for (const [category, count, query, id] of [
    ["AI", 15, "assistant autonomous", "agent"],
    ["Developer", 15, "git review", "pull-request"],
    ["Design", 12, "vector curve", "bezier"],
    ["Playful", 8, "offline cloud", "sleepy-cloud"],
  ]) {
    assert.equal(search("--category", category).length, count);
    assert.deepEqual(
      search(query, "--category", category).map((icon) => icon.id),
      [id],
    );
  }
});

test("motion files match their IDs and preserve the resting drawing", async () => {
  const { readFileSync } = await import("node:fs");
  const paths = (svg) =>
    [...svg.matchAll(/ d="([^"]+)"/g)].map((m) => m[1]).join("");
  const names = new Set();
  for (const icon of search("--motion")) {
    assert.equal(icon.motion.svg, `Motion/${icon.id}.svg`);
    const motion = readFileSync(icon.motion.svg, "utf8");
    for (const [, name] of motion.matchAll(/@keyframes (\w+)/g)) {
      assert(!names.has(name), `Duplicate keyframes: ${name}`);
      names.add(name);
    }
    if (
      [
        "Productivity",
        "Communication",
        "Travel",
        "Everyday",
        "Craft",
        "Finance",
        "Weather",
        "Audio",
        "Companions",
      ].includes(icon.category) ||
      ["bot", "tiny-rocket", "happy-folder", "sleepy-cloud"].includes(icon.id)
    ) {
      assert.equal(
        paths(motion),
        paths(readFileSync(icon.svg, "utf8")),
        icon.id,
      );
    }
  }
});

test("signature collections each expose ten drawings and four motion variants", () => {
  const icons = search();
  for (const group of ["Craft", "Finance", "Weather", "Audio", "Companions"]) {
    const members = icons.filter((icon) => icon.category === group);
    assert.equal(members.length, 10, group);
    assert.equal(members.filter((icon) => icon.motion).length, 4, group);
    assert(
      members.every((icon) => icon.keywords.length >= 3),
      group,
    );
  }
});
