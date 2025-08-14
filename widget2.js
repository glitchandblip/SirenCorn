import { saveToLocal, loadFromLocal, emit } from '../utils.js';
export default function widget2(){
  const el=document.createElement('div');el.className='widget';
  el.innerHTML='<h2>To-Do</h2><ul id="list"></ul><input id="task"><button id="add">Add</button>';
  const list=el.querySelector('#list');let tasks=loadFromLocal('tasks')||[];
  const render=()=>{list.innerHTML='';tasks.forEach((t,i)=>{const li=document.createElement('li');li.textContent=t;li.onclick=()=>{tasks.splice(i,1);save();};list.appendChild(li);});};
  const save=()=>{saveToLocal('tasks',tasks);render();emit('taskComplete',tasks.length);};
  el.querySelector('#add').onclick=()=>{const val=el.querySelector('#task').value;if(val){tasks.push(val);save();}};
  render();return el;
}