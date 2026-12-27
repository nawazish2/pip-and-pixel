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
  assert.equal(search().length, 150);
  const moving = search("--motion");
  assert.equal(moving.length, 30);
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
    assert.deepEqual(search(query, "--category", category).map(icon => icon.id), [id]);
  }
});
