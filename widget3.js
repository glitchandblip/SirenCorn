import { emit } from '../utils.js';
export default function widget3(){
  const el=document.createElement('div');el.className='widget';
  el.innerHTML='<h2>Dice</h2><button id="roll">Roll</button><p id="result"></p>';
  const res=el.querySelector('#result');
  el.querySelector('#roll').onclick=()=>{const val=Math.floor(Math.random()*6)+1;res.textContent='🎲 '+val;emit('diceRoll',val);};
  return el;
}