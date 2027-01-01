/* Deterministic original content engine. No generative model or external calls. */
(function(root,factory){const api=factory(typeof module==='object'&&module.exports?require('./data.js'):root.RWData);if(typeof module==='object'&&module.exports)module.exports=api;else root.RW=api;})(typeof globalThis!=='undefined'?globalThis:this,function(D){
'use strict';
const clean=(v,max=80)=>String(v??'').trim().replace(/[<>\u0000-\u001f]/g,' ').slice(0,max);
function resolve(text){return D.facts[text]?.text||text.replace(/^نص إبداعي: /,'');}
function sourcesFor(ids){return [...new Set(ids.flatMap(id=>D.facts[id]?.source||[]))].map(id=>({id,...D.sources[id]}));}
function make(o={}){
 const key=Object.hasOwn(D.campaigns,o.campaign)?o.campaign:'centenary',c=D.campaigns[key],author=clean(o.author,45),audience=clean(o.audience,60)||'الجمهور العام',org=clean(o.org,70),tone=Object.hasOwn({formal:1,story:1,brief:1,saudi:1},o.tone)?o.tone:'formal';
 const factText=c.facts.map(id=>D.facts[id].text);
 const hook=tone==='saudi'?'حكاية وطن ما هي مجرد تاريخ.. هي جذور نفخر فيها وطموح نكمل به.':tone==='story'?'لكل وطن حكاية.. وحكايتنا تمتد في الذاكرة وتستمر في المستقبل.':tone==='brief'?c.headline.replace('\n',' — '):c.intro;
 const userLine=org?'مشاركة من '+org+'، اعتزازًا بالمناسبة.':'';
 const headline=clean(o.headline,65)||c.headline;
 const footer=author?'إعداد: '+author:'مبادرة شخصية غير رسمية';
 const sourceList=sourcesFor(c.facts);
 const text=[headline.replace('\n',' '),hook,userLine,factText[0],key==='centenary'?factText[1]:'','كل عام ووطننا بخير ورفعة.',c.tag].filter(Boolean).join('\n\n');
 const x=[headline.replace('\n',' '),factText[0],c.tag].join(' | ');
 const english=key==='centenary'?'In 2027, Saudi Arabia commemorates 300 years since the founding of the Saudi State in 1727 by Imam Muhammad bin Saud. We celebrate our heritage and look toward the future.':key==='founding'?'Saudi Founding Day honors the founding of the Saudi State in Diriyah in 1727 and its enduring heritage.':key==='national'?'Saudi National Day, observed on September 23, commemorates the unification of the Kingdom of Saudi Arabia in 1932.': 'Saudi Flag Day, observed on March 11, honors a symbol of national unity and sovereignty.';
 const references=sourceList.map(s=>'- '+s.name+': '+s.url).join('\n');
 const slides=[{title:headline,body:c.sub,fact:null},...c.slides.map(([title,body])=>({title,body:resolve(body),fact:D.facts[body]?body:null})),{title:'إرث نعتز به',body:'نحفظ الحكاية ونواصل البناء.',fact:null}];
 const sceneList=c.story.map(([title,voice,visual],i)=>({title,voice:resolve(voice),visual,from:i*7,to:(i+1)*7,fact:D.facts[voice]?voice:null}));
 const narration=sceneList.map(s=>s.voice).join('. ');
 const filmPrompt=['أنشئ فيديو موشن جرافيك عمودي 9:16 لمدة 28 ثانية بجودة 1080p، هوية أصلية مستقلة عن أي هوية حكومية.','المناسبة: '+c.name,'الجمهور: '+audience,'التعليق: سعودي طبيعي بصوت واضح إذا توفر، وإلا العربية الفصحى. النص العربي من اليمين إلى اليسار بخط احترافي. لا تستنسخ صوت أي شخصية عامة ولا تعِد رسم علم أو شعار رسمي.','المشاهد:',...sceneList.map(s=>s.from+'–'+s.to+' ثانية | '+s.title+' | '+s.visual+' | تعليق: '+s.voice),'استخدم صورًا موثقة مرخصة عند تقديم أحداث تاريخية وميّز الصور المولّدة عن الأرشيف، ولا تضف بيانات تاريخية غير موثقة.','نهاية الفيديو: '+footer,'المصادر:\n'+references].join('\n');
 return {key,c,author,audience,org,tone,headline,footer,text,x,english,sourceList,references,slides,sceneList,narration,filmPrompt};
}
const digits=s=>s.replace(/[٠-٩]/g,x=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(x))).replace(/[۰-۹]/g,x=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(x)));
function scan(input){
 const raw=digits(String(input??'')),n=raw.replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/[\u064b-\u065f\u0670]/g,'');
 const results=[];
 const push=(level,msg,src)=>results.push({level,msg,src});
 if(n.trim().length<5){push('warn','ألصق نصًا كاملًا لإجراء الفحص الأولي.',[]);return results;}
 const patterns=[
 [/تاسيس\s+(?:المملكه العربيه السعوديه|المملكه)(?:.{0,45})1727|1727(?:.{0,45})تاسيس\s+المملكه/s,'استخدم تأسيس الدولة السعودية عام 1727؛ أما توحيد المملكة باسمها الحالي فعام 1932.',['S1','S4']],
 [/توحيد\s+(?:المملكه|الدوله)(?:.{0,35})1727|1727(?:.{0,35})توحيد\s+المملكه/s,'لا تخلط بين عام التأسيس 1727 وعام التوحيد 1932.',['S1','S4']],
 [/يوم\s+التاسيس(?:.{0,35})(?:23\s*سبتمبر|1932)|اليوم\s+الوطني(?:.{0,35})(?:22\s*فبراير|1727)/s,'تحقق من ملاءمة التاريخ للمناسبة: التأسيس 1727 / 22 فبراير؛ الوطني 1932 / 23 سبتمبر.',['S3','S5']],
 [/يوم\s+العلم(?:.{0,25})(?:23\s*سبتمبر|22\s*فبراير|1932)/s,'يوم العلم يوافق 11 مارس ويرتبط بإقرار العلم عام 1937.',['S6']],
 [/300\s*عام.{0,40}(?:2026|2028)|(?:2026|2028).{0,40}300\s*عام/s,'يوافق مرور 300 عام على تأسيس الدولة السعودية عام 2027، لا 2026 أو 2028.',['S1']],
 [/تاسيس.{0,20}الدوله.{0,35}الملك\s+عبدالعزيز/s,'مؤسس الدولة السعودية الأولى عام 1727 هو الإمام محمد بن سعود؛ الملك عبدالعزيز مرتبط بتوحيد المملكة عام 1932.',['S1','S4']]
 ];
 patterns.forEach(([re,msg,src])=>{if(re.test(n))push('error',msg,src);});
 const years=[...new Set(raw.match(/\b(?:1[6-9]\d{2}|20\d{2})\b/g)||[])].filter(y=>!['1727','1932','1937','2027'].includes(y));
 if(years.length)push('warn','سنوات تحتاج تحققًا مستقلًا قبل النشر: '+years.join('، '),[]);
 if(/رسمي\s+(?:معتمد|صادر)|المنصه\s+الرسميه/.test(n))push('warn','لا تدّعِ اعتمادًا أو صفة حكومية دون وثيقة تؤكد ذلك.',[]);
 if(/\b\d+(?:[.,]\d+)?\s*[%٪]|(?:الاول|الاكبر|الافضل)\s+(?:عالميا|في العالم)/.test(n))push('warn','تحتاج النسب والترتيبات والادعاءات القابلة للقياس إلى مصدر حديث ومحدد.',[]);
 if(!results.length)push('pass','لم ترصد القواعد المحدودة تعارضًا ظاهرًا. هذه ليست مصادقة تاريخية؛ راجع الحقائق ومصادرها يدويًا.',[]);
 return results;
}
function plan(m){const rows=[['التعريف','ملصق','تعريف بالمناسبة باستخدام حقيقة موثقة'],['التثقيف','كاروسيل','الفرق بين المناسبة والمناسبات الوطنية الأخرى'],['المشاركة','منشور','دعوة الجمهور لمشاركة ذكرى أو معرفة موثقة'],['قصة وطن','فيديو','سرد المشاهد مع تعليق واضح ومراجع'],['المراجعة','تدقيق','التأكد من الروابط والألقاب وحقوق المواد'],['التفاعل','سؤال','ما القيمة التي نريد أن نحملها للأجيال؟'],['الختام','ملخص','رسالة امتنان وشكر للجمهور']];return rows.map((r,i)=>({day:i+1,theme:r[0],format:r[1],idea:r[2],audience:m.audience}));}
return {make,scan,plan,resolve,sourcesFor,clean};
});
