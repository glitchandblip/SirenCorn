import { on, saveToLocal, loadFromLocal } from '../utils.js';
export default function widget6(){
  const el=document.createElement('div');el.className='widget';
  el.innerHTML='<h2>Achievements</h2><ul id="ach"></ul>';
  let ach=loadFromLocal('achievements')||[];const list=el.querySelector('#ach');
  const unlock=(name)=>{if(!ach.includes(name)){ach.push(name);save();render();}};
  const save=()=>saveToLocal('achievements',ach);
  const render=()=>{list.innerHTML='';ach.forEach(a=>{const li=document.createElement('li');li.textContent=a;list.appendChild(li);});};
  on('taskComplete',n=>{if(n>=5)unlock('Task Tease');});
  on('diceRoll',n=>{if((loadFromLocal('diceCount')||0)>=10)unlock('Chance Mistress');});
  on('xpGain',xp=>{if(xp>=100)unlock('Level Up Lover');});
  on('moodChange',()=>{if((loadFromLocal('moodChanges')||0)>=10)unlock('Mood Master');});
  render();return el;
}