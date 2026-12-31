from pathlib import Path as P
s=(P.home()/'.gemini/antigravity/scratch/chrome-aistudio-mcp/server.mjs').read_text(encoding='utf8')
P('adapter.mjs').write_text(s.replace('return await saveAudioFromPage(page, args.outPath, []);',"""let done=page.waitForEvent('download',{timeout:10000});await page.locator('button:has-text("download")').last().click({timeout:4500});let file=await done;await file.saveAs(args.outPath);return file.suggestedFilename()"""),encoding='utf8')
P('recover.mjs').write_text(P('save.mjs').read_text(encoding='utf-8-sig').replace("path.join(process.env.USERPROFILE,'.gemini/antigravity/scratch/chrome-aistudio-mcp/server.mjs')","'adapter.mjs'"),encoding='utf8')
