const {chromium}=require('../../../new-chat-4/outputs/invasion-city/node_modules/playwright-core');
(async()=>{let b=await chromium.connectOverCDP('http://127.0.0.1:9222'),c=b.contexts()[0],p=await c.newPage();await p.goto('https://aistudio.google.com/generate-speech?model=gemini-3.8-flash-tts',{waitUntil:'domcontentloaded'});await p.waitForTimeout(4000);await p.getByText("Create new dialog",{exact:true}).first().click();await p.waitForTimeout(1000);console.log((await p.locator('body').innerText()).slice(450,720));await b.close()})()

