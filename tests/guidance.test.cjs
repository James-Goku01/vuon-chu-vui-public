const {test,before,after,beforeEach,afterEach}=require('node:test');
const assert=require('node:assert/strict');
const http=require('node:http');
const fs=require('node:fs/promises');
const path=require('node:path');
const {chromium}=require('playwright');
let server,browser,page,base;
before(async()=>{
  server=http.createServer(async(req,res)=>{
    const files={'/':'index.html','/app.js':'app.js','/style.css':'style.css'};
    const file=files[req.url];if(!file){res.writeHead(404).end();return}
    res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':'text/html');
    res.end(await fs.readFile(path.join(__dirname,'..',file)));
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  base=`http://127.0.0.1:${server.address().port}`;
  browser=await chromium.launch({headless:true,...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})});
});
after(async()=>{await browser?.close();await new Promise(resolve=>server?.close(resolve))});
beforeEach(async()=>{
  page=await browser.newPage({reducedMotion:'reduce'});
  await page.route('https://fonts.googleapis.com/**',route=>route.abort());
  await page.addInitScript(()=>{
    const voices=[{name:'Google Tiếng Việt',lang:'vi-VN'},{name:'Test English',lang:'en-US'},{name:'Test French',lang:'fr-FR'},{name:'Test German',lang:'de-DE'}];
    window.testSpeech={voices,log:[],current:null,canceled:null,
      finish(){const u=this.current;this.current=null;u?.onend?.()},
      fail(){this.current?.onerror?.({error:'not-allowed'})}
    };
    window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}};
    Object.defineProperty(window,'speechSynthesis',{value:{
      getVoices:()=>testSpeech.voices,addEventListener:()=>{},
      cancel(){testSpeech.canceled=testSpeech.current;testSpeech.current=null},
      speak(u){testSpeech.current=u;testSpeech.log.push({text:u.text,lang:u.lang});u.onstart?.()}
    }});
  });
  await page.clock.install();
  await page.goto(base);
});
afterEach(async()=>{await page.close()});
const click=id=>page.locator(`#${id}`).click();
const speech=()=>page.evaluate(()=>testSpeech.log);
const finish=async()=>{await page.evaluate(()=>testSpeech.finish());await page.clock.fastForward(8000)};

test('one start tap narrates every word and sentence, highlights and leaves time to repeat',async()=>{
  assert.equal((await speech()).length,0);
  assert.match(await page.locator('#startLearning').getAttribute('class'),/guide-target/);
  await click('startLearning');
  assert.match((await speech())[0].text,/Con nhìn chữ rồi đọc cùng cô/);
  const targets=await page.locator('#wordTiles [data-say]').evaluateAll(els=>els.map(el=>el.dataset.say));
  for(const text of targets){
    await finish();
    assert.equal((await speech()).at(-1).text,text);
    assert.equal(await page.locator('.is-speaking').textContent(),text);
    assert.equal(await page.locator('#bigLetter').textContent(),text);
  }
  await page.evaluate(()=>testSpeech.finish());
  assert.match(await page.locator('#guideText').textContent(),/Đến lượt con/);
  assert.equal(await page.locator('.is-speaking').count(),1,'keep target visible during the child’s turn');
  await page.clock.fastForward(8000);await finish();
  assert.match(await page.locator('#completeLesson').getAttribute('class'),/guide-target/);
  await click('completeLesson');
  assert.match(await page.locator('#nextLesson').getAttribute('class'),/guide-target/);
  assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('vuon-chu-progress')).done),['u1-l1']);
  await click('nextLesson');
  assert.match(await page.locator('#lessonTitle').textContent(),/Nguyên âm a/);
  assert.match((await speech()).at(-1).text,/Cô đọc trước/);
});
test('changing lesson cancels old callbacks and never mixes narration',async()=>{
  await click('startLearning');await finish();
  await click('nextLesson');
  const count=(await speech()).length;
  await page.evaluate(()=>testSpeech.canceled?.onend?.());
  await page.clock.fastForward(10000);
  assert.equal((await speech()).length,count);
  assert.equal(await page.locator('.is-speaking').count(),0);
});
test('pause stops the queue and play restarts guidance',async()=>{
  await click('startLearning');await click('pauseGuide');
  const count=(await speech()).length;await page.clock.fastForward(10000);
  assert.equal((await speech()).length,count);
  assert.equal(await page.locator('#pauseGuide').getAttribute('aria-pressed'),'true');
  await click('pauseGuide');assert.equal((await speech()).length,count+1);
});
test('mute is remembered across reload and unmute starts the lesson',async()=>{
  await click('startLearning');await click('soundToggle');
  await page.reload();await click('startLearning');
  assert.equal((await speech()).length,0);
  assert.equal(await page.locator('#soundToggle').getAttribute('aria-pressed'),'true');
  await click('soundToggle');assert.equal((await speech()).length,1);
  await page.selectOption('#languageSelect','en');
  assert.match((await speech()).at(-1).text,/Look at the words/);
});
test('word taps interrupt narration and offer replay',async()=>{
  await click('startLearning');await page.locator('.word-tile').nth(1).click();
  assert.equal((await speech()).at(-1).text,'tiếng');
  await finish();assert.match(await page.locator('#listenBtn').getAttribute('class'),/guide-target/);
  await click('listenBtn');assert.match((await speech()).at(-1).text,/Cô đọc trước/);
});
test('course navigation stops old narration and completion targets the visible lesson',async()=>{
  await click('startLearning');await page.locator('[data-unit="1"]').click();
  assert.equal(await page.locator('#learningPanel').isHidden(),true);
  const count=(await speech()).length;await page.clock.fastForward(10000);
  assert.equal((await speech()).length,count);
  await page.locator('[data-lesson="6"]').click();await click('completeLesson');
  assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('vuon-chu-progress')).done),['u2-l1']);
  await click('closeLesson');await click('startLearning');
  assert.match(await page.locator('#lessonTitle').textContent(),/Mắt nhìn/);
});
test('missing voices and blocked audio offer a highlighted retry without completing',async()=>{
  await page.evaluate(()=>testSpeech.voices=[]);await click('startLearning');
  await page.clock.runFor(1600);
  assert.match(await page.locator('#voiceStatus').textContent(),/Chưa phát được/);
  assert.match(await page.locator('#listenBtn').getAttribute('class'),/guide-target/);
  assert.equal(await page.evaluate(()=>localStorage.getItem('vuon-chu-progress')),null);
  await page.evaluate(()=>testSpeech.voices=[{name:'Android Vietnamese',lang:'vi-VN'}]);
  await click('listenBtn');assert.equal((await speech()).length,1);
  await page.evaluate(()=>testSpeech.fail());
  assert.match(await page.locator('#voiceStatus').textContent(),/Chưa phát được/);
  await page.evaluate(()=>speechSynthesis.speak=()=>{});
  await click('listenBtn');await page.clock.runFor(6100);
  assert.match(await page.locator('#voiceStatus').textContent(),/Chưa phát được/,'silently blocked playback offers recovery');
});
test('voices that load after start are picked up automatically',async()=>{
  await page.evaluate(()=>testSpeech.voices=[]);await click('startLearning');
  await page.evaluate(()=>testSpeech.voices=[{name:'Microsoft Vietnamese',lang:'vi-VN'}]);
  await page.clock.fastForward(200);assert.equal((await speech()).length,1);
});
test('story lines are all automatically queued and the last lesson points home',async()=>{
  await page.locator('[data-unit="8"]').click();await page.locator('[data-lesson="66"]').click();
  const targets=await page.locator('#wordTiles [data-say]').evaluateAll(els=>els.map(el=>el.dataset.say));
  for(const text of targets){await finish();assert.equal((await speech()).at(-1).text,text)}
  await page.evaluate(()=>openLesson(total-1));await click('completeLesson');
  assert.equal(await page.locator('#nextLesson').isDisabled(),true);
  assert.match(await page.locator('#closeLesson').getAttribute('class'),/guide-target/);
  assert.match((await speech()).at(-1).text,/luyện hết các bài/);
});
test('mobile layouts fit, important controls are large, reduced motion disables glow animation',async()=>{
  for(const width of [320,375,768,1280]){
    await page.setViewportSize({width,height:850});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`home fits ${width}px`);
    await click('startLearning');
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`lesson fits ${width}px`);
    for(const id of ['listenBtn','pauseGuide','completeLesson','nextLesson']){
      assert.ok((await page.locator(`#${id}`).boundingBox()).height>=44,`${id} is easy to tap`);
    }
    await click('closeLesson');
  }
  assert.equal(await page.locator('#startLearning').evaluate(el=>getComputedStyle(el).animationName),'none');
});
test('editing the child name does not restart narration; hiding the page pauses safely',async()=>{
  await click('startLearning');const count=(await speech()).length;
  await page.fill('#childName','An');assert.equal((await speech()).length,count);
  await page.evaluate(()=>{
    Object.defineProperty(document,'hidden',{value:true,configurable:true});
    document.dispatchEvent(new Event('visibilitychange'));
    Object.defineProperty(document,'hidden',{value:false,configurable:true});
  });
  await page.clock.fastForward(10000);assert.equal((await speech()).length,count);
  assert.equal(await page.locator('#pauseGuide').getAttribute('aria-pressed'),'true');
  await click('pauseGuide');assert.equal((await speech()).length,count+1);
});
