// Hand-drawn field miniatures. The origin is the near contact point with the ground.
function landmark(kind) {
  const cream='#fff4cc',ink='#29414a',ocher='#ae6731',wood='#78452f',leaf='#468440';
  const group=(t,body,attrs='')=>'<g transform="'+t+'" '+attrs+'>'+body+'</g>';
  const pen=(c,w)=>c?' stroke="'+c+'" stroke-width="'+w+'"':'';
  const p=(d,f,s,w=1.5)=>'<path d="'+d+'" fill="'+f+'"'+pen(s,w)+'/>';
  const line=(d,s,w=1.5)=>p(d,'none',s,w);
  const el=(x,y,r,h,f,s,w=1.5)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+h+'" fill="'+f+'"'+pen(s,w)+'/>';
  const dot=(x,y,r,f,s,w=1.5)=>el(x,y,r,r,f,s,w);
  const rect=(x,y,w,h,f,r=0,s,l=1.5)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"'+pen(s,l)+'/>';
  const at=(x,y,body,s=1)=>group('translate('+x+' '+y+') scale('+s+')',body);
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const shadow=(x=0,y=-9,w=44,h=12)=>group('',el(x,y,w,h,'#343c27')+el(x-2,y-1,w*.8,h*.68,'#293320'),'opacity=".17"');
  const tuft=(x,y,s=1)=>at(x,y,p('M-6 0Q-7-4-10-6Q-5-7-3-3L-2-10Q1-8 1-3Q5-7 9-6L4 0Z',leaf)+p('M-4-1L-6-4L-1-2V-6L1-2L5-4L3-1Z','#b6d84e'),s);
  const flowers=(x,y,s=1)=>at(x,y,tuft(0,0)+dot(-5,-6,2.1,cream)+dot(3,-7,2.6,'#ffd94a')+dot(5,-3,1.8,cream)+dot(3,-7,1,'#e28638'),s);
  const win=(x,y,w=10,h=12)=>at(x,y,rect(0,0,w,h,'#244253',.5,cream,2.3)+p('M1 1H'+(w-1)+'L1 '+(h-1)+'Z','#7cb5b6')+line('M0 '+h*.48+'h'+w+'M'+w*.5+' 0v'+h,cream,1.2));
  function house(barn) {
    const wall=barn?'#db4732':'#ffe6ad',shade=barn?'#a02e24':'#dfaa70',edge=barn?'#732f28':'#905135';
    const front=group('matrix(1 .25 0 1 -40 -13)',
      p('M0 0V-40L24-65L48-40V0Z',wall,edge,2)+
      (barn?repeat(7,i=>line('M'+(6+6*i)+' -40V-1','#b53428',1.25)):'')+
      p('M0-40L24-65L48-40V-34L24-57L0-33Z',barn?'#aa332b':'#dfa366')+
      rect(0,-5,48,5,barn?'#b53a29':'#ae7055')+
      (barn?
        rect(8,-31,32,31,'#862a22',0,cream,3)+rect(10,-29,28,29,'#b73125')+
        line('M10-29L38-2M38-29L10-2M24-29V-1',cream,2.7)+
        rect(17,-49,14,12,'#392c2b',0,cream,2)+p('M18-45H30V-38H18Z','#703628')+line('M19-41H29','#c25c3e',1.3)+
        line('M1-39V-1M47-39V-1M0-34H48',cream,3)
      :
        line('M1-36V-2M47-37V0M0-37H48','#9e5e3d',2.2)+
        rect(6,-28,15,28,'#744331',1)+rect(8,-26,11,26,'#267265',1)+rect(10,-23,7,9,'#afd6c5',1)+dot(16.7,-10,1.3,'#fec449')+
        rect(24,-28,20,13,'#478273',1)+win(28,-29,12,14)+rect(26,-15,16,4,'#a54932',1)+flowers(34,-14,.85)+
        dot(24,-45,6,'#a85737')+dot(24,-45,4.4,'#315461')+line('M24-49V-41M20-45H28',cream,1.4)
      )
    );
    const side=group('matrix(1 -.5 0 1 8 -1)',
      rect(0,-40,32,40,shade,0,edge,2)+rect(1,-39,30,8,barn?'#842725':'#c58351')+
      (barn?repeat(6,i=>line('M'+(3+5*i)+'-33V0','#8c2c22',1.1))+win(5,-26,8,11)+win(19,-26,8,11):
        rect(4,-28,24,16,'#3f7960',1)+win(10,-29,12,17)+rect(8,-11,16,3,'#a25836',.5))+
      rect(0,-4,32,4,barn?'#7d2c24':'#97573e')+
      line('M1-35V-1M31-35V-1',barn?'#f3d9aa':'#9a5837',2.6)
    );
    const roof=group('matrix(1 -.5 1 1.28 -18 -71)',
      rect(0,0,35,29,barn?'#344d5c':'#d8512a',.6,barn?'#233b46':'#883e26',1.6)+
      (barn?repeat(5,i=>line('M'+(3+i*7)+' 1v27','#65818b',1.4)+line('M'+(4.5+i*7)+' 1v27','#263c4b',1.1)):
        repeat(5,j=>line('M0 '+(3+j*5)+'h35','#aa3d21',1.35)+line('M0 '+(4+j*5)+'h35','#f98842',1.1)+repeat(4,i=>line('M'+(3+i*8+(j%2)*3)+' '+(4+j*5)+'v4','#b44020',1))))+
      line('M0 1H35',barn?'#738f99':'#ffaf62',2)+line('M0 28H35',barn?'#1e3541':'#883d27',2.2)
    );
    const chimney=at(21,-62,p('M-5-1V-19H1V4Z','#ffe1a0','#8c442d')+p('M1 4V-19L7-21V0Z','#bd754e','#8c442d')+p('M-7-19V-23L2-26L9-24V-20L1-17Z','#b44223','#823b28')+p('M-6-23L2-26L9-24L1-21Z','#f89751'));
    return shadow(-1,-10,45,13)+side+front+roof+
      line('M-44-51L-18-71L11-34',barn?'#19313b':'#953e28',6)+
      line('M-44-51L-18-71L11-34',barn?cream:'#ffad56',3.3)+
      (barn?tuft(-39,-11,.73):chimney+flowers(-38,-10,.85)+flowers(1,-2))+
      flowers(36,-12,.9)+tuft(15,-3,.75);
  }
  function windmill(){
    const sail=p('M-2-4L-11-36L1-40L2-5Z','#fffbe1','#693e2f',1.8)+p('M-2-5L-9-34L-6-35Z','#f6d5a5')+
      line('M-4-13L0-14M-6-21L0-23M-8-28L0-31','#c89365',1.25)+line('M1 0V-41','#794630',2.5);
    return shadow(2,-7,35,10)+
      p('M-24-11L-13-61L16-63L29-12Q31-3 6-2Q-22-2-24-11Z','#fff0cf','#985234',1.8)+
      p('M11-62L16-62L28-12Q29-5 8-3Q17-17 11-62Z','#dfb07e')+
      p('M-24-15Q0-4 28-16L29-10Q21-1 0-2Q-23-4-24-11Z','#b64b2e')+
      p('M-20-55Q-4-85 5-80Q18-75 24-58Q3-48-20-55Z','#bf4427','#7f3929',1.8)+
      p('M3-79Q15-74 23-58L11-55Q10-72 3-79Z','#8d3026')+
      p('M-17-58Q-8-74 1-77Q-6-70-7-58Z','#f07737')+
      line('M-20-55Q-1-48 24-58',ink,3.8)+line('M-21-26Q3-19 25-29','#b45a31',2.5)+
      p('M-9-4V-14Q-9-24 2-19Q6-17 5-13V-3Z',wood,'#623b2a')+line('M-5-5V-15M1-5V-16','#b16c40',1.7)+dot(2,-11,1.3,cream)+
      rect(13,-22,5,8,ink,1)+win(-6,-38,7,9)+
      at(-3,-50,repeat(4,i=>group('rotate('+(31+90*i)+')',sail))+dot(0,0,7,'#c0442c','#693924',2)+dot(0,0,3.2,'#ffd044','#8f4926',1.5))+
      flowers(-25,-8)+tuft(29,-9);
  }
  function tractor(){
    const tire=(x,y,r)=>at(x,y,
      el(5,-2,18,19,'#23343a')+el(0,0,17,19,'#35424a','#212d31',2)+
      repeat(12,i=>group('rotate('+(i*30)+')',rect(-3,-20,6,4,'#1f3036',1)))+
      el(0,0,11,12,'#f3dbb3','#172c34',1.8)+el(0,0,7.3,8.5,'#bf3827','#fff2c4',1.3)+
      dot(0,0,3.3,'#f16a36','#8f2f28',1.3)+dot(-1,-1,1.3,'#ffc991'),r/20);
    return shadow(0,-10,45,13)+tire(30,-24,14)+
      p('M-35-32L-5-37L32-29L33-18L21-11L-36-21Z','#283d42','#263338',2)+
      p('M-31-39L-30-68L-4-63L-2-33Z','#80cacf',ink,3)+
      p('M-3-63L12-69L15-39L-1-33Z','#498791',ink,3)+
      p('M-28-63L-14-61L-28-47Z','#d4f5e5')+line('M-14-64V-35M-29-43L-4-38',ink,2.8)+
      p('M-37-67L-37-72L-19-80L15-74L15-68L-2-61Z','#bd3928','#822c20',2)+
      p('M-36-72L-19-80L15-74L-2-67Z','#ff7542')+line('M-33-71L-4-66','#ffad62',1.8)+
      rect(-24,-86,7,7,'#ffb734',2,'#934923',1.5)+line('M-26-79H-15',ink,2)+
      p('M-39-45L-20-52L6-45L9-30L-30-34L-39-35Z','#e6472c','#932d22',1.8)+
      p('M-3-41L12-49L43-43L44-23L29-15L-3-21Z','#b63126','#8b3023',1.8)+
      p('M-3-41L12-49L43-43L29-35Z','#ff8642')+p('M-3-41L29-35L29-18L-3-24Z','#e94a29')+
      line('M1-37L25-32','#ffda7c',2.5)+line('M8-30V-26M13-29V-25M18-28V-24','#8a2920',2)+
      p('M29-35L44-43V-24L29-16Z',ink,'#762d23',1.8)+
      line('M32-27L42-32M32-24L42-29M32-21L42-26','#90aba5',1.4)+
      dot(32,-32,3.4,'#fff2a1','#883d22')+dot(41,-37,3.3,'#fff2a1','#883d22')+
      line('M32-16L46-23',ink,5)+line('M35-18L45-23','#799496',1.5)+
      line('M19-44V-61L23-63',ink,5)+rect(15,-58,7,13,ink,1.8)+line('M17-55V-48','#82999a',2)+
      p('M-7-16L7-13L11-16L-3-19Z','#a0b0a5',ink,2)+
      tire(-25,-25,20)+line('M-43-39Q-26-58-6-39','#8b2f24',6)+line('M-43-40Q-26-59-6-40','#f6532d',3.3)+
      tire(22,-14,14);
  }
  function woodlot(pine){
    function fir(x,y,s,lit){
      const green=lit?'#348456':'#25725c',dark=lit?'#216044':'#164f48',bright=lit?'#8fbd47':'#65a958';
      const bough=p('M0-31Q-8-16-19-4Q-16-2-11-3L-14 1Q-8 3-4 2L0 5L7 1L12 2L11-2L19-4Q6-19 0-31Z',green,dark,1.3)+
        p('M0-28Q4-17 18-4L10-3L11 1L5 0L0 4L-3 2L1-4L-6-3Q0-10 0-28Z',dark)+
        p('M-3-23L-6-12L-11-10L-9-10L-16-5Q-13-11-3-23Z',bright);
      return at(x,y,shadow(.5,-1,12,3)+rect(-3.7,-23,8,22,wood,2)+line('M-1-14V-4','#c48245',2.4)+
        at(0,-17,bough,1.04)+at(-1,-33,bough,.91)+at(0,-47,bough,.76)+
        p('M-11-56Q-4-70 0-81Q3-67 11-56L6-57L9-53L0-56L-5-53L-4-57Z',green,dark,1.3)+
        p('M0-79L0-69L-8-60Z','#abcf57')+p('M1-72L9-57L5-58L7-54L1-56Z',dark),s);
    }
    function oak(x,y,s,lit){
      const dark=lit?'#467e3b':'#27634b',main=lit?'#83b643':'#4b9749',top=lit?'#c3d74a':'#93c44a';
      return at(x,y,
        p('M-6 0Q-2-10-4-23L-14-36L0-29L12-39L4-22Q3-9 7 0Z',wood,'#67422d',1.5)+
        line('M-2-5L0-20','#c88849',2)+
        p('M-7-25Q-20-20-22-32Q-35-42-25-51Q-29-65-13-66Q-7-80 8-73Q20-75 22-62Q33-57 28-46Q36-34 21-31Q18-20 8-24Q0-19-7-25Z',dark,dark,2)+
        dot(11,-53,15,main)+dot(-4,-59,16,main)+dot(-15,-53,12,main)+dot(-16,-42,12,main)+dot(-3,-44,14,main)+dot(13,-43,10,main)+
        p('M-25-52Q-27-64-14-66Q-8-78 5-72Q15-74 19-64Q13-65 9-60Q0-65-6-56Q-16-55-18-46Q-21-51-25-52Z',top)+
        line('M-19-58L-15-61M-7-67L-3-69M2-68L6-67','#e5e978',2.8)+
        p('M-20-39Q-15-45-11-41Q-14-36-20-39M-6-49Q0-54 4-50Q0-46-6-49M9-40Q13-45 18-43Q16-38 9-40Z',top)+
        line('M-8-33L-4-32M10-34L14-35M22-51L24-50',dark,2),s);
    }
    return shadow(1,-8,44,12)+(pine?
      fir(-26,-13,.73,false)+fir(1,-8,1,true)+fir(28,-3,.72,false):
      oak(24,-11,.73,false)+oak(-11,-7,1.04,true)+oak(23,-2,.55,true))+
      flowers(-25,-4,.8)+tuft(12,0,.8)+tuft(39,-5,.8);
  }
  function bales(){
    function bale(x,y){
      return at(x,y,
        p('M-8-16L13-26Q27-31 34-15Q40 0 29 6L7 16Z','#d58d2b','#995927',1.8)+
        p('M-8-16L13-26Q24-30 32-19L10-8Z','#ffd971')+
        p('M9 10L35-3Q33 4 28 6L6 15Z','#b86a22')+
        line('M14-6L32-14M17-1L34-9','#efb83e',2)+
        line('M-1-19C17-26 31 5 15 13M8-24C27-29 40 1 24 8','#ad6926',2.2)+
        line('M0-20Q7-22 14-14M10-25Q17-27 23-19','#fff1a1',2)+
        el(0,0,16,18,'#ffca4c','#a56026',1.9)+el(-1,-1,13,15,'#ffdd71')+
        line('M-10 11C-23-8 1-27 11-6C18 10-2 22-9 7C-16-8-1-16 6-7C14 4 0 13-4 5C-9-5 3-8 2 0','#d98925',2.1)+
        line('M-13-7Q-10-15-4-15M-7 11L-3 13M4 13L9 9','#fff1a4',2.3)+
        line('M-11 13L-16 15M-13-11L-17-12M-2 16L-4 20M14-25L14-29M25-23L30-25',ocher,1.2));
    }
    return shadow(-1,-10,46,13)+bale(-29,-30)+bale(7,-19)+bale(-10,-56)+
      line('M-38-11L-25-8M-31-13L-20-6M-27-4L-11-6M15-1L30-6M26-3L37-9','#df9732',2.4)+
      line('M-32-11L-24-9M-20-6L-14-4M23-3L32-7','#ffdc5d',1.8)+tuft(-39,-12,.75)+tuft(36,-12,.72);
  }
  function pool(){
    const water='M-42-38C-42-52-29-64-9-60C3-59 8-51 24-50C48-49 51-29 38-18C30-9 16-14 7-7C-7 3-35-4-32-17C-30-28-43-24-42-38Z';
    const reeds=at(0,0,line('M-4 1L-7-17M1 0L2-22M4 0L8-16','#547032',1.8)+
      p('M-5 1Q-9-8-14-12Q-7-12-3-4L-4-13L0-4Q4-13 13-11L6-6L4 0Z','#67953c')+
      line('M-7-15L-9-22M2-19L3-27M8-14L10-19','#83492d',3.9)+line('M2-22L3-26M-9-20L-9-22','#d89343',1.6));
    const lily=(x,y,s,bloom)=>at(x,y,p('M-9-1C-7-9 9-7 9-1Q10 5 0 5L1-1L-5 4Q-11 3-9-1Z','#71b842','#238550',1.5)+
      line('M-6-2Q-4-5 1-4','#d6e967',1.8)+
      (bloom?p('M0-2Q-6-3-6-8L-2-7L0-12L3-7L7-9Q6-3 0-2Z','#fff2dd','#ca6580',.8)+dot(.5,-5,1.8,'#ffc22e'):''),s);
    return shadow(2,-16,41,17)+p(water,'#a4ce6a','#547f4c',6)+p(water,'#3fbcce','#d3e48d',3)+
      p('M-40-37Q-38-62-12-59Q21-48 24-49Q44-47 43-34Q35-40 23-38Q15-37 5-30Q-6-17-19-28Q-33-36-40-37Z','#238fae')+
      p('M-28-24Q-16-13-3-17Q-10-7-24-12ZM21-23Q32-30 41-27Q37-18 21-23Z','#73dae2')+
      line('M-29-35H-19M-16-35H-12M-5-24H7M12-28H18M-9-10H-4M20-32H29','#d6faf0',2)+
      line('M-5-46H9M16-40H29M-37-40H-30','#66cbd4',2.4)+
      at(-24,-52,reeds)+at(33,-43,reeds,.7)+
      lily(-8,-44,1,true)+lily(6,-38,.68,false)+lily(19,-20,.93,true)+lily(8,-14,.56,false)+
      el(-28,-15,8,5,'#8e9079','#657260',1.3)+el(-30,-17,4,2,'#d7c79b')+
      at(-34,-14,reeds,.78)+tuft(-20,-6,.8)+flowers(31,-13,.77);
  }
  function flock(){
    function ewe(x,y,size,flip,grazing){
      const body=shadow(0,-2,21,5)+
        line('M-15-13V-5M4-10V-4','#5b5146',4.6)+line('M-9-13V-1M10-12V-1',ink,4.2)+
        dot(-18,-18,5,'#fff7d6','#bb9359',1.4)+
        p('M-16-19Q-20-25-12-29Q-10-35-2-32Q5-37 10-31Q19-31 18-23Q23-17 15-12Q13-6 6-7Q1-2-5-7Q-14-5-14-12Q-20-14-16-19Z','#f1e0bb','#846943',1.4)+
        dot(-9,-21,8,'#fff9e6')+dot(-5,-25,7,'#fff9e6')+dot(2,-25,8,'#fff9e6')+dot(9,-23,8,'#fff9e6')+dot(3,-19,8,'#fff9e6')+dot(-6,-16,6,'#fff9e6')+
        line('M-9-22Q-7-26-4-23M-3-14Q1-17 2-14','#ead9b9',1.6)+
        at(15,grazing?-10:-19,
          p('M-4-5Q-17-9-11-1L-6 0M5-5Q16-10 12-2L6 1Z',ink)+
          el(1,1,7.8,9.3,'#334048',ink)+el(2,6,5.2,3.8,'#5d6160')+
          dot(-2,1,1.3,'#f8f6dd')+dot(5,1,1.3,'#f8f6dd')+dot(1,6,.9,ink)+dot(4,6,.9,ink)+
          p('M-7-4Q-9-9-4-9Q-1-14 3-10Q8-11 8-5L3-3L0-5Q-5-2-7-4Z',cream));
      return at(x,y,group('scale('+(flip?-1:1)+' 1)',body),size);
    }
    return shadow(0,-11,39,12)+flowers(-28,-57,.8)+tuft(21,-47,.88)+
      ewe(-7,-51,.95,false,false)+tuft(-36,-30,.85)+
      ewe(22,-26,1,true,true)+flowers(39,-16)+ewe(-21,-6,1.04,false,true)+
      tuft(-2,-3,.84)+flowers(24,-7,.88);
  }
  function silos(){
    function silo(x,y,s,ladder){
      return at(x,y,
        p('M-22-64V-9Q-22 0 0 0Q22 0 22-9V-64Z','#a0bac4','#3d6170',1.9)+
        p('M-20-63V-9L-16-5V-60Z','#cedeeb')+
        p('M-13-62V-4L-3-2V-61Z','#eef4e9')+
        p('M6-64V-1Q22-4 21-10V-64Z','#7394a6')+
        p('M15-65V-5L21-10V-64Z','#537788')+
        repeat(7,i=>at(0,-57+i*7.8,
          line('M-21 0Q0 12 21 0','#587986',1.2)+line('M-20 1Q-1 13 13 5','#dce9e7',1.05)))+
        line('M-21-11Q-2 2 21-11','#526e76',2.5)+
        p('M-24-63L-4-80H5L24-63Q22-55 0-54Q-20-55-24-63Z','#8cabb9','#36596a',1.9)+
        p('M-22-63L-4-79H0L-8-57Q-18-58-22-63Z','#e7edef')+
        p('M1-79L5-79L22-63Q21-59 10-57Z','#658395')+
        line('M-2-79L-14-59M3-79L12-57','#5a7a8a',1.25)+
        rect(-5,-85,11,7,'#486172',1.5,ink,1.5)+el(.5,-85,6.6,2.4,'#e6f4f0',ink,1.6)+
        (ladder?
          at(10,-1,repeat(11,i=>line('M0 '+(-5-i*5.7)+'l7-1.6',ink,1.6))+line('M0-2V-62Q0-66 3-66M7-5V-64Q7-68 10-68',ink,2)):
          rect(-12,-19,10,17,'#405d69',1.4,'#e1ece0',2)+line('M-10-16H-5M-10-13H-5','#92b7b7',1.4)),s);
    }
    return shadow(-1,-9,45,13)+silo(20,-11,.86,true)+silo(-17,-2,1,false)+
      flowers(-38,-6,.88)+tuft(6,-4)+tuft(36,-12,.86);
  }
  const draw={barn:()=>house(true),windmill,cottage:()=>house(false),tractor,pine:()=>woodlot(true),oak:()=>woodlot(false),bales,pond:pool,sheep:flock,silo:silos};
  return Object.prototype.hasOwnProperty.call(draw,kind)?'<g stroke-linecap="round" stroke-linejoin="round" stroke="none">'+draw[kind]()+'</g>':'';
}

