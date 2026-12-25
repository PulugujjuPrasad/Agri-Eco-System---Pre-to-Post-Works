import {readFileSync,writeFileSync} from 'node:fs'
const html=readFileSync('dist/index.html','utf8')
.replace(/<script.*?src="([^"]+)"><\/script>/,(_,src)=>'<script type="module">'+readFileSync('dist/'+src,'utf8').replaceAll('</script','<\\/script')+'</script>')
.replace(/<link rel="stylesheet".*?href="([^"]+)">/,(_,src)=>'<style>'+readFileSync('dist/'+src,'utf8')+'</style>')
writeFileSync('dist/Agri-Ecosystem.html',String.fromCharCode(65279)+html)
