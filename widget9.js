export default function widget9(){
  const el=document.createElement('div');el.className='widget';
  el.innerHTML='<h2>Audio</h2><button id="play">Play/Pause</button>';
  const audio=new Audio('./assets/audio/ambient.mp3');audio.loop=true;
  el.querySelector('#play').onclick=()=>{audio.paused?audio.play():audio.pause();};
  return el;
}