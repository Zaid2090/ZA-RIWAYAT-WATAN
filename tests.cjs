const assert=require('node:assert/strict'),R=require('./core.js'),D=require('./data.js');
for(const key of Object.keys(D.campaigns)){const m=R.make({campaign:key,author:'زيد العنزي'});assert.equal(m.slides.length,6);assert.equal(m.sceneList.length,4);assert(m.sourceList.every(s=>s.url.startsWith('https://')));assert(m.footer.includes('زيد'));assert(m.filmPrompt.includes('9:16'));}
assert(R.scan('تأسيس المملكة العربية السعودية عام 1727').some(x=>x.level==='error'));
assert(R.scan('اليوم الوطني 22 فبراير').some(x=>x.level==='error'));
assert(R.scan('يوم العلم ٢٣ سبتمبر').some(x=>x.level==='error'));
assert(R.scan('300 عام في 2026').some(x=>x.level==='error'));
assert(R.scan('عام 1902م').some(x=>x.level==='warn'));
assert(R.scan('تأسست الدولة السعودية الأولى في الدرعية عام 1727م.').some(x=>x.level==='pass'));
assert(R.make({campaign:'unknown'}).key==='centenary');assert.equal(R.plan(R.make()).length,7);
assert(R.make({author:'<script>'}).author.indexOf('<')<0);
console.log('29 assertions passed — campaigns, sources, storyboard, validation, Arabic digits and input sanitization.');
