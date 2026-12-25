import {chromium} from 'playwright'
const b=await chromium.launch({executablePath:'/usr/bin/chromium'})
const p=await b.newPage()
p.on('pageerror',e=>console.log(e.message))
await p.goto('http://localhost:4173/agri-ecosystem/'+(process.argv[2]||''))
for(const width of [1440,375,360,920]){
await p.setViewportSize({width,height:900})
await p.waitForTimeout(650)
console.log(width,await p.evaluate(()=>document.documentElement.scrollWidth))
await p.screenshot({path:'/tmp/p'+width+'.png',fullPage:true})
}
await b.close()
