/*
  ЛИХИЕ: игровая у Олега. Дурак, шахматы и рулетка. Подключается в oleg.html,
  рисует всё в #gwrap. Фразы Олега и мемы правятся здесь, в T.ru / T.en.
  Фишки в рулетке ненастоящие и живут только в этом браузере.
*/
(() => {
const LANG = document.documentElement.lang === 'en' ? 'en' : 'ru';
const T = {
ru:{
  h:'Игровая', sub:'Олег играет на интерес. Интерес у него, правда, всегда свой.',
  tabs:{durak:'Карты', shahmaty:'Шахматы', ruletka:'Рулетка'},
  oleg:'Олег',
  d:{
    start:['Сегодня кому-то порвут туз.', 'Раздаю честно. Почти.', 'Подкидной, до последней карты. Без жалости.'],
    olBeat:['Бито, сударыня.', 'Отбился. Се ля ви.', 'Мило. Но мимо.', 'Это было смело.'],
    olTake:['Беру. Это стратегия.', 'Возьму, не обеднею.', 'Сегодня я щедрый: всё себе.'],
    youTake:['Берёте? Мудро.', 'Собираете коллекцию?', 'Ничего, руки большие.'],
    olAttack:['Ловите.', 'Отбивайтесь, сударыня.', 'А вот так?'],
    olAdd:['И это ещё.', 'Подкину, раз пошло.'],
    youWin:'Туз Олега порван', youWinSay:'Ладно. Только Вите ни слова.',
    olWin:'Ваш туз порван', olWinSay:'Не расстраивайтесь. В казино хуже.',
    draw:'Ничья. Тузы целы', drawSay:'Реванш? Я вообще-то не проигрываю.',
    yourAttack:'Ваш ход: кладите карту.', yourAdd:'Можно подкинуть такую же по рангу или нажать «Бито».', yourDefend:'Отбивайтесь: нажмите карту, которая бьёт.',
    olThinks:'Олег думает…', olTaking:'Олег берёт. Можно подкинуть ещё.',
    bito:'Бито', take:'Беру', letTake:'Пусть берёт', newGame:'Новая раздача', deck:'В колоде', trump:'Козырь', cards:'карт'
  },
  c:{
    start:['Белыми ходите вы. Дамы вперёд.', 'Третью ночь играю сам с собой. Спасибо, что пришли.'],
    check:['Шах, сударыня.', 'Королю дует.'], inCheck:['Ой.', 'Неприятно.'], take:['Это я заберу.', 'Спасибо, пригодится.'], lostQueen:['Вот это было обидно.', 'Ферзя? Серьёзно?'],
    youWin:'Мат. Олегу', youWinSay:'Только Вите не говорите.', olWin:'Мат', olWinSay:'Чай будете?', draw:'Пат', drawSay:'Ничья. Как у меня с самим собой.',
    yourMove:'Ваш ход.', olThinks:'Олег думает…', newGame:'Новая партия', level:'Олег', sober:'трезвый', tipsy:'после второго бокала', undo:'Переходить'
  },
  r:{
    balance:'Фишки', bet:'Ставка', spin:'Тапаем', allIn:'Депнуть всё в казик', redep:'Додеп',
    red:'Красное', black:'Чёрное', even:'Чёт', odd:'Нечет', low:'1–18', high:'19–36', zero:'Зеро', number:'Число',
    pick:'Выберите, на что ставите.', noMoney:'Фишек не хватает. Додеп?',
    win:['ЗАНОС!', 'Казик выдал', 'Иксы пошли', 'Это не удача, это стратегия'],
    bigWin:['ЗАНОСИЩЕ ×36', 'Легенда стола'],
    lose:['Минус вайб', 'Казик не выдал', 'Лудик в здании', 'Это не проигрыш, это инвестиция'],
    say:['Казино всегда в плюсе. Это моё казино.', 'Ставки сделаны, сударыня.', 'Крутите, я отвернусь.', 'Ещё по одной? Для статистики.'],
    redepSay:'Додеп от заведения. Первый бесплатно.',
    allInSay:'Всё в казик? Уважаю. Не одобряю, но уважаю.',
    fake:'Фишки ненастоящие. Настоящие у Олега.'
  }
},
en:{
  h:'Games room', sub:'Oleg plays for fun. His fun, mostly.',
  tabs:{durak:'Cards', shahmaty:'Chess', ruletka:'Roulette'},
  oleg:'Oleg',
  d:{
    start:['Somebody’s ace gets torn tonight.', 'I deal fair. Almost.', 'Durak, to the last card. No mercy.'],
    olBeat:['Beaten, madam.', 'Covered. C’est la vie.', 'Cute. But no.', 'That was brave.'],
    olTake:['I’ll take them. It’s strategy.', 'I can afford it.', 'Generous tonight: all for me.'],
    youTake:['Taking them? Wise.', 'Starting a collection?', 'Fine, you have big hands.'],
    olAttack:['Catch.', 'Defend yourself, madam.', 'How about this?'],
    olAdd:['And this one.', 'One more, since we’re here.'],
    youWin:'Oleg’s ace is torn', youWinSay:'Fine. Not a word to Vitya.',
    olWin:'Your ace is torn', olWinSay:'Don’t be sad. The casino is worse.',
    draw:'A draw. Aces intact', drawSay:'Rematch? I don’t usually lose.',
    yourAttack:'Your turn: play a card.', yourAdd:'Add a card of the same rank or press “Done”.', yourDefend:'Defend: click a card that beats it.',
    olThinks:'Oleg is thinking…', olTaking:'Oleg is taking. You can add more.',
    bito:'Done', take:'Take', letTake:'Let him take', newGame:'New deal', deck:'Deck', trump:'Trump', cards:'cards'
  },
  c:{
    start:['You play white. Ladies first.', 'Third night I’ve played myself. Thanks for coming.'],
    check:['Check, madam.', 'Your king is in a draught.'], inCheck:['Oops.', 'Unpleasant.'], take:['I’ll take that.', 'Thank you, that’s useful.'], lostQueen:['That one hurt.', 'My queen? Really?'],
    youWin:'Checkmate. To Oleg', youWinSay:'Just don’t tell Vitya.', olWin:'Checkmate', olWinSay:'Tea?', draw:'Stalemate', drawSay:'A draw. Like me against myself.',
    yourMove:'Your move.', olThinks:'Oleg is thinking…', newGame:'New game', level:'Oleg is', sober:'sober', tipsy:'two glasses in', undo:'Take back'
  },
  r:{
    balance:'Chips', bet:'Bet', spin:'Tap tap', allIn:'Dep it all', redep:'Re-dep',
    red:'Red', black:'Black', even:'Even', odd:'Odd', low:'1–18', high:'19–36', zero:'Zero', number:'Number',
    pick:'Pick what you bet on.', noMoney:'Not enough chips. Re-dep?',
    win:['BIG WIN!', 'The casino paid', 'Multipliers!', 'Not luck, strategy'],
    bigWin:['MEGA WIN ×36', 'Table legend'],
    lose:['Minus vibe', 'The casino said no', 'Gambler in the building', 'Not a loss, an investment'],
    say:['The house always wins. It’s my house.', 'Bets are placed, madam.', 'Spin, I won’t look.', 'One more? For statistics.'],
    redepSay:'A re-dep on the house. The first one is free.',
    allInSay:'All in? Respect. I don’t approve, but respect.',
    fake:'The chips aren’t real. The real ones are Oleg’s.'
  }
}}[LANG];
const pick = a => a[(Math.random() * a.length) | 0];
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- стили ---------- */
const css = `
.gtabs{display:flex; gap:8px; flex-wrap:wrap; margin:4px 0 18px}
.gtabs button{padding:9px 16px 10px; border:1px solid #8a6a2c; background:#120c08; color:#cdbf98; font:400 19px/1 var(--deco); letter-spacing:.06em; cursor:pointer}
.gtabs button[aria-selected="true"]{background:linear-gradient(#3a2a14,#1c120a); color:var(--brass-hi); box-shadow:inset 0 -2px 0 var(--brass)}
.gtable{position:relative; padding:clamp(14px,2.4vw,28px); border:14px solid #2a170c; border-radius:16px; color:var(--cream); touch-action:manipulation;
  background:radial-gradient(ellipse at 50% 40%, rgba(255,255,255,.07), transparent 62%), repeating-linear-gradient(45deg, rgba(0,0,0,.05) 0 2px, transparent 2px 4px), #1b5536;
  box-shadow:inset 0 0 0 2px #c9a24c, inset 0 0 80px rgba(0,0,0,.55), 0 24px 44px rgba(0,0,0,.55)}
.osay{display:flex; align-items:center; gap:12px; min-height:62px; margin-bottom:14px}
.osay img{width:56px; height:56px; border-radius:50%; object-fit:cover; object-position:50% 18%; border:2px solid #c9a24c; flex:none}
.osay p{position:relative; margin:0; padding:9px 14px 10px; background:#f4ead2; color:#2a1e14; border-radius:12px; font:21px/1.2 var(--hand); max-width:560px}
.osay p::before{content:""; position:absolute; left:-7px; top:50%; margin-top:-7px; border:7px solid transparent; border-right-color:#f4ead2; border-left:0}
.gstatus{margin:10px 0 0; font:15px/1.4 var(--mono); color:#e9dbb8; min-height:1.4em}
.gbtns{display:flex; flex-wrap:wrap; gap:10px; margin-top:12px}
.gbtn{padding:9px 15px 10px; border:1px solid #c9a24c; background:#120c08; color:var(--brass-hi); font:400 17px/1 var(--deco); letter-spacing:.05em; cursor:pointer}
.gbtn:hover{background:#21160b} .gbtn[disabled]{opacity:.35; cursor:default} .gbtn[hidden]{display:none}
.gbtn.hot{background:linear-gradient(#a8261f,#6e1712); border-color:#f1d88e; color:#fff4d8}
.banner{position:absolute; z-index:5; left:50%; top:46%; transform:translate(-50%,-50%) rotate(-4deg); max-width:calc(100% - 20px); padding:12px 18px 14px; background:#a8261f; color:#fff4d8; border:3px double #f1d88e;
  font:400 clamp(22px,4vw,46px)/1.08 var(--deco); letter-spacing:.06em; text-align:center; box-shadow:0 16px 40px rgba(0,0,0,.6); animation:bannerIn .5s cubic-bezier(.3,1.5,.5,1); pointer-events:none; white-space:normal; word-break:break-word}
.banner.good{background:#c9a24c; color:#1d1712; border-color:#1d1712}
@keyframes bannerIn{from{transform:translate(-50%,-50%) rotate(-4deg) scale(.4); opacity:0}}
/* карты */
.crd{position:relative; flex:none; width:64px; height:92px; border-radius:7px; background:#fbf7ec; color:#1d1712; box-shadow:0 3px 8px rgba(0,0,0,.45); border:1px solid #c9bfa5;
  font:700 19px/1 var(--serif); display:grid; place-items:center; user-select:none}
.crd .tl{position:absolute; left:6px; top:5px; font-size:16px; line-height:.95; text-align:center}
.crd .br{position:absolute; right:6px; bottom:5px; font-size:16px; line-height:.95; text-align:center; transform:rotate(180deg)}
.crd .mid{font-size:30px}
.crd.red{color:#b3202a}
.crd.back{background:repeating-linear-gradient(45deg,#7a1c22 0 5px,#5a1018 5px 10px); border:3px solid #f6f1e4}
.crd.back::after{content:""; position:absolute; inset:5px; border:1px solid rgba(241,216,142,.6); border-radius:3px}
button.crd{cursor:pointer; padding:0; transition:transform .18s}
button.crd:hover:not([disabled]){transform:translateY(-10px)}
button.crd[disabled]{cursor:default; filter:brightness(.82)}
button.crd.ok{box-shadow:0 0 0 3px #f1d88e, 0 3px 8px rgba(0,0,0,.45)}
.dzone{display:grid; grid-template-columns:auto 1fr; gap:18px; align-items:center; margin-bottom:26px}
.ohand{display:flex; justify-content:center; min-height:96px} .ohand .crd{margin-left:-38px} .ohand .crd:first-child{margin-left:0}
.yhand{display:flex; justify-content:center; flex-wrap:wrap; gap:6px 0; min-height:104px; padding-top:10px} .yhand .crd{margin-left:-14px} .yhand .crd:first-child{margin-left:0}
.deckbox{position:relative; width:120px; height:110px}
.deckbox .trumpc{position:absolute; left:34px; top:9px; transform:rotate(90deg)}
.deckbox .stack{position:absolute; left:0; top:9px}
.deckbox small{position:absolute; left:0; bottom:-20px; font:12px var(--mono); color:#cdbf98; white-space:nowrap}
.tablez{display:flex; flex-wrap:wrap; gap:16px 22px; justify-content:center; align-items:center; min-height:130px; padding:10px; border:1px dashed rgba(241,216,142,.25); border-radius:10px}
.pair{position:relative; width:86px; height:112px} .pair .crd{position:absolute; left:0; top:0} .pair .crd + .crd{left:18px; top:18px; transform:rotate(8deg)}
@media (max-width:760px){ .crd{width:50px; height:74px; font-size:15px} .crd .mid{font-size:22px} .crd .tl,.crd .br{font-size:12px; left:4px; top:3px} .crd .br{left:auto; right:4px; top:auto; bottom:3px}
  .ohand .crd{margin-left:-32px} .yhand .crd{margin-left:-8px} .pair{width:66px; height:90px} .pair .crd + .crd{left:13px; top:14px} .deckbox{width:92px; height:84px} .deckbox .trumpc{left:24px} .dzone{grid-template-columns:1fr} .deckbox{margin:0 auto 10px} }
/* шахматы */
.chesswrap{display:grid; grid-template-columns:minmax(0,540px) minmax(0,1fr); gap:22px; align-items:start}
.board{position:relative; width:100%; max-width:540px; aspect-ratio:1 / 1; display:grid; grid-template-columns:repeat(8, minmax(0, 1fr)); grid-template-rows:repeat(8, minmax(0, 1fr)); border:10px solid #2a170c; box-shadow:0 0 0 2px #c9a24c, 0 14px 30px rgba(0,0,0,.5); touch-action:manipulation; user-select:none; -webkit-user-select:none; contain:layout style}
.sq{position:relative; width:100%; height:100%; min-width:0; min-height:0; overflow:hidden; border:0; padding:0; margin:0; border-radius:0; appearance:none; -webkit-appearance:none; display:block; line-height:1; cursor:pointer; background:#e9dcc0; color:#111; touch-action:manipulation}
.sq.dk{background:#7a5232}
.sq .sq-pc{position:absolute; inset:0; pointer-events:none}
.sq .pc-svg{position:absolute; left:12%; top:12%; width:76%; height:76%; display:block; filter:drop-shadow(0 2px 2.5px rgba(0,0,0,.46)); pointer-events:none}
.sq.sel{box-shadow:inset 0 0 0 4px #f1d88e}
.sq.last{background-image:linear-gradient(rgba(241,216,142,.38),rgba(241,216,142,.38))}
.sq.chk{background-image:radial-gradient(circle, rgba(220,40,30,.75), transparent 70%)}
.sq.mv::after{content:""; position:absolute; left:37%; top:37%; width:26%; height:26%; border-radius:50%; background:rgba(20,60,30,.55); pointer-events:none}
.sq.take::after{content:""; position:absolute; inset:7%; border-radius:50%; border:4px solid rgba(20,60,30,.55); pointer-events:none}
.sq .co{position:absolute; left:3px; bottom:1px; font:10px var(--mono); opacity:.6; pointer-events:none}
.chess-osay-top{display:none}
.chess-ctrl{display:grid; gap:10px; margin-top:12px}
.chess-ctrl .gbtns{display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:0}
.chess-ctrl .gbtn{min-height:42px; text-align:center}
.cside .lvl{display:grid; gap:6px; padding:10px 12px; border:1px solid rgba(201,162,76,.32); border-radius:4px; background:rgba(7,20,15,.55); margin-top:0}
.cside .lvl-lbl{font:11.5px/1.2 var(--mono); letter-spacing:.09em; text-transform:uppercase; color:#c9bda0}
.cside .lvl-seg{display:grid; grid-template-columns:1fr 1fr; gap:6px}
.cside .lvl-seg .gbtn{min-height:40px; padding:7px 8px; font-size:15px; line-height:1.12; border-color:rgba(201,162,76,.42); background:#0d1a16; color:#cdbf98; text-align:center; white-space:normal}
.cside .lvl-seg .gbtn[aria-pressed="true"]{background:linear-gradient(180deg,#2d5245,#172e26); border-color:var(--brass-hi); color:var(--brass-hi); box-shadow:inset 0 -2px 0 var(--brass)}
.durak-bar{display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-top:12px}
.durak-acts{display:flex; flex-wrap:wrap; gap:8px}
.durak-acts:empty{display:none}
.gbtn.sub{border-color:rgba(201,162,76,.48); background:rgba(12,20,17,.8); color:#dfd2b2}
.caps{margin-top:12px; min-height:24px; display:flex; flex-wrap:wrap; gap:10px; align-items:center}
.caps:empty{display:none}
.caps-row{display:flex; flex-wrap:wrap; gap:2px; align-items:center}
.caps-row .pc-svg{width:26px; height:26px; filter:drop-shadow(0 1px 1.5px rgba(0,0,0,.45))}
@media (max-width:860px){ .chesswrap{grid-template-columns:minmax(0,1fr)} }
/* рулетка */
.rwrap{display:grid; grid-template-columns:minmax(0,430px) 1fr; gap:26px; align-items:center}
.wheelbox{position:relative; aspect-ratio:1; margin-top:14px}
.wheelbox svg{width:100%; height:100%; display:block}
#wheelRot{transform-box:fill-box; transform-origin:center; transition:transform 5.2s cubic-bezier(.12,.6,.1,1)}
.wheelbox .ptr{position:absolute; left:50%; top:-4px; width:0; height:0; margin-left:-11px; border:11px solid transparent; border-top:22px solid #f1d88e; filter:drop-shadow(0 2px 2px rgba(0,0,0,.6))}
.rres{position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); width:28%; aspect-ratio:1; border-radius:50%; display:grid; place-items:center; background:#120c08; border:3px solid #c9a24c; font:700 clamp(22px,4vw,40px)/1 var(--serif); color:#f1d88e}
.bets{display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:8px}
.bets button{padding:11px 6px; border:1px solid rgba(241,216,142,.5); background:rgba(0,0,0,.25); color:var(--cream); font:700 16px/1 var(--serif); cursor:pointer}
.bets button.r{background:#8a1c24} .bets button.k{background:#151515} .bets button.z{background:#1f6a40}
.bets button[aria-pressed="true"]{outline:3px solid #f1d88e; outline-offset:1px}
.bets .num{grid-column:span 2; display:flex; align-items:center; justify-content:space-between; gap:6px; padding:4px 10px; border:1px solid rgba(241,216,142,.55); background:rgba(7,20,15,.72); color:var(--cream); font:700 15px/1 var(--serif)}
.bets .num.is-on{outline:3px solid #f1d88e; outline-offset:1px; background:rgba(201,162,76,.18)}
.bets .num .num-lbl{white-space:nowrap}
.bets .num .num-ctl{display:inline-flex; align-items:center; gap:4px}
.bets .num .num-step{width:28px; height:32px; padding:0; display:grid; place-items:center; border:1px solid rgba(201,162,76,.62); background:#14241e; color:#f6e29c; font:700 17px/1 var(--mono); cursor:pointer; border-radius:2px}
.bets .num .num-step:hover{background:#213a31; border-color:#f1d88e}
.bets .num input{width:56px; height:32px; padding:0 4px; background:#0b1512; color:#f6e29c; border:1px solid #c9a24c; border-radius:2px; font:700 17px/1 var(--mono); text-align:center; outline:none}
.bets .num input::placeholder{color:rgba(217,201,160,.48); font-weight:400; font-size:12.5px}
.bets .num input:focus{border-color:#fff2c6; box-shadow:0 0 0 2px rgba(241,216,142,.28)}
.chipsel{display:flex; gap:12px; flex-wrap:wrap; margin:14px 0 6px; align-items:center}
.chipsel button{width:54px; height:54px; border-radius:50%; border:4px dashed #f5e7c6; font:700 14px var(--mono); cursor:pointer; box-shadow:0 5px 12px rgba(0,0,0,.55), inset 0 0 0 3px rgba(0,0,0,.24); transition:transform .16s ease, box-shadow .16s ease}
.chipsel button:hover{transform:translateY(-2px)}
.chipsel button[data-st="10"]{background:#f2e6c9; border-color:#8a1c24; color:#1c140d; box-shadow:0 5px 12px rgba(0,0,0,.55), inset 0 0 0 3px rgba(138,28,36,.22)}
.chipsel button[data-st="50"]{background:#a62022; border-color:#f5e7c6; color:#fff5de}
.chipsel button[data-st="100"]{background:#1c4382; border-color:#f5e7c6; color:#fff5de}
.chipsel button[data-st="500"]{background:#17151a; border-color:#f1d88e; color:#f6e29c}
.chipsel button[aria-pressed="true"]{outline:3px solid #f6e29c; outline-offset:3px; transform:translateY(-3px) scale(1.04); box-shadow:0 8px 18px rgba(0,0,0,.68), 0 0 12px rgba(241,216,142,.32)}
.bal{display:grid; grid-template-columns:1fr 1fr; gap:8px; font:12px/1.2 var(--mono); color:#c9bda0; text-transform:uppercase; letter-spacing:.07em}
.bal span{display:flex; align-items:baseline; justify-content:space-between; gap:8px; padding:8px 12px; border:1px solid rgba(201,162,76,.36); border-radius:4px; background:rgba(7,20,15,.62)}
.bal b{font:700 22px/1 var(--serif); color:var(--brass-hi); letter-spacing:0}
.rlog{display:flex; gap:6px; flex-wrap:wrap; margin-top:12px} .rlog span{min-width:30px; padding:4px 6px; text-align:center; font:700 14px var(--mono); border-radius:3px; background:#151515} .rlog span.r{background:#8a1c24} .rlog span.z{background:#1f6a40}
.meme{margin-top:12px; font:400 clamp(22px,3vw,34px)/1.1 var(--deco); letter-spacing:.04em; color:var(--brass-hi); min-height:1.2em}
.meme.l{color:#ff8a7a}
.fake{margin:14px 0 0; font:italic 15px var(--serif); color:#b9b08a}
@media (max-width:860px){ .rwrap{grid-template-columns:1fr} .wheelbox{max-width:360px; margin:0 auto} }
@media (hover:none){
  button.crd:hover:not([disabled]), .chipsel button:hover{transform:none}
}
@media (max-width:760px){
  .gtabs{display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; width:100%}
  .gtabs button{min-width:0; min-height:42px; padding:8px 4px; font-size:15.5px; line-height:1.1; white-space:normal; text-align:center}
  .gtable{border-width:7px; border-radius:12px; padding:12px 10px 16px}
  .osay{gap:10px; min-height:50px; margin-bottom:16px}
  .osay img{width:44px; height:44px}
  .osay p{font-size:18px; padding:7px 11px 8px}
  .chess-osay-top{display:block}
  .cside .osay{display:none}
  .durak-bar{flex-direction:column; align-items:stretch; gap:8px}
  .durak-acts{display:grid; grid-template-columns:repeat(auto-fit, minmax(120px, 1fr)); gap:8px}
  .durak-acts .gbtn,.durak-bar > .gbtn{width:100%; min-height:44px; text-align:center}
  .gbtns{display:grid; grid-template-columns:1fr 1fr; gap:8px}
  .gbtns .gbtn{width:100%; min-width:0; min-height:44px; padding:9px 8px; line-height:1.15; white-space:normal; text-align:center}
  .gbtns [data-a="redep"]{grid-column:1 / -1}
  .cside .lvl-seg .gbtn{min-height:42px; font-size:14.5px}
  .board{border-width:6px; width:100%; max-width:380px; margin:0 auto}
  .sq .co{font-size:8.5px}
  .wheelbox{max-width:248px; margin:16px auto 0}
  .bets{grid-template-columns:repeat(2, minmax(0,1fr)); gap:8px}
  .bets button{min-height:44px; font-size:16px; white-space:normal; line-height:1.12}
  .bets button.z{grid-column:1 / -1; min-height:40px}
  .bets .num{grid-column:1 / -1; min-height:48px; padding:6px 10px}
  .bets .num .num-step{width:44px; height:44px; font-size:18px}
  .bets .num input{width:64px; height:44px; font-size:16px}
  .chipsel{justify-content:center; gap:10px}
  .chipsel button{width:48px; height:48px; font-size:13px}
}
`;
const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

/* ---------- общий каркас ---------- */
const wrap = $('#gwrap'); if (!wrap) return;
$('#hGames').textContent = T.h; $('#subGames').textContent = T.sub;
const TABS = ['durak', 'shahmaty', 'ruletka'];
$('#gtabs').innerHTML = TABS.map(k => `<button type="button" role="tab" data-g="${k}">${T.tabs[k]}</button>`).join('');
$('#gtabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) location.hash = '#/igry/' + b.dataset.g; });
const panes = {}; TABS.forEach(k => { const d = document.createElement('div'); d.hidden = true; d.className = 'gpane'; wrap.appendChild(d); panes[k] = d; });
const say = (el, text) => { el.querySelectorAll('.osay p').forEach(p => { p.textContent = text; }); };
const osay = text => `<div class="osay"><img src="assets/npc/barinov.webp" alt="${T.oleg}"><p>${esc(text)}</p></div>`;
const banner = (el, text, good) => { el.querySelector('.banner')?.remove(); const b = document.createElement('div'); b.className = 'banner' + (good ? ' good' : ''); b.textContent = text; el.appendChild(b); };
const inited = {};
function show(k){
  if (k === 'karty' || k === 'cards') k = 'durak';
  if (!TABS.includes(k)) k = 'durak';
  document.querySelectorAll('#gtabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.g === k));
  TABS.forEach(x => panes[x].hidden = x !== k);
  if (!inited[k]){ inited[k] = true; ({durak:Durak, shahmaty:Chess, ruletka:Roulette})[k](panes[k]); }
}
window.OlegGames = {show};

/* ================= ДУРАК (подкидной, 36 карт, вдвоём) ================= */
function Durak(root){
  const SUITS = ['♠', '♣', '♥', '♦'], RN = {11:LANG === 'en' ? 'J' : 'В', 12:LANG === 'en' ? 'Q' : 'Д', 13:LANG === 'en' ? 'K' : 'К', 14:LANG === 'en' ? 'A' : 'Т'};
  const rn = r => RN[r] || String(r);
  const D = T.d;
  root.innerHTML = `<div class="gtable">${osay(pick(D.start))}
    <div class="dzone"><div class="deckbox"><span class="stack"></span><span class="trumpc"></span><small></small></div><div class="ohand"></div></div>
    <div class="tablez"></div><div class="yhand"></div>
    <p class="gstatus"></p>
    <div class="durak-bar"><div class="durak-acts"><button class="gbtn hot" data-a="bito" hidden>${D.bito}</button><button class="gbtn hot" data-a="take" hidden>${D.take}</button><button class="gbtn hot" data-a="let" hidden>${D.letTake}</button></div><button class="gbtn sub" data-a="new">↻ ${D.newGame}</button></div></div>`;
  const G = root.querySelector('.gtable');
  let deck, trump, trumpCard, you, ol, table, att, olTaking, youTaking, limit, over, busy;
  const beats = (a, d) => (d.s === a.s && d.r > a.r) || (d.s === trump && a.s !== trump);
  const val = c => c.r + (c.s === trump ? 20 : 0);
  const sortH = h => h.sort((a, b) => (a.s === trump) - (b.s === trump) || SUITS.indexOf(a.s) - SUITS.indexOf(b.s) || a.r - b.r);
  const cardHTML = (c, tag = 'span', extra = '') => { const red = c.s === '♥' || c.s === '♦'; return `<${tag} class="crd${red ? ' red' : ''}" ${extra}><span class="tl">${rn(c.r)}<br>${c.s}</span><span class="mid">${c.s}</span><span class="br">${rn(c.r)}<br>${c.s}</span></${tag}>`; };
  const ranksOnTable = () => new Set(table.flatMap(p => [p.a.r].concat(p.d ? [p.d.r] : [])));
  const open = () => table.filter(p => !p.d).length;
  function draw(){ for (const h of att === 'you' ? [you, ol] : [ol, you]) while (h.length < 6 && deck.length) h.push(deck.pop()); sortH(you); }
  function newGame(){
    deck = []; SUITS.forEach(s => { for (let r = 6; r <= 14; r++) deck.push({s, r}); });
    for (let i = deck.length - 1; i > 0; i--){ const j = (Math.random() * (i + 1)) | 0; [deck[i], deck[j]] = [deck[j], deck[i]]; }
    trumpCard = deck[0]; trump = trumpCard.s; you = deck.splice(-6); ol = deck.splice(-6); table = []; over = false; busy = false; olTaking = youTaking = false;
    const lowT = h => Math.min(...h.filter(c => c.s === trump).map(c => c.r).concat(99));
    att = lowT(ol) < lowT(you) ? 'ol' : 'you'; limit = 6; sortH(you);
    G.querySelector('.banner')?.remove(); say(G, pick(D.start)); render();
    if (att === 'ol') setTimeout(olAttack, 900);
  }
  function canPlay(c){
    if (over || busy) return false;
    if (att === 'you'){ if (youTaking) return false; if (table.length >= limit) return false;
      if (olTaking ? table.length >= limit : open() >= ol.length) return false;
      return !table.length || ranksOnTable().has(c.r); }
    if (youTaking) return false;
    const p = table.find(x => !x.d); return !!p && beats(p.a, c);
  }
  function render(){
    G.querySelector('.stack').innerHTML = deck.length > 1 ? '<span class="crd back"></span>' : '';
    G.querySelector('.trumpc').innerHTML = deck.length ? cardHTML(trumpCard) : `<span class="crd" style="opacity:.5"><span class="mid">${trump}</span></span>`;
    G.querySelector('.deckbox small').textContent = `${D.deck}: ${deck.length} · ${D.trump}: ${trump}`;
    G.querySelector('.ohand').innerHTML = ol.map(() => '<span class="crd back"></span>').join('');
    G.querySelector('.tablez').innerHTML = table.map(p => `<div class="pair">${cardHTML(p.a)}${p.d ? cardHTML(p.d) : ''}</div>`).join('');
    G.querySelector('.yhand').innerHTML = you.map((c, i) => { const ok = canPlay(c); return cardHTML(c, 'button', `type="button" data-i="${i}" ${ok ? '' : 'disabled'}`).replace('class="crd', `class="crd${ok ? ' ok' : ''}`); }).join('');
    const b = k => G.querySelector(`[data-a="${k}"]`);
    b('bito').hidden = !(att === 'you' && !olTaking && table.length && !open() && !over && !busy);
    b('take').hidden = !(att === 'ol' && open() && !youTaking && !over && !busy);
    b('let').hidden = !(att === 'you' && olTaking && !over && !busy);
    const s = G.querySelector('.gstatus');
    s.textContent = over ? '' : busy ? D.olThinks : att === 'you' ? (olTaking ? D.olTaking : table.length ? (open() ? D.olThinks : D.yourAdd) : D.yourAttack) : (open() ? D.yourDefend : D.olThinks);
  }
  function endRound(defenderTook){
    const defender = att === 'you' ? ol : you;
    if (defenderTook) table.forEach(p => { defender.push(p.a); if (p.d) defender.push(p.d); });
    table = []; olTaking = youTaking = false; draw();
    if (!defenderTook) att = att === 'you' ? 'ol' : 'you';
    limit = 6; if (checkOver()) return; render();
    if (att === 'ol') setTimeout(olAttack, 800);
  }
  function checkOver(){
    if (deck.length) return false;
    if (!you.length || !ol.length){ over = true; render();
      if (!you.length && !ol.length){ banner(G, D.draw, true); say(G, D.drawSay); }
      else if (!you.length){ banner(G, D.youWin, true); say(G, D.youWinSay); if (window.olegOnce) window.olegOnce('beat_oleg'); }
      else { banner(G, D.olWin); say(G, D.olWinSay); }
      return true; }
    return false;
  }
  // Олег отбивается
  function olDefend(){
    busy = true; render();
    setTimeout(() => { busy = false;
      if (!olTaking){
        for (const p of table.filter(x => !x.d)){
          const opts = ol.filter(c => beats(p.a, c)).sort((a, b) => val(a) - val(b));
          const late = deck.length < 4;
          if (!opts.length || (!late && opts[0].s === trump && opts[0].r >= 12 && p.a.s !== trump && p.a.r < 10)){ olTaking = true; say(G, pick(D.olTake)); break; }
          p.d = opts[0]; ol.splice(ol.indexOf(opts[0]), 1);
        }
        if (!olTaking && !open()) say(G, pick(D.olBeat));
      }
      if (!ol.length && !olTaking){ endRound(false); return; }
      render(); }, 700);
  }
  // Олег ходит
  function olAttack(){
    if (over) return; busy = true; render();
    setTimeout(() => { busy = false;
      const c = [...ol].sort((a, b) => val(a) - val(b))[0]; ol.splice(ol.indexOf(c), 1); table.push({a:c, d:null}); say(G, pick(D.olAttack)); render(); }, 700);
  }
  // Олег подкидывает
  function olAddMore(){
    const ranks = ranksOnTable(); let added = 0;
    const room = () => table.length < limit && (youTaking ? table.length < limit : open() < you.length);
    for (const c of [...ol].sort((a, b) => val(a) - val(b))){
      if (!room()) break;
      if (!ranks.has(c.r)) continue;
      if (c.s === trump && deck.length > 2) continue;
      if (c.r >= 13 && deck.length > 6) continue;
      ol.splice(ol.indexOf(c), 1); table.push({a:c, d:null}); added++;
    }
    return added;
  }
  G.addEventListener('click', e => {
    const a = e.target.closest('[data-a]');
    if (a){ const k = a.dataset.a;
      if (k === 'new') return newGame();
      if (k === 'bito') return endRound(false);
      if (k === 'let') return endRound(true);
      if (k === 'take'){ youTaking = true; say(G, pick(D.youTake)); busy = true; render();
        setTimeout(() => { busy = false; if (olAddMore()) say(G, pick(D.olAdd)); render(); setTimeout(() => endRound(true), 900); }, 600); return; }
    }
    const b = e.target.closest('button.crd'); if (!b || b.disabled) return;
    const c = you[+b.dataset.i]; if (!canPlay(c)) return;
    you.splice(+b.dataset.i, 1);
    if (att === 'you'){ table.push({a:c, d:null}); render(); if (olTaking){ render(); return; } olDefend(); return; }
    const p = table.find(x => !x.d); p.d = c; render();
    if (!open()){
      busy = true; render();
      setTimeout(() => { busy = false;
        const added = you.length ? olAddMore() : 0;
        if (added){ say(G, pick(D.olAdd)); render(); }
        else { say(G, pick(D.olBeat).replace(/^.*$/, LANG === 'en' ? 'Fine, beaten.' : 'Ладно, бито.')); endRound(false); }
      }, 700);
    }
  });
  newGame();
}

/* ================= ШАХМАТЫ ================= */
function Chess(root){
  const C = T.c;
  const PIECE_SHAPES = {
    P:'<circle cx="24" cy="14" r="5.5"/><path d="M18.5 22c0-2.5 2.2-4 5.5-4s5.5 1.5 5.5 4c0 2-1.2 3.2-2.6 3.7l2.6 9.3c2.5.6 4.5 2.2 4.5 4.2v2.3H14v-2.3c0-2 2-3.6 4.5-4.2l2.6-9.3c-1.4-.5-2.6-1.7-2.6-3.7z"/><rect x="13" y="40.5" width="22" height="3.2" rx="1.4"/>',
    R:'<path d="M13 8.5h5v4.5h3.5V8.5h5v4.5H30V8.5h5v9l-3.2 3.2V34l3.5 3.8v3.2H12.7v-3.2l3.5-3.8V20.7L13 17.5z"/><rect x="11.5" y="40.2" width="25" height="3.5" rx="1.4"/>',
    N:'<path d="M16 40.5v-3.4l2.2-2.8c1-4.8-1-9.6-4.5-11.2 0-1.5 1.4-4 3.4-5.4-1.3-2.6-1.2-4.8-.6-6.5 2 .6 3.8 1.8 5 3.2 2.2-.6 5-.4 7.5.8 4.4 2 6.8 6.8 6.8 12.2 0 4-1.5 6.8-3.6 8.3v1.6l2.4 2.2v1H16z"/><circle cx="24" cy="18" r="1.4" class="pc-eye"/><path d="M14.5 21.8c3.2-.6 6.2.4 8.2 2.4" fill="none" class="pc-det" stroke-width="1.3"/><rect x="11.5" y="40.2" width="25" height="3.5" rx="1.4"/>',
    B:'<circle cx="24" cy="7.5" r="2.6"/><path d="M24 10.5c5.8 3.6 8 9 5.5 14.5-.8 1.8-2 3-3.2 3.8l2.7 7c2.8.8 4.5 2.4 4.5 4.2v1H14.5v-1c0-1.8 1.7-3.4 4.5-4.2l2.7-7c-1.2-.8-2.4-2-3.2-3.8-2.5-5.5-.3-10.9 5.5-14.5z"/><path d="M21 19l6-5M19 25.5h10" fill="none" class="pc-det" stroke-width="1.6" stroke-linecap="round"/><rect x="12" y="40.2" width="24" height="3.5" rx="1.4"/>',
    Q:'<circle cx="9.5" cy="16" r="2.4"/><circle cx="16.8" cy="10.5" r="2.4"/><circle cx="24" cy="8.5" r="2.7"/><circle cx="31.2" cy="10.5" r="2.4"/><circle cx="38.5" cy="16" r="2.4"/><path d="M10.5 18.2l5 13h17l5-13-6.8 6-6.7-13-6.7 13z"/><path d="M14.5 31.2h19l-1 4.8c2.2.8 3.6 2.2 3.6 4v.6H11.9V40c0-1.8 1.4-3.2 3.6-4z"/><path d="M14 35h20" fill="none" class="pc-det" stroke-width="1.5"/><rect x="11" y="40.2" width="26" height="3.5" rx="1.4"/>',
    K:'<path d="M22.4 4.5h3.2v3.6H29v3h-3.4V15h-3.2v-3.9H19v-3h3.4z"/><path d="M17 17.5c-4.5 1.2-6.5 6-4.2 10.2 1.2 2.2 2.8 3.6 4.2 4.3l-1.5 5c-2.2.6-3.6 2-3.6 3.5h24.2c0-1.5-1.4-2.9-3.6-3.5l-1.5-5c1.4-.7 3-2.1 4.2-4.3 2.3-4.2.3-9-4.2-10.2-2.6-.7-5-.1-7 1.4-2-1.5-4.4-2.1-7-1.4z"/><path d="M16 32.2h16M24 19v13" fill="none" class="pc-det" stroke-width="1.5"/><rect x="11" y="40.2" width="26" height="3.5" rx="1.4"/>'
  };
  const pieceSVG = p => {
    const isW = p[0] === 'w', t = p[1];
    const fill = isW ? '#faf3e2' : '#1b1817';
    const stroke = isW ? '#24170d' : '#dfc792';
    const sw = isW ? '2.1' : '1.4';
    const det = isW ? '#3a2614' : '#e6d0a0';
    const body = PIECE_SHAPES[t]
      .replace(/class="pc-det"/g, `stroke="${det}"`)
      .replace(/class="pc-eye"/g, `fill="${det}" stroke="none"`);
    return `<svg class="pc-svg ${p[0]}" width="48" height="48" viewBox="0 0 48 48" aria-hidden="true"><g fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  };
  const VAL = {P:100, N:320, B:330, R:500, Q:900, K:0};
  const PST = {
    P:[0,0,0,0,0,0,0,0, 50,50,50,50,50,50,50,50, 10,10,20,30,30,20,10,10, 5,5,10,25,25,10,5,5, 0,0,0,20,20,0,0,0, 5,-5,-10,0,0,-10,-5,5, 5,10,10,-20,-20,10,10,5, 0,0,0,0,0,0,0,0],
    N:[-50,-40,-30,-30,-30,-30,-40,-50, -40,-20,0,0,0,0,-20,-40, -30,0,10,15,15,10,0,-30, -30,5,15,20,20,15,5,-30, -30,0,15,20,20,15,0,-30, -30,5,10,15,15,10,5,-30, -40,-20,0,5,5,0,-20,-40, -50,-40,-30,-30,-30,-30,-40,-50],
    B:[-20,-10,-10,-10,-10,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,10,10,5,0,-10, -10,5,5,10,10,5,5,-10, -10,0,10,10,10,10,0,-10, -10,10,10,10,10,10,10,-10, -10,5,0,0,0,0,5,-10, -20,-10,-10,-10,-10,-10,-10,-20],
    R:[0,0,0,0,0,0,0,0, 5,10,10,10,10,10,10,5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, 0,0,0,5,5,0,0,0],
    Q:[-20,-10,-10,-5,-5,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,5,5,5,0,-10, -5,0,5,5,5,5,0,-5, 0,0,5,5,5,5,0,-5, -10,5,5,5,5,5,0,-10, -10,0,5,0,0,0,0,-10, -20,-10,-10,-5,-5,-10,-10,-20],
    K:[-30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -20,-30,-30,-40,-40,-30,-30,-20, -10,-20,-20,-20,-20,-20,-20,-10, 20,20,0,0,0,0,20,20, 20,30,10,0,0,10,30,20]
  };
  // доска: массив 64, индекс = ряд*8 + колонка, ряд 0 — восьмая горизонталь (сверху)
  let B, turn, cast, ep, sel = null, last = null, over = false, depth = 2, hist = [], capsW = [], capsB = [];
  const init = () => { const back = ['R','N','B','Q','K','B','N','R']; B = Array(64).fill(null);
    for (let c = 0; c < 8; c++){ B[c] = 'b' + back[c]; B[8 + c] = 'bP'; B[48 + c] = 'wP'; B[56 + c] = 'w' + back[c]; }
    turn = 'w'; cast = {wK:true, wQ:true, bK:true, bQ:true}; ep = -1; sel = null; last = null; over = false; hist = []; capsW = []; capsB = []; };
  const on = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;
  function pseudo(side){
    const mv = [], opp = side === 'w' ? 'b' : 'w';
    for (let i = 0; i < 64; i++){ const p = B[i]; if (!p || p[0] !== side) continue; const t = p[1], r = i >> 3, c = i & 7;
      const add = (to, extra) => mv.push(Object.assign({from:i, to, p}, extra || {}));
      if (t === 'P'){ const d = side === 'w' ? -1 : 1, start = side === 'w' ? 6 : 1, last = side === 'w' ? 0 : 7;
        const f = (r + d) * 8 + c;
        if (on(r + d, c) && !B[f]){ add(f, (r + d) === last ? {promo:'Q'} : null); if (r === start && !B[(r + 2 * d) * 8 + c]) add((r + 2 * d) * 8 + c, {dbl:true}); }
        for (const dc of [-1, 1]){ if (!on(r + d, c + dc)) continue; const x = (r + d) * 8 + c + dc;
          if (B[x] && B[x][0] === opp) add(x, (r + d) === last ? {promo:'Q'} : null);
          if (x === ep) add(x, {ep:true}); }
      } else if (t === 'N' || t === 'K'){
        const ds = t === 'N' ? [[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]] : [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
        for (const [dr, dc] of ds){ if (!on(r + dr, c + dc)) continue; const x = (r + dr) * 8 + c + dc; if (!B[x] || B[x][0] === opp) add(x); }
        if (t === 'K'){ const row = side === 'w' ? 7 : 0;
          if (r === row && c === 4){
            if (cast[side + 'K'] && !B[row * 8 + 5] && !B[row * 8 + 6] && B[row * 8 + 7] === side + 'R') add(row * 8 + 6, {castle:'K'});
            if (cast[side + 'Q'] && !B[row * 8 + 3] && !B[row * 8 + 2] && !B[row * 8 + 1] && B[row * 8] === side + 'R') add(row * 8 + 2, {castle:'Q'}); } }
      } else {
        const ds = t === 'B' ? [[1,1],[1,-1],[-1,1],[-1,-1]] : t === 'R' ? [[1,0],[-1,0],[0,1],[0,-1]] : [[1,1],[1,-1],[-1,1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]];
        for (const [dr, dc] of ds){ let rr = r + dr, cc = c + dc; while (on(rr, cc)){ const x = rr * 8 + cc; if (B[x]){ if (B[x][0] === opp) add(x); break; } add(x); rr += dr; cc += dc; } }
      }
    }
    return mv;
  }
  function attacked(sq, by){
    const r = sq >> 3, c = sq & 7, P = by + 'P', N = by + 'N', K = by + 'K', BQ = [by + 'B', by + 'Q'], RQ = [by + 'R', by + 'Q'];
    const pd = by === 'w' ? 1 : -1; for (const dc of [-1, 1]) if (on(r + pd, c + dc) && B[(r + pd) * 8 + c + dc] === P) return true;
    for (const [dr, dc] of [[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]]) if (on(r + dr, c + dc) && B[(r + dr) * 8 + c + dc] === N) return true;
    for (const [dr, dc] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]) if (on(r + dr, c + dc) && B[(r + dr) * 8 + c + dc] === K) return true;
    for (const [dr, dc, set] of [[1,1,BQ],[1,-1,BQ],[-1,1,BQ],[-1,-1,BQ],[1,0,RQ],[-1,0,RQ],[0,1,RQ],[0,-1,RQ]]){
      let rr = r + dr, cc = c + dc; while (on(rr, cc)){ const x = B[rr * 8 + cc]; if (x){ if (set.includes(x)) return true; break; } rr += dr; cc += dc; } }
    return false;
  }
  const kingSq = side => B.indexOf(side + 'K');
  const inCheck = side => attacked(kingSq(side), side === 'w' ? 'b' : 'w');
  function make(m){
    const u = {m, cap:B[m.to], cast:{...cast}, ep, epCap:null};
    if (m.ep){ const cs = m.to + (m.p[0] === 'w' ? 8 : -8); u.epCap = [cs, B[cs]]; B[cs] = null; }
    B[m.to] = m.promo ? m.p[0] + m.promo : m.p; B[m.from] = null;
    if (m.castle){ const row = m.p[0] === 'w' ? 56 : 0; if (m.castle === 'K'){ B[row + 5] = B[row + 7]; B[row + 7] = null; } else { B[row + 3] = B[row]; B[row] = null; } }
    if (m.p[1] === 'K'){ cast[m.p[0] + 'K'] = cast[m.p[0] + 'Q'] = false; }
    [[63,'wK'],[56,'wQ'],[7,'bK'],[0,'bQ']].forEach(([s, k]) => { if (m.from === s || m.to === s) cast[k] = false; });
    ep = m.dbl ? (m.from + m.to) / 2 : -1; turn = turn === 'w' ? 'b' : 'w';
    return u;
  }
  function unmake(u){
    const m = u.m; B[m.from] = m.p; B[m.to] = u.cap;
    if (u.epCap) B[u.epCap[0]] = u.epCap[1];
    if (m.castle){ const row = m.p[0] === 'w' ? 56 : 0; if (m.castle === 'K'){ B[row + 7] = B[row + 5]; B[row + 5] = null; } else { B[row] = B[row + 3]; B[row + 3] = null; } }
    cast = u.cast; ep = u.ep; turn = turn === 'w' ? 'b' : 'w';
  }
  function legal(side){
    const out = [];
    for (const m of pseudo(side)){
      if (m.castle){ const opp = side === 'w' ? 'b' : 'w', mid = m.castle === 'K' ? m.from + 1 : m.from - 1; if (inCheck(side) || attacked(mid, opp)) continue; }
      const u = make(m); if (!inCheck(side)) out.push(m); unmake(u);
    }
    return out;
  }
  function evalB(){ let s = 0; for (let i = 0; i < 64; i++){ const p = B[i]; if (!p) continue; const t = p[1], idx = p[0] === 'w' ? i : (7 - (i >> 3)) * 8 + (i & 7); const v = VAL[t] + PST[t][idx]; s += p[0] === 'w' ? v : -v; } return s; }
  const order = ms => ms.sort((a, b) => ((B[b.to] ? VAL[B[b.to][1]] * 10 - VAL[b.p[1]] : 0) + (b.promo ? 800 : 0)) - ((B[a.to] ? VAL[B[a.to][1]] * 10 - VAL[a.p[1]] : 0) + (a.promo ? 800 : 0)));
  function search(d, alpha, beta, side){
    const ms = legal(side);
    if (!ms.length) return inCheck(side) ? -100000 - d : 0;
    if (d === 0) return quiesce(alpha, beta, side, 3);
    order(ms);
    for (const m of ms){ const u = make(m); const sc = -search(d - 1, -beta, -alpha, side === 'w' ? 'b' : 'w'); unmake(u); if (sc >= beta) return beta; if (sc > alpha) alpha = sc; }
    return alpha;
  }
  function quiesce(alpha, beta, side, q){
    const stand = (side === 'w' ? 1 : -1) * evalB(); if (stand >= beta || q === 0) return stand; if (stand > alpha) alpha = stand;
    const caps = order(pseudo(side).filter(m => B[m.to] || m.promo));
    for (const m of caps){ const u = make(m); if (inCheck(side)){ unmake(u); continue; } const sc = -quiesce(-beta, -alpha, side === 'w' ? 'b' : 'w', q - 1); unmake(u); if (sc >= beta) return beta; if (sc > alpha) alpha = sc; }
    return alpha;
  }
  function best(side){
    const ms = order(legal(side)); let bestM = ms[0], bestS = -Infinity;
    for (const m of ms){ const u = make(m); const sc = -search(depth - 1, -Infinity, -bestS, side === 'w' ? 'b' : 'w') + Math.random() * 12; unmake(u); if (sc > bestS){ bestS = sc; bestM = m; } }
    return bestM;
  }
  const startLine = pick(C.start);
  const lvlLbl = LANG === 'en' ? 'Oleg at the board' : 'Олег за доской';
  root.innerHTML = `<div class="gtable"><div class="chess-osay-top">${osay(startLine)}</div><div class="chesswrap"><div class="board" role="grid"></div>
    <div class="cside">${osay(startLine)}<p class="gstatus"></p><div class="caps"></div>
      <div class="chess-ctrl">
        <div class="gbtns"><button class="gbtn" data-a="new">${C.newGame}</button><button class="gbtn" data-a="undo">${C.undo}</button></div>
        <div class="lvl" role="group" aria-label="${lvlLbl}"><span class="lvl-lbl">${lvlLbl}</span><div class="lvl-seg"><button class="gbtn" type="button" data-lv="1">${C.sober}</button><button class="gbtn" type="button" data-lv="2">${C.tipsy}</button></div></div>
      </div></div></div></div>`;
  const G = root.querySelector('.gtable'), board = G.querySelector('.board');
  board.innerHTML = Array.from({length: 64}, (_, i) => {
    const r = i >> 3, c = i & 7;
    return `<button type="button" class="sq${(r + c) % 2 ? ' dk' : ''}" data-i="${i}" data-p=""><span class="sq-pc"></span>${c === 0 ? `<span class="co">${8 - r}</span>` : ''}</button>`;
  }).join('');
  const sqBtns = [...board.querySelectorAll('.sq')];
  board.addEventListener('dblclick', e => e.preventDefault());
  const setLv = lv => { depth = lv === 1 ? 3 : 1; G.querySelectorAll('[data-lv]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.lv === lv))); };
  function draw(){
    const targets = sel !== null ? legal('w').filter(m => m.from === sel) : [];
    const chk = inCheck(turn) ? kingSq(turn) : -1;
    for (let i = 0; i < 64; i++){
      const p = B[i], r = i >> 3, c = i & 7, t = targets.find(m => m.to === i), btn = sqBtns[i];
      const cls = ['sq', (r + c) % 2 ? 'dk' : '', sel === i ? 'sel' : '', last && (last.from === i || last.to === i) ? 'last' : '', chk === i ? 'chk' : '', t ? (p || t.ep ? 'take' : 'mv') : ''].filter(Boolean).join(' ');
      if (btn.className !== cls) btn.className = cls;
      btn.setAttribute('aria-label', `${'abcdefgh'[c]}${8 - r}${p ? ' ' + p : ''}`);
      const pv = p || '';
      if (btn.dataset.p !== pv){
        btn.dataset.p = pv;
        const slot = btn.querySelector('.sq-pc');
        if (slot) slot.innerHTML = p ? pieceSVG(p) : '';
      }
    }
    const capRows = [];
    if (capsW.length) capRows.push(`<span class="caps-row">${capsW.map(p => pieceSVG(p)).join('')}</span>`);
    if (capsB.length) capRows.push(`<span class="caps-row">${capsB.map(p => pieceSVG(p)).join('')}</span>`);
    G.querySelector('.caps').innerHTML = capRows.join('');
    const undoBtn = G.querySelector('[data-a="undo"]');
    if (undoBtn) undoBtn.disabled = over || turn !== 'w' || hist.length < 2;
    G.querySelector('.gstatus').textContent = over ? '' : turn === 'w' ? C.yourMove : C.olThinks;
  }
  function finish(){
    const ms = legal(turn); if (ms.length) return false; over = true; draw();
    if (inCheck(turn)){ if (turn === 'b'){ banner(G, C.youWin, true); say(G, C.youWinSay); if (window.olegOnce) window.olegOnce('beat_oleg'); } else { banner(G, C.olWin); say(G, C.olWinSay); } }
    else { banner(G, C.draw, true); say(G, C.drawSay); }
    return true;
  }
  function doMove(m){ const cap = B[m.to] || (m.ep ? (m.p[0] === 'w' ? 'bP' : 'wP') : null); hist.push(make(m)); last = m; if (cap) (m.p[0] === 'w' ? capsW : capsB).push(cap); return cap; }
  function olMove(){
    if (over) return; draw();
    setTimeout(() => { const m = best('b'); if (!m) return finish(); const cap = doMove(m); sel = null;
      if (inCheck('w')) say(G, pick(C.check)); else if (cap) say(G, pick(C.take));
      if (!finish()) draw(); }, 60);
  }
  board.addEventListener('click', e => {
    const sq = e.target.closest('.sq'); if (!sq || over || turn !== 'w') return; const i = +sq.dataset.i;
    if (sel !== null){ const m = legal('w').find(x => x.from === sel && x.to === i);
      if (m){ const cap = doMove(m); sel = null;
        if (cap === 'bQ') say(G, pick(C.lostQueen)); else if (inCheck('b')) say(G, pick(C.inCheck));
        if (!finish()){ draw(); setTimeout(olMove, 250); } return; } }
    sel = B[i] && B[i][0] === 'w' ? i : null; draw();
  });
  G.addEventListener('click', e => { const a = e.target.closest('[data-a]'), lv = e.target.closest('[data-lv]');
    if (lv){ setLv(+lv.dataset.lv); return; }
    if (!a) return;
    if (a.dataset.a === 'new'){ init(); G.querySelector('.banner')?.remove(); say(G, pick(C.start)); draw(); }
    if (a.dataset.a === 'undo' && !over && turn === 'w' && hist.length >= 2){ for (let k = 0; k < 2; k++){ const u = hist.pop(); unmake(u); const cap = u.cap || (u.epCap && u.epCap[1]); if (cap) (u.m.p[0] === 'w' ? capsW : capsB).pop(); } last = hist.length ? hist[hist.length - 1].m : null; sel = null; draw(); }
  });
  init(); setLv(1); draw();
}

/* ================= РУЛЕТКА ================= */
function Roulette(root){
  const R = T.r;
  const ORDER = [0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26];
  const REDS = new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);
  const store = {get(){ try { return +localStorage.getItem('oleg-chips'); } catch (e) { return 0; } }, set(v){ try { localStorage.setItem('oleg-chips', v); } catch (e) {} }};
  let bal = store.get() || 1000, stake = 50, betOn = null, spinning = false, rot = 0; const log = [];
  const seg = 360 / 37;
  let svg = '<svg viewBox="-110 -110 220 220" aria-hidden="true"><circle r="108" fill="#2a170c"/><circle r="104" fill="#c9a24c"/><g id="wheelRot">';
  ORDER.forEach((n, k) => { const a0 = (k * seg - seg / 2 - 90) * Math.PI / 180, a1 = ((k + 1) * seg - seg / 2 - 90) * Math.PI / 180, r = 100;
    const col = n === 0 ? '#1f6a40' : REDS.has(n) ? '#9a1f26' : '#151515';
    svg += `<path d="M0 0L${(r * Math.cos(a0)).toFixed(2)} ${(r * Math.sin(a0)).toFixed(2)}A${r} ${r} 0 0 1 ${(r * Math.cos(a1)).toFixed(2)} ${(r * Math.sin(a1)).toFixed(2)}Z" fill="${col}" stroke="#c9a24c" stroke-width=".5"/>`;
    const am = (k * seg - 90) * Math.PI / 180; svg += `<text x="${(88 * Math.cos(am)).toFixed(2)}" y="${(88 * Math.sin(am)).toFixed(2)}" fill="#f4ead2" font-size="7" font-family="PT Serif,Georgia,serif" font-weight="700" text-anchor="middle" dominant-baseline="central" transform="rotate(${k * seg} ${(88 * Math.cos(am)).toFixed(2)} ${(88 * Math.sin(am)).toFixed(2)})">${n}</text>`; });
  svg += '<circle r="72" fill="#3a2214"/><circle r="70" fill="none" stroke="#c9a24c" stroke-width="1.5"/>';
  for (let k = 0; k < 8; k++){ const a = k * 45 * Math.PI / 180; svg += `<path d="M0 0L${(60 * Math.cos(a)).toFixed(1)} ${(60 * Math.sin(a)).toFixed(1)}" stroke="#c9a24c" stroke-width="3"/>`; }
  svg += '</g></svg>';
  const B2 = [['red', 'r'], ['black', 'k'], ['even', ''], ['odd', ''], ['low', ''], ['high', ''], ['zero', 'z']];
  root.innerHTML = `<div class="gtable">${osay(pick(R.say))}<div class="rwrap"><div class="wheelbox">${svg}<span class="ptr"></span><span class="rres">—</span></div>
    <div><div class="bal"><span>${R.balance}: <b id="rBal"></b></span><span>${R.bet}: <b id="rStake"></b></span></div>
      <div class="chipsel">${[10, 50, 100, 500].map(v => `<button type="button" data-st="${v}">${v}</button>`).join('')}</div>
      <div class="bets">${B2.map(([k, c]) => `<button type="button" class="${c}" data-b="${k}">${R[k]}</button>`).join('')}<div class="num" id="rNumBox" role="group" aria-label="${R.number} 0–36"><span class="num-lbl">${R.number}</span><span class="num-ctl"><button type="button" class="num-step" data-nstep="-1" aria-label="−">−</button><input type="text" inputmode="numeric" maxlength="3" placeholder="0–36" id="rNum" aria-label="${R.number} (0–36)"><button type="button" class="num-step" data-nstep="1" aria-label="+">+</button></span></div></div>
      <div class="gbtns"><button class="gbtn" data-a="spin">${R.spin}</button><button class="gbtn hot" data-a="all">${R.allIn}</button><button class="gbtn sub" data-a="redep" hidden>${R.redep}</button></div>
      <p class="gstatus"></p><div class="meme" aria-live="polite"></div><div class="rlog"></div><p class="fake">${R.fake}</p></div></div></div>`;
  const G = root.querySelector('.gtable');
  const upd = () => { G.querySelector('#rBal').textContent = bal; G.querySelector('#rStake').textContent = stake;
    G.querySelectorAll('[data-st]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.st === stake));
    G.querySelectorAll('[data-b]').forEach(b => b.setAttribute('aria-pressed', betOn === b.dataset.b));
    G.querySelector('#rNumBox')?.classList.toggle('is-on', !!(betOn && betOn.startsWith('n')));
    G.querySelector('[data-a="redep"]').hidden = bal >= 10; G.querySelector('.rlog').innerHTML = log.slice(-14).map(n => `<span class="${n === 0 ? 'z' : REDS.has(n) ? 'r' : ''}">${n}</span>`).join(''); store.set(bal); };
  const wins = (n, b) => b === 'red' ? REDS.has(n) : b === 'black' ? n > 0 && !REDS.has(n) : b === 'even' ? n > 0 && n % 2 === 0 : b === 'odd' ? n % 2 === 1 : b === 'low' ? n >= 1 && n <= 18 : b === 'high' ? n >= 19 : b === 'zero' ? n === 0 : b.startsWith('n') ? n === +b.slice(1) : false;
  const mult = b => b === 'zero' || b.startsWith('n') ? 36 : 2;
  function spin(amount){
    if (spinning) return; const st = G.querySelector('.gstatus'), meme = G.querySelector('.meme');
    if (!betOn){ st.textContent = R.pick; return; }
    if (amount > bal || amount <= 0){ st.textContent = R.noMoney; G.querySelector('[data-a="redep"]').hidden = false; return; }
    spinning = true; bal -= amount; st.textContent = ''; meme.textContent = ''; meme.className = 'meme'; upd();
    const n = ORDER[(Math.random() * 37) | 0], k = ORDER.indexOf(n);
    rot += 360 * 5 + ((360 - k * seg) - (rot % 360) + 360) % 360;
    G.querySelector('#wheelRot').style.transform = `rotate(${rot}deg)`; G.querySelector('.rres').textContent = '…';
    setTimeout(() => { spinning = false; log.push(n);
      G.querySelector('.rres').textContent = n; G.querySelector('.rres').style.color = n === 0 ? '#7dff9a' : REDS.has(n) ? '#ff7a6a' : '#f1d88e';
      if (wins(n, betOn)){ const m = mult(betOn); bal += amount * m; meme.textContent = (m > 2 ? pick(R.bigWin) : pick(R.win)) + ` +${amount * m}`; if (window.olegOnce) window.olegOnce('beat_oleg'); }
      else { meme.textContent = pick(R.lose); meme.className = 'meme l'; }
      say(G, pick(R.say)); upd(); }, 5300);
  }
  G.addEventListener('click', e => {
    const s = e.target.closest('[data-st]'), b = e.target.closest('[data-b]'), a = e.target.closest('[data-a]'), ns = e.target.closest('[data-nstep]');
    if (s){ stake = +s.dataset.st; upd(); }
    if (b){ betOn = b.dataset.b; G.querySelector('#rNum').value = ''; upd(); }
    if (ns){
      const inp = G.querySelector('#rNum');
      const curRaw = inp.value.replace(/\D+/g, '');
      const curVal = curRaw === '' ? null : Math.min(36, Math.max(0, parseInt(curRaw, 10)));
      const d = +ns.dataset.nstep;
      const next = curVal === null ? (d > 0 ? 0 : 36) : (curVal + d + 37) % 37;
      inp.value = String(next); betOn = 'n' + next; upd();
    }
    if (a){ if (a.dataset.a === 'spin') spin(stake);
      if (a.dataset.a === 'all'){ say(G, R.allInSay); spin(bal); }
      if (a.dataset.a === 'redep'){ bal += 500; say(G, R.redepSay); upd(); } }
  });
  G.querySelector('#rNum').addEventListener('input', e => {
    const clean = e.target.value.replace(/\D+/g, '');
    if (clean === ''){ e.target.value = ''; if (betOn && betOn.startsWith('n')) betOn = null; upd(); return; }
    const v = Math.min(36, Math.max(0, parseInt(clean, 10)));
    e.target.value = String(v);
    betOn = 'n' + v;
    upd();
  });
  upd();
}
})();
