// Run with node --test tests/roasts.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
require('../roasts.js');
const { bank, pick, advance } = PokerRoasts;

const player = (id, net, extra = {}) => ({
  id, name: 'Player ' + id, pokerPlusLoanAdjustedCents: net,
  endChips: 1000, loanLentChips: 0, ...extra
});

test('the deck has unique, complete cards', () => {
  assert.ok(bank.length >= 300);
  for (const field of ['id', 'title', 'joke']) {
    assert.equal(new Set(bank.map(r => r[field])).size, bank.length);
    assert.ok(bank.every(r => r[field]?.trim()));
  }
});

test('signature jokes are tied to the loan log and poker outcome', () => {
  const game = { id:'night', loans:[{fromId:1,toId:2},{fromId:1,toId:3},{fromId:1,toId:3}], buyins:[] };
  const ledger = { list:[
    player(1,-10,{loanLentChips:500}), player(2,-20,{foodNetCents:800}),
    player(3,10), player(4,20)
  ] };
  const result = pick(game, ledger);
  const title = id => result.find(row => row.player.id === id).roast.title;
  assert.match(title(1), /Sponsored His Own Funeral/);
  assert.match(title(2), /Vijay Mallya of Poker/);
  assert.match(title(3), /Bhai Last Baar/);
  assert.deepEqual(result.map(r => r.player.id), [4,3,1,2]);
});

test('stable on reopen, unique per table, fresh on shuffle or a new night', () => {
  for (const size of [4,7,10]) {
    for (const lang of ['mixed','en','hi']) {
      const game = { id:'night', loans:[], buyins:[], roastLanguage:lang };
      const ledger = { list:Array.from({length:size}, (_,i) => player(i,0)) };
      let previous = new Set();
      for (let i=0; i<30; i++) {
        const report = pick(game, ledger);
        assert.deepEqual(pick(JSON.parse(JSON.stringify(game)), ledger), report);
        const ids = new Set(report.map(row => row.roast.id));
        assert.equal(ids.size, size);
        assert.ok(report.every(row => lang === 'mixed' || row.roast.language === lang));
        for (const id of ids) assert.ok(!previous.has(id));
        previous = ids;
        Object.assign(game, advance(game, report));
        if (i % 2) game.id = 'night' + i;
      }
    }
  }
});
