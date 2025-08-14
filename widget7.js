import { saveToLocal, loadFromLocal } from '../utils.js';
export default function widget7(){
  const el=document.createElement('div');el.className='widget';
  el.innerHTML='<h2>Ritual</h2><button id="toggle">Toggle Ritual</button>';
  const btn=el.querySelector('#toggle');let mode=loadFromLocal('ritual')||'Obey';
  btn.onclick=()=>{mode=mode==='Obey'?'Please':'Obey';saveToLocal('ritual',mode);document.body.dataset.ritual=mode;};
  return el;
}