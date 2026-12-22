import assert from "node:assert/strict";
import { test } from "node:test";
import { loadChangelog, validateChangelog } from "../scripts/validate-changelog.mjs";

test("data/changelog/desktop.json passes validation with textEn on every entry", async () => {
  const data = await loadChangelog();
  const total = data.milestones.reduce((sum, m) => sum + m.items.length, 0);
  assert.ok(total > 0, "expected changelog entries");
  for (const milestone of data.milestones) {
    assert.ok(milestone.titleEn && milestone.titleEn.trim().length > 0);
    for (const item of milestone.items) {
      assert.ok(item.textEn && item.textEn.trim().length > 0);
    }
  }
});

test("validateChangelog fails when an entry omits textEn", () => {
  assert.throws(
    () =>
      validateChangelog({
        milestones: [
          {
            id: "test-area",
            title: "测试",
            titleEn: "Test",
            items: [
              {
                date: "2026-10-20",
                text: "缺少英文翻译",
                url: "https://github.com/rongxinzy/RongxinAI/pull/1",
                done: true,
              },
            ],
          },
        ],
      }),
    /textEn must be a non-empty string/,
  );
});

test("validateChangelog fails when textEn is blank", () => {
  assert.throws(
    () =>
      validateChangelog({
        milestones: [
          {
            id: "test-area",
            title: "测试",
            titleEn: "Test",
            items: [
              {
                date: "2026-10-20",
                text: "空白英文翻译",
                textEn: "   ",
                url: "https://github.com/rongxinzy/RongxinAI/pull/1",
                done: true,
              },
            ],
          },
        ],
      }),
    /textEn must be a non-empty string/,
  );
});
