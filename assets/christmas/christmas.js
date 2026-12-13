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
  house(x, y, scale, type) {
    this.cottageX = x;
    try {
      super.house(x, y, scale, type);
    } finally {
      this.cottageX = undefined;
    }
  }

  window(x, y, index, width = 12) {
    if (this.cottageX === undefined) {
      super.window(x, y, index, width);
      return;
    }

    const t = this.elapsed;
    const moving = this.moving();
    const period = 18 + this.cottageX % 9;
    const phase = (t + this.cottageX * .37) % period;
    // Each cottage has a four-second dark interval and a short fade on either side.
    const level = moving ? Math.max(0, Math.min(1, phase - 4, period - phase)) : 1;
    const flicker = moving ? .81 + .10 * Math.sin(t * .67 + index) + .06 * Math.sin(t * 1.11 + index * 2.7) : .85;
    const intensity = level * flicker;

    this.rect(x - 2, y - 2, width + 4, 17, '#53584b');
    this.rect(x, y, width, 13, '#1a2e36');
    if (intensity > 0) {
      this.glow(x + width / 2, y + 7, 32, [255, 195, 106], intensity * .25);
      this.rect(x + 1, y + 1, width - 2, 11, `rgba(255,230,163,${intensity})`);
      this.ellipse(x + width / 2, y + 32, width * 1.9, 4, `rgba(255,195,106,${intensity * .15})`);
    }
    this.line(x + width / 2, y, x + width / 2, y + 13, '#6d6751', 1);
    this.line(x, y + 5, x + width, y + 5, '#6d6751', 1);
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
    }

    const bulbColors = [
      [77, 255, 137], [255, 76, 85], [79, 173, 255],
      [255, 224, 82], [255, 109, 199],
    ];
    const moving = this.moving();
    for (let row = 0; row < 4; row++) {
      const y = -185 + row * 43;
      const width = 34 + row * 17;
      for (let bulb = 0; bulb < 5; bulb++) {
        const offset = bulb - 2;
        const x = offset * width * .32;
        const bulbY = y + 23 - Math.abs(offset) * 3;
        const color = bulbColors[(bulb + row * 2) % bulbColors.length];
        const brightness = moving ? .76 + .24 * Math.sin(this.elapsed * 1.8 + row * 2.4 + bulb * 1.9) : .85;
        this.glow(x, bulbY, 13, color, .58 * brightness);
        this.ellipse(x, bulbY, 3.1, 3.6, `rgba(${color.join(',')},${brightness})`);
        this.ellipse(x - .6, bulbY - .8, 1.25, 1.25, `rgba(255,250,239,${brightness * .8})`);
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
const musicButton = document.getElementById('christmas-music');
const volume = document.getElementById('christmas-volume');
const audio = new Audio();
audio.preload = 'none';
audio.loop = true;
audio.volume = Number(volume.value);
let playRequest = 0;

function stopMusic() {
  playRequest++;
  audio.pause();
  musicButton.textContent = 'Play music';
  musicButton.setAttribute('aria-pressed', 'false');
}

async function startMusic() {
  const request = ++playRequest;
  musicButton.textContent = 'Pause music';
  musicButton.setAttribute('aria-pressed', 'true');
  if (!audio.getAttribute('src')) {
    audio.src = new URL('./somewhere-in-my-memory.mp3', import.meta.url).href;
  }
  try {
    await audio.play();
    if (request === playRequest) status.textContent = 'Playing “Somewhere in My Memory.”';
  } catch (error) {
    if (request !== playRequest) return;
    stopMusic();
    status.textContent = error.name === 'NotAllowedError'
      ? 'Press Play music to hear “Somewhere in My Memory.”'
      : 'Unable to play the Christmas track.';
  }
}

musicButton.addEventListener('click', () => {
  if (musicButton.getAttribute('aria-pressed') === 'true') {
    stopMusic();
    status.textContent = 'Music paused. Play to continue.';
  } else {
    startMusic();
  }
});
if (!document.hidden) startMusic();

volume.addEventListener('input', () => { audio.volume = Number(volume.value); });
document.addEventListener('visibilitychange', () => {
  syncMotion();
  if (document.hidden && musicButton.getAttribute('aria-pressed') === 'true') {
    stopMusic();
    status.textContent = 'Music paused while the page was hidden. Play to resume.';
  }
});
window.addEventListener('pagehide',()=>{stopMusic();world.destroy();});
window.addEventListener('pageshow',event=>{if(event.persisted)location.reload();});
updateWeather();syncMotion();
