const $=id=>document.getElementById(id)
const icon=path=>'<svg class="i" viewBox="0 0 24 24" aria-hidden="true">'+path+'</svg>'
const zoom=icon('<circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M7 10h6m-3-3v6"/>')
const soundIcon=on=>icon('<path d="M3 9h4l5-4v14l-5-4H3z"/>'+(on?'<path d="M16 8c2.5 2 2.5 6 0 8m3-11q7 7 0 14"/>':'<path d="M16 9l6 6m0-6-6 6"/>'))
let seed, field, historyList=[], audio, sound=false, examining=0, shareTimer
const modal=$('modal')
const published='https://konlavachmengsuwan.github.io/same-patch-play/'
const newSeed=()=>Math.floor(10000000+Math.random()*90000000)
const wins=()=>historyList.filter(Boolean).length
const ended=()=>historyList.length>field.idx
function ding(ok){
  if(!sound)return
  try{
    audio=audio||new (window.AudioContext||window.webkitAudioContext)()
    if(audio.state==='suspended')audio.resume()
    const notes=ok?[523,659,784]:[415,330]
    notes.forEach((f,i)=>{
      const osc=audio.createOscillator(),amp=audio.createGain(),t=audio.currentTime+i*.088
      osc.type='sine';osc.frequency.value=f;osc.connect(amp);amp.connect(audio.destination)
      amp.gain.setValueAtTime(.001,t);amp.gain.exponentialRampToValueAtTime(.08,t+.018);amp.gain.exponentialRampToValueAtTime(.001,t+.31)
      osc.start(t);osc.stop(t+.32)
    })
  }catch{sound=false;updateSound()}
}
function updateSound(){
  $('sound').innerHTML=soundIcon(sound)
  $('sound').setAttribute('aria-pressed',String(sound))
  $('sound').title=sound?'Sound on':'Sound off'
  $('sound').setAttribute('aria-label',sound?'Turn sound off':'Turn sound on')
}
function progress(){
  $('round').textContent='Round '+(field.idx+1)+' of 6'
  $('score').textContent=wins()+' / 6'
  $('score').setAttribute('aria-label',wins()+' correct out of 6')
  $('bars').innerHTML=sites.map((_,i)=>'<i class="'+(i<historyList.length?(historyList[i]?'win':'lose'):i===field.idx?'active':'')+'"></i>').join('')
}
function showChoices(){
  $('choices').innerHTML=field.scenes.map(({props},i)=>
    '<div class="choice shot"><button class="pick" aria-label="Choose field '+(i+1)+'. '+describe(props)+'">'+scene(field,i)+'<span class="handle">'+(i+1)+'</span></button><button class="zoom" aria-label="Inspect field '+(i+1)+'">'+zoom+'</button></div>').join('')
  document.querySelectorAll('.choice').forEach((el,i)=>{
    el.querySelector('.pick').onclick=()=>pick(i)
    el.querySelector('.zoom').onclick=()=>view(i)
  })
}
function draw(){
  field=newField(seed,historyList.length)
  $('stage').classList.remove('done')
  $('day').innerHTML=scene(field)
  $('day').setAttribute('role','img')
  $('day').setAttribute('aria-label','Daylight. '+describe(field.objects))
  $('place').textContent=sites[field.idx]
  const prompts=['Find the same landmarks in the same places as daylight fades.','Look closely. One detail can change the whole field.','Some neighbours have traded places. Find the unchanged view.','Check which landmarks sit beside each other.','This time, watch for a small sideways shift.','Last field. Check the distance to the fence.']
  $('prompt').innerHTML='<h1>Which field matches?</h1><p>'+prompts[field.idx]+'</p>'
  $('next').hidden=true
  $('bandtip').textContent='Choose one field'
  $('tip').innerHTML='Use keys <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> or select a view.'
  progress();showChoices()
}
function start(number){
  seed=number;historyList=[]
  if(modal.open)modal.close()
  draw()
  window.scrollTo(0,0)
}
function pick(i){
  if(ended()||i<0||i>2)return
  if(modal.open)modal.close()
  const correct=i===field.answer
  historyList.push(correct)
  progress()
  $('stage').classList.add('done')
  const facts=correct?'All the landmarks stayed in place. Inspect a circled change to see why the other views differ.':'Field '+(field.answer+1)+' matches. '+explanation(field,i)
  $('prompt').innerHTML='<h1>'+(correct?'That’s the one!':'Nearly there!')+'</h1><p>'+facts+'</p>'
  $('bandtip').textContent='Circles mark the changes'
  $('tip').innerHTML='Press <kbd>Enter</kbd> to continue.'
  document.querySelectorAll('.choice').forEach((el,j)=>{
    const right=j===field.answer,wrong=j===i&&!right
    el.classList.toggle('right',right);el.classList.toggle('wrong',wrong)
    const button=el.querySelector('.pick')
    button.innerHTML=scene(field,j,true)+'<span class="handle">'+(j+1)+(right?' ✓<span class="detailWord">Match</span>':wrong?' ×<span class="detailWord">Your pick</span>':'')+'</span>'
    button.setAttribute('aria-label','Inspect field '+(j+1)+'. '+explanation(field,j))
    button.onclick=()=>view(j)
  })
  $('next').hidden=false
  $('next').textContent=historyList.length===6?'See score':'Next field'
  $('next').focus({preventScroll:true})
  window.scrollTo(0,0);ding(correct)
}
function openDialog(kind,content){
  modal.className=kind;$('panel').innerHTML=content
  if(!modal.open)modal.showModal()
  modal.scrollTop=0
}
function view(i){
  examining=i
  openDialog('viewer','<h2 id="modalHeading">'+sites[field.idx]+'</h2><div class="details"><figure><figcaption>Daylight</figcaption>'+scene(field)+'</figure><figure><figcaption>Field '+(i+1)+' at dusk</figcaption>'+scene(field,i,ended())+'</figure></div>'+
    (ended()?'<p role="status">'+explanation(field,i)+'</p>':'')+
    '<div class="zoomNav">'+[0,1,2].map(j=>'<button class="roundAction '+(i===j?'current':'')+'" aria-label="View field '+(j+1)+'" aria-pressed="'+(j===i)+'">'+(j+1)+'</button>').join('')+
    '<button class="primary" id="confirm">'+(ended()?'Done':'Choose '+(i+1))+'</button></div>')
  document.querySelectorAll('.zoomNav .roundAction').forEach((el,j)=>el.onclick=()=>{view(j);document.querySelector('.zoomNav .current').focus({preventScroll:true})})
  $('confirm').onclick=()=>ended()?closeViewer():pick(examining)
}
function next(){
  if(!ended())return
  if(historyList.length===6){
    openDialog('summary','<div class="bigScore">'+wins()+' / 6</div><div class="answer">'+historyList.map((ok,i)=>'<i aria-label="Round '+(i+1)+(ok?' matched':' missed')+'" class="'+(ok?'':'miss')+'">'+(ok?'✓':'×')+'</i>').join('')+'</div><h2 id="modalHeading">'+(wins()===6?'Perfect harvest!':wins()>3?'Sharp eyes!':'A day in the fields')+'</h2><p>You found '+wins()+' of the six fields. Try the same route again or explore a new set of farms.</p><button id="again" class="primary">New fields</button><button id="repeat" class="textButton">Replay this route</button><button id="copyAgain" class="textButton">Copy challenge link</button>')
    $('again').onclick=()=>start(newSeed());$('repeat').onclick=()=>start(seed)
    $('copyAgain').onclick=()=>share($('copyAgain'))
    return
  }
  draw()
  if(matchMedia('(pointer:fine)').matches)document.querySelector('.pick').focus({preventScroll:true})
  window.scrollTo(0,0)
}
async function share(el){
  const url=published+'?s='+String(seed).padStart(8,'0')
  try{
    await navigator.clipboard.writeText(url)
    clearTimeout(shareTimer);el.textContent='Link copied'
    shareTimer=setTimeout(()=>{el.textContent='Copy challenge link';$('share').querySelector('span').textContent='Copy challenge link'},2600)
  }catch{
    openDialog('link','<h2 id="modalHeading">Share these fields</h2><p>Copy this link to give a friend the same six puzzles. Your score stays here.</p><input class="safeURL" id="copyURL" readonly aria-label="Challenge link">')
    $('copyURL').value=url;$('copyURL').select()
  }
}
$('share').onclick=()=>share($('share').querySelector('span'))
$('inspect').innerHTML=zoom
$('inspect').onclick=()=>view(0)
$('how').onclick=()=>{
  openDialog('help','<h2 id="modalHeading">How to play</h2><ol><li>Study the field in daylight. Look for buildings, animals and trees.</li><li>Choose the dusk view with the same landmarks in the same places. Tap an image or press <b>1</b>, <b>2</b> or <b>3</b>.</li><li>Use the magnifying glass to compare before choosing. Afterward, circles reveal the changes.</li><li>Tap <b>Next field</b> or press <b>Enter</b>. Each match earns one point. There are six fields and no timer.</li></ol><p>Copy a challenge link to give a friend the same six fields. Your score stays on this device until you reload or start over.</p><button id="got" class="primary">Back to the field</button><p class="credit">Created by Konlavach Mengsuwan</p>')
  $('got').onclick=()=>modal.close()
}
$('next').onclick=next
$('sound').onclick=()=>{sound=!sound;updateSound();if(sound)ding(true)}
function closeViewer(){
  modal.close()
  if(ended())$('next').focus({preventScroll:true})
}
modal.querySelector('.close').onclick=closeViewer
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)modal.close()}})
document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.repeat)return
  if(/^[123]$/.test(e.key)){
    if(modal.open){if(modal.classList.contains('viewer'))view(Number(e.key)-1);return}
    e.preventDefault();pick(Number(e.key)-1)
  }else if(e.key==='Enter'&&!modal.open&&ended()&&(document.activeElement===document.body||document.activeElement===$('next'))){
    e.preventDefault();next()
  }
})
const supplied=new URL(location.href).searchParams.get('s')||''
updateSound();start(/^\d{8}$/.test(supplied)?Number(supplied):newSeed())
modal.addEventListener('close',()=>{
  if(ended()&&!modal.open)$('next').focus({preventScroll:true})
})
