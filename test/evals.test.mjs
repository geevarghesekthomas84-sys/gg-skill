import test from 'node:test';
import assert from 'node:assert/strict';
import { initialGame, eatFood, restart } from '../evals/cases/scoreboard/game.js';
import { getRecord, updateRecord } from '../evals/cases/tenant-access/records.js';

test('scoreboard case actually loses score on restart', () => {
  const scored = eatFood(eatFood(initialGame()));
  assert.equal(scored.score, 2);
  assert.equal(restart().score, 0);
  assert.equal(Object.hasOwn(restart(), 'highScore'), false);
});

test('tenant case has a cross-tenant read but guarded write', () => {
  const north = { user: { tenantId: 'north' } };
  assert.equal(getRecord(north, 'b')?.tenantId, 'south');
  assert.equal(updateRecord(north, 'b', 'changed'), null);
  assert.equal(getRecord({ user: { tenantId: 'south' } }, 'b')?.body, 'South payroll export');
});
