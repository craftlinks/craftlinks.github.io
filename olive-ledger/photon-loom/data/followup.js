(() => {
  const el = id => document.getElementById(id);
  const {metrics, films} = window.JFollowup;
  const labels = {
    cross8:'8 · Cross',sealed40:'40 · Sealed',box39:'39 · Pinhole',axial3:'3 · Axial',
    open4:'4 · Converters',open_pair:'2 · Open pair',retro_power:'1 · Red mirror',red_box_power:'35 · Red box'
  };
  const notes = {
    pairs:'Teal devices use blue light. Red devices receive twice as many photons on average, matching mean input energy. Each color group shares its own photon stream.',
    atom:'Dividing by all device atoms gives the cross 4.67 pairs and the axial trap 3.58. The single mirror reaches 19.22 with a different spectrum.',
    idle:'Here the load is off. Trapped photons can return again and again. The replay always shows the load switched on.',
    energy:'Two red photons carry four energy units. The share uses total energy entering along the entire boundary over the scored window. Even the best device absorbs less than half of one percent.'
  };
  function renderChart(){
    const key = el('measure').value;
    const order = Object.keys(labels).sort((a,b)=>metrics[b][key]-metrics[a][key]);
    el('ranking').replaceChildren(...order.map(id=>{
      const row=document.createElement('div'), label=document.createElement('div');
      row.className='deviceRow'+(id.endsWith('power')?' red':'');
      label.textContent=labels[id];
      const track=document.createElement('span'), fill=document.createElement('i'), num=document.createElement('b');
      fill.style.width=(100*metrics[id][key]/metrics[order[0]][key])+'%';
      num.textContent=metrics[id][key].toFixed(key==='energy'?3:2);
      track.append(fill); row.append(label,track,num);
      return row;
    }));
    el('interpret').textContent=notes[key];
  }
  el('measure').onchange=renderChart;
  renderChart();
  const ctx=el('focus').getContext('2d');
  const frames=()=>films[el('device').value];
  const pos=el('pos');
  function draw(){
    const [t,hit,points]=frames()[+pos.value];
    ctx.fillStyle='#101e2c';ctx.fillRect(0,0,520,520);
    ctx.strokeStyle='#1f3448';ctx.lineWidth=1;
    for(let i=0;i<13;i++)for(let j=0;j<13;j++)ctx.strokeRect(i*40,j*40,40,40);
    ctx.strokeStyle='#ffc45d';ctx.lineWidth=3;ctx.strokeRect(240,240,40,40);
    if(hit){ctx.fillStyle='#815227';ctx.fillRect(242,242,36,36)}
    for(const [x,y,sp,red,blue] of points){
      ctx.save();ctx.translate(x*40+20,y*40+20);
      if(sp){
        ctx.fillStyle=sp===2?'#c986e6':'#b8cedc';
        if(sp===2){ctx.beginPath();ctx.arc(0,0,14,0,Math.PI*2);ctx.fill()}
        else ctx.fillRect(-15,-15,30,30);
      }
      for(const [mask,color] of [[blue,'#63beff'],[red,'#ff6860']]){
        for(let d=0;d<4;d++)if(mask&(1<<d)){
          ctx.save();ctx.rotate([0,Math.PI,Math.PI/2,-Math.PI/2][d]);
          ctx.fillStyle=color;ctx.strokeStyle='#152030';ctx.lineWidth=1.5;
          ctx.beginPath();ctx.moveTo(18,0);ctx.lineTo(3,-7);ctx.lineTo(3,7);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
        }
      }
      ctx.restore();
    }
    el('tick').textContent='t '+t+(hit?' · pair absorbed':' · waiting');
  }
  let timer=null;
  function pause(){clearInterval(timer);timer=null;el('runFilm').textContent='Play'}
  function nextPair(){
    pause();
    const f=frames();
    for(let i=1;i<=f.length;i++){
      const n=(+pos.value+i)%f.length;
      if(f[n][1]){pos.value=n;break}
    }
    draw();
  }
  el('runFilm').onclick=()=>{
    if(timer){pause();return}
    el('runFilm').textContent='Pause';
    timer=setInterval(()=>{pos.value=(+pos.value+1)%frames().length;draw()},110);
  };
  pos.oninput=()=>{pause();draw()};
  el('hit').onclick=nextPair;
  el('device').onchange=()=>{pos.value=0;nextPair()};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  nextPair();
})();
