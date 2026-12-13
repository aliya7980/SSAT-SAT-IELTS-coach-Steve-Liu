import { Dorfwelt } from './village-world/dorfwelt.js';
// Original seasonal extension; upstream files remain unchanged.
const root = document.querySelector('.christmas-edition');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const storageKey = 'huskydaddy-christmas-weather';
let weather = 'light';
try { const saved = localStorage.getItem(storageKey); if (['off','light','heavy'].includes(saved)) weather = saved; } catch {}
if (motion.matches) weather = 'off';
class ChristmasVillage extends Dorfwelt {
  sky() {
    const gradient = this.ctx.createLinearGradient(0,this.skyTop,0,530);
    gradient.addColorStop(0,'#06172e'); gradient.addColorStop(.55,'#082b40'); gradient.addColorStop(1,'#176071');
    this.horizon=[23,96,113]; this.rect(0,this.skyTop,1440,720-this.skyTop,gradient);
  }
  window(x,y,index,width=12) {
    super.window(x,y,index,width);
    // Slow independent sine components give each window an irregular candle glow.
    const t=this.elapsed;
    const intensity=this.moving() ? .81+.10*Math.sin(t*.67+index)+.06*Math.sin(t*1.11+index*2.7) : .85;
    this.glow(x+width/2,y+7,32,[255,195,106],intensity*.25);
    this.rect(x+1,y+1,width-2,11,`rgba(255,230,163,${intensity})`);
    this.ellipse(x+width/2,y+32,width*1.9,4,`rgba(255,195,106,${intensity*.15})`);
    this.line(x+width/2,y,x+width/2,y+13,'#6d6751',1);
    this.line(x,y+5,x+width,y+5,'#6d6751',1);
  }
  specials() {
    super.specials();
    const c=this.ctx;
    c.save();c.translate(1070,590);
    this.ellipse(0,12,85,16,'#8bafb955');
    this.rect(-7,-70,14,82,'#614438');
    for(let i=0;i<4;i++) {
      const y=-185+i*43,w=34+i*17;
      this.path(`M0 ${y-43}Q${-w*.4} ${y-3} ${-w} ${y+35}Q0 ${y+53} ${w} ${y+35}Q${w*.4} ${y-3} 0 ${y-43}Z`,i%2?'#164b45':'#1b5b50');
      this.path(`M0 ${y-43}L${-w*.55} ${y+9}Q0 ${y+23} ${w*.55} ${y+9}Z`,'#dce9e8');
      for(let j=0;j<5;j++) {
        const x=(j-2)*w*.32,ly=y+23+Math.abs(j-2)*-3;
        this.ellipse(x,ly,3,4,j%2?'#ffc36a':'#bd393e');
        const glow=this.moving()?.66+.2*Math.sin(this.elapsed*.8+i+j):.8;
        this.glow(x,ly,8,[255,230,163],glow*.35);this.ellipse(x,ly-10,1.8,1.8,'#ffe6a3');
      }
    }
    this.glow(0,-235,37,[255,195,106],.35);
    let star='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?7:17;star+=`${i?'L':'M'}${Math.cos(a)*r} ${-235+Math.sin(a)*r}`;}this.path(star+'Z','#ffe6a3');
    for(const [x,y,color] of [[-43,-3,'#a9383e'],[18,3,'#d2aa58'],[-8,12,'#2e7670']]){this.rect(x,y-18,24,22,color);this.rect(x+10,y-18,4,22,'#ffe6a3');this.line(x,y-11,x+24,y-11,'#ffe6a3',3);}
    c.restore();
  }
  precipitation() {
    // Reuse upstream snow particles; skip immediately on Off or reduced motion.
    if (weather==='off'||motion.matches) return;
    const count=weather==='heavy'?(this.width<650?150:290):(this.width<650?32:65);
    const t=this.elapsed*(weather==='heavy'?1.25:.65), height=770-this.skyTop;
    for(let i=0;i<count;i++){
      const p=this.particles[i], speed=18+p.z*32;
      const y=((p.y*height+t*speed)%height)+this.skyTop-25;
      const drift=t*this.state.wind*(5+p.z*8)+Math.sin(t*.5+p.p)*14;
      const x=((p.x*1640+drift)%1640+1640)%1640-100;
      const radius=weather==='heavy'?.7+p.z*2.3:.5+p.z*1.5;
      this.ellipse(x,y,radius,radius,`rgba(243,247,244,${.35+p.z*.4})`);
    }
  }
}
const now=Date.now()/1000;
const world=new ChristmasVillage(document.getElementById('christmas-village'),{
  controls:false,easterEggs:false,quietLeft:true,landscapeHeight:box=>box.width<650?360:540,
  state:{time:now,month:1.5,hour:20,sun:{elevation:-20,azimuth:240},moon:{phase:.48,elevation:35,azimuth:180,rotation:-14},forecast:{cloud:.15,wind:2,windDirection:250,snow:true,temperature:-2},observation:{at:now,rainRate:0,snowDepth:5}}
});
let manuallyPaused=false,visible=true;
const status=document.getElementById('christmas-status');
function updateWeather(save=false){
  document.querySelectorAll('[name=snow]').forEach(el=>el.checked=el.value===weather);
  world.setState({forecast:{snow:weather!=='off',wind:weather==='heavy'?3.5:1.1}});
  if(save)try{localStorage.setItem(storageKey,weather);}catch{}
}
document.querySelectorAll('[name=snow]').forEach(el=>el.addEventListener('change',()=>{weather=el.value;updateWeather(true);}));
function syncMotion(){const paused=manuallyPaused||motion.matches||navigator.connection?.saveData||document.hidden||!visible;root.classList.toggle('scene-paused',paused);world.setPaused(paused);}
document.getElementById('christmas-motion').addEventListener('click',event=>{manuallyPaused=!manuallyPaused;event.currentTarget.setAttribute('aria-pressed',String(manuallyPaused));event.currentTarget.textContent=manuallyPaused?'Resume scene':'Pause scene';syncMotion();});
motion.addEventListener('change',()=>{if(motion.matches){weather='off';updateWeather();}syncMotion();});
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;syncMotion();}).observe(document.querySelector('.hero'));
let greetingTimer;
function greet(){const bubble=document.getElementById('santa-greeting');bubble.hidden=false;clearTimeout(greetingTimer);greetingTimer=setTimeout(()=>bubble.hidden=true,4500);}
document.getElementById('christmas-santa').addEventListener('click',greet);
const greetingInterval=setInterval(()=>{if(!document.hidden&&visible&&!motion.matches&&!manuallyPaused)greet();},36000);
// Original music-box arrangement of the traditional Jingle Bells chorus (1857).
const notes=[['E5',1],['E5',1],['E5',2],['E5',1],['E5',1],['E5',2],['E5',1],['G5',1],['C5',1.5],['D5',.5],['E5',4],['F5',1],['F5',1],['F5',1.5],['F5',.5],['F5',1],['E5',1],['E5',1],['E5',.5],['E5',.5],['E5',1],['D5',1],['D5',1],['E5',1],['D5',2],['G5',2],['E5',1],['E5',1],['E5',2],['E5',1],['E5',1],['E5',2],['E5',1],['G5',1],['C5',1.5],['D5',.5],['E5',4],['F5',1],['F5',1],['F5',1],['F5',1],['F5',1],['E5',1],['E5',1],['E5',.5],['E5',.5],['G5',1],['G5',1],['F5',1],['D5',1],['C5',4]];
const frequencies={C5:523.25,D5:587.33,E5:659.25,F5:698.46,G5:783.99};
let audio,master,playing=false,desiredMusic=false,nextNote=0,noteIndex=0,musicTimer;
const voices=new Set();const musicButton=document.getElementById('christmas-music');const volume=document.getElementById('christmas-volume');
function stopMusic(){playing=false;clearInterval(musicTimer);if(master&&audio){master.gain.cancelScheduledValues(audio.currentTime);master.gain.setTargetAtTime(0,audio.currentTime,.015);for(const voice of voices){try{voice.stop(audio.currentTime+.06);}catch{}}voices.clear();}musicButton.textContent='Play music';musicButton.setAttribute('aria-pressed','false');}
function scheduleNotes(){if(!playing)return;while(nextNote<audio.currentTime+.2){const [note,beats]=notes[noteIndex++%notes.length];const osc=audio.createOscillator(),gain=audio.createGain();osc.type='sine';osc.frequency.value=frequencies[note];gain.gain.setValueAtTime(0,nextNote);gain.gain.linearRampToValueAtTime(.23,nextNote+.015);gain.gain.exponentialRampToValueAtTime(.001,nextNote+Math.min(beats*.53,1.2));osc.connect(gain);gain.connect(master);osc.start(nextNote);osc.stop(nextNote+1.3);voices.add(osc);osc.onended=()=>{voices.delete(osc);osc.disconnect();gain.disconnect();};nextNote+=beats*.53;if(noteIndex%notes.length===0)nextNote+=2;}}
async function startMusic(){if(playing)return;try{if(!audio){const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)throw Error();audio=new Audio();master=audio.createGain();master.gain.value=0;master.connect(audio.destination);}await audio.resume();if(!desiredMusic||document.hidden||playing)return;playing=true;master.gain.setTargetAtTime(+volume.value,audio.currentTime,.2);nextNote=audio.currentTime+.05;scheduleNotes();musicTimer=setInterval(scheduleNotes,100);musicButton.textContent='Pause music';musicButton.setAttribute('aria-pressed','true');status.textContent='Playing an original, synthesized Jingle Bells arrangement.';}catch{desiredMusic=false;status.textContent='Music is unavailable in this browser. The village and learning links still work.';}}
musicButton.addEventListener('click',()=>{desiredMusic=!desiredMusic;if(desiredMusic)startMusic();else{stopMusic();status.textContent='Music paused. Play to continue.';}});
volume.addEventListener('input',()=>{if(master&&playing)master.gain.setTargetAtTime(+volume.value,audio.currentTime,.05);});
document.addEventListener('visibilitychange',()=>{syncMotion();if(document.hidden){stopMusic();desiredMusic=false;status.textContent='Music paused while the page was hidden. Play to resume.';}});
window.addEventListener('pagehide',()=>{stopMusic();clearInterval(greetingInterval);clearTimeout(greetingTimer);world.destroy();});
window.addEventListener('pageshow',event=>{if(event.persisted)location.reload();});
updateWeather();syncMotion();
