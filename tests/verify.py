from pathlib import Path
Path('output/playwright').mkdir(parents=True, exist_ok=True)
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch()
 for width in (1440,390):
  p=b.new_page(viewport=dict(width=width,height=900),locale='en-US',reduced_motion='reduce',device_scale_factor=0.65 if width>760 else 1)
  errors=[]
  p.on('pageerror',lambda e: errors.append(e))
  p.on('response',lambda r: errors.append(r.url) if r.status>=400 else None)
  p.set_default_timeout(3000)
  p.goto('http://127.0.0.1:4173/')
  p.screenshot(path='output/playwright/'+('desktop' if width>760 else 'mobile')+'.png')
  for i in range(4):
   for w in (320,375,430,760,761,820,1001,1024,1280,width):
    p.set_viewport_size(dict(width=w,height=900))
    p.wait_for_selector('.pair' if w<=760 else '.stage')
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(w,i)
    for x in p.locator('nav button:visible, .hero .switches button:visible').all():
     box=x.bounding_box()
     assert box['x']>=0 and box['x']+box['width']<=w,(w,box)
   p.click('#lang' if i%2 else '#theme')
   ig=p.get_by_role('link',name='Instagram @techpilotai')
   assert ig.get_attribute('href')=='https://www.instagram.com/techpilotai/'
   assert ig.locator('svg').is_visible() and not ig.inner_text().strip()
   team=p.locator('footer a[href^="https://tech-pilot-ai."]')
   assert team.get_attribute('href')=='https://tech-pilot-ai.netlify.app/'
   assert ('Tech Pilot AI 官网' if p.locator('html').get_attribute('lang').startswith('zh') else 'Tech Pilot AI website') in team.inner_text()
   zh=p.locator('html').get_attribute('lang').startswith('zh')
   for n in range(1,4):
    p.click(f'.tour [data-n="{n-1}"]')
    expected=f'第 {n} 步，共 3 步' if zh else f'STEP {n:02} / 03'
    assert p.inner_text('.tour .kicker')==expected, (width,expected)
   state=p.title(),p.locator('body').get_attribute('class')
   p.reload()
   assert state==(p.title(),p.locator('body').get_attribute('class'))
   assert p.evaluate('Array.from(document.images).every(x=>x.naturalWidth>0)')
  if width>760:
   p.click('.hero [data-n="0"]')
   assert p.locator('.stage .p0.focus').is_visible()
  p.click('.tour [data-n="1"]')
  p.click('.tour .phone')
  assert 'report' in p.get_attribute('dialog[open] img','src')
  p.keyboard.press('Escape')
  p.locator('[data-play]:visible').first.click()
  assert 'Google Play' in p.inner_text('dialog[open]')
  p.click('.close')
  assert p.get_attribute('footer a[href^=mailto]','href')=='mailto:yuanyuanitsolution@gmail.com'
  assert not errors,errors
  print(width,'PASS')
 b.close()
