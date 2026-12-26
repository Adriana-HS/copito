import {build} from 'vite'
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs'

// Bake the game into one file for venues that do not have Wi-Fi or Node.
process.env.COPITO_OFFLINE='1'
const bundle=await build({
  configFile:false,
  ...((await import('../vite.config.js')).default),
  build:{
    write:false,assetsInlineLimit:1000000,cssCodeSplit:false,
    rollupOptions:{output:{inlineDynamicImports:true,format:'iife'}},
    modulePreload:false
  }
})
const file=ext=>bundle.output.find(o=>o.fileName.endsWith('.'+ext))
const data=(path,mime)=>'data:'+mime+';base64,'+readFileSync('public/'+path).toString('base64')
const css=file('css').source.replace(/url\((['"]?)[./]*copito\.webp\1\)/g,()=>`url("${data('copito.webp','image/webp')}")`)
if(css.includes('copito.webp'))throw Error('Falta incrustar la portada')
const js=file('js').code.replaceAll('</script','<\\/script')
const html=file('html').source
 .replace(/<script [^>]+><\/script>/g,'')
 .replace(/<link [^>]*rel="(?:stylesheet|preload)"[^>]*>/g,'')
 .replaceAll('./snow.svg',data('snow.svg','image/svg+xml'))
 .replace('./ruta.webp',data('ruta.webp','image/webp'))
 .replace('./estrella-del-sur.mp3',data('estrella-del-sur.mp3','audio/mpeg'))
 .replace('</head>',()=>'<style>'+css+'</style></head>')
 .replace('</body>',()=>'<script>'+js+'</script></body>')
mkdirSync('entrega',{recursive:true})
writeFileSync('entrega/Copito.html',html)
console.log('entrega/Copito.html · '+(Buffer.byteLength(html)/1e6).toFixed(2)+' MB')
