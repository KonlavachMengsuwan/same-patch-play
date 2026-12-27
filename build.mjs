import {readFileSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const src=f=>readFileSync('src/'+f,'utf8')
const combined=['props.js','landscape.js','game.js'].map(src).join('\n')
new Function(combined)
writeFileSync('index.html',src('view.html').replace('/*STYLE*/',()=>src('style.css')).replace('/*CODE*/',()=>combined))
