const fs=require('node:fs');const vm=require('node:vm');const assert=require('node:assert/strict');
const ctx=vm.createContext({console,Date,Intl,location:{hash:''},window:{addEventListener(){}},document:{addEventListener(){}}});
let base=fs.readFileSync(__dirname+'/app.js','utf8').replace(/render\(\);\s*$/,'');
let edits=fs.readFileSync(__dirname+'/refinements.js','utf8').replace(/render\(\);\s*$/,'');
vm.runInContext(base,ctx);vm.runInContext(edits,ctx);
const result=vm.runInContext(`[
  futureEvents(new Date('2026-11-29T08:59:00+02:00'))[0].title,
  futureEvents(new Date('2026-11-29T09:01:00+02:00'))[0].title,
  futureEvents(new Date('2026-12-31T23:00:00+02:00'))[0].year,
  calendarEvents(2026,10,29)[0].start.toISOString(),
  monthGrid(2026,10,true).includes('Sunday Celebration'),
  home().includes('UPCOMING EVENT'),
  newPage().includes('Add a family member'),
  prayerPage().includes('Leave blank to stay anonymous'),
  announcementPage().includes('assets/pantry.png')
]`,ctx);
assert.equal(result[0],'Sunday Celebration');assert.equal(result[1],'Home Cell Evening');assert.equal(result[2],2027);assert.equal(result[3],'2026-11-29T07:00:00.000Z');for(let i=4;i<result.length;i++)assert.equal(result[i],true);
console.log('Passed: chronological upcoming event, Sunday-to-home-cell rollover, year rollover, SAST conversion, shared calendar and updated screen content.');
