import { defineConfig } from 'vite'
import { readdirSync, existsSync, readFileSync } from 'node:fs'

export default defineConfig({
  base:'./',
  plugins:[{
    name:'copito-models',
    resolveId(id){ if(id==='virtual:models') return '\0'+id },
    load(id){
      if(id!=='\0virtual:models') return
      const names=existsSync('public/models')?readdirSync('public/models').filter(n=>n.endsWith('.glb')).sort():[]
      const sources={}
      if(process.env.COPITO_OFFLINE==='1'){
        for(const name of names)sources[name.slice(0,-4)]='data:model/gltf-binary;base64,'+readFileSync('public/models/'+name).toString('base64')
      }
      return 'export const sources='+JSON.stringify(sources)+';export default '+JSON.stringify(names)
    }
  }],
  build:{rollupOptions:{output:{manualChunks(id){if(id.includes('node_modules/three/build/')) return 'three'}}}}
})
