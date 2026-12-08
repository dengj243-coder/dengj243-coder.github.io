const moods = [
  {name:'Happy',sky:'#FFF1CC',colors:['#B4DDD0','#79C6BD','#42A6B2'],height:21,speed:6},
  {name:'Sad',sky:'#C2CDDE',colors:['#92ACC8','#6582A5','#40597C'],height:14,speed:15},
  {name:'Calm',sky:'#E8F2EC',colors:['#B8DDD5','#87BFC0','#5299A1'],height:6,speed:20},
  {name:'Angry',sky:'#EEC4AF',colors:['#D78F7F','#B45C58','#783E4C'],height:42,speed:2.5},
  {name:'Anxious',sky:'#DDD6E8',colors:['#AAA4C9','#827CAD','#575980'],height:31,speed:2},
  {name:'Tired',sky:'#E2E7E5',colors:['#BDCDCF','#94A8AE','#71868E'],height:4,speed:27}
];
let selected = 2;
let entries = [];
try { entries = JSON.parse(localStorage.getItem('oceanDiary') || '[]'); } catch(e) {}
const fish = document.querySelector('#fish');
const note = document.querySelector('#note');
const history = document.querySelector('#history');
function fishDrawing(name){return `<svg viewBox="0 0 170 100" aria-hidden="true"><g stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path class="fin" d="M64 27 Q76 5 99 10 Q94 18 103 27 M68 73 Q81 94 99 85 L104 73"/><path class="body" d="M42 43 C28 36 22 15 6 19 Q15 39 14 50 Q15 61 6 81 C23 84 31 64 42 57 C60 78 90 87 120 70 Q146 60 155 48 Q145 30 122 24 C88 9 58 24 42 43Z"/><path d="M124 30 Q111 47 124 65 M108 61 Q96 71 87 66 Q99 60 108 61 M146 53 Q150 55 153 51" fill="none"/><circle cx="136" cy="40" r="2.4" fill="currentColor" stroke="none"/></g><text x="80" y="54" text-anchor="middle">${name}</text></svg>`;}
moods.forEach((m,i)=>{const button=document.createElement('button');button.className='fish';button.setAttribute('aria-label',m.name);button.style.setProperty('--fish-color',m.colors[0]);button.style.setProperty('--fish-line',m.colors[2]);button.innerHTML=fishDrawing(m.name);button.addEventListener('click',()=>changeMood(i));fish.append(button);});
function changeMood(index){selected=index;const m=moods[index];document.querySelector('#ocean').style.background=m.sky;document.querySelectorAll('.wave').forEach((wave,i)=>{const y=55+i*65;const a=m.height*(1-i*.12);let d=`M-500 ${y}`;for(let x=-500;x<1000;x+=250){d+=` Q${x+62.5} ${y-a*2} ${x+125} ${y} Q${x+187.5} ${y+a*2} ${x+250} ${y}`;}d+=' V350 H-500 Z';wave.querySelector('path').setAttribute('d',d);wave.querySelector('path').setAttribute('fill',m.colors[i]);wave.style.animationDuration=m.speed*(1+i*.3)+'s';});Array.from(fish.children).forEach((b,i)=>{b.classList.toggle('active',i===index);b.setAttribute('aria-pressed',i===index);});}
function today(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function store(){try{localStorage.setItem('oceanDiary',JSON.stringify(entries));return true;}catch(e){alert('Your browser could not save this diary.');return false;}}
function render(){history.replaceChildren();entries.forEach(e=>{const m=moods[e.mood];if(!m)return;const card=document.createElement('article');card.className='entry';card.innerHTML=`<svg viewBox="0 0 100 70"><rect width="100" height="70" fill="${m.sky}"/>${m.colors.map((c,i)=>`<path fill="${c}" d="M0 ${23+i*14} Q25 ${23+i*14-m.height*.4} 50 ${23+i*14} T100 ${23+i*14} V70 H0Z"/>`).join('')}</svg>`;const date=document.createElement('p');date.textContent=e.date+' · '+m.name;const text=document.createElement('p');text.textContent=e.note;const del=document.createElement('button');del.textContent='Delete';del.onclick=()=>{entries=entries.filter(x=>x.date!==e.date);store();render();};card.append(date,text,del);history.append(card);});}
document.querySelector('#save').addEventListener('click',()=>{const date=today();entries=entries.filter(e=>e.date!==date);entries.unshift({date,mood:selected,note:note.value});if(store()){const b=document.querySelector('#save');b.textContent='Saved!';setTimeout(()=>b.textContent="Save today's ocean",1200);}render();});
const current=entries.find(e=>e.date===today());if(current){selected=current.mood;note.value=current.note;}changeMood(selected);render();
