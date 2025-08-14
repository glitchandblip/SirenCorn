import { emit } from '../utils.js';
export default function widget8(){
  const quotes=['You are in control.','Give in to the moment.','Power is in your hands.'];
  const el=document.createElement('div');el.className='widget';
  el.innerHTML='<h2>Quote</h2><p id="q"></p><button id="new">New</button>';
  const q=el.querySelector('#q');const newQ=()=>{q.textContent=quotes[Math.floor(Math.random()*quotes.length)];emit('quoteRefresh');};
  el.querySelector('#new').onclick=newQ;newQ();return el;
}