import test from 'node:test';
import assert from 'node:assert/strict';
import { computeSituationResult, episodes } from '../src/data/situationEpisodes.js';
import { buildShareText } from '../src/data/gameData.js';

// Question and option numbers match the visible game.
const routes = [
  ['steady_helmsman', []],
  ['moment_detour', [[1, 2]]],
  ['quiet_harbor', [[4, 2], [9, 4]]],
  ['paperwork_drifter', [[1, 2], [5, 4], [14, 4]]],
  ['neverland_harbor', [[1, 2], [2, 5], [5, 4], [6, 3], [7, 3], [9, 4], [14, 4]]]
];

test('earlier choices unlock all five original endings with any final answer', () => {
  for (const [expected, changes] of routes) {
    const answers = Array(20).fill(0);
    for (const [question, option] of changes) answers[question - 1] = option - 1;
    for (let final = 0; final < 5; final++) {
      answers[19] = final;
      const result = computeSituationResult(answers);
      assert.equal(result.ending.id, expected);
      assert.equal(result.totalHandled + result.totalDeferred + result.totalPersonal, 20);
      assert.equal(result.spotlightScenes.length, 2);
      assert.notEqual(result.spotlightScenes[0].episodeId, result.spotlightScenes[1].episodeId);
      assert.equal(result.sceneRecords[19].choiceText, episodes[19].choices[final].text);
      assert.equal(result.showReflection, result.totalDeferred > 0);
      assert.ok(buildShareText(result).includes(result.ending.title));
    }
  }
});

test('family distance, music and board-game preferences are recorded without changing the character', () => {
  for (const question of [10, 16, 20]) {
    for (let option = 0; option < 5; option++) {
      const answers = Array(20).fill(0);
      answers[question - 1] = option;
      const result = computeSituationResult(answers);
      assert.equal(result.ending.id, 'steady_helmsman');
      assert.equal(result.sceneRecords[question - 1].status, 'personal');
    }
  }
});

test('incomplete or corrupt saved answers never produce a report', () => {
  for (const invalid of [null, [], Array(12).fill(0), Array(20), Array(20).fill(5)]) {
    assert.equal(computeSituationResult(invalid), null);
  }
});
