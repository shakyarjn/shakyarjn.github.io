document.documentElement.classList.add('js');
const menu = document.querySelector('#menu');
const nav = document.querySelector('nav');
function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => {
  toggleMenu(!nav.classList.contains('open'));
  if (nav.classList.contains('open')) nav.querySelector('a').focus();
};
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('header')) toggleMenu(false);
});

const sections = [...document.querySelectorAll('main section')];
const links = document.querySelectorAll('header a:not(.logo)');
function highlight() {
  const current = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 2
    ? 'contact' : sections.filter(s => s.getBoundingClientRect().top <= innerHeight * .35).pop()?.id;
  links.forEach(link => {
    if (link.hash === '#' + current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', highlight, {passive:true});
highlight();
const reveal = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add('reveal');
    reveal.unobserve(entry.target);
  }
});
sections.slice(1).forEach(section => reveal.observe(section));

// A seeded sphere keeps the network stable between visits and resizes.
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const pause = document.querySelector('#pause');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let seed = 1432;
function random() {
  seed = seed * 16807 % 2147483647;
  return seed / 2147483647;
}
const tau = 2 * Math.PI;
const nodes = Array.from({length:440}, (_,i) => {
  const y = 1 - 2 * (i + .5) / 440;
  const angle = i * 2.39996 + random() * .12;
  const r = Math.sqrt(1 - y*y);
  const radius = 193 + random()*15;
  return {x:radius*r*Math.cos(angle), y:radius*y, z:radius*r*Math.sin(angle),
    size:random() ** 4 * 3.1 + .85, edges:[]};
});
nodes.forEach((a,i) => {
  for (const b of nodes.slice(i+1)) {
    const d = Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z);
    if (d < 63 && random() < .78) a.edges.push(b);
  }
});
const dust = Array.from({length:1600}, () => {
  const a = random()*tau;
  const r = Math.sqrt(random())*300;
  return [Math.cos(a)*r,Math.sin(a)*r,random()*.95,random()*.68];
});
function glow(x,y,r,color) {
  const gradient = ctx.createRadialGradient(x,y,0,x,y,r);
  gradient.addColorStop(0,color);
  gradient.addColorStop(1,'transparent');
  ctx.fillStyle = gradient;
  ctx.fillRect(x-r,y-r,r*2,r*2);
}
function dot(x,y,r,color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x,y,r,0,tau);
  ctx.fill();
}
function draw(t) {
  const scale = canvas.width/640;
  ctx.setTransform(scale,0,0,scale,canvas.width/2,canvas.height/2);
  ctx.clearRect(-320,-320,640,640);
  glow(-60,-50,260,'#00eac623');
  glow(72,50,260,'#197eff30');
  const hue = ctx.createLinearGradient(-110,-145,120,150);
  hue.addColorStop(0,'#40ffcf');
  hue.addColorStop(.48,'#21dcf4');
  hue.addColorStop(1,'#4187ff');
  for (const [x,y,r,alpha] of dust) {
    ctx.globalAlpha = alpha;
    ctx.fillStyle = hue;
    ctx.fillRect(x,y,r*1.6,r*1.6);
  }
  ctx.globalAlpha = 1;
  ctx.strokeStyle = hue;
  const c = Math.cos(t), s = Math.sin(t);
  for (const n of nodes) {
    n.u = n.x*c - n.z*s;
    n.v = n.y;
    n.depth = (n.z*c + n.x*s + 210)/420;
  }
  for (const a of nodes) {
    ctx.globalAlpha = .09 + .43*a.depth;
    ctx.lineWidth = .45 + .48*a.depth;
    ctx.beginPath();
    for (const b of a.edges) {
      ctx.moveTo(a.u,a.v);
      ctx.lineTo(b.u,b.v);
    }
    ctx.stroke();
  }
  for (const n of nodes) {
    ctx.globalAlpha = .26 + .74*n.depth;
    const r = n.size*(.55+.65*n.depth);
    if (r>2) glow(n.u,n.v,r*5,n.v+n.u>50?'#197effaa':'#1affddaa');
    dot(n.u,n.v,r,hue);
    if (r>2.7) dot(n.u,n.v,r*.54,'#eaffff');
  }
  ctx.globalAlpha = 1;
  // Satellite paths tilt independently of the rotating mesh.
  for (const [i,angle] of [-.51,.63,-1.23].entries()) {
    ctx.save();
    ctx.rotate(angle);
    const rx = 302-i*15, ry = 84+i*26;
    ctx.beginPath();
    ctx.ellipse(0,0,rx,ry,0,0,tau);
    ctx.lineWidth = .9;
    ctx.strokeStyle = ['#4bfce78a','#388bf573','#44eed14d'][i];
    ctx.stroke();
    for (let k=0;k<3;k++) {
      const a = t*(3+i)+k*tau/3+i+.23;
      const x = rx*Math.cos(a), y = ry*Math.sin(a);
      const color = i===1?'#459eff':'#55ffdc';
      glow(x,y,16,color+'85');
      dot(x,y,3.6,color);
      dot(x,y,1.6,'white');
    }
    ctx.restore();
  }
}
let paused = false, visible = false, frame, previous = 0, angle = 0;
function tick(now) {
  if (now-previous >= 32) {
    angle += Math.min(60,now-previous)*.000055;
    previous = now;
    draw(angle);
  }
  frame = requestAnimationFrame(tick);
}
function playback() {
  cancelAnimationFrame(frame);
  pause.hidden = motion.matches;
  if (visible && !paused && !motion.matches) frame = requestAnimationFrame(tick);
}
pause.onclick = () => {
  paused = !paused;
  pause.setAttribute('aria-label', (paused?'Play':'Pause')+' network animation');
  pause.querySelector('path').setAttribute('d',paused?'M6 4v16l13-8Z':'M8 5v14M16 5v14');
  playback();
};
motion.addEventListener('change',playback);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  playback();
}).observe(canvas);
new ResizeObserver(() => {
  canvas.width = canvas.height = Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2));
  draw(angle);
}).observe(canvas);
