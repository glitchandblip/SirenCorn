export default function widget4(){
  const el=document.createElement('div');el.className='widget';
  el.innerHTML='<h2>Timer</h2><input type="number" id="mins" placeholder="Minutes"><button id="start">Start</button><p id="display"></p>';
  const disp=el.querySelector('#display');
  el.querySelector('#start').onclick=()=>{let t=+el.querySelector('#mins').value*60;const int=setInterval(()=>{t--;disp.textContent=Math.floor(t/60)+':'+(t%60);if(t<=0)clearInterval(int);},1000);};
  return el;
}