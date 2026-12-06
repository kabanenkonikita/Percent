(function addScale(){
'use strict';
TOPICS.push({icon:'🗺',title:'Масштаб',short:'Карта, чертёж и реальные расстояния',subtitle:'Что означает 1 : 10 000 и как находить любую из трёх величин.',origin:'Раздел «Масштаб»'});
THEORY.push([
['Что означает масштаб 1 : 1000?','1 см на плане соответствует 1000 см на местности',['Длина карты — 1000 см','1 см соответствует 1000 км','На карте всё увеличено в 1000 раз'],['Масштаб — отношение длины изображения к реальной длине в одинаковых единицах.']],
['Что нужно сделать, если на карте сантиметры, а на местности километры?','Сначала выразить обе длины в одинаковых единицах',['Сложить метры и километры','Разделить только километры на 100','Ничего не менять'],['1 км = 1000 м = 100 000 см.']],
['Как найти реальную длину при масштабе 1 : c?','Умножить длину на плане на c',['Разделить план на c','Прибавить к плану c','Умножить на 100%'],['При уменьшении в c раз реальная длина в c раз больше плана.']],
['Как найти длину на плане при масштабе 1 : c?','Разделить реальную длину на c',['Умножить реальную длину на c','Отнять c','Прибавить c'],['Сначала переведи расстояние в сантиметры, затем раздели на c.']],
['Масштаб 1 : 10 000. Сколько метров соответствует 1 см на плане?','100 м',['1000 м','10 м','10 000 м'],['10 000 см : 100 = 100 м.']],
['Как найти знаменатель c масштаба 1 : c?','Разделить реальную длину на длину изображения',['Разделить изображение на реальную длину','Сложить длины','Найти их разность'],['Сначала вырази обе длины в одинаковых единицах.']],
['Что такое масштаб 1 : 500?','Уменьшение реальной длины в 500 раз',['Увеличение реальной длины в 500 раз','500 процентов','500 метров на каждый метр'],['На 1 см чертежа приходится 500 см реальной длины.']]
]);
THEORY_CARDS.push([
{title:'Как читать масштаб',formula:'1 : c',desc:'Один сантиметр на плане = c сантиметров на местности.'},
{title:'Найти расстояние',formula:'реальная = план × c',desc:'Ответ сначала будет в сантиметрах. Переведи в метры или километры.'},
{title:'Найти длину на плане',formula:'план = реальная : c',desc:'Не забудь сначала перевести реальную длину в сантиметры.'},
{title:'Найти масштаб',formula:'c = реальная : план',desc:'Делим большую реальную длину на соответствующую длину изображения.'}
]);
ERRORS.push('Масштаб показывает отношение одинаковых единиц: не считай 1 : 10 000 как 1 см к 10 000 метрам.');
EXAMPLES.push([
{q:'На плане 3 см, масштаб 1 : 200. Какова настоящая длина?',steps:['1 см на плане соответствует 200 см на местности.','Для 3 см умножаем: 3 × 200 = 600 см.','Переводим: 600 см : 100 = 6 м.','Проверяем: 600 : 3 = 200 — знаменатель масштаба совпал.'],answer:'6 м'},
{q:'В действительности 450 м, масштаб 1 : 5000. Сколько сантиметров будет на плане?',steps:['Переводим реальную длину: 450 м = 45 000 см.','План в 5000 раз меньше действительности.','Делим: 45 000 : 5000 = 9 см.','Проверяем: 9 × 5000 = 45 000 см = 450 м.'],answer:'9 см'},
{q:'На плане 4 см, в жизни 200 м. Найди масштаб.',steps:['Переводим 200 м = 20 000 см.','Делим реальную длину на длину изображения: 20 000 : 4 = 5000.','Записываем масштаб 1 : 5000.','Проверка: 4 × 5000 = 20 000 см = 200 м.'],answer:'1 : 5000'},
{q:'Масштаб карты 1 : 100 000, отрезок на карте 6 см. Сколько это километров?',steps:['Один сантиметр карты соответствует 100 000 см в жизни.','100 000 см = 1000 м = 1 км.','Шесть сантиметров соответствуют 6 × 1 = 6 км.','Другой способ: 6 × 100 000 = 600 000 см = 6 км.'],answer:'6 км'}
]);
while(saved.levels.length<TOPICS.length)saved.levels.push({attempts:0,best:0,last:0});
const css=`
.scale-intro{background:linear-gradient(150deg,#ecf6ff,#f7fbff);padding:clamp(16px,3vw,28px);border:1px solid #d5e4f8;border-radius:22px;margin-bottom:19px}
.scale-intro h2{font-size:clamp(22px,3vw,28px);margin:3px 0 9px;color:#2d457e}
.scale-intro p{font-size:14px;color:#546480;line-height:1.62}
.scale-step{border:1px solid #dce5f5;background:#fff;padding:14px 15px;border-radius:13px;margin:10px 0}
.scale-step b{display:block;color:#3b51aa;font-size:16px;margin-bottom:5px}
.scale-step span{font-size:13px;line-height:1.6;color:#5a6983}
.scale-diagram{border:1px solid #dbe5f3;background:white;border-radius:15px;padding:12px;margin:14px 0;overflow-x:auto}
.scale-diagram svg{display:block;max-width:100%;width:100%;height:auto;margin:auto}
`;
const sty=document.createElement('style');sty.textContent=css;document.head.appendChild(sty);
const lessonIntro=`<section class="scale-intro"><h2>Зачем на карте нужен масштаб?</h2><p>Настоящая улица может быть длиной в километр. На лист бумаги её не поместить. Поэтому чертёж или карту уменьшают, сохраняя расстояния между точками в одинаковом отношении.</p>
<div class="scale-diagram"><svg viewBox="0 0 450 155" role="img" aria-label="Один сантиметр на карте соответствует ста метрам на местности"><rect x="10" y="10" width="430" height="59" rx="12" fill="#eef3ff"/><text x="21" y="31" fill="#3f5bb0" font-size="15" font-weight="bold">НА КАРТЕ</text><line x1="165" y1="49" x2="223" y2="49" stroke="#5a77dc" stroke-width="10" stroke-linecap="round"/><text x="244" y="53" fill="#3f5bb0" font-size="18">1 см</text><rect x="10" y="85" width="430" height="59" rx="12" fill="#e8f6f1"/><text x="21" y="107" fill="#12876e" font-size="15" font-weight="bold">В ЖИЗНИ</text><line x1="165" y1="122" x2="314" y2="122" stroke="#17a68b" stroke-width="10" stroke-linecap="round"/><text x="327" y="127" fill="#12876e" font-size="17">100 м</text></svg></div>
<div class="scale-step"><b>Шаг 1. Что такое 1 : 10 000?</b><span>1 см на карте соответствует 10 000 см на местности. Масштаб сравнивает <strong>сантиметры с сантиметрами</strong>, а не сразу с метрами.</span></div>
<div class="scale-step"><b>Шаг 2. Переведём в метры</b><span>В одном метре 100 сантиметров. 10 000 : 100 = 100 м. Получается: 1 см на карте — 100 м в действительности.</span></div>
<div class="scale-step"><b>Шаг 3. На карте 3 см. Сколько это в жизни?</b><span>Три раза по 100 м: 3 × 100 = 300 м. Можно сразу: 3 × 10 000 = 30 000 см = 300 м.</span></div>
<div class="scale-step"><b>Шаг 4. На местности 500 м. Сколько сантиметров на карте?</b><span>500 м = 50 000 см. Карта уменьшает в 10 000 раз: 50 000 : 10 000 = 5 см.</span></div>
<div class="scale-step"><b>Шаг 5. А если масштаб неизвестен?</b><span>На плане 2 см, в жизни 100 м = 10 000 см. Делим: 10 000 : 2 = 5000. Значит, масштаб 1 : 5000.</span></div>
<p><b>Главное:</b> всегда начинай с одинаковых единиц. Потом выбери, какую из трёх величин ищешь.</p></section>`;
const oldLesson=renderLesson;
renderLesson=function(i){
 const html=oldLesson(i);if(i!==10)return html;
 const at=html.indexOf('<section class="theory-block">');
 return at<0?html:html.slice(0,at)+lessonIntro+html.slice(at);
};
const oldVisual=lessonVisual;
lessonVisual=function(i){
 if(i!==10)return oldVisual(i);
 return `<div class="scale-diagram"><div class="demo-label">Одному сантиметру на карте соответствует 100 метров в действительности</div><div class="chapter-equation" style="display:flex;gap:10px;align-items:center;font-size:20px;font-weight:850;color:#4363b7"><span>1 : 10 000</span><span>→</span><span>1 см ↔ 100 м</span></div><p style="font-size:13px;color:#576b8e">Запомни: реальные расстояния сначала считаем в сантиметрах. 100 м = 10 000 см.</p></div>`;
};
const oldMini=renderMiniVisual;
renderMiniVisual=function(q){
 if(q.visual?.type!=='mapScale')return oldMini(q);
 return `<div class="scale-diagram"><p style="font-size:13px">Нарисуй в уме два отрезка: на плане и в жизни. Что известно и что нужно найти? Для вычисления сравни длины в одинаковых единицах.</p></div>`;
};
const prevGenerate=generate;
generate=function(i){
 if(i!==10)return prevGenerate(i);
 const c=pick([100,200,500,1000,2000,5000,10000,20000,50000,100000]);
 const a=pick([2,3,4,5,6,7,8,9,10,12,15]),actual=a*c,metres=actual/100;
 const mode=rand(0,8),v={type:'mapScale',a,c,actual,mode};
 if(mode<=2){
  const ans=metres;
  return makeNum(i,`На плане ${a} см, масштаб 1 : ${c}. Сколько это метров в действительности?`,ans,[ans/10,ans*10,a,c/100],[
   `Масштаб 1 : ${c}: каждый 1 см чертежа соответствует ${c} см реальной длины.`,
   `На чертеже ${a} см. Умножаем ${a} × ${c} = ${actual} см.`,
   `Переводим: ${actual} см : 100 = ${metres} м.`,
   `Проверка: ${actual} см : ${a} см = ${c}.`,
   `Ответ: ${metres} м.`],v,'м','Умножь сантиметры на c, затем раздели на 100.');
 }
 if(mode<=5)return makeNum(i,`В действительности расстояние ${metres} м. Масштаб 1 : ${c}. Сколько сантиметров на плане?`,a,[a*10,a/10,metres,a+c],[
   `Реальное расстояние ${metres} м = ${actual} см.`,
   `Масштаб 1 : ${c} означает уменьшение в ${c} раз.`,
   `Делим ${actual} см : ${c} = ${a} см.`,
   `Проверка: ${a} × ${c} = ${actual} см.`,
   `Ответ: ${a} см.`],v,'см','Реальную длину вырази в сантиметрах и раздели на c.');
 if(mode<=7)return makeNum(i,`На плане ${a} см, а в действительности ${metres} м. Во сколько раз реальное расстояние больше? Найди число c для масштаба 1 : c.`,c,[c/10,c*10,metres,a+c],[
  `Переводим ${metres} м = ${actual} см.`,
  `Знаменатель масштаба — отношение реальной длины к длине изображения.`,
  `c = ${actual} : ${a} = ${c}.`,
  `Записываем масштаб 1 : ${c}.`,
  `Проверка: ${a} × ${c} = ${actual} см.`],v,'','Раздели реальную длину в сантиметрах на длину на плане.');
 return makeChoice(i,`Масштаб 1 : ${c}. Как правильно прочитать?`,`1 см на карте — ${c} см в действительности`,
 [`1 см на карте — ${c} м в действительности`,`Вся карта — ${c} см`,`На карте всё в ${c} раз больше`],
 [`Две длины сравниваются в одинаковых единицах.`,
  `Первое число — отрезок на карте, второе — в действительности.`,
  `Значит, 1 см на карте — ${c} см в жизни.`,
  `В метры переводим позже: ${c} см : 100 = ${c/100} м.`],
 'Не смешивай сантиметры и метры.',v,'practice');
};
const prevHome=renderHome;
renderHome=function(){
 let html=prevHome();
 const count=saved.levels[10].attempts?1:0;
 const section=`<details class="group-intro" data-home-group="scale"><summary class="group-head"><div><span class="group-tag">РАЗДЕЛ 3</span><h2>Масштаб</h2><p>Карта, чертёж и реальные расстояния. <span class="group-open-hint">Нажми, чтобы раскрыть занятия</span></p></div><span class="group-stats">${count} из 1 изучено</span></summary><div class="topics-grid"><button class="topic-card" data-action="lesson" data-level="10"><h3>1. Масштаб</h3><p>Теория → примеры → 10 вопросов</p><span class="pill">${count?'Пройдено':'Начать →'}</span></button></div><div style="margin-top:16px"><button class="btn btn-primary" data-action="open-scope" data-scope="scale">★ Итоговый тест по масштабу</button></div></details>`;
 return html.replace('<div class="home-bottom">',section+'<div class="home-bottom">');
};
render();
})();
