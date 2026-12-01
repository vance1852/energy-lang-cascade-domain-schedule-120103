import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

test("域合法性取决于参数，后边界更改命中已接纳片段。", async () => {
  const source = new URL('./fixtures/records.json', import.meta.url);
  const records = JSON.parse(await readFile(source, 'utf8'));
  assert.deepEqual(records.bounds.d,[1,2]);
  assert.equal(records.boundaries['d1-full'].upstream.start,-1);
  assert.equal(records.events[3].fromTick,1);
  assert.equal(records.events[1].edgeRev,records.events[4].edgeRev);
});
