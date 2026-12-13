/* ✏️ EDIT THESE: make it yours ✏️ */
const HER_NAME = "My Love";               // her name or nickname
const FROM     = "Yours, always";         // how you sign off
const MESSAGE  = [
  "omg you turned 18 I'm so excited😔👉👈... Almost 5 years of us.. hehehhe... Thank you for believing in me... Being there for me during my lowest... supporting me and never making me feel like I had to face everything alone. You have been such an important part of my life... I genuinely don't know what I would've done without you.... Happy Birthday once again....🫂💓... I know things are not well inbetween us lekin I hope soon everything will change... Ik nd I'm working uske liye... I'll do everything for us... I wanted to say bhot kuch... Every single day without you felt like decades... I just wanted to say... I wanna be with you... I love you 💓 I'll wait jitna bhi time lge I'll wait... I'm so happy nd excited ki I'll get to see you... After 73 days... Yayyy i wish ye birthday one of the best birthday rhe... Bhot enjoy Krna nd I wish tum humesha khush rho... Hehe happy birthday one again cutu...❤️"
];

const $ = id => document.getElementById(id);
const show = id => { document.querySelectorAll('.stage').forEach(s => s.classList.toggle('on', s.id === id)); };

/* floating hearts */
const heartColors = ['#f3a2bf','#c9b6ff','#ffc9a8','#9fe0c8'];
function heart(){
  const h = document.createElement('span');
  h.textContent = '♥';
  h.style.left = Math.random()*100 + 'vw';
  h.style.fontSize = (14 + Math.random()*22) + 'px';
  h.style.color = heartColors[Math.floor(Math.random()*heartColors.length)];
  h.style.animationDuration = (7 + Math.random()*6) + 's';
  $('hearts').appendChild(h);
  setTimeout(() => h.remove(), 14000);
}
setInterval(heart, 700);

/* stage flow */
$('start').onclick = () => {
  show('s2');
  $('wish').textContent = "Here’s your cake…";
  setTimeout(() => $('cake').classList.add('built'), 600);
  setTimeout(() => { $('wish').textContent = 'Make a wish, then tap the candle'; $('blow').style.display = 'inline-block'; }, 3000);
};

let blown = false;
function blowOut(){
  if (blown || !$('cake').classList.contains('built')) return;
  blown = true;
  $('candle').classList.add('out');
  $('blow').style.display = 'none';
  $('wish').textContent = 'Your wish is on its way ✨';
  confetti();
  setTimeout(openCard, 2600);
}
$('blow').onclick = blowOut;
$('candle').onclick = blowOut;
$('candle').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') blowOut(); };

function confetti(){
  const cols = ['#f3a2bf','#c9b6ff','#ffc9a8','#9fe0c8','#ffe39a'];
  for (let i = 0; i < 70; i++){
    const c = document.createElement('div');
    c.className = 'conf';
    c.style.left = Math.random()*100 + 'vw';
    c.style.background = cols[i % cols.length];
    c.style.animationDuration = (2.5 + Math.random()*2.5) + 's';
    c.style.animationDelay = (Math.random()*0.8) + 's';
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 6500);
  }
}

function openCard(){
  $('cardTitle').textContent = 'Dear ' + HER_NAME + ',';
  $('cardBody').innerHTML = MESSAGE.map(t => '<p></p>').join('');
  [...$('cardBody').children].forEach((p, i) => p.textContent = MESSAGE[i]);
  $('cardSign').textContent = FROM;
  show('s3');
  confetti();
}

$('again').onclick = () => {
  blown = false;
  $('candle').classList.remove('out');
  $('cake').classList.remove('built');
  show('s1');
};