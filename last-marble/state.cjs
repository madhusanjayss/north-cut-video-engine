const {chromium}=require('../../../new-chat-4/outputs/invasion-city/node_modules/playwright-core');
(async()=>{let b=await chromium.connectOverCDP('http://127.0.0.1:9222'),p=b.contexts()[0].pages().filter(p=>p.url().includes('aistudio.google.com/generate-speech')).at(0);console.log(await p.locator("textarea").evaluateAll(a=>a.map(x=>x.value.length)),await p.locator("h2.upgrade-title").count());for(let s of process.argv.slice(2)){await p.getByText(s,{exact:true}).first().click({timeout:3000});await p.waitForTimeout(550)}console.log((await p.locator('body').innerText()).slice(0,1200));await b.close()})()


