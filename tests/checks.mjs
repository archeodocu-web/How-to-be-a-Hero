import assert from "node:assert/strict";
import {percentileTotal, classifyAbilityOutcome as check} from "../module/helpers/roll-outcomes.mjs";
import {quickItems,suggestItem} from "../module/helpers/sheet-tools.mjs";
import {ITEM_ICON_CATALOG} from "../module/helpers/item-icons.mjs";
import {existsSync} from "node:fs";
for (const value of ["000","00",0,100]) {
  assert.equal(percentileTotal(value),100);
  assert.equal(check(value,60),"critical-failure");
}
for (const f of ["1d10","1d100 - 5","0"]) assert.equal(percentileTotal(0,f),0);
for (let t=0;t<=100;t++) for(let r=1;r<=100;r++) for(const isSkillSet of [true,false]){
  const expected = r*10 >= 900+t ? "critical-failure" : r*10<=t && !isSkillSet ? "critical-success" : r<=t?"success":"failure";
  assert.equal(check(r,t,{isSkillSet}),expected);
}
const choices=quickItems("de");
for(const [name,slug] of [["Orange","food"],["Schraubendreher","toolbox"],["Alte Lesebrille","spectacles"],["Medizin","medical-kit"],["Geheimnis","misc-item"]])assert.equal(suggestItem(name,choices).slug,slug);
for(const i of ITEM_ICON_CATALOG)assert.ok(existsSync(new URL("../"+i.path.replace("systems/how-to-be-a-hero/",""),import.meta.url)),i.path);
globalThis.Handlebars={registerHelper(){}};
globalThis.foundry={applications:{api:{HandlebarsApplicationMixin:x=>x,ApplicationV2:class{}}}};
globalThis.game={i18n:{localize:k=>k}};
const {HowToBeAHeroRollDialog:D}=await import("../module/apps/roll-dialog.mjs");
for (const parry of [true,false]) {
 const item={type:"ability",system:{value:0,total:0},name:"Test"};
 const msg=(r,b=0)=>D._createChatMessage(item,{total:r,formula:"1d100"},"1d100",b,parry);
 assert.match(await msg(1),/1 vs. 0/);
 assert.match(await msg(0),/100 vs. 0/);
 assert.match(await msg(1),/data-outcome="failure"/);
 assert.match(await msg(1,20),/data-outcome="critical-success"/);
 item.isSkillSet=true;
 assert.match(await msg(1,20),/data-outcome="success"/);
}
console.log("20200 W100 combinations, zero, parry, items and catalog paths passed.");
const {criticalRangeText}=await import("../module/helpers/roll-outcomes.mjs");
assert.match(criticalRangeText(68), /1–6 .*97–100/);
assert.match(criticalRangeText(16,true), /success – .*92–100/);
const {bindBonus,bindSkillSearch,bindItemPicker}=await import("../module/helpers/sheet-tools.mjs");
class Control extends EventTarget {
  value=""; dataset={}; textContent=""; classList={toggle(){}};
  setAttribute(){} focus(){} select(){}
  click(){ this.dispatchEvent(new Event("click")); }
  enter(s){this.value=s;this.dispatchEvent(new Event("input"))}
  key(key){this.dispatchEvent(Object.assign(new Event("keydown"),{key}))}
}
function fakeRoot(dict) {
  return {querySelector:s=>dict[s],querySelectorAll:s=>dict[s]??[]};
}
const input=new Control(), plus=new Control(), minus=new Control(), reset=new Control();
plus.dataset.stepBonus="10";minus.dataset.stepBonus="-5";reset.dataset.stepBonus="0";
bindBonus(fakeRoot({'input[name="bonus"]':input,"[data-step-bonus]":[plus,minus,reset]}));
plus.click();minus.click();assert.equal(Number(input.value),5);reset.click();assert.equal(Number(input.value),0);
const skills=new Control(),count=new Control();let clicked="";
const rows=["Klettern","Schleichen","Schlösser öffnen"].map(name=>fakeRoot({".item-name":{textContent:name},".ability-roll-button":{click(){clicked=name}}}));
bindSkillSearch(fakeRoot({"[data-skill-search]":skills,"[data-match-count]":count,".skillSet-list > li[data-item-id]":rows}),{});
skills.enter("Sch");skills.key("Enter");assert.equal(clicked,"");assert.equal(count.textContent,"2 / 3");
skills.enter("schlÖ");skills.key("Enter");assert.equal(clicked,"Schlösser öffnen");
skills.key("Escape");assert.ok(rows.every(r=>!r.hidden));
const name=new Control(),automatic=new Control(), state={}, quick=choices.map(c=>Object.assign(new Control(),{dataset:{preset:c.slug}}));
const types=[...new Set(choices.map(c=>c.type))].map(itemType=>Object.assign(new Control(),{dataset:{itemType}}));
bindItemPicker(fakeRoot({'[name="name"]':name,"[data-create-icon-search]":new Control(),"details":{}, "[data-selected-label]":new Control(),"[data-preset]":quick,"[data-auto-icon]":automatic,"[data-no-icons]":new Control(),"[data-item-type]":types}),state,'de');
name.enter("Orange");assert.equal(state.selectedType,"consumable");
quick.find(b=>b.dataset.preset==="toolbox").click();name.enter("Brille");assert.equal(state.selectedType,"tool");
automatic.click();assert.match(state.selectedIcon,/spectacles/);
for (const b of types){ b.click();assert.equal(state.selectedType,b.dataset.itemType); }
console.log("Simulated search, single match, Escape, bonuses, critical ranges and item picker passed.");
globalThis.Actor=class{};
globalThis.CONFIG={HTBAH:{skillSets:{action:{label:"Handeln"}}}};
const {HowToBeAHeroActor}=await import("../module/documents/actor.mjs");
const actor=new HowToBeAHeroActor();
actor.system={attributes:{skillSets:{action:{eureka:1}}}};
for(const [points,mod,max] of [[144,14,1],[145,15,2],[149,15,2],[150,15,2]]){
  actor.items=[50,50,points-100].map(value=>({type:"ability",system:{value,skillSet:"action"}}));
  actor._prepareSkillSets();
  assert.equal(actor.skillSetData.action.mod,mod);
  assert.deepEqual(actor.skillSetData.action.eureka,{value:1,max});
}
console.log("Two-stage Eureka rounding and unchanged current points passed.");
