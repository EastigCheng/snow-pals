const fs=require('node:fs'),esbuild=require('esbuild')
const source='https://snow-pals-kit-86.chirpytiger1024.chatgpt.site'
const assets=s=>s.replace(/(["'])\/(?=[\w-]+\.(?:webp|jpg|png)|extra-)/g,'$1./images/')
esbuild.buildSync({nodePaths:process.env.NODE_PATH?[process.env.NODE_PATH]:[],entryPoints:['ui/client.tsx'],jsx:'automatic',bundle:true,minify:true,define:{'process.env.NODE_ENV':'"production"'},outfile:'guide.js'})
const js=assets(fs.readFileSync('guide.js','utf8')).replaceAll('"/signin-with-chatgpt?', '"'+source+'/signin-with-chatgpt?')
fs.writeFileSync('guide.js',js)
fs.writeFileSync('guide.css',fs.readFileSync('ui/globals.css','utf8').replaceAll('url(/','url(./images/'))
