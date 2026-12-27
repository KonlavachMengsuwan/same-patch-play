const names={barn:'barn',windmill:'windmill',cottage:'cottage',tractor:'tractor',pine:'pine trees',oak:'oak trees',bales:'hay bales',pond:'pond',sheep:'sheep',silo:'grain silos'}
const sites=['Clover Vale','Orchard Bend','Wren Hollow','Foxglove Hill','Golden Acre','Harebell Ridge']
function randomFrom(n){
  let x=n>>>0
  return function(){
    x=(Math.imul(x,1664525)+1013904223)>>>0
    return x/4294967296
  }
}
function shuffle(list,rng){
  const a=list.slice()
  for(let i=a.length-1;i>0;i--){
    const j=Math.floor(rng()*(i+1))
    ;[a[i],a[j]]=[a[j],a[i]]
  }
  return a
}
function newField(seed,idx){
  const rand=randomFrom((seed+Math.imul(idx+1,1345257))>>>0)
  const flip=rand()>.5
  const group=idx===0?['windmill','barn','oak','pond','tractor','bales','pine','sheep','silo','cottage']:shuffle(Object.keys(names),rand)
  const count=[5,5,6,6,6,6][idx]
  const points=[ [95,145,.84],[278,131,.73],[444,145,.86],[132,226,.97],[408,227,.95],[271,231,.73] ]
  if(!idx){points[0][0]=114;points[2][0]=438;points[4][0]=370;points[3][0]=154}
  const objects=points.slice(0,count).map(([x,y,size],i)=>({x:flip?540-x:x,y,size,kind:group[i]}))
  const changed=shuffle(Array.from(objects.keys()),rand)
  const answer=Math.floor(rand()*3)
  let wrong=0
  const scenes=Array.from({length:3},(_,i)=>{
    const props=objects.map(o=>({...o})),changes=[]
    if(i===answer)return {props,changes}
    const k=wrong++,p=changed[k],q=changed[k+2]
    if(idx<2){
      changes.push(p)
      props[p].kind=group[count+k]
    }else if(idx<4){
      changes.push(p,q)
      const temp=props[p].kind
      props[p].kind=props[q].kind
      props[q].kind=temp
    }else{
      const knot=props[p]
      const sign=(knot.x>270?-1:1)
      if(idx===4){knot.x+=sign*42}
      else {knot.y+=knot.y>180?-32:31}
      changes.push(p)
    }
    return {props,changes}
  })
  return {objects,scenes,answer,idx,seed,flip}
}
function explanation(field,choice){
  const {changes,props}=field.scenes[choice]
  const [a,b]=changes
  if(a===undefined)return 'All the landmarks stayed in place.'
  const thing=names[field.objects[a].kind]
  if(b!==undefined)return 'The '+thing+' and the '+names[field.objects[b].kind]+' traded places.'
  const other=props[a]
  if(other.kind!==field.objects[a].kind)return 'The '+names[other.kind]+' replaced the '+thing+'.'
  const moveX=other.x-field.objects[a].x,moveY=other.y-field.objects[a].y
  return 'The '+thing+' moved '+(moveX?(moveX<0?'left':'right'):(moveY>0?'closer':'farther back'))+'.'
}
function describe(props){
  return props.slice().sort((a,b)=>(a.y>175)-(b.y>175)||a.x-b.x).map(o=>names[o.kind]+' at '+Math.round(o.x/5.4)+'% across, '+Math.round(o.y/2.7)+'% down').join('. ')
}
let sceneNo=0
function scene(f,choice=-1,show=false){
  const dusk=choice!==-1,ns='s'+(++sceneNo)+'_',u=id=>'url(#'+ns+id+')'
  const props=dusk?f.scenes[choice].props:f.objects
  const rand=randomFrom((f.seed+793*f.idx)>>>0)
  const point=()=>Math.floor(10+rand()*520)
  const sunX=400+Math.round(rand()*96)
  
  const pen=(d,fill,stroke='none',w=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>'
  const ell=(x,y,r,h,fill)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+h+'" fill="'+fill+'"/>'
  const grad=(id,a,b)=>'<linearGradient id="'+ns+id+'" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>'
  let defs=grad('sky',dusk?'#7378b3':'#73c9de',dusk?'#ffbf95':'#ffedbc')+grad('land',dusk?'#a1a660':'#c3d967',dusk?'#336755':'#73b654')
  const cropColors=dusk?[['#839948','#758740'],['#e9ad59','#c58343'],['#719565','#508360'],['#bb8850','#9d6239']]:[['#acca51','#93b647'],['#f5cb54','#e8af3d'],['#70ad53','#559746'],['#d78d4b','#b97338']]
  const rot=f.idx%3
  for(let i=0;i<4;i++){
    const [a,b]=cropColors[i]
    defs+='<pattern id="'+ns+i+'" width="12" height="14" patternTransform="rotate('+(i%2?34:-32)+')" patternUnits="userSpaceOnUse"><rect width="12" height="14" fill="'+a+'"/><rect width="4.3" height="14" fill="'+b+'"/><path d="M5 0v14" stroke="#fff4b1" stroke-width="1" opacity=".34"/></pattern>'
  }
  let sky='<rect width="540" height="112" fill="'+u('sky')+'"/>'
  sky+=ell(sunX,dusk?56:32,33,33,'#fff2b433')+ell(sunX,dusk?56:32,19,19,dusk?'#ffdf95':'#fff4bf')
  for(let i=0;i<4;i++){
    const x=point(),y=10+Math.floor(rand()*43)
    sky+='<g transform="translate('+x+' '+y+') scale('+(i%2?.76:1)+')" opacity=".77">'+pen('M-42 6Q-39 1 -21 1Q-15 -12 -3 -5Q8 -22 22 -6Q32 -8 35 1Q44 1 50 6Z',dusk?'#ffb8a4':'#fffbea')+'</g>'
  }
  if(dusk)for(let k=0;k<14;k++)sky+=ell(12+k*40,6+(k*13)%31,k%3?.8:1.6,k%3?.8:1.6,'#ffe9bd')
  sky+=pen('M-10 66Q45 21 112 56Q163 74 246 40Q268 31 293 44L341 62Q388 38 424 60Q476 23 550 58V132H-10Z',dusk?'#9b7897':'#86b7aa')
  sky+=pen('M-10 67Q66 48 141 72T302 59Q324 48 374 68Q439 94 485 53Q520 35 560 60V130H-10Z',dusk?'#695e7b':'#589784')
  sky+=pen('M-10 77Q93 53 198 78T389 74Q487 56 560 84V147H-10Z',dusk?'#4c6465':'#3e8061')
  let base='<rect y="83" width="540" height="190" fill="'+u('land')+'"/>'
  for(let x=-3;x<552;x+=7){
    const y=85+Math.round(Math.sin(x*.027)*3)
    const h=4+Math.round(13*rand())
    base+=ell(x,y-h/2,4+rand()*4,h*.58,dusk?'#455b5d':'#3d7950')
  }
  base+=pen('M0 81 Q138 92 257 81T540 82 L540 157H0Z',dusk?'#c3b168':'#d7dc72')
  base+=pen('M0 80L177 88 199 153 0 174Z',u((rot+2)%3))
  base+=pen('M345 87L540 78V154L319 150Z',u((rot+1)%3))
  base+=pen('M0 161L254 134 303 242 0 263Z',u((rot+1)%3))
  base+=pen('M306 142L540 159V265L281 246Z',u(rot))
  base+=pen('M0 229L211 220 272 260 27 290H0Z',u(2))
  base+=pen('M343 236L540 202V285H307Z',u((rot+1)%3))

  base+=pen('M191 82C140 127 229 154 250 166Q320 207 181 284L243 290Q349 199 269 157C217 126 165 123 201 82Z',dusk?'#b78562':'#d99454')
  base+=pen('M194 82C148 126 229 152 254 166Q320 207 193 285L237 289Q344 199 266 158C215 126 159 123 200 82Z',dusk?'#e4b580':'#f9d895')
  base+=pen('M-10 167Q166 152 223 146Q306 140 550 163L550 174Q361 149 238 154L-8 180Z',dusk?'#dda774':'#f0c47a')
  let foreground=''
  for(let k=0;k<62;k++){
    const x=point(),y=Math.floor(90+rand()*179)
    if((x>183&&x<304)||Math.abs(y-161)<15)continue
    base+=pen('M'+x+' '+y+'l-3 -5 5 4 2 -7 1 6 4 -2 -3 5Z',k%3?'#1f693745':'#fff1a77a')
  }
  for(const [x,y,count,dy] of [[-5,169,6,-2],[402,159,7,2],[-7,236,4,-3],[373,243,9,-2]]){
    base+=pen('M'+x+' '+(y-5)+'l'+(count*20)+' '+(count*dy),'none','#795e3b',4)
    base+=pen('M'+x+' '+(y-7)+'l'+(count*20)+' '+(count*dy),'none','#ffedb9',2.8)
    for(let i=0;i<=count;i++)base+=pen('M'+(x+i*20)+' '+(y+i*dy+3)+'v-15l2 -2 2 2v15Z',dusk?'#e9bd8f':'#fff2c7','#997044',.9)
  }
  for(let x=-8;x<=550;x+=7){
    const h=6+rand()*10+Math.pow(Math.abs(x-270)/270,5)*16
    foreground+=ell(x,274,13,h,dusk?'#345453':'#2f7445')
    if(x%3)foreground+=ell(x,272,8,h*.7,dusk?'#467667':'#539c4b')
    if(x%4===0)foreground+=ell(x,272-h*.75,2.4,2.4,x%8===0?'#fff9ce':'#ffb951')
  }
  const mirror=content=>f.flip?'<g transform="translate(540 0) scale(-1 1)">'+content+'</g>':content
  const actors=props.slice().sort((a,b)=>a.y-b.y).map(o=>'<g transform="translate('+o.x+' '+o.y+') scale('+o.size+')">'+landmark(o.kind)+'</g>').join('')
  let marks=''
  if(show&&dusk)for(const id of f.scenes[choice].changes){
    const p=props[id]
    marks+='<g transform="translate('+p.x+' '+(p.y-31*p.size)+') scale('+p.size+')"><circle r="50" fill="none" stroke="#622e21" stroke-width="7"/><circle r="50" fill="none" stroke="#fff9cd" stroke-width="4" stroke-dasharray="11 4"/></g>'
  }
  return '<svg class="scene" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 540 270"><defs>'+defs+'</defs>'+sky+mirror(base)+actors+foreground+(dusk?'<rect width="540" height="270" fill="#6a2854" opacity=".18"/>':'')+marks+'</svg>'
}
