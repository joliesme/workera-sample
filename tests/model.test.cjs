const test=require('node:test');const assert=require('node:assert/strict');const {calculate,personas,competitors,phases}=require('../app.js');
test('default funnel uses sequential denominators',()=>{const r=calculate(20,50,70,30,50000);assert.equal(r.starts,10);assert.equal(r.briefs,7);assert.equal(r.wins,2.1);assert.equal(r.value,105000);});
test('zero opportunities and zero conversion yield zero value',()=>{assert.equal(calculate(0,50,70,30,50000).value,0);assert.equal(calculate(20,50,70,0,50000).value,0);});
test('100 percent conversion retains the entire cohort',()=>{assert.deepEqual(calculate(20,100,100,100,50000),{starts:20,briefs:20,wins:20,value:1000000});});
test('every competitive alternative includes a concession and evidence request',()=>{for(const c of Object.values(competitors)){assert.ok(c.lose&&c.proof&&c.question&&c.response);}});
test('all audiences and launch phases have actionable next steps',()=>{assert.equal(Object.keys(personas).length,4);for(const p of Object.values(personas))assert.ok(p.cta&&p.proof);assert.equal(phases.length,4);for(const p of phases)assert.ok(p.gate&&p.owner);});
