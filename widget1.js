import { saveToLocal, loadFromLocal, emit } from '../utils.js';
export default function widget1(){
  const el=document.createElement('div');el.className='widget';el.innerHTML='<h2>Mood Bar</h2><input type="range" min="0" max="100" id="mood">';
  const input=el.querySelector('#mood');input.value=loadFromLocal('mood')||50;
  input.oninput=()=>{saveToLocal('mood',input.value);emit('moodChange',input.value);};
  return el;
}