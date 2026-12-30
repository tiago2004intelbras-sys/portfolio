// Exercício de estado com uma interface mínima em memória, sem navegador.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
class Element {
  click(){this.onclick()}
  children = [];
  append(...args){this.children.push(...args)}
  replaceChildren(...args){this.children=args}
  setAttribute(key,value){this[key]=value}
}
const storage=new Map();
function load() {
  const ids = {}, menu=new Element();
  const document={
    getElementById:id=>ids[id]??=new Element(),
    createElement:()=>new Element(), querySelector:()=>menu
  };
  const localStorage={getItem:key=>storage.get(key)??null,setItem:(k,v)=>storage.set(k,v)};
  vm.runInNewContext(['core.js','app.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n'),{document,localStorage});
  return {select:i=>menu.children[i].onclick(),click:i=>{
    const button=ids.actions.children[i];
    assert.ok(!button.disabled);
    button.onclick()
  },value:()=>ids.display.children[0].textContent};
}
test('Lia distingue o reenvio da segunda venda',()=>{
  const ui=load();ui.click(0);assert.match(ui.value(),/35,00/);
  ui.click(1);assert.match(ui.value(),/70,00/);
});
test('Ata exige pistas diferentes',()=>{
  const ui=load();ui.select(1);ui.click(0);ui.click(0);
  assert.throws(()=>ui.click(2));ui.click(1);ui.click(2);assert.equal(ui.value(),'2 dias');
});
test('Vale retoma a etapa salva',()=>{
  let ui=load();ui.select(2);ui.click(0);ui.click(1);
  ui=load();ui.select(2);assert.equal(ui.value(),'Semente plantada');
});
test('Evolaro restaura a cópia',()=>{
  const ui=load();ui.select(3);ui.click(0);ui.click(1);ui.click(2);ui.click(3);
  assert.equal(ui.value(),'1 de 3 séries');
});
