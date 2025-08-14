import { saveToLocal, loadFromLocal, emit } from '../utils.js';
export default function widget5(){
  const el=document.createElement('div');el.className='widget';
  el.innerHTML='<h2>XP</h2><p id="val"></p><button id="add">+10</button><button id="reset">Reset</button>';
  let xp=loadFromLocal('xp')||0;const valEl=el.querySelector('#val');const render=()=>valEl.textContent=xp;
  el.querySelector('#add').onclick=()=>{xp+=10;save();emit('xpGain',xp);};
  el.querySelector('#reset').onclick=()=>{xp=0;save();};
  const save=()=>{saveToLocal('xp',xp);render();};render();return el;
}