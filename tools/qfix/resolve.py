import asyncio,sys,json
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    br=await p.chromium.launch(); pg=await br.new_page()
    await pg.goto('http://localhost:8765/'); await pg.wait_for_timeout(1500)
    await pg.evaluate("localStorage.setItem('symb-quiz2',JSON.stringify({onb:1,wowDone:1,beta:1,introDone:1,introAsk:1,fs:0,fsMig:1,proef:1}))")
    await pg.reload(); await pg.wait_for_timeout(5000)
    L=json.load(open(sys.argv[1]))
    r=json.loads(await pg.evaluate(open('/tmp/resolve.js').read(),L))
    print('miss',r['miss']); json.dump(r['out'],open(sys.argv[2],'w'),ensure_ascii=False,indent=0); print(len(r['out']))
    await br.close()
asyncio.run(main())
