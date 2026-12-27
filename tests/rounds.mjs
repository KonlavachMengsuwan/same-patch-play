import {readFileSync} from 'node:fs'
import {strict as assert} from 'node:assert'
import {test} from 'node:test'
const src=readFileSync(new URL('../src/landscape.js',import.meta.url),'utf8')
const field=Function(src+'\nreturn newField')()
test('Exactly one correct scene per round',()=>{
  let found=[0,0,0]
  for(let n=10000000;n<10000500;n++)for(let r=0;r<6;r++){
    const f=field(n,r)
    assert.deepEqual(f,field(n,r))
    const strings=f.scenes.map(s=>JSON.stringify(s.props))
    assert.equal(new Set(strings).size,3)
    assert.equal(strings.indexOf(JSON.stringify(f.objects)),f.answer)
    assert.equal(f.scenes[f.answer].changes.length,0)
    found[f.answer]++
    f.scenes.forEach(s=>{
      const changed=s.props.flatMap((o,i)=>JSON.stringify(o)===JSON.stringify(f.objects[i])?[]:[i])
      assert.deepEqual([...s.changes].sort(),changed)
      s.props.forEach(o=>assert(o.x>40&&o.x<500&&o.y>85&&o.y<255))
    })
  }
  assert(found.every(n=>n>800))
})
test('Bundled game has a byline and no external script, media, storage or file picker',()=>{
  const text=readFileSync(new URL('../index.html',import.meta.url),'utf8')
  assert.match(text,/Created by Konlavach Mengsuwan/)
  assert.doesNotMatch(text,/src=["']https?:|\bfetch\(|\bXMLHttpRequest\b|\blocalStorage\b|\bWebSocket\b|type=["']file|navigator\.geolocation|navigator\.mediaDevices/)
})
