(function installRelations(){
 'use strict';
 // Блок «Отношения» встроен в существующий тренажёр, без изменения расчётов процентов.
 const GROUP_START=8;
 TOPICS.push(
  {icon:'⇄',title:'Отношения',short:'Сравниваем числа: во сколько раз, какую часть и сколько процентов',subtitle:'Это мостик от знакомых процентов к любым сравнениям двух чисел.',origin:'Раздел «Отношения»'},
  {icon:'⚖',title:'Преобразование отношений',short:'Сокращение, проверка равенства, величины с единицами',subtitle:'Используем отношения, чтобы проще считать и находить неизвестное.',origin:'Раздел «Отношения»'}
 );
 THEORY.push(
  [
   ['Что называют отношением чисел a и b (b ≠ 0)?','Результат деления a : b',['Сумму a + b','Разность a − b','Произведение a × b'],['Отношение — результат деления первого числа на второе.']],
   ['Какое число нельзя ставить вторым в отношении a : b?','Ноль',['Единицу','Два','Десять'],['На ноль делить нельзя.']],
   ['Если a больше b (оба положительные), что показывает a : b?','Во сколько раз a больше b',['На сколько a больше b','На сколько процентов a меньше b','Сумму этих чисел'],['При a > b отношение больше единицы и показывает кратность.']],
   ['Если 0 < a < b, что показывает a : b?','Какую часть a составляет от b',['Во сколько раз a больше b','На сколько a меньше b','Сколько всего единиц'],['При a < b частное меньше единицы: это доля второго числа.']],
   ['Если отношение 3 : 7, каким будет обратное отношение?','7 : 3',['3 : 7','3 : 10','10 : 7'],['У взаимно обратных отношений числитель и знаменатель меняются местами.']],
   ['Почему отношения 2 : 5 и 5 : 2 называют взаимно обратными?','Их произведение равно 1',['Они равны','Их сумма равна 1','Они оба равны 5'],['2/5 × 5/2 = 1.']],
   ['Как перейти от обычного отношения a : b к процентному?','Вычислить a : b и умножить на 100%',['Сложить a и b','Вычесть b из a','Умножить a на b'],['Процентное отношение — то же частное, выраженное в процентах.']]
  ],
  [
   ['Когда отношение не изменится?','Если оба числа умножить на одно и то же ненулевое число',['Если прибавить к обоим числам единицу','Если изменить только первое число','Если поменять числа местами'],['(a × c) : (b × c) = a : b при c ≠ 0.']],
   ['Как проверяют равенство a : b = c : d?','Проверяют равенство a × d = b × c',['Проверяют a + d = b + c','Проверяют a × b = c × d','Проверяют a − b = c − d'],['Перекрёстное правило: произведения накрест должны совпадать.']],
   ['Перед сравнением 2 м и 50 см делением нужно…','Выразить обе длины в одинаковых единицах',['Сложить 2 и 50','Умножить 2 на 50','Сравнить 2 и 50 без перевода'],['2 м = 200 см, значит 200 см : 50 см = 4.']],
   ['Чему равняется отношение 6 : 9 после сокращения на 3?','2 : 3',['3 : 2','6 : 3','9 : 6'],['Делим оба члена на одно ненулевое число: 6 : 3 = 2, 9 : 3 = 3.']],
   ['Что может получиться при делении пути на время?','Скорость',['Длина без единиц','Масса','Площадь'],['Отношение величин с разными единицами создаёт новую величину, например км/ч.']],
   ['Что означает равенство 3 : 4 = 9 : 12?','Отношения равны, так как 3 × 12 = 4 × 9',['Отношения различны, так как числа разные','Равны лишь вторые числа','Отношения всегда должны быть меньше 1'],['36 = 36: перекрёстное правило выполнено.']],
   ['Какая величина получится из 180 ₽ : 3 шт.?','Цена одной штуки в рублях',['Скорость в км/ч','Длина в метрах','Площадь в м²'],['180 рублей : 3 штуки = 60 рублей за штуку.']]
  ]
 );
 THEORY_CARDS.push(
  [
   {title:'1. Что такое отношение?',formula:'a : b = a/b',desc:'Это деление. Оно отвечает на вопрос, как сравнить a с b (b ≠ 0).'},
   {title:'2. Почему важен порядок?',formula:'12 : 4 = 3, а 4 : 12 = 1/3',desc:'Вопрос «во сколько раз?» меняется на «какую часть?». Это обратные отношения.'},
   {title:'3. А как связаны проценты?',formula:'(a : b) × 100%',desc:'Проценты — то же сравнение, только в сотых. Если 4 из 16, это 4 : 16 = 1/4 = 25%.'},
   {title:'Особые случаи',formula:'8 : 8 = 1; b ≠ 0',desc:'Равные числа дают 1. На ноль делить нельзя; это отдельное свойство, а не лучший пример обратного отношения.'}
  ],
  [
   {title:'1. Упрощай сравнение',formula:'18 : 24 = 3 : 4',desc:'Можно разделить оба члена на одно и то же число. Смысл сравнения не изменится.'},
   {title:'2. Проверяй равенство',formula:'a/b = c/d ⇔ a·d = b·c',desc:'Если произведения накрест одинаковы, отношения равны. Так же можно найти неизвестное x.'},
   {title:'3. Сравнивай длины правильно',formula:'2 м : 50 см = 4',desc:'Прежде чем делить одинаковые величины, вырази их в одних единицах: 200 см : 50 см.'},
   {title:'4. Получай новую величину',formula:'180 км : 3 ч = 60 км/ч',desc:'Если разделить путь на время, получится скорость. Это тоже отношение.'}
  ]
 );
 ERRORS.push(
  'Не путай «во сколько раз больше» и «на сколько больше». Первое — деление, второе — вычитание. Всегда проверяй порядок чисел.',
  'Нельзя умножить только один член отношения. Перед делением одноимённых величин приведи их к одинаковым единицам.'
 );
 EXAMPLES.push(
  [
 {
  "q": "Сравни 18 и 6. Во сколько раз 18 больше 6?",
  "steps": [
   "Сравниваем два числа, поэтому используем деление. Нам нужно узнать не разность, а кратность.",
   "Записываем отношение в порядке вопроса: 18 : 6 (сначала 18, затем 6).",
   "Делим: 18 : 6 = 3. Это значит, что число 18 состоит из трёх шестёрок: 6 + 6 + 6 = 18.",
   "Ответ: 18 больше 6 в 3 раза. Проверка: 6 × 3 = 18.",
   "Если поменять порядок, получим 6 : 18 = 1/3 — это уже ответ на вопрос, какую часть от 18 составляет 6."
  ],
  "answer": "В 3 раза"
 },
 {
  "q": "Какую часть числа 20 составляет число 5?",
  "steps": [
   "Сначала определяем основу: спрашивают, какую часть числа 20 составляет число 5. Значит, 20 — целое.",
   "Записываем отношение части к целому: 5 : 20 = 5/20.",
   "Делим числитель и знаменатель на 5: (5 : 5)/(20 : 5) = 1/4.",
   "Одна четвёртая означает одну из четырёх равных частей: 20 : 4 = 5.",
   "Связь с процентами: 1/4 = 25/100 = 0,25 = 25%. Но в этой задаче просят часть — ответ 1/4."
  ],
  "answer": "1/4"
 },
 {
  "q": "Найди отношение, обратное отношению 4 : 9.",
  "steps": [
   "Исходное отношение 4 : 9 означает 4/9 — сравниваем число 4 с числом 9.",
   "«Обратное» означает, что меняем первое число со вторым местами.",
   "Получаем 9 : 4 = 9/4. Это новый вопрос: во сколько раз 9 больше 4.",
   "Проверка: (4/9) × (9/4) = 36/36 = 1 — так ведут себя взаимно обратные отношения.",
   "Не путай с минусом: обратное отношение — не число со знаком −, а дробь с переставленными числителем и знаменателем."
  ],
  "answer": "9 : 4"
 },
 {
  "q": "Какой процент от числа 12 составляет число 9?",
  "steps": [
   "За 100% принимаем число 12, потому что спрашивают «от числа 12».",
   "Сравниваемое число 9 — это 9 частей из 12: 9 : 12 = 9/12.",
   "Сокращаем дробь на 3: 9/12 = (9 : 3)/(12 : 3) = 3/4.",
   "Переводим в сотые: (3 × 25)/(4 × 25) = 75/100.",
   "75/100 — это 75 сотых. Десятичное число — 0,75; процентная запись — 75%.",
   "Проверка: 12 × 75 : 100 = 9, значит, ответ соответствует условию."
  ],
  "answer": "75%"
 }
],
  [
 {
  "q": "Сократи отношение 18 : 24.",
  "steps": [
   "Отношение 18 : 24 — это частное 18/24.",
   "Ищем общий делитель обоих чисел. Наибольший общий делитель 18 и 24 равен 6.",
   "Делим оба числа на 6: 18 : 6 = 3 и 24 : 6 = 4.",
   "Получаем 3 : 4. Числа изменились, но значение отношения осталось прежним.",
   "Проверка: 18/24 = 0,75, а 3/4 = 0,75. Если менять только одно число, равенство нарушится."
  ],
  "answer": "3 : 4"
 },
 {
  "q": "Реши равенство отношений 3 : 5 = x : 20.",
  "steps": [
   "Равные отношения означают одинаковое частное: 3/5 = x/20.",
   "Знаменатель 5 превратился в 20: 5 × 4 = 20. Чтобы сохранить отношение, числитель 3 тоже умножаем на 4.",
   "Получаем x = 3 × 4 = 12.",
   "Другой способ — перекрёстное правило: 3 × 20 = 5 × x, то есть 60 = 5x.",
   "Делим обе части на 5: x = 60 : 5 = 12. Проверка: 3/5 = 12/20 = 0,6."
  ],
  "answer": "12"
 },
 {
  "q": "Найди отношение 2 м к 50 см.",
  "steps": [
   "Обе величины — длины, но записаны в разных единицах. Так делить 2 на 50 нельзя.",
   "Переводим метры в сантиметры: 1 м = 100 см, поэтому 2 м = 200 см.",
   "Теперь величины одноимённые: 200 см и 50 см.",
   "Записываем отношение в нужном порядке: 200 : 50 = 4.",
   "Проверка: 50 см × 4 = 200 см = 2 м. В ответе нет единиц: это число показывает, во сколько раз первая длина больше второй."
  ],
  "answer": "4"
 },
 {
  "q": "Автобус проехал 180 км за 3 ч. Найди его среднюю скорость.",
  "steps": [
   "Даны величины разных наименований: путь в километрах и время в часах.",
   "Скорость показывает, сколько километров приходится на один час. Поэтому делим путь на время.",
   "Составляем отношение: 180 км : 3 ч.",
   "Вычисляем числа: 180 : 3 = 60. Единицы дают км/ч.",
   "Ответ 60 км/ч означает, что в среднем за час автобус проходил 60 километров.",
   "Проверка: при такой средней скорости за 3 часа было бы 60 × 3 = 180 км."
  ],
  "answer": "60 км/ч"
 }
]
 );
 // Сохранённый прогресс процентов не изменяем; добавляем только новые уровни.
 while(saved.levels.length<TOPICS.length)saved.levels.push({attempts:0,best:0,last:0});
 const relCss=`
 .group-intro{background:#fff;border:1px solid #e0e6f8;border-radius:24px;padding:22px 23px;margin-top:24px}
 .group-intro.rel{background:linear-gradient(135deg,#f1fbf9,#f7f8ff);border-color:#cdece5}
 .group-head{display:flex;align-items:center;gap:14px;justify-content:space-between;flex-wrap:wrap;margin-bottom:14px}
 .group-head h2{margin:0;font-size:clamp(20px,3vw,27px);letter-spacing:-.5px}
 .group-head p{font-size:13px;color:#71809a;margin:5px 0 0}
 .group-tag{font-size:11px;font-weight:850;background:#e9edff;color:#475abf;border-radius:9px;padding:6px 10px}
 .group-intro.rel .group-tag{background:#d9f7ee;color:#117c70}
 .group-stats{color:#607393;font-size:12px;font-weight:800;background:#f6f8fc;padding:8px 11px;border-radius:12px}
 .rel-viz{display:grid;gap:15px}
 .rel-tabs{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:10px}
 .rel-tab{border:1px solid #dce3f3;background:#fff;border-radius:10px;padding:9px 13px;color:#596782;font-weight:750;min-height:44px}
 .rel-tab[aria-pressed="true"]{background:#4762c7;color:white;border-color:#4762c7}
 .rel-bars{display:grid;gap:11px;padding:15px;background:#fff;border-radius:15px;border:1px solid #e4eafa}
 .rel-barline{display:grid;grid-template-columns:120px minmax(0,1fr);align-items:center;gap:9px;font-size:13px;font-weight:800;color:#465673}
 .rel-track{height:31px;border-radius:8px;overflow:hidden;background:#e9edf7;border:1px solid #dfe5f1;position:relative}
 .rel-fill{height:100%;background:#5e75de;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:12px;min-width:18px}
 .rel-barline:nth-child(2) .rel-fill{background:#14a991}
 .rel-formula{font-size:clamp(23px,4vw,33px);font-weight:900;color:#364eab;letter-spacing:-.8px;margin:8px 0}
 .rel-explain{font-size:13px;line-height:1.55;color:#596783;background:#f4f7ff;padding:12px 15px;border-radius:12px}
 .rel-step-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}
 .rel-step{background:white;border:1px solid #e4e9f5;border-radius:12px;padding:12px 10px;font-size:12px;color:#52617d;text-align:center;line-height:1.4}
 .rel-step b{display:block;font-size:19px;color:#3d54b4;margin-bottom:4px}
 .rel-scope{display:flex;gap:9px;flex-wrap:wrap;margin:16px 0 20px}
 .rel-scope button{background:#fff;border:1.5px solid #d8e1f3;color:#506280;border-radius:12px;padding:12px 15px;font-weight:850;min-height:48px}
 .rel-scope button[aria-pressed="true"]{background:#4861cc;color:#fff;border-color:#4861cc}
 .group-intro .topics-grid{margin-top:8px}
 .group-intro .topic-card{box-shadow:none}
 .group-intro .topic-card:hover{box-shadow:0 8px 25px #3d62b51b}

 .rel-guide{background:linear-gradient(155deg,#eff9f6 0%,#f6f8ff 85%);border:1px solid #d5e9e6;border-radius:22px;padding:clamp(18px,3vw,28px);margin:0 0 23px}
 .rel-guide h2{font-size:clamp(21px,3vw,27px);margin:0 0 8px;letter-spacing:-.5px;color:#283b6d}
 .rel-guide .rel-lead{margin:4px 0 16px;color:#50617c;font-size:15px;line-height:1.55}
 .rel-story{background:white;border-radius:17px;border:1px solid #e0e9f3;padding:17px;margin:14px 0}
 .rel-story-title{font-size:15px;font-weight:900;color:#354a9b;margin:0 0 10px}
 .rel-counters{display:flex;gap:13px;flex-wrap:wrap}
 .rel-counter{flex:1 1 150px;background:#f8faff;border:1px solid #e4e9f5;border-radius:13px;padding:13px}
 .rel-counter strong{font-size:14px;display:block;margin-bottom:9px}
 .rel-dots{display:grid;grid-template-columns:repeat(6,23px);gap:6px}
 .rel-dot{width:23px;height:23px;border-radius:50%;background:#d75668;box-shadow:inset 0 -3px #00000017}
 .rel-dot.blue{background:#4b74dc}
 .rel-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
 .rel-card{background:#fff;border:1px solid #dce7f4;border-radius:15px;padding:15px}
 .rel-card h3{margin:0 0 6px;font-size:14px;color:#3d5077}
 .rel-card .rel-result{font-weight:900;font-size:clamp(20px,2.7vw,27px);color:#3855b4;line-height:1.3;margin-bottom:8px}
 .rel-card p{margin:0;font-size:13px;color:#596783;line-height:1.45}
 .rel-compare{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:12px;padding:15px;border-radius:15px;border:1px solid #d1def7;background:#fff;margin-top:13px}
 .rel-compare .side{text-align:center;min-width:0}
 .rel-compare .side b{display:block;font-size:clamp(18px,3vw,27px);color:#3b57bb}
 .rel-compare .side span{font-size:12px;color:#6a7691}
 .rel-switch{font-size:22px;color:#d46e74;font-weight:900}
 .rel-connection{background:#ecf3ff;border:1px solid #d9e5fa;border-radius:14px;padding:14px 16px;font-size:14px;line-height:1.5;color:#485a82;margin-top:13px}
 .rel-connection b{color:#2449b4}
 .rel-howto{display:flex;gap:7px;flex-wrap:wrap;margin:14px 0 0}
 .rel-howto span{background:white;border:1px solid #dde5f4;border-radius:10px;padding:9px 10px;font-size:12px;font-weight:800;color:#53637f}
 .rel-guide .rel-card-key{display:inline-block;background:#d9f2e9;color:#178a6e;font-weight:900;padding:5px 10px;border-radius:8px;margin-bottom:10px;font-size:12px}
 @media(max-width:670px){.rel-cards{grid-template-columns:1fr}.rel-card{padding:13px 15px}.rel-dots{grid-template-columns:repeat(6,20px);gap:5px}.rel-dot{width:20px;height:20px}.rel-compare{gap:5px}.rel-switch{font-size:18px}.rel-guide{border-radius:18px}.rel-counter{flex:1 1 128px}}

 .percent-bridge{border:1px solid #c9e4de;background:#fff;border-radius:19px;padding:clamp(15px,2.5vw,23px);margin:17px 0}
 .percent-bridge h3{font-size:clamp(18px,2.7vw,22px);color:#273d73;margin:0 0 7px}
 .percent-bridge p{font-size:14px;line-height:1.6;color:#53627c;margin:7px 0 13px}
 .percent-stairs{display:grid;gap:10px;counter-reset:pctstep}
 .percent-stair{position:relative;display:grid;grid-template-columns:38px minmax(0,1fr);align-items:start;gap:12px;background:#f4f7ff;border:1px solid #e1e8fa;border-radius:13px;padding:13px}
 .percent-stair::before{counter-increment:pctstep;content:counter(pctstep);display:grid;place-items:center;width:34px;height:34px;border-radius:10px;background:#dbe7ff;color:#3654ad;font-weight:900}
 .percent-stair b{color:#2948a4;font-size:clamp(16px,2.8vw,20px);display:block;margin-bottom:3px}
 .percent-stair span{font-size:13.5px;line-height:1.55;color:#55647f}
 .percent-stair.final{background:#e6f8ee;border-color:#bcecd6}
 .percent-stair.final::before{background:#c0efdb;color:#127b5e}
 .ex-steps{gap:11px!important;font-size:14px!important;line-height:1.6}
 .ex-steps>div{padding-bottom:9px;border-bottom:1px solid #edf0f6}
 .ex-steps>div:last-child{border-bottom:0;padding-bottom:0}
 .ex-steps .ex-num{margin-top:2px}
 .ex-card .ex-question{font-size:17px}
 .ex-card{height:100%}
 @media(max-width:620px){.ex-steps{font-size:14px!important}.ex-steps>div{gap:10px}.percent-stair{grid-template-columns:31px minmax(0,1fr);gap:8px;padding:11px}.percent-stair::before{width:29px;height:29px}}
 .rel-illustration{border:1px solid #dce8f4;border-radius:15px;padding:13px;background:#fff}
 .rel-illustration svg{max-width:450px;width:100%;display:block;margin:auto;height:auto}
 .rel-unit-row{display:flex;gap:4px;margin:8px 0}
 .rel-unit-row span{flex:1 1 0;padding:12px 4px;text-align:center;background:#dce6ff;border:1px solid #c2d1f5;font-size:11px;border-radius:7px;font-weight:800;color:#3851a7}
 .rel-unit-row.four span{background:#bdeee0;border-color:#94dccc;color:#176e62}
 .rel-unit-row.single{max-width:25%}
 .rel-illustration p{margin:9px 0 2px;font-size:12px;color:#687798}
  .rel-note{border-left:4px solid #11a888;padding:10px 13px;background:#edfaf7;border-radius:0 10px 10px 0;font-size:13px;color:#3c665f}
 .learning-chapter{width:100%;margin:8px 0}
 .chapter-toggle{width:100%;display:flex;align-items:center;gap:10px;text-align:left;border:1px solid #e0e6f6;background:#f6f8ff;color:#34476f;border-radius:14px;padding:11px 12px;min-height:59px}
 .chapter-toggle:hover{background:#edf2ff;border-color:#cbd6fa}
 .chapter-toggle:focus-visible{outline:3px solid #a1b4ff;outline-offset:2px}
 .learning-chapter.expanded>.chapter-toggle{background:#e9eeff;border-color:#bfcdf8;color:#354ec1}
 .chapter-symbol{width:36px;height:36px;flex:none;display:grid;place-items:center;font-size:21px;font-weight:950;border-radius:10px;color:#4c61d2;background:#e2e8ff}
 .chapter-name{min-width:0;flex:1;font-size:14px;font-weight:880;line-height:1.25}
 .chapter-name small{display:block;color:#7885a1;font-size:11px;margin-top:4px;font-weight:600}
 .chapter-chevron{color:#5a6db0;font-size:22px;font-weight:900;transition:transform .16s ease}
 .chapter-toggle[aria-expanded="true"] .chapter-chevron{transform:rotate(180deg)}
 .chapter-items{padding:7px 0 6px 9px;border-left:2px solid #dce5fc;margin:4px 0 0 17px}
 .chapter-items[hidden]{display:none!important}
 .learning-chapter{margin:5px 0}
 .chapter-toggle{min-height:53px;padding:8px 10px}
 .chapter-symbol{width:32px;height:32px;font-size:18px}
 .chapter-name{font-size:14px}
 .chapter-name small{font-size:10px;margin-top:3px}
 .chapter-items{margin-top:3px;padding-top:4px;padding-bottom:4px}
 .chapter-final{margin-top:8px!important;background:#e9f6f1!important;color:#137960!important;border:1px solid #c6eadd!important}
 .chapter-final:hover{background:#d9f0e6!important}
 .chapter-final .n{background:#d4efe3!important;color:#147c65!important}
 .chapter-final .nav-copy small{color:#4b897a!important}
 .drawer-scroll .learning-chapter{margin:5px 0!important}
 .drawer-scroll .chapter-toggle{min-height:56px}
 .chapter-items .nav-btn{min-height:47px}
 .drawer-scroll .chapter-items .nav-btn{min-height:52px}
 .group-intro summary.group-head{cursor:pointer;list-style:none;user-select:none;margin-bottom:0}
 .group-intro summary.group-head::-webkit-details-marker{display:none}
 .group-intro summary.group-head::after{content:'⌄';font-size:25px;line-height:1;font-weight:900;color:#5368d3;transition:transform .18s ease;align-self:center}
 .group-intro[open] summary.group-head{margin-bottom:14px}
 .group-intro[open] summary.group-head::after{transform:rotate(180deg)}
 .group-intro .group-open-hint{font-size:11px;color:#647595;font-weight:700;display:block;margin-top:6px}
 @media(max-width:1080px){.drawer-scroll .learning-chapter{margin:10px 0}.drawer-scroll .chapter-toggle{min-height:61px}}
 @media(prefers-reduced-motion:reduce){.chapter-chevron,.group-intro summary.group-head::after{transition:none}}

 @media(max-width:620px){.group-intro{padding:17px 13px}.rel-barline{grid-template-columns:92px minmax(0,1fr);font-size:11px}.rel-step-grid{grid-template-columns:1fr}.rel-scope button{flex:1 1 125px}.group-stats{font-size:11px}}
 `;
 const st=document.createElement('style');st.textContent=relCss;document.head.appendChild(st);
 const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return Math.abs(a)};
 const ratioText=(a,b)=>{const g=gcd(a,b);return `${a/g}:${b/g}`};
 const practiceChoice=(topic,prompt,right,wrong,steps,hint,visual)=>{
  const alternatives=[...new Set(wrong.map(String).filter(x=>x!==String(right)))];
  while(alternatives.length<3)alternatives.push(`Не подходит (${alternatives.length+1})`);
  const q=makeChoice(topic,prompt,String(right),alternatives.slice(0,3),steps,hint,visual,'practice');
  q.kind='practice';return q;
 };
 const oldGenerate=generate;
 generate=function(topic){
  if(topic<GROUP_START)return oldGenerate(topic);
  if(topic===8){
   const mode=rand(0,7);
   let a,b,k,x,y,p;
   if(mode===0||mode===2||mode===7){
    b=pick([2,3,4,5,6,8,10,12,15,20]);k=pick([2,3,4,5,6,8,10,12]);a=b*k;
    const phrase=mode===0?`Во сколько раз число ${a} больше числа ${b}?`:mode===2?`На складе ${a} тетрадей и ${b} блокнотов. Во сколько раз тетрадей больше, чем блокнотов?`:`Отрезок A имеет длину ${a} см, отрезок B — ${b} см. Во сколько раз A длиннее B?`;
    return makeNum(topic,phrase,k,[a-b,k+1,b/a,k*10],[`Записываем отношение в указанном порядке: ${a} : ${b}.`,`${a} : ${b} = ${k}.`,`Это означает, что первое число в ${k} раз больше второго.`],{type:'relation',a,b},'','Чтобы узнать, во сколько раз одно число больше, раздели большее на меньшее.');
   }
   if(mode===1||mode===6){
    const pairs=[[1,2],[1,3],[1,4],[2,3],[2,5],[3,4],[3,5],[4,5],[5,6],[3,8]];
    [x,y]=pick(pairs);k=pick([2,3,4,5,6,8,10,12]);a=x*k;b=y*k;
    const correct=`${x}/${y}`;
    const wrong=shuffle(['1/2','1/3','1/4','2/3','2/5','3/4','3/5','4/5','5/6','3/8',`${y}/${x}`].filter(v=>v!==correct));
    return practiceChoice(topic,mode===1?`Какую часть числа ${b} составляет число ${a}?`:`В наборе ${b} фишек, из них ${a} зелёных. Какую часть всех фишек составляют зелёные?`,correct,wrong,[`Отношение части к целому: ${a} : ${b} = ${a}/${b}.`,`Сократим на ${k}: получаем ${x}/${y}.`],'Сначала раздели часть на целое, потом сократи дробь.',{type:'relation',a,b});
   }
   if(mode===3){
    [x,y]=pick([[2,3],[3,4],[4,5],[3,7],[5,8],[7,9],[4,9],[2,7],[5,6]]);
    const right=`${y}:${x}`;
    return practiceChoice(topic,`Какое отношение обратно отношению ${x}:${y}?`,right,[`${x}:${y}`,`${x}:${x+y}`,`${y}:${x+y}`],[`Меняем члены местами: ${x}:${y} → ${y}:${x}.`,`Их произведение: (${x}/${y}) × (${y}/${x}) = 1.`],'У взаимно обратных отношений первое и второе числа меняются местами.',{type:'relation',a:x,b:y});
   }
   if(mode===4){
    b=pick([20,30,40,50,60,80,100,120,150,200]);p=pick([10,20,25,40,50,60,75,80,90,120,125,150]);a=b*p/100;
    return makeNum(topic,`Какой процент от числа ${b} составляет число ${fmt(a)}?`,p,[100-p,p/10,b/a*100,a/b],[`Отношение ${fmt(a)} : ${b} = ${fmt(a/b)}.`,`Умножаем частное на 100%: ${fmt(p)}%.`],{type:'relation',a,b},'%','Процентное отношение — обычное отношение, умноженное на 100%.');
   }
   // Выбор самого отношения из контекста: порядок чисел важен.
   x=pick([2,3,4,5,6,7,8,9,10,12,15]);y=pick([2,3,4,5,6,7,8,9,10,12,15].filter(n=>n!==x));
   const right=`${x}:${y}`;
   return practiceChoice(topic,`У Ани ${x} красных карандашей и ${y} синих. Запиши отношение количества красных карандашей к количеству синих.`,right,[`${y}:${x}`,`${x+y}:${y}`,`${x}:${x+y}`],[`Сначала записываем число красных карандашей: ${x}.`,`Вторым — синих: ${y}.`,`Искомое отношение: ${x}:${y}.`],'Слова «к ...» подсказывают, что второе число ставится в знаменатель.',{type:'relation',a:x,b:y});
  }
  const mode=rand(0,8);
  const baseNumbers=[2,3,4,5,6,7,8,9,10,12];const a0=pick(baseNumbers),b0=pick(baseNumbers.filter(n=>n!==a0));const k=pick([2,3,4,5,6,8,10,12]),a=a0*k,b=b0*k;
  if(mode===0||mode===1||mode===8){
   const x=ratioText(a,b);
   const wrong=shuffle([`${b0}:${a0}`,`${a0}:${b0+1}`,`${a0+1}:${b0}`,`${a}:${b0}`]);
   return practiceChoice(topic,mode===0?`Сократи отношение ${a}:${b}.`:mode===1?`На листе указано отношение ${a}:${b}. Как записать равное ему отношение с меньшими числами?`:`В рецепте используют ${a} г одного ингредиента и ${b} г другого. Сократи отношение их масс.`,x,wrong,[`Находим общий делитель чисел ${a} и ${b}: ${gcd(a,b)}.`,`Делим оба члена на ${gcd(a,b)}.`,`Получаем ${ratioText(a,b)}.`],'Раздели оба члена на общий делитель.',{type:'relation',a,b});
  }
  if(mode===2){
   const x=a0*k,y=b0*k;
   return makeNum(topic,`Найди x из равенства ${a0}:${b0} = x:${y}.`,x,[y,x+b0,x-b0,b0*k*k],[`По перекрёстному правилу ${a0} × ${y} = ${b0} × x.`,`x = ${a0} × ${y} : ${b0} = ${x}.`],{type:'cross',a:a0,b:b0,c:x,d:y},'','У равных отношений произведения накрест равны.');
  }
  if(mode===3){
   const c=a0*k,y=b0*k;
   return makeNum(topic,`Найди x из равенства ${a0}:${b0} = ${c}:x.`,y,[c,y+a0,b0,round(y/2)],[`Применяем перекрёстное правило: ${a0} × x = ${b0} × ${c}.`,`x = ${b0} × ${c} : ${a0} = ${y}.`],{type:'cross',a:a0,b:b0,c,d:y},'','Перемножь числа крест-накрест, затем найди неизвестное.');
  }
  if(mode===4){
   const meters=rand(2,9),cms=pick([20,25,40,50,80,100]);const answer=meters*100/cms;
   return makeNum(topic,`Найди отношение ${meters} м к ${cms} см. Ответ запиши числом.`,answer,[meters/cms,meters*cms,meters*100,cms/(meters*100)],[`${meters} м = ${meters*100} см.`,`Обе величины теперь в сантиметрах.`,`${meters*100} : ${cms} = ${fmt(answer)}.`],{type:'units',a:meters*100,b:cms},'','Приведи обе длины к сантиметрам. В ответе единиц не будет.');
  }
  if(mode===5){
   const hours=rand(2,7),v=pick([30,35,40,45,50,60,70,80,90]);const dist=hours*v;
   return makeNum(topic,`Автобус проехал ${dist} км за ${hours} ч. Какова его средняя скорость?`,v,[dist,hours*v*2,round(v/2),v+hours],[`Отношение пути ко времени даёт скорость.`,`${dist} км : ${hours} ч = ${v} км/ч.`],{type:'unitRatio',a:dist,b:hours,label:'км/ч'},'км/ч','Раздели пройденный путь на время.');
  }
  if(mode===6){
   const count=rand(2,10),price=pick([15,20,25,30,40,45,50,60,75]);const total=count*price;
   return makeNum(topic,`За ${count} одинаковых тетрадей заплатили ${total} ₽. Сколько рублей стоит одна тетрадь?`,price,[total,count,price+count,price*2],[`Цена за штуку — отношение суммы к количеству.`,`${total} ₽ : ${count} шт. = ${price} ₽ за штуку.`],{type:'unitRatio',a:total,b:count,label:'₽/шт.'},'₽','Раздели общую стоимость на количество тетрадей.');
  }
  const x=a0*k,y=b0*k,right=`${x}:${y}`;
  return practiceChoice(topic,`Выбери отношение, равное ${a0}:${b0}.`,right,[`${x}:${y+1}`,`${y}:${x}`,`${x+1}:${y}`],[`Умножаем оба члена на ${k}.`,`${a0} × ${k} = ${x}, ${b0} × ${k} = ${y}.`,`Получилось ${right}.`],'Оба числа исходного отношения нужно умножить на одинаковое число.',{type:'cross',a:a0,b:b0,c:x,d:y});
 };
 const prevVisual=lessonVisual;
 lessonVisual=function(i){
  if(i<8)return prevVisual(i);
  if(i===8){
   const pairs=[[12,4],[4,12],[6,8],[8,4]];const [a,b]=pairs[demo.relationPair||0];
   const cap=Math.max(a,b),wf=n=>Math.max(7,Math.round(n/cap*100));
   const exact=(x,y)=>{const d=gcd(x,y);return y/d===1?String(x/d):`${x/d}/${y/d}`;};
   const meaning=a>b?`Первое число ${a} больше второго ${b}. Делим ${a} : ${b} = ${exact(a,b)} — первое в ${exact(a,b)} раза больше второго.`:`Первое число ${a} меньше второго ${b}. Отношение ${exact(a,b)} показывает, какую часть от ${b} составляет ${a}.`;
   return `<div class="rel-viz"><div class="demo-label">Выбери сравнение: числа меняют местами — ответ становится обратным</div><div class="rel-tabs">${pairs.map(([x,y],j)=>`<button class="rel-tab" type="button" data-relation-pair="${j}" aria-pressed="${j===(demo.relationPair||0)}">${x} : ${y}</button>`).join('')}</div><div class="rel-bars"><div class="rel-barline"><span>Первое a = ${a}</span><div class="rel-track"><div class="rel-fill" style="width:${wf(a)}%">${a}</div></div></div><div class="rel-barline"><span>Второе b = ${b}<small style="display:block;font-size:10px">БАЗА = 100%</small></span><div class="rel-track"><div class="rel-fill" style="width:${wf(b)}%">${b}</div></div></div></div><div class="rel-formula">${a} : ${b} = ${exact(a,b)}</div><div class="rel-explain">${meaning}</div><div class="rel-step-grid"><div class="rel-step"><b>${a} : ${b} = ${exact(a,b)}</b>Первое сравниваем со вторым</div><div class="rel-step"><b>${b} : ${a} = ${exact(b,a)}</b>Обратное: меняем вопрос и числа местами</div><div class="rel-step"><b>(${a}/${b}) × (${b}/${a}) = 1</b>У обратных отношений произведение равно единице</div></div></div>`;
  }
  const examples=[
   {label:'Сокращение',headline:'18 : 24 = 3 : 4',steps:['Исходное отношение: 18 : 24','Оба числа делим на 6','Получаем равное отношение 3 : 4'],why:'Когда делим или умножаем оба члена на одно ненулевое число, значение отношения не меняется.'},
   {label:'Перекрёстное правило',headline:'3 : 4 = 6 : 8',steps:['Запишем 3/4 = 6/8','Проверяем накрест: 3 × 8 = 24','И 4 × 6 = 24 → равенство верно'],why:'В равных отношениях произведения накрест равны. Для поиска x поступаем так же.'},
   {label:'Одинаковые единицы',headline:'2 м : 50 см = 4',steps:['2 м = 200 см','200 см : 50 см = 4','Единицы сократились, результат — число'],why:'Нельзя делить 2 на 50, пока обе длины не записаны в одинаковых единицах.'},
   {label:'Разные единицы',headline:'180 км : 3 ч = 60 км/ч',steps:['Даны путь 180 км и время 3 ч','180 : 3 = 60','Единица новой величины — км/ч'],why:'Отношение величин разного наименования может образовать новую величину, например скорость.'}
  ];
  const idx=demo.propertyTab||0,e=examples[idx];
  const illustration=idx===0
   ?'<div class="rel-illustration"><div class="rel-unit-row four"><span>3</span><span>3</span><span>3</span><span>3</span><span>3</span><span>3</span></div><div class="rel-unit-row four"><span>4</span><span>4</span><span>4</span><span>4</span><span>4</span><span>4</span></div><p>Видно шесть одинаковых групп: 18 : 24 = 3 : 4. Обе величины уменьшаются в 6 раз.</p></div>'
   :idx===1
   ?'<div class="rel-illustration"><svg viewBox="0 0 440 145" role="img" aria-label="Перекрёстное правило: 3 умножить на 8 равно 4 умножить на 6"><text x="35" y="60" font-size="25" font-weight="800" fill="#364eab">3</text><text x="35" y="125" font-size="25" font-weight="800" fill="#364eab">4</text><line x1="28" y1="80" x2="60" y2="80" stroke="#4458a3" stroke-width="2"/><text x="365" y="60" font-size="25" font-weight="800" fill="#364eab">6</text><text x="365" y="125" font-size="25" font-weight="800" fill="#364eab">8</text><line x1="358" y1="80" x2="392" y2="80" stroke="#4458a3" stroke-width="2"/><path d="M80 46 L340 114" stroke="#13a892" stroke-width="6" stroke-linecap="round"/><path d="M80 114 L340 46" stroke="#5d70da" stroke-width="6" stroke-linecap="round"/><text x="220" y="18" text-anchor="middle" font-size="15" font-weight="850" fill="#3d547d">3 × 8 = 4 × 6 = 24</text></svg><p>Линии пересекаются: умножаем 3 на 8 и 4 на 6. Равные произведения означают равные отношения.</p></div>'
   :idx===2
   ?'<div class="rel-illustration"><b>2 метра = 200 сантиметров</b><div class="rel-unit-row four"><span>50 см</span><span>50 см</span><span>50 см</span><span>50 см</span></div><b>50 сантиметров</b><div class="rel-unit-row single"><span>50 см</span></div><p>Длина 200 см в четыре раза больше длины 50 см. После деления одинаковые единицы сокращаются.</p></div>'
   :'<div class="rel-illustration"><b>180 км за 3 часа</b><div class="rel-unit-row four"><span>1 ч · 60 км</span><span>1 ч · 60 км</span><span>1 ч · 60 км</span></div><p>В каждой из трёх равных частей пути — 60 километров за час. Получаем величину 60 км/ч.</p></div>';
  return `<div class="rel-viz"><div class="demo-label">Четыре способа использовать отношения</div><div class="rel-tabs">${examples.map((z,j)=>`<button class="rel-tab" type="button" data-property-tab="${j}" aria-pressed="${j===idx}">${z.label}</button>`).join('')}</div><div class="rel-formula">${e.headline}</div>${illustration}<div class="rel-step-grid">${e.steps.map((v,i)=>`<div class="rel-step"><b>${i+1}</b>${v}</div>`).join('')}</div><div class="rel-explain">${e.why}</div></div>`;
 };
 const prevMini=renderMiniVisual;
 renderMiniVisual=function(q){
  if(!q.visual||!['relation','cross','units','unitRatio'].includes(q.visual.type))return prevMini(q);
  const v=q.visual;
  if(v.type==='relation'){
   const total=Math.max(v.a,v.b);
   return `<div class="rel-bars"><div class="rel-barline"><span>Первое: ${fmt(v.a)}</span><div class="rel-track"><div class="rel-fill" style="width:${Math.round(v.a/total*100)}%"></div></div></div><div class="rel-barline"><span>Второе: ${fmt(v.b)}</span><div class="rel-track"><div class="rel-fill" style="width:${Math.round(v.b/total*100)}%"></div></div></div></div>`;
  }
  if(v.type==='cross')return `<div class="rel-note">Отношения можно сравнивать по произведениям накрест. Сначала запиши пары в нужном порядке.</div>`;
  if(v.type==='units')return `<div class="rel-note">Первый шаг: вырази обе длины в сантиметрах.</div>`;
  return `<div class="rel-note">Отношение разных величин: ${v.label||'новая единица измерения'}. Числитель — ${fmt(v.a)}, знаменатель — ${fmt(v.b)}.</div>`;
 };
 const previousQuestionKeys=questionKeys;
 questionKeys=function(q){
  const keys=previousQuestionKeys(q);
  if(q.topic>=8&&q.kind==='practice'){
   const v=q.visual||{};
   if(v.type==='relation'&&v.a!==undefined&&v.b!==undefined)
    keys.push('relation-pair:'+v.a+':'+v.b);
   if(q.topic===8&&!q.numeric&&q.correctText.includes('/'))
    keys.push('fraction-result:'+q.correctText);
   if(q.topic===9&&!q.numeric&&q.prompt.startsWith('Сократи отношение'))
    keys.push('simplified-ratio:'+q.correctText);
  }
  return keys;
 };
 rememberPractice=function(questions){
  const fresh=questions.filter(q=>q.kind==='practice').map(questionDataKey);
  saved.recentPractice=[...(saved.recentPractice||[]),...fresh].slice(-240);
  persist();
 };

 function detailedPracticeSolution(q){
 if(!q||q.kind!=='practice')return q?.solution||[];
 const v=q.visual||{},a=v.a,b=v.b,p=v.p,n=v.n,r=q.correctValue;
 const pctText=p===undefined?'':fmt(p);
 const answer=q.correctText;
 const res=(...steps)=>steps;
 const mk=(x)=>fmt(round(x,4));
 if(v.type==='grid'){
  return res(`Целое — 100 клеток, то есть 100%.`,
    `Закрашено ${v.count} из 100: это дробь ${v.count}/100.`,
    `Один процент — одна сотая: 1% = 1/100.`,
    `${v.count}/100 — это ${v.count} сотых = ${fmt(v.count/100)}, то есть ${v.count}%.`,
    `Проверка: у нас ровно ${v.count} выделенных клеток из ста. Ответ: ${answer}.`);
 }
 if(v.type==='gridEmpty'){
  return res(`Вся сетка содержит 100 клеток, поэтому 100% — все 100 клеток.`,
    `На один процент приходится одна клетка: 100 : 100 = 1.`,
    `Для ${fmt(r)}% нужны ${fmt(r)} таких сотых — ${fmt(r)} клеток.`,
    `Проверка: ${fmt(r)} закрашенных клеток из 100 равны ${fmt(r)}%.`);
 }
 if(v.type==='fraction'){
  return res(`Целое принято за 100%.`, `Половина — одна из двух одинаковых частей: 1/2.`,
    `Чтобы получить дробь со знаменателем 100, умножаем числитель и знаменатель на 50: 1/2 = 50/100.`,
    `50/100 — это 50 сотых, или 0,5; значит, половина — 50%.`);
 }
 if(v.type==='convert'){
  if(q.unit==='%'){
   const original=round(r/100,4);
   return res(`Целая единица — 100%. А 1% — 1/100 = 0,01.`,
    `Нужно узнать, сколько сотых содержится в числе ${fmt(original)}.`,
    `Умножаем на 100: ${fmt(original)} × 100 = ${fmt(r)}.`,
    `Число ${fmt(r)} показывает количество процентов. Записываем ${fmt(r)}%.`,
    `Проверка обратным действием: ${fmt(r)}% = ${fmt(r)} : 100 = ${fmt(original)}.`);
  }
  return res(`Знак % означает «из ста»: 1% = 1/100.`,
    `${pctText}% = ${pctText}/100.`,
    `Делим ${pctText} на 100 (запятую сдвигаем на две позиции влево).`,
    `${pctText} : 100 = ${fmt(r)}. Получили обычное число без знака %.`,
    `Проверка: ${fmt(r)} × 100 = ${pctText}%.`);
 }
 if(v.type==='findPart'){
  const one=round(a/100,4),part=round(a*p/100,4);
  return res(`За 100% принимаем известное целое — ${fmt(a)}.`,
    `Один процент — сотая часть целого: ${fmt(a)} : 100 = ${fmt(one)}.`,
    `Нужно ${pctText}% — ${pctText} таких сотых.`,
    `Умножаем: ${fmt(one)} × ${pctText} = ${fmt(part)}.`,
    `Другой способ: ${pctText}% = ${fmt(p/100)}; тогда ${fmt(a)} × ${fmt(p/100)} = ${fmt(part)}.`,
    `Ответ: ${answer}.`);
 }
 if(v.type==='findWhole'){
  const whole=round(b/(p/100),4);
  return res(`Известна только часть: ${fmt(b)}. Она составляет ${pctText}% целого.`,
    `Процент переводим в обычное число: ${pctText}% = ${pctText}/100 = ${fmt(p/100)}.`,
    `Искомое целое — это 100%. Чтобы его найти, делим известную часть на её долю.`,
    `${fmt(b)} : ${fmt(p/100)} = ${fmt(whole)}.`,
    `Проверка: ${fmt(whole)} × ${pctText} : 100 = ${fmt(b)}. Ответ: ${answer}.`);
 }
 if(v.type==='ratio'){
  const value=round(b/a,4);
  return res(`Вопрос спрашивает, какой процент от ${fmt(a)} составляет ${fmt(b)}. За 100% берём ${fmt(a)}.`,
   `Составляем отношение в нужном порядке: ${fmt(b)} : ${fmt(a)} = ${fmt(b)}/${fmt(a)}.`,
   `Процент — это одна сотая. Чтобы выразить отношение в процентах, умножаем его числовое значение на 100 и приписываем знак %.`,
   `${fmt(b)} : ${fmt(a)} × 100 = ${fmt(r)}. Записываем результат: ${fmt(r)}%.`,
   `Проверка: ${fmt(a)} × ${fmt(r)} : 100 = ${fmt(b)}. Ответ: ${answer}.`);
 }
 if(v.type==='simple'){
  const change=round(a*p/100,4);
  const totalChange=round(change*n,4);
  const isIncrease=q.prompt.includes('Сколько всего прибавится');
  return res(`Это простые проценты: в каждом из ${n} шагов за 100% принимаем первоначальное число ${fmt(a)}.`,
   `${pctText}% = ${pctText}/100 = ${fmt(p/100)}.`,
   `За один шаг изменение равно ${fmt(a)} × ${fmt(pctText)} : 100 = ${fmt(change)}.`,
   `За ${n} шагов изменение одинаковое: ${fmt(change)} × ${n} = ${fmt(totalChange)}.`,
   isIncrease?`Здесь спрашивают именно общую прибавку, поэтому ответ — ${fmt(totalChange)} (не конечное число).`:
      `Конечное число: ${fmt(a)} ${v.sign>0?'+':'−'} ${fmt(totalChange)} = ${fmt(r)}.`,
   `При простых процентах не пересчитываем процент от нового значения. Ответ: ${answer}.`);
 }
 if(v.type==='compound'){
  const factor=1+(v.sign>0?1:-1)*p/100;
  const specialDifference=q.prompt.includes('На сколько результат СЛОЖНОГО роста больше ПРОСТОГО');
  const secondAmount=q.prompt.includes('именно на ВТОРОМ шаге');
  const x=[a];for(let j=1;j<=n;j++)x.push(round(a*Math.pow(factor,j),2));
  if(specialDifference){
   const s=round(a*(1+p*n/100),2);
   const c=round(a*Math.pow(1+p/100,n),2);
   return res(`Сравниваем два способа изменения: простой (каждый шаг от исходного) и сложный (каждый шаг от текущего).`,
     `Одна простая прибавка: ${fmt(a)} × ${pctText} : 100 = ${fmt(round(a*p/100,4))}.`,
     `За ${n} шагов простой рост даёт ${fmt(a)} × (1 + ${pctText} × ${n}/100) = ${fmt(s)}.`,
     `При сложном росте каждый раз умножаем текущую сумму на ${fmt(1+p/100)}.`,
     `Сложный итог: ${x.map(fmt).join(' → ')} = ${fmt(c)}.`,
     `Разность: ${fmt(c)} − ${fmt(s)} = ${fmt(r)}. Ответ: ${answer}.`);
  }
  if(secondAmount){
   const first=round(a*(1+p/100),2);
   const add=round(first*p/100,2);
   return res(`Вначале 100% — это ${fmt(a)}. Начисляем ${pctText}% от этой суммы.`,
     `Первая прибавка: ${fmt(a)} × ${pctText} : 100 = ${fmt(round(a*p/100,4))}.`,
     `После первого шага получилось ${fmt(a)} + ${fmt(round(a*p/100,4))} = ${fmt(first)}.`,
     `На втором шаге 100% — уже ${fmt(first)}, поэтому берём ${pctText}% именно от него.`,
     `${fmt(first)} × ${pctText} : 100 = ${fmt(add)}. Спрашивали прибавку второго шага, а не окончательную сумму.`);
  }
  return res(`Это сложные проценты: в каждом шаге процент берём от текущего значения, а не от первого.`,
   `Записываем ${pctText}% как ${pctText}/100 = ${fmt(p/100)}.`,
   `Коэффициент одного шага: 1 ${v.sign>0?'+':'−'} ${fmt(p/100)} = ${fmt(factor)}.`,
   `Меняем значение последовательно: ${x.map(fmt).join(' → ')}.`,
   `То же можно посчитать так: ${fmt(a)} × ${fmt(factor)}^${n} = ${fmt(r)}.`,
   `Проверка смыслом: при ${v.sign>0?'росте результат больше исходного':'уменьшении результат меньше исходного'}. Ответ: ${answer}.`);
 }
 if(v.type==='relation'){
  const first=fmt(a),second=fmt(b);
  const gg=gcd(a,b),sn=round(a/gg,4),sd=round(b/gg,4);
  if(q.unit==='%'){
    return res(`Определяем основу сравнения: в этой задаче за 100% принято число ${second}.`,
     `Первое число ${first} сравниваем со вторым ${second}: ${first}/${second}.`,
     `Делим оба числа на общий делитель ${gg}: получаем дробь ${fmt(sn)}/${fmt(sd)}.`,
     `Чтобы перевести в проценты, считаем (${first} : ${second}) × 100 = ${fmt(r)} и записываем ${answer}.`,
     `Ответ обозначает процентное отношение первого числа ко второму.`);
  }
  if(q.prompt.includes('обратно')){
   return res(`Исходное отношение обозначает деление первого числа на второе.`,
      `Чтобы получить обратное отношение, меняем числа местами: ${first} : ${second} → ${second} : ${first}.`,
      `В дробях это выглядит так: ${first}/${second} → ${second}/${first}.`,
      `Проверка: (${first}/${second}) × (${second}/${first}) = 1.`,
      `Ответ: ${answer}.`);
  }
  if(q.correctText.includes(':')){
   if(q.topic===9){
    return res(`Чтобы упростить отношение, делим оба его члена на одно и то же число.`,
      `Исходное отношение: ${first} : ${second}.`,
      `Наибольший общий делитель этих чисел: ${fmt(gg)}.`,
      `Первый член: ${first} : ${fmt(gg)} = ${fmt(sn)}. Второй: ${second} : ${fmt(gg)} = ${fmt(sd)}.`,
      `Ответ: ${answer}. Частное не изменилось, хотя запись стала проще.`);
   }
   return res(`Задача просит записать отношение двух количеств, а не вычислить процент.`,
     `Первым ставим указанное в вопросе количество: ${first}.`,
     `Вторым ставим количество, с которым сравниваем: ${second}.`,
     `Записываем ${first} : ${second}. Переставлять числа нельзя: получится другое сравнение.`,
     `Ответ: ${answer}. При необходимости отношение можно сократить, разделив оба числа на общий делитель.`);
  }
  if(q.correctText.includes('/')||q.prompt.includes('часть')){
   return res(`Сначала определяем, что считаем частью, а что целым.`,
     `Делим сравниваемое число на основу: ${first} : ${second} = ${first}/${second}.`,
     `Сокращаем числитель и знаменатель на ${gg}: ${fmt(sn)}/${fmt(sd)}.`,
     `Доля показывает часть целого. Если перевести её в проценты, получим ${fmt(round(a/b*100,4))}%.`,
     `Ответ на вопрос в виде доли: ${answer}.`);
  }
  return res(`Отношение чисел — это результат деления первого числа на второе.`,
    `Записываем числа в порядке вопроса: ${first} : ${second}.`,
    `Вычисляем деление и получаем ${answer}.`,
    `Если поменять местами числа, получится обратное отношение ${second} : ${first}.`,
    `Проверка: первое число восстанавливается умножением второго на полученный результат (если речь о кратности).`);
 }
 if(v.type==='cross'){
   const l=a*v.d,rr=b*v.c;
   if(q.correctText.includes(':')){
    return res(`Исходное отношение: ${fmt(a)} : ${fmt(b)}.`,
     `Ищем равное отношение: оба его члена должны увеличиться или уменьшиться в одинаковое число раз.`,
     `Проверяем вариант ${fmt(v.c)} : ${fmt(v.d)} перекрёстно: ${fmt(a)} × ${fmt(v.d)} и ${fmt(b)} × ${fmt(v.c)}.`,
     `Оба произведения равны ${fmt(l)}. Значит, отношения действительно равны.`,
     `Ответ: ${answer}.`);
   }
   return res(`Равенство отношений означает a/b = c/d (знаменатели не равны нулю).`,
      `По перекрёстному правилу должно выполняться a × d = b × c.`,
      `Подставляем числа: ${fmt(a)} × ${fmt(v.d)} = ${fmt(b)} × ${fmt(v.c)}.`,
      `Считаем произведения: ${fmt(l)} = ${fmt(rr)}.`,
      `Значит, пропорция проверена. Искомое число в условии — ${answer}.`);
 }
 if(v.type==='units'){
  return res(`Сравниваются две длины. Их нужно выразить в одной единице измерения.`,
    `В задаче первая длина ${fmt(a)} см, вторая ${fmt(b)} см.`,
    `Записываем отношение первой ко второй: ${fmt(a)} : ${fmt(b)}.`,
    `Делим числа: ${fmt(a)} : ${fmt(b)} = ${answer}.`,
    `Единицы см сокращаются, в ответе остаётся число, показывающее кратность.`);
 }
 if(v.type==='unitRatio'){
  return res(`Здесь сравниваются разные величины, и их отношение даёт величину с новой единицей измерения.`,
    `В числителе ${fmt(a)} (${v.label==='км/ч'?'километров':'рублей'}), в знаменателе ${fmt(b)} (${v.label==='км/ч'?'часов':'штук'}).`,
    `Вычисляем частное: ${fmt(a)} : ${fmt(b)} = ${fmt(r)}.`,
    `Сохраняем единицу новой величины: ${answer}.`,
    `Проверка: ${fmt(r)} × ${fmt(b)} = ${fmt(a)}.`);
 }
 return q.solution?.length>=4?q.solution:[...(q.solution||[]),"Определи, что именно принято за 100% или за основу сравнения.","Проверь ответ обратным действием."];
}
 const oldDistinctQuestion=newDistinctQuestion;
 newDistinctQuestion=function(topic,seen){
  const q=oldDistinctQuestion(topic,seen);
  if(q.kind==='practice')q.solution=detailedPracticeSolution(q);
  return q;
 };
 // Если до обновления пользователь начал тест, делаем его объяснения столь же подробными.
 if(session&&Array.isArray(session.questions)){
  session.questions.forEach(q=>{if(q.kind==='practice')q.solution=detailedPracticeSolution(q);});
  saveActive();
 }
 const oldMakeFinalQuestions=makeFinalQuestions;
 let finalScope=localStorage.getItem('percent_lab_scope')||'all';
 makeFinalQuestions=function(length){
  const groups=finalScope==='percents'?[...Array(8).keys()]:finalScope==='relations'?[8,9]:finalScope==='scale'?[10]:finalScope==='proportions'?[11,12,13,14]:[...TOPICS.keys()];
  const groupsOrder=[];let previous=null;
  while(groupsOrder.length<length){
   let cycle=shuffle(groups);
   if(previous!==null&&cycle[0]===previous&&cycle.length>1){
    const swap=cycle.findIndex(x=>x!==previous);
    [cycle[0],cycle[swap]]=[cycle[swap],cycle[0]];
   }
   groupsOrder.push(...cycle);previous=cycle.at(-1);
  }
  const seen=new Set();
  return groupsOrder.slice(0,length).map(t=>newDistinctQuestion(t,seen));
 };
 const oldReview=makeReviewQuestions;
 makeReviewQuestions=function(){
  const topics=shuffle(saved.wrongTopics).slice(0,10);
  while(topics.length<10)topics.push(rand(0,TOPICS.length-1));
  const seen=new Set();return topics.map(i=>newDistinctQuestion(i,seen));
 };
 const oldStart=startSession;
 startSession=function(type,level=null,length=10){
  oldStart(type,level,length);
  if(type==='final'&&session){session.scope=finalScope;saveActive();}
 };
 const oldFinish=finishSession;
 finishSession=function(){
  const scope=session?.scope;
  oldFinish();
  if(scope&&saved.finals.length){saved.finals[0].scope=scope;persist();}
 };
 const oldOverall=overall;
 overall=function(){
  const done=saved.levels.filter(x=>x.attempts).length;
  return {done,pct:Math.round(done/TOPICS.length*100),solved:saved.totalQuestions};
 };
 const MENU_CHAPTERS=[
  {key:'percents',title:'Проценты',from:0,to:8,symbol:'%'},
  {key:'relations',title:'Отношения',from:8,to:10,symbol:'⇄'},
  {key:'scale',title:'Масштаб',from:10,to:11,symbol:'⌖'},
  {key:'proportions',title:'Пропорции',from:11,to:15,symbol:'='}
 ];
 const MENU_STATE_KEY='mathlab_menu_chapters_v2';
 const HOME_STATE_KEY='mathlab_home_chapters_v2';
 function readOpenState(key){
  try{const v=JSON.parse(localStorage.getItem(key)||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:{};}catch{return {};}
 }
 const menuOpenState=readOpenState(MENU_STATE_KEY);
 const homeOpenState=readOpenState(HOME_STATE_KEY);
 function saveOpenState(key,obj){try{localStorage.setItem(key,JSON.stringify(obj));}catch{}}
 function attachChapters(nav,surface){
  nav.querySelectorAll('.nav-separator').forEach(el=>el.remove());
  const all=[...nav.querySelectorAll('button[data-action="lesson"][data-level]')];
  const active=view.screen==='lesson'?view.level:view.screen==='quiz'&&session?.type==='level'?session.level:-1;
  for(const g of MENU_CHAPTERS){
   const items=all.filter(el=>{const n=Number(el.dataset.level);return n>=g.from&&n<g.to;});
   if(!items.length)continue;
   const done=items.filter(el=>saved.levels[Number(el.dataset.level)]?.attempts>0).length;
   // Меню при первом открытии компактное: все четыре группы свёрнуты.
   const expanded=menuOpenState[g.key]===true;
   const id='topic-list-'+surface+'-'+g.key;
   const section=document.createElement('section');section.className='learning-chapter'+(expanded?' expanded':'');
   const toggle=document.createElement('button');toggle.type='button';toggle.className='chapter-toggle';
   toggle.dataset.chapterToggle=g.key;
   toggle.setAttribute('aria-expanded',String(expanded));
   toggle.setAttribute('aria-controls',id);
   toggle.innerHTML=`<span class="chapter-symbol" aria-hidden="true">${g.symbol}</span><span class="chapter-name">${g.title}<small>${done} из ${items.length} пройдено · ${items.length} ${items.length===1?'уровень':items.length<5?'уровня':'уровней'}</small></span><span class="chapter-chevron" aria-hidden="true">⌄</span>`;
   const panel=document.createElement('div');panel.id=id;panel.className='chapter-items';panel.hidden=!expanded;
   items[0].before(section);
   section.append(toggle,panel);
   items.forEach(item=>panel.appendChild(item));
   // Итоговое закрепление присутствует ВНУТРИ каждой группы в обоих меню.
   const finalBtn=document.createElement('button');
   finalBtn.type='button';
   finalBtn.className='nav-btn chapter-final';
   finalBtn.dataset.action='open-scope';
   finalBtn.dataset.scope=g.key;
   finalBtn.innerHTML='<span class="n" aria-hidden="true">★</span><span class="nav-copy">Итоговый тест по теме<small>Новые практические задачи</small></span>';
   panel.appendChild(finalBtn);
  }
 }
 const oldRender=render;
 render=function(){
  oldRender();
  const desktop=document.querySelector('.aside .nav-list');
  const mobile=document.querySelector('.mobile-drawer .drawer-scroll');
  if(desktop)attachChapters(desktop,'desktop');
  if(mobile)attachChapters(mobile,'mobile');
  document.querySelectorAll('details.group-intro[data-home-group]').forEach(d=>{d.open=Boolean(homeOpenState[d.dataset.homeGroup]);});
 };
 document.addEventListener('click',event=>{
  const toggle=event.target.closest('[data-chapter-toggle]');if(!toggle)return;
  const chosen=toggle.dataset.chapterToggle;
  const expanded=toggle.getAttribute('aria-expanded')!=='true';
  // Раскрываем только одну группу. Остальные остаются свёрнутыми:
  // это одинаково работает в боковом и мобильном меню.
  for(const group of MENU_CHAPTERS)menuOpenState[group.key]=expanded&&group.key===chosen;
  for(const btn of document.querySelectorAll('[data-chapter-toggle]')){
   const open=menuOpenState[btn.dataset.chapterToggle]===true;
   btn.setAttribute('aria-expanded',String(open));
   btn.closest('.learning-chapter')?.classList.toggle('expanded',open);
   const panel=document.getElementById(btn.getAttribute('aria-controls'));
   if(panel)panel.hidden=!open;
  }
  saveOpenState(MENU_STATE_KEY,menuOpenState);
 });
 document.addEventListener('toggle',event=>{
  const details=event.target;
  if(!(details instanceof HTMLDetailsElement)||!details.isConnected||!details.matches('details.group-intro[data-home-group]'))return;
  homeOpenState[details.dataset.homeGroup]=details.open;
  saveOpenState(HOME_STATE_KEY,homeOpenState);
 },true);
 function levelTile(t,i){
  const done=saved.levels[i].attempts>0;
  return `<button class="topic-card" data-action="lesson" data-level="${i}"><div class="card-top"><span class="step-icon ${done?'green':''}">${done?'✓':esc(t.icon)}</span><span class="pill">${i<8?'§ 2':'§ 3'}</span></div><h3>${i<8?i+1:i-7}. ${esc(t.title)}</h3><p>${esc(t.short)}</p><div class="card-bottom"><span>${done?`Лучший: ${saved.levels[i].best}/10`:'Схема · теория · 10 вопросов →'}</span><span class="minibar"><span style="width:${saved.levels[i].best*10}%"></span></span></div></button>`;
 }
 renderHome=function(){
  const pr=overall();const groupDone=(min,max)=>saved.levels.slice(min,max).filter(x=>x.attempts).length;
  return `${session&&!session.finished?`<div class="resume-banner"><div><strong>Можно продолжить тренировку</strong><span>Вопрос ${session.index+1} из ${session.questions.length}. Предыдущие ответы сохранены.</span></div><button class="btn btn-primary" data-action="resume">Продолжить →</button></div>`:''}
  <div class="hero"><div><div class="hero-label">✦ Математика · 6 класс · от теории к практике</div><h1>Математика понятна,<br>когда видно почему.</h1><p>Четыре раздела: проценты, отношения, масштаб и пропорции. Сначала интерактивные схемы, потом разбор примеров, 10 вопросов и итоговое закрепление.</p><button class="btn" data-action="lesson" data-level="${Math.max(0,saved.levels.findIndex(x=>!x.attempts))}">Продолжить обучение →</button></div></div>
  <details class="group-intro" data-home-group="percents"><summary class="group-head"><div><span class="group-tag">РАЗДЕЛ 1 · ПРОЦЕНТЫ</span><h2>Проценты</h2><p>От одной сотой до сложного процентного роста. 8 уровней. <span class="group-open-hint">Нажми, чтобы раскрыть занятия</span></p></div><span class="group-stats">${groupDone(0,8)} из 8 изучено</span></summary><div class="topics-grid">${TOPICS.slice(0,8).map(levelTile).join('')}</div><div style="margin-top:16px"><button class="btn btn-secondary" type="button" data-action="open-scope" data-scope="percents">★ Итоговый тест по процентам</button></div></details>
  <details class="group-intro rel" data-home-group="relations"><summary class="group-head"><div><span class="group-tag">РАЗДЕЛ 2 · ОТНОШЕНИЯ</span><h2>Отношения</h2><p>Частное двух чисел, обратные отношения и задачи с величинами. <span class="group-open-hint">Нажми, чтобы раскрыть занятия</span></p></div><span class="group-stats">${groupDone(8,10)} из 2 изучено</span></summary><div class="topics-grid">${TOPICS.slice(8,10).map((t,i)=>levelTile(t,i+8)).join('')}</div><div style="margin-top:16px"><button class="btn btn-primary" type="button" data-action="open-scope" data-scope="relations">★ Итоговый тест по отношениям</button></div></details>
  <div class="home-bottom"><div class="feature"><div class="label-purple">🏆 Общая контрольная</div><h3>Сводный тест по всем темам</h3><p>Вопросы из четырёх разделов вперемешку. В итоговых тестах только задачи, без теоретических вопросов.</p><button class="btn btn-primary" data-action="open-scope" data-scope="all">Проверить все темы →</button></div><div class="feature"><div class="label-purple">↻ Работа над ошибками</div><h3>Повторить то, что не получилось</h3><p>Ошибки показывают темы для повторения. На новую попытку формируются другие задачи.</p><button class="btn btn-secondary" data-action="review">Потренироваться →</button></div></div>`;
 };
 renderFinalLanding=function(){
  const scopes=[{key:'percents',title:'Проценты',detail:'8 уровней'},{key:'relations',title:'Отношения',detail:'2 уровня'},{key:'scale',title:'Масштаб',detail:'1 уровень'},{key:'proportions',title:'Пропорции',detail:'4 уровня'},{key:'all',title:'Все темы',detail:'15 уровней · общий зачёт'}];
  const f=saved.finals.find(z=>z.scope===finalScope||(!z.scope&&finalScope==='percents'));
  return `<button class="back" data-action="home">← К разделам</button><div class="eyebrow">Итоговое закрепление</div><h1 class="lesson-title">Проверка знаний</h1><p class="lesson-lead">Выбери раздел. В каждой сессии только практические задачи, новые числа и ситуации. Ответы проверяются сразу.</p><div class="white-card" style="padding:23px"><h2 style="margin:0">Что проверяем?</h2><div class="rel-scope">${scopes.map(z=>`<button type="button" data-action="open-scope" data-scope="${z.key}" aria-pressed="${z.key===finalScope}">${z.title}<small style="display:block;font-size:11px;font-weight:550;margin-top:4px">${z.detail}</small></button>`).join('')}</div><h2 style="font-size:18px">Сколько задач решить?</h2><div class="final-lengths">${[16,24,40].map(n=>`<button class="length ${finalLength===n?'active':''}" data-action="length" data-value="${n}">${n} задач</button>`).join('')}</div><button class="btn btn-primary" data-action="start-final">Начать тест: ${finalLength} задач →</button>${f?`<p class="muted" style="margin-top:15px">Последний результат раздела: ${f.good} из ${f.total} (${Math.round(f.good/f.total*100)}%).</p>`:''}</div><p class="rel-note" style="margin-top:15px">В ходе теста можно вернуться к предыдущим вопросам. После завершения — награда и разбор ошибок.</p>`;
 };
 // Результаты переносятся со старой версии без потерь.
 document.addEventListener('click',event=>{
  const scopeBtn=event.target.closest('[data-action="open-scope"]');
  if(scopeBtn){
   finalScope=scopeBtn.dataset.scope;
   localStorage.setItem('percent_lab_scope',finalScope);
   navFinal();
   return;
  }
  const rp=event.target.closest('[data-relation-pair]');
  if(rp){
   demo.relationPair=Number(rp.dataset.relationPair);
   const el=document.getElementById('lesson-viz');if(el)el.innerHTML=lessonVisual(8);
   return;
  }
  const pt=event.target.closest('[data-property-tab]');
  if(pt){
   demo.propertyTab=Number(pt.dataset.propertyTab);
   const el=document.getElementById('lesson-viz');if(el)el.innerHTML=lessonVisual(9);
  }
 });
 const previousFinalAward=finalAward;
 finalAward=function(pct){
  const original=previousFinalAward(pct);
  const currentScope=session?.type==='final'?session.scope:(saved.finals[0]?.scope||'percents');
  if(currentScope==='relations'){
   if(pct>=90)return {...original,title:'Мастер отношений',desc:'Ты отлично освоил отношения, преобразования и задачи с величинами.'};
   if(pct>=50)return {...original,title:'Исследователь отношений',desc:'Новые темы пройдены. Разбор ошибок поможет закрепить результат.'};
  }
  if(currentScope==='all'){
   if(pct>=90)return {...original,title:'Мастер математики',desc:'Проценты и отношения — уверенно! Ты освоил оба раздела.'};
   if(pct>=50)return {...original,title:'Исследователь математики',desc:'Ты прошёл сводный тест двух разделов. Продолжай закрепление.'};
  }
  return original;
 };

 // Мотивация каждой новой темы: смысл до формулы, пример до теста.
 function relationGuide(i){
  if(i===8){
   const dot=(n,color)=>Array.from({length:n},()=>'<i class="rel-dot '+(color==='blue'?'blue':'')+'"></i>').join('');
   return `<section class="rel-guide" aria-label="Зачем нужны отношения">
    <span class="rel-card-key">НОВОЕ ПОНЯТИЕ · СНАЧАЛА СМЫСЛ</span>
    <h2>Отношение — способ сравнить два количества</h2>
    <p class="rel-lead">Ты уже знаешь проценты. Мы раньше спрашивали: «Какая часть целого?» Теперь научимся сравнивать <b>любые два числа</b>, а затем выражать сравнение в процентах.</p>
    <div class="rel-story"><div class="rel-story-title">На столе 12 красных и 4 синих фишки. Всего 16.</div>
     <div class="rel-counters">
      <div class="rel-counter"><strong>Красные — 12</strong><div class="rel-dots" aria-label="12 красных фишек">${dot(12,'red')}</div></div>
      <div class="rel-counter"><strong>Синие — 4</strong><div class="rel-dots" aria-label="4 синие фишки">${dot(4,'blue')}</div></div>
     </div></div>
    <div class="rel-cards">
      <div class="rel-card"><h3>1 · Во сколько раз больше красных?</h3><div class="rel-result">12 : 4 = 3</div><p>Красных в <b>3 раза больше</b>, чем синих. Первым ставим то, что сравниваем.</p></div>
      <div class="rel-card"><h3>2 · Какую часть красных составляют синие?</h3><div class="rel-result">4 : 12 = 1/3</div><p>Синих <b>треть</b> от числа красных. Если поменять числа местами, ответ станет обратным.</p></div>
      <div class="rel-card"><h3>3 · Сколько процентов всех фишек — синие?</h3><div class="rel-result">4 из 16 → 25%</div><p>Здесь целое — <b>все 16 фишек</b>, а не только 12 красных. Почему именно 25%? Ниже подробно разобран каждый переход.</p></div>
    </div>
    <div class="percent-bridge">
     <h3>Разбираем без пропусков: как из 4/16 получить 0,25 и 25%?</h3>
     <p>Вспомним из раздела «Проценты»: <b>процент — это одна сотая</b>. То есть 1% = 1/100. Нам нужно представить долю синих фишек в сотых частях.</p>
     <div class="rel-story"><div class="rel-story-title">Посмотрим на четверть целого в сетке из 100 клеток</div>
      <div class="grid-demo">${gridCells(25,true)}<div style="max-width:290px;font-size:13px;color:#4c5b77;line-height:1.6"><b>100 клеток = 100%</b><br>Четверть от 100 — это 100 : 4 = 25 клеток. Выделено 25 из 100, то есть <b>25%</b>. Это рисунок той же доли, а не новые фишки.</div></div>
     </div>
     <div class="percent-stairs">
      <div class="percent-stair"><div><b>4 из 16 = 4/16</b><span>Синих 4, а всего фишек 16. Поэтому делим количество синих на общее количество. Порядок важен: 16 — это всё целое, то есть 100%.</span></div></div>
      <div class="percent-stair"><div><b>4/16 = 1/4</b><span>У чисел 4 и 16 общий делитель 4. Делим оба числа: 4 : 4 = 1, 16 : 4 = 4. Получаем одну четвёртую целого.</span></div></div>
      <div class="percent-stair"><div><b>1/4 = 25/100</b><span>Чтобы знаменатель стал равен 100, умножаем 4 на 25. Числитель тоже умножаем на 25: 1 × 25 = 25. Это всё та же доля — теперь записанная в сотых.</span></div></div>
      <div class="percent-stair"><div><b>25/100 = 0,25</b><span>Это 25 сотых. В десятичной дроби первая цифра после запятой обозначает десятые, вторая — сотые. Поэтому 25/100 записываем как 0,25.</span></div></div>
      <div class="percent-stair final"><div><b>25/100 = 25%</b><span>Знак % означает «из ста». Если взяли 25 частей из 100, это ровно 25%. Значит, 0,25 = 25% — две записи одной доли.</span></div></div>
     </div>
     <div class="rel-connection"><b>Ещё один способ проверить:</b> 4 : 16 = 0,25. Чтобы перевести десятичное число в проценты, умножаем его на 100 и ставим знак %: 0,25 × 100 = 25; затем дописываем знак %, получается 25%. <b>Проверка обратно:</b> 16 × 25 : 100 = 4 синие фишки.</div>
    </div>
    <div class="rel-compare" aria-label="Прямое и обратное отношения">
     <div class="side"><b>12 : 4 = 3</b><span>красных к синим</span></div><div class="rel-switch">⇄</div>
     <div class="side"><b>4 : 12 = 1/3</b><span>синих к красным</span></div>
    </div>
    <div class="rel-connection"><b>Что такое обратное отношение?</b> Меняем числа местами: 12/4 и 4/12. Их произведение равно 1. При равных числах, например 8 : 8 = 1, отношение совпадает со своим обратным — поэтому для первого знакомства лучше брать <b>разные числа</b>.</div>
    <div class="rel-howto"><span>1. Выбери, что с чем сравниваем</span><span>2. Поставь числа по порядку</span><span>3. Раздели первое на второе</span><span>4. Для процентов умножь на 100%</span></div>
   </section>`;
  }
  return `<section class="rel-guide" aria-label="Зачем преобразовывать отношения">
   <span class="rel-card-key">ПРЕОБРАЗОВАНИЕ · ЗАЧЕМ ЭТО НУЖНО</span>
   <h2>Отношения помогают считать проще и искать неизвестное</h2>
   <p class="rel-lead">Мы уже умеем сравнивать два числа делением. А теперь научимся записывать <b>то же сравнение более удобными числами</b> и проверять, равны ли два отношения.</p>
   <div class="rel-cards">
    <div class="rel-card"><h3>1 · Зачем сокращать?</h3><div class="rel-result">12 : 8 = 3 : 2</div><p>12 красных и 8 синих фишек дают ту же пропорцию цветов, что 3 красных и 2 синих. <b>Смысл сравнения не изменился.</b></p></div>
    <div class="rel-card"><h3>2 · Зачем умножать накрест?</h3><div class="rel-result">3/2 = 12/8</div><p>Проверяем: 3 × 8 = 2 × 12 = 24. Правило нужно, чтобы <b>проверять равенство</b> и находить неизвестное число.</p></div>
    <div class="rel-card"><h3>3 · Зачем переводить единицы?</h3><div class="rel-result">2 м : 50 см = 4</div><p>Сначала 2 м = 200 см. А 180 км : 3 ч = <b>60 км/ч</b> — новая величина, скорость. Это тоже отношение.</p></div>
   </div>
   <div class="rel-connection"><b>Пример с неизвестным:</b> 3 : 2 = x : 8. Если отношение такое же, число 3 умножаем на 4 (так как 2 × 4 = 8). Получаем <b>x = 12</b>. Проверка: 3 × 8 = 2 × 12.</div>
   <div class="rel-howto"><span>1. Убедись, что сравниваешь нужные величины</span><span>2. Если единицы одинаковые — приведи их к одной</span><span>3. Сократи или проверь накрест</span><span>4. Проверь ответ делением</span></div>
  </section>`;
 }
 const previousRenderLesson=renderLesson;
 renderLesson=function(level){
  const html=previousRenderLesson(level);
  if(level<8||level>9)return html;
  const marker='<section class="theory-block">';
  const position=html.indexOf(marker);
  if(position<0)return html;
  return html.slice(0,position)+relationGuide(level)+html.slice(position);
 };
 const oldResult=renderResults;
 renderResults=function(){
  let html=oldResult();
  if(session?.type==='level'&&session.level===9)html=html.replace('К сложным процентам','Ещё раз тему');
  return html;
 };
 document.title='Математика.ЛАБ · математика 6 класса';
 render();
})();
