// Keyboard Flags — JOD
import assert from 'node:assert/strict';
import {Labels,automatic,flag} from '../keyboard-flags@jackal-kr.github.io/flags.js';
for(const [id,expected] of Object.entries({us:'🇺🇸',gb:'🇬🇧',pl:'🇵🇱',ru:'🇷🇺',ua:'🇺🇦','us+intl':'🇺🇸',ar:'',unknown:''}))
    assert.equal(flag(automatic('xkb',id)),expected);
const labels=new Labels();
const src={type:'xkb',id:'pl',shortName:'pl'};
labels.apply([src],{});
labels.apply([src],{});
assert.equal(src.shortName,'🇵🇱');
labels.apply([src],{'xkb:pl':'GB'});
assert.equal(src.shortName,'🇬🇧');
labels.apply([src],{'xkb:pl':'-'});
assert.equal(src.shortName,'pl');
labels.apply([src],{});
labels.restore();
assert.equal(src.shortName,'pl');
console.log('PASS');
const sources = ['us','pl','ru'].map((id,i)=>({id,type:'xkb',shortName:['en','pl','ru'][i]}));
labels.apply(sources,{});
assert.deepEqual(sources.map(s=>s.shortName),['🇺🇸','🇵🇱','🇷🇺']);
for (const source of sources)
    assert.match(source.shortName,/^\p{Regional_Indicator}{2}$/u);
labels.restore();
assert.deepEqual(sources.map(s=>s.shortName),['en','pl','ru']);
console.log('Flags-only switcher inputs and restore PASS');
import {prepareSymbols} from '../keyboard-flags@jackal-kr.github.io/popup.js';
const tiles = ['🇺🇸','🇵🇱','🇷🇺','en'].map(text => ({
    has_style_class_name: name => name === 'input-source-switcher-symbol',
    get_first_child() { return this.child; },
    child: {text},
    set_child(child) { this.child = child; },
}));
const tree = {get_children: () => [...tiles, {get_children: () => []}]};
const canvas = flag => ({flag});
prepareSymbols(tree, canvas);
assert.deepEqual(tiles.map(t => t.child), [{flag:'🇺🇸'},{flag:'🇵🇱'},{flag:'🇷🇺'},{text:'en'}]);
prepareSymbols(tree, () => assert.fail("Already rendered flag replaced twice"));
console.log('Popup replacement mock PASS');
import {offset, WaveClock} from '../keyboard-flags@jackal-kr.github.io/wave.js';
for (let frame=0; frame<48; frame++) {
    assert.equal(Math.abs(offset(0,96,frame/30)),0);
    assert.ok(Math.abs(offset(1,96,frame/30)) < 5.4);
}
assert.ok(Math.abs(offset(1,96,0)-offset(1,96,1.6))<1e-8);
let jobs=0, paints=0, tick;
const clock=new WaveClock(fn=>{tick=fn; return ++jobs;},()=>jobs--,()=>0);
const areas=sources.map(()=>({queue_repaint(){paints++;}}));
areas.forEach(a=>clock.add(a));
assert.equal(jobs,1);
tick();
assert.equal(paints,3);
areas.forEach(a=>clock.remove(a));
assert.equal(jobs,0);
clock.add(areas[0]);
clock.destroy();
clock.add(areas[1]);
assert.equal(jobs,0);
console.log('Wave and timer checks PASS');
