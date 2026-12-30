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
    for (const lang of ['mixed','en','hi','bollywood']) {
      const game = { id:'night', loans:[], buyins:[], roastLanguage:lang };
      const ledger = { list:Array.from({length:size}, (_,i) => player(i,0)) };
      let previous = new Set();
      for (let i=0; i<30; i++) {
        const report = pick(game, ledger);
        assert.deepEqual(pick(JSON.parse(JSON.stringify(game)), ledger), report);
        const ids = new Set(report.map(row => row.roast.id));
        assert.equal(ids.size, size);
        assert.ok(report.every(row => lang === 'mixed' ? !row.roast.film : row.roast.language === lang));
        for (const id of ids) assert.ok(!previous.has(id));
        previous = ids;
        Object.assign(game, advance(game, report));
        if (i % 2) game.id = 'night' + i;
      }
    }
  }
});

test('Bollywood covers every situation and counts distinct lenders for Gabbar', () => {
  const films = bank.filter(r => r.language === 'bollywood');
  assert.equal(films.length, 240);
  assert.ok(films.every(r => r.film));
  for (const category of new Set(bank.map(r => r.category))) {
    assert.equal(films.filter(r => r.category === category).length, 15);
  }
  const game = { id:'party', roastLanguage:'bollywood', buyins:[],
    loans:[{fromId:1,toId:0},{fromId:2,toId:0},{fromId:1,toId:0}] };
  for (const size of [4,7,10]) {
    const ledger = {list:Array.from({length:size}, (_, i) => player(i, i === 0 ? -10 : i === 1 ? 10 : 0))};
    const report = pick(game, ledger);
    const card = report.find(r => r.player.id === 0).roast;
    assert.equal(card.film, 'Sholay');
    assert.ok(card.joke.includes(size + ', Sardar'));
    assert.ok(card.joke.includes('2 se.'));
    assert.ok(!card.joke.includes('{'));
  }
});
