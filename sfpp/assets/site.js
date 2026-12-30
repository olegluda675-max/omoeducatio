const FAQ=[
  {id:"guide",q:"Как работать с цифровыми сервисами СФПП?",answer:"В гиде собраны инструкции по подбору мер поддержки, проверке продукта, подготовке исследования и обращению в Ассоциацию.",href:"assets/sfpp-digital-guide.pdf"},
  {id:"A1",q:"Что такое СФПП? Чем вы занимаетесь?",answer:"Ассоциация «СФПП» объединяет разработчиков, производителей и дистрибьюторов специализированных и функциональных пищевых продуктов в России и странах ЕАЭС. Мы связываем науку с производством, формируем отраслевую позицию и помогаем подтверждать свойства продукции."},
  {id:"A2",q:"Кто руководит Ассоциацией?",answer:"Президент: Игорь Витальевич Минин. Исполнительный вице-президент: Олег Михайлович Омельченко. Вице-президент — Роман Сергеевич Козырев.",href:"members.html#leadership"},
  {id:"A3",q:"Где вы находитесь? Как связаться?",answer:"Контактный адрес: Москва, ул. Щепкина, д. 29, пом. 414. Телефон +7 495 222-55-18. Официальная почта Ассоциации: sfpp@sfpp.ru."},
  {id:"A7",q:"Есть ли у Ассоциации стратегия?",answer:"Стратегия 2027–2030 утверждена 16 сентября 2026 года. Приоритеты: доказательность, регулирование, наука и кадры, регионы и ингредиентные технологии."},
  {id:"D1",q:"Как научной организации начать сотрудничество?",answer:"Опишите направление исследований и предмет сотрудничества. Научная база Ассоциации включает РЭУ им. Г. В. Плеханова, ВГУИТ и РУДН."},
  {id:"D2",q:"В каких мероприятиях участвует Ассоциация?",answer:"В 2026 году СФПП организовала коллективную экспозицию на ЗОЖ-Экспо, участвовала в БИОПРОМ и представила отраслевые доклады на стратегических сессиях."},
  {id:"E1",q:"Нужен комментарий эксперта для СМИ",answer:"Опишите тему, формат и срок публикации. Запрос можно направить на адрес sfpp@sfpp.ru."},
  {id:"E2",q:"Я из органа власти или отраслевого союза",answer:"Для запроса позиции отрасли подготовьте обращение и направьте его на официальную почту Ассоциации sfpp@sfpp.ru."},
  {id:"F1",q:"Ты бот или человек?",answer:"Это справочный навигатор по материалам сайта. Для прямого общения со специалистами используйте раздел «Контакты»."},
  {id:"F4",q:"Как связаться с человеком?",answer:"Напишите на адрес sfpp@sfpp.ru либо позвоните: +7 495 222-55-18."},
  {id:"F5",q:"Вопрос не распознан",answer:"По вашему запросу нет готового ответа — направьте обращение напрямую через раздел «Контакты»."},
  {id:"dossier1",q:"Что проверяет НутриДосье?",answer:"Конкретное заявление о конкретной версии продукта: состав, стабильность свойства или комплект доказательств. Это добровольная дополнительная проверка, она не заменяет государственные реестры.",href:"https://xn--d1achthjkdi0h.xn--p1ai/"},
  {id:"dossier2",q:"С чего начать производителю?",answer:"Откройте НутриДосье на нутридосье.рф, выберите группу продукта и сформулируйте заявление, которое нужно подтвердить.",href:"https://xn--d1achthjkdi0h.xn--p1ai/"},
  {id:"protocol1",q:"Что можно сделать в открытом НутриПротоколе?",answer:"Пройти пять этапов на условном примере. Кабинетов и форм ввода данных пациентов здесь нет.",href:"nutriprotocol/"},
  {id:"support1",q:"Для чего нужен Поддержка.Tech?",answer:"Ресурс помогает описать проект и понять, какая поддержка нужна на текущей стадии. Переход не означает одобрения заявки.",href:"https://xn--80ahaefyxhn.tech/"}
];
const TOPICS={
  membership:"Обсуждение членства",
  science:"Научное сотрудничество",
  ingredient:"Ингредиентные технологии",
  region:"Региональный проект",
  member:"Обращение члена",
  position:"Запрос отраслевой позиции",
  expert:"Экспертный запрос",
  media:"Запрос СМИ",
  event:"Участие в мероприятии",
  partner:"Предложение партнёрства",
  documents:"Запрос документов"
};
const $=id=>document.getElementById(id);
const PII=/(?:@|\+7|\b8\s*\(?\d{3}|паспорт|снилс|телефон|email|e-mail)/i;

function headerNav(){
  const header=document.querySelector(".site-header");
  const toggle=document.querySelector(".menu-toggle");
  if(!header||!toggle) return;
  toggle.addEventListener("click",()=>{
    const open=header.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded",open?"true":"false");
  });
}

if($("topic")){
  const hints={
    membership:"Наименование юрлица, ИНН/ОГРН, страна ЕАЭС и предмет обращения по членству. Не указывайте паспортные данные.",
    science:"Направление исследований, предмет сотрудничества, ожидаемый результат.",
    ingredient:"Продукт или технология, стадия, исследовательская задача.",
    region:"Регион, предмет кооперации.",
    member:"Организация, вопрос к аппарату, желаемый формат ответа.",
    position:"Тема, предмет отраслевой позиции, адресат и контекст.",
    expert:"Задача и формат экспертного взаимодействия; без медицинских данных.",
    media:"Редакция, тема, формат комментария и дата публикации.",
    event:"Событие, желаемый формат и цель участия.",
    partner:"Предмет партнёрства, компетенции и ожидаемый результат.",
    documents:"Название документа и нужная редакция."
  };
  const initial=new URLSearchParams(location.search).get("topic");
  if(TOPICS[initial]) $("topic").value=initial;
  function update(){
    const k=$("topic").value;
    $("topic-hint").textContent=hints[k];
    $("draft").value="Тема: "+TOPICS[k]+"\n\nЗдравствуйте!\n\n"+hints[k]+"\n\nОфициальная почта Ассоциации: sfpp@sfpp.ru\n\nПросим сообщить порядок дальнейшего взаимодействия.";
    $("copy-status").textContent="";
  }
  update();
  $("topic").addEventListener("change",update);
  $("copy").addEventListener("click",()=>{
    $("draft").focus();
    $("draft").select();
    $("copy-status").textContent="Текст выделен. Скопируйте его и отправьте самостоятельно. Заявка сайтом не отправлена.";
  });
}

if($("audience")){
  const groups={
    dossier:["dossier1","dossier2","A1","A3"],
    protocol:["protocol1","A1","A3"],
    support:["support1","A1","A3"],
    company:["A1","A2","A3","A7","D2","F1","F4"],
    science:["D1","A7","A1","A2","A3","F1","F4"],
    media:["E1","E2","A2","D2","A3","F1","F4"],
    member:["D2","A7","A2","A3","F1","F4"]
  };
  Object.values(groups).forEach(ids=>{if(!ids.includes("A2"))ids.push("A2");ids.push("guide");});
  let misses=0;
  function render(){
    const q=$("faq-search").value.toLowerCase().trim();
    const segment=$("audience").value;
    const items=FAQ.filter(x=>groups[segment].includes(x.id)&&(!q||(x.q+" "+x.answer).toLowerCase().includes(q)));
    $("faq-list").replaceChildren();
    for(const x of items){
      const b=document.createElement("button");
      b.type="button";
      b.textContent=x.q;
      b.onclick=()=>{
        const p=document.createElement("p");
        p.textContent=x.answer;
        const a=document.createElement("a");
        a.textContent="Следующий шаг →";
        a.href=x.href||(segment==="science"?"contacts.html?topic=science":segment==="media"?"contacts.html?topic=media":segment==="member"?"contacts.html?topic=member":"join.html");
        $("faq-answer").replaceChildren(p,a);
      };
      $("faq-list").append(b);
    }
    if(!items.length){
      misses++;
      $("faq-answer").textContent=misses>=2?"Точного ответа нет. Используйте контакты Ассоциации.":"По этой теме ответа нет. Измените тему или обратитесь в Ассоциацию.";
    }else $("faq-answer").textContent="";
  }
  render();
  $("audience").addEventListener("change",()=>{$("faq-search").value="";render();});
  $("faq-find").addEventListener("click",render);
  $("faq-search").addEventListener("keydown",e=>{if(e.key==="Enter")render();});
  $("faq-search").addEventListener("input",render);
}

function digits(value){return (value||"").replace(/\D/g,"");}
function validInn(value){
  const raw=(value||"").trim();
  if(!raw) return true;
  if(!/^\d+$/.test(raw.replace(/\s/g,""))) return false;
  const n=digits(raw);
  return n.length===10||n.length===12;
}
function validOgrn(value){
  const raw=(value||"").trim();
  if(!raw) return true;
  if(!/^\d+$/.test(raw.replace(/\s/g,""))) return false;
  const n=digits(raw);
  return n.length===13||n.length===15;
}
function looksLikeLegalEntity(name){
  return /(^|[\s«"'(\[])(ООО|АО|ПАО|ЗАО|ОАО|НАО|ИП|ФГУП|ФГБОУ|ФГБУ|ФГАОУ|АНО|НКО|ГУП|МУП|КФХ|ПК|фонд|ассоциация|университет|институт|LLC|JSC)([\s»"')\],.]|$)/i.test(name)
    || /(университет|институт|ассоциаци)/i.test(name);
}
function looksLikePersonalName(name){
  const parts=name.trim().split(/\s+/);
  if(parts.length<2||parts.length>3) return false;
  return parts.every(part=>/^[А-ЯЁ][а-яё-]+$/.test(part)||/^[А-ЯЁ]\.[А-ЯЁ]\.?$/.test(part));
}

function briefText(data){
  return [
    "Бриф членства / партнёрства · Ассоциация «СФПП»",
    "",
    "Наименование юрлица: "+data.org,
    "ИНН: "+(data.inn||"—"),
    "ОГРН: "+(data.ogrn||"—"),
    "Страна ЕАЭС: "+data.country,
    "Тема обращения: "+data.tier,
    "Предмет обращения: "+data.subject,
    "",
    "Официальная почта Ассоциации: sfpp@sfpp.ru",
    "",
    "Просим сообщить актуальные условия участия и пакет документов."
  ].join("\n");
}

function mailtoHref(address,data){
  const subject=encodeURIComponent("Бриф СФПП: "+data.tier+" · "+data.org);
  const body=encodeURIComponent(briefText(data));
  return "mailto:"+address+"?subject="+subject+"&body="+body;
}

if($("brief-form")){
  const form=$("brief-form");
  const status=$("brief-status");
  const sheet=$("brief-sheet");
  function collect(){
    return {
      org:($("brief-org").value||"").trim(),
      inn:($("brief-inn").value||"").trim(),
      ogrn:($("brief-ogrn").value||"").trim(),
      country:$("brief-country").value,
      tier:$("brief-tier").value,
      subject:$("brief-subject").value
    };
  }
  function validate(data){
    if(!data.org) return "Укажите наименование юридического лица.";
    if(PII.test(data.org)||PII.test(data.inn)||PII.test(data.ogrn)) return "Указывайте только реквизиты организации, без почты, телефона и паспортных данных.";
    if(looksLikePersonalName(data.org) && !looksLikeLegalEntity(data.org)) return "Укажите наименование юридического лица, а не ФИО сотрудника.";
    if(!looksLikeLegalEntity(data.org) && data.org.split(/\s+/).length<2) return "Укажите полное наименование юридического лица.";
    if(!data.inn && !data.ogrn) return "Укажите ИНН или ОГРН.";
    if(data.inn && !validInn(data.inn)) return "ИНН должен содержать только 10 или 12 цифр.";
    if(data.ogrn && !validOgrn(data.ogrn)) return "ОГРН должен содержать только 13 цифр, ОГРНИП — 15.";
    return "";
  }
  function renderBrief(data){
    $("brief-org-out").textContent=data.org;
    $("brief-inn-out").textContent=data.inn||"—";
    $("brief-ogrn-out").textContent=data.ogrn||"—";
    $("brief-country-out").textContent=data.country;
    $("brief-tier-out").textContent=data.tier;
    $("brief-subject-out").textContent=data.subject;
    $("brief-text").value=briefText(data);
    $("brief-mail-official").href=mailtoHref("sfpp@sfpp.ru",data);
    sheet.hidden=false;
  }
  form.addEventListener("submit",e=>e.preventDefault());
  $("brief-build").addEventListener("click",()=>{
    const data=collect();
    const error=validate(data);
    status.textContent=error;
    if(error){sheet.hidden=true;return;}
    renderBrief(data);
    status.textContent="Черновик брифа готов — его можно скопировать или открыть в почтовой программе.";
  });
  $("brief-copy").addEventListener("click",async()=>{
    $("brief-text").focus();
    $("brief-text").select();
    try{await navigator.clipboard.writeText($("brief-text").value);status.textContent="Текст брифа скопирован.";}
    catch(_){status.textContent="Текст выделен. Скопируйте его самостоятельно.";}
  });
  $("brief-print").addEventListener("click",()=>{
    document.body.classList.add("print-brief");
    window.print();
    document.body.classList.remove("print-brief");
  });
}

headerNav();

/* Dropdown close */
(() => {
  const more = document.querySelector(".nav-more");
  if (!more) return;
  document.addEventListener("click", (e) => {
    if (more.open && !more.contains(e.target)) more.open = false;
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && more.open) more.open = false;
  });
})();

/* === SFPP PREMIUM V2 INTERACTIVE TRACKS, SVG ECOSYSTEM & DIGITAL ADVISOR BOT === */
(function(){
  "use strict";

  var trackData = {
    producers: {
      title: "Производители пищевой и функциональной продукции",
      desc: "Помогаем подтверждать заявленные свойства, ориентироваться в требованиях ТР ТС и готовить инвестпроекты к мерам государственной поддержки.",
      items: [
        "Разграничение состава, стабильности свойства и доказательной базы через «НутриДосье» и «НутриПротокол»",
        "Снижение регуляторных рисков по ТР ТС 021/2011, 022/2011 и 027/2012 на рынке России и ЕАЭС",
        "Навигация по федеральным и региональным мерам поддержки модернизации через «Поддержка.Tech»"
      ],
      ctaTitle: "Точка входа для производителя",
      ctaText: "Запросите порядок вступления в Ассоциацию или откройте флагманский маршрут доказательности «НутриПротокол».",
      priHref: "nutriprotocol/",
      priLabel: "Открыть НутриПротокол",
      secHref: "join.html",
      secLabel: "Обсудить членство"
    },
    rd: {
      title: "Разработчики рецептур и R&D-команды",
      desc: "Системная архитектура от технологического паспорта продукта до научно-клинического протокола оценки свойств.",
      items: [
        "Пять последовательных этапов «НутриПротокола»: паспорт, доклиническое досье, матрица исследования, проверка и вывод",
        "Взаимодействие с профильными кафедрами РЭУ им. Г. В. Плеханова, ВГУИТ, РУДН и Научно-экспертным советом",
        "Подготовка аргументированного досье продукта перед выводом на рынок"
      ],
      ctaTitle: "Точка входа для R&D",
      ctaText: "Изучите структуру пяти этапов «НутриПротокола» и научную инфраструктуру Ассоциации.",
      priHref: "nutriprotocol/",
      priLabel: "Смотреть 5 этапов",
      secHref: "science.html",
      secLabel: "Наука и НЭС"
    },
    retail: {
      title: "Торговые сети и дистрибьюторы",
      desc: "Прозрачные ориентиры для оценки заявлений на упаковке специализированных и функциональных категорий.",
      items: [
        "Понятная структура проверки конкретной версии продукта через «НутриДосье»",
        "Открытая витрина прозрачности «НеПростоЕда» для повышения доверия покупателей на полке",
        "Согласованная отраслевая позиция по стандартам и маркировке в ЕАЭС"
      ],
      ctaTitle: "Точка входа для ритейла",
      ctaText: "Ознакомьтесь с возможностями Ассоциации в каталоге 2027 года или соберите партнёрский бриф.",
      priHref: "assets/sfpp-buklet.pdf?v=20261229vp",
      priLabel: "Скачать каталог 2027",
      secHref: "join.html#brief-builder",
      secLabel: "Собрать бриф"
    },
    science: {
      title: "Университеты, НИИ и экспертное сообщество",
      desc: "Совместные исследовательские программы, подготовка кадров для пищевой индустрии и работа в Научно-экспертном совете.",
      items: [
        "Действующая кооперация с РЭУ им. Г. В. Плеханова, ВГУИТ и РУДН",
        "Постановка прикладных исследовательских задач от реальных пищевых производств",
        "Участие в отраслевых конференциях, стратегических сессиях и профильных публикациях"
      ],
      ctaTitle: "Точка входа для науки",
      ctaText: "Посмотрите состав направлений Научно-экспертного совета и текущие инициативы.",
      priHref: "science.html#council",
      priLabel: "Научно-экспертный совет",
      secHref: "contacts.html",
      secLabel: "Связаться с СФПП"
    }
  };

  var trackTabs = document.querySelectorAll("[data-sfpp-track]");
  var trackPanel = document.querySelector("[data-sfpp-track-panel]");
  function renderTrack(key){
    var item = trackData[key];
    if(!item || !trackPanel) return;
    trackTabs.forEach(function(b){ b.setAttribute("aria-selected", b.getAttribute("data-sfpp-track") === key ? "true" : "false"); });
    var t = trackPanel.querySelector("[data-tr-title]");
    var d = trackPanel.querySelector("[data-tr-desc]");
    var l = trackPanel.querySelector("[data-tr-list]");
    var ct = trackPanel.querySelector("[data-tr-cta-title]");
    var cx = trackPanel.querySelector("[data-tr-cta-text]");
    var p = trackPanel.querySelector("[data-tr-pri]");
    var s = trackPanel.querySelector("[data-tr-sec]");
    if(t) t.textContent = item.title;
    if(d) d.textContent = item.desc;
    if(l){
      l.innerHTML = "";
      item.items.forEach(function(txt){ var li = document.createElement("li"); li.textContent = txt; l.appendChild(li); });
    }
    if(ct) ct.textContent = item.ctaTitle;
    if(cx) cx.textContent = item.ctaText;
    if(p){ p.setAttribute("href", item.priHref); p.textContent = item.priLabel; }
    if(s){ s.setAttribute("href", item.secHref); s.textContent = item.secLabel; }
  }
  trackTabs.forEach(function(b){
    b.addEventListener("click", function(){ renderTrack(b.getAttribute("data-sfpp-track")); });
  });

  var ecoMap = {
    nutriprotocol: {
      kicker: "Флагманский маршрут доказательности",
      title: "НутриПротокол",
      desc: "Пятиэтапный научно-технологический и клинический обзор оценки свойств пищевого продукта — от паспорта рецептуры до структурированного вывода.",
      pts: [
        "01 Паспорт продукта и 02 Доклиническое досье",
        "03 Матрица исследования и 04 Проверка данных",
        "05 Структурированный вывод для R&D, сетей и научного диалога"
      ],
      href: "nutriprotocol/",
      cta: "Открыть НутриПротокол"
    },
    nutridossier: {
      kicker: "Проверка версии продукта",
      title: "НутриДосье",
      desc: "Добровольная проверка состава, стабильности свойства и комплекта доказательств конкретной версии продукта.",
      pts: [
        "Чёткое разделение состава, технологии и заявлений о пользе",
        "Служит входным паспортом для «НутриПротокола»",
        "Работает на портале нутридосье.рф"
      ],
      href: "https://xn--d1achthjkdi0h.xn--p1ai/",
      cta: "Открыть нутридосье.рф"
    },
    neprostoeda: {
      kicker: "Открытый сервис для покупателей",
      title: "НеПростоЕда",
      desc: "Публичный ресурс добровольной проверки продуктов на полке, дополняющий государственные реестры и маркировку «Честный ЗНАК».",
      pts: [
        "Понятная аргументация состава для конечного потребителя",
        "Поддержка добросовестных производителей функциональных продуктов",
        "Работает на портале непростоеда.рф"
      ],
      href: "https://xn--80ahca2bhagjll.xn--p1ai/",
      cta: "Открыть непростоеда.рф"
    },
    support: {
      kicker: "Меры господдержки · 50 маршрутов",
      title: "Поддержка.Tech",
      desc: "Навигатор 50 проверенных маршрутов финансирования, субсидирования и R&D-поддержки пищевой индустрии и отраслевой PDF-каталог декабря 2026.",
      pts: [
        "76 федеральных и 3 биотехнологических меры, 31 региональный пример, обзор 89 субъектов РФ",
        "Дерево маршрутов, фильтры, подборка проектов и выгрузка каталога в PDF/CSV",
        "Работает на портале поддержка.tech"
      ],
      href: "https://xn--80ahaefyxhn.tech/",
      cta: "Открыть поддержка.tech"
    },
    sfpp: {
      kicker: "Институциональная площадка",
      title: "Ассоциация «СФПП»",
      desc: "Союз разработчиков, производителей и дистрибьюторов специализированных и функциональных пищевых продуктов в России и ЕАЭС.",
      pts: [
        "Отраслевой диалог B2B и B2G, регулирование ТР ТС 021/022/027",
        "Научно-экспертный совет и партнёрство с РЭУ, ВГУИТ и РУДН",
        "Публичный каталог возможностей Ассоциации на 2027 год"
      ],
      href: "assets/sfpp-buklet.pdf?v=20261229vp",
      cta: "Скачать каталог 2027"
    }
  };

  var ecoNodes = document.querySelectorAll("[data-sfpp-eco-node]");
  var ecoDetail = document.querySelector("[data-sfpp-eco-detail]");
  function renderEco(key){
    var item = ecoMap[key];
    if(!item || !ecoDetail) return;
    ecoNodes.forEach(function(n){ n.classList.toggle("is-active", n.getAttribute("data-sfpp-eco-node") === key); });
    var ecoLinks = document.querySelectorAll("[data-eco-link]");
    var ecoPulses = document.querySelectorAll("[data-eco-pulse]");
    var linkKey = key === "nutriprotocol" ? "" : key;
    ecoLinks.forEach(function(l){
      var on = key === "nutriprotocol" || l.getAttribute("data-eco-link") === linkKey;
      l.classList.toggle("is-active", on);
    });
    ecoPulses.forEach(function(l){
      var pk = l.getAttribute("data-eco-pulse");
      l.classList.toggle("is-active", key === "nutriprotocol" || pk === linkKey);
    });
    var lg = document.querySelector(".sfpp-eco-links");
    if(lg) lg.classList.toggle("is-linked", key !== "nutriprotocol");
    var k = ecoDetail.querySelector("[data-se-kicker]");
    var t = ecoDetail.querySelector("[data-se-title]");
    var d = ecoDetail.querySelector("[data-se-desc]");
    var ul = ecoDetail.querySelector("[data-se-pts]");
    var a = ecoDetail.querySelector("[data-se-link]");
    if(k) k.textContent = item.kicker;
    if(t) t.textContent = item.title;
    if(d) d.textContent = item.desc;
    if(ul){
      ul.innerHTML = "";
      item.pts.forEach(function(p){ var li = document.createElement("li"); li.textContent = p; ul.appendChild(li); });
    }
    if(a){
      a.setAttribute("href", item.href);
      a.textContent = item.cta;
      if(item.href.indexOf("http") === 0){ a.setAttribute("target","_blank"); a.setAttribute("rel","noopener noreferrer"); }
      else { a.removeAttribute("target"); a.removeAttribute("rel"); }
    }
  }
  if(ecoNodes.length){
    document.querySelectorAll("[data-eco-pulse]").forEach(function(l){ l.classList.add("is-active"); });
  }
  ecoNodes.forEach(function(n){
    n.addEventListener("click", function(){ renderEco(n.getAttribute("data-sfpp-eco-node")); });
    n.addEventListener("mouseenter", function(){ renderEco(n.getAttribute("data-sfpp-eco-node")); });
    n.addEventListener("keydown", function(ev){
      if(ev.key === "Enter" || ev.key === " "){ ev.preventDefault(); renderEco(n.getAttribute("data-sfpp-eco-node")); }
    });
  });

  // Interactive Botanical Industry Tree Controller
  var treeMap = {
    nutriprotocol: {
      kicker: "Флагманский научный маршрут",
      title: "НутриПротокол",
      desc: "Единая методология научно-клинической оценки, сбора доказательной базы и подготовки документов для вывода специализированных и функциональных продуктов на рынок.",
      pts: [
        "Проверка соответствия заявляемых свойств требованиям ТР ТС 021/022/027 и ГОСТ",
        "Поэтапная дорожная карта лабораторных и клинических испытаний",
        "Открытый обзор маршрута исследований для специалистов отрасли"
      ],
      href: "nutriprotocol/",
      cta: "Открыть НутриПротокол",
      ask: "НутриПротокол"
    },
    nutridossier: {
      kicker: "Цифровой паспорт рецептуры",
      title: "НутриДосье",
      desc: "Структурированное досье специализированного или функционального пищевого продукта для диалога с торговыми сетями, дистрибьюторами и экспертами.",
      pts: [
        "Систематизация нутриентного состава, норм потребления и маркировки",
        "Оценка регуляторной готовности до запуска серийного производства",
        "Публичный портал сервиса — нутридосье.рф"
      ],
      href: "https://xn--d1achthjkdi0h.xn--p1ai/",
      cta: "Открыть нутридосье.рф",
      ask: "НутриДосье"
    },
    neprostoeda: {
      kicker: "Доверие на полке",
      title: "НеПростоЕда",
      desc: "Публичный сервис добровольной проверки продуктов на полке, который помогает добросовестным производителям аргументировать пользу состава перед покупателем.",
      pts: [
        "Понятное представление доказанных свойств конечным потребителям",
        "Дополняет государственные реестры и маркировку «Честный ЗНАК»",
        "Публичный портал сервиса — непростоеда.рф"
      ],
      href: "https://xn--80ahca2bhagjll.xn--p1ai/",
      cta: "Открыть непростоеда.рф",
      ask: "НеПростоЕда"
    },
    support: {
      kicker: "Финансовая и грантовая навигация",
      title: "Поддержка.Tech",
      desc: "Обновлённый навигатор 50 реальных маршрутов господдержки для производственных, технологических и R&D-проектов пищевой индустрии, с выгрузкой PDF-каталога (декабрь 2026).",
      pts: [
        "Каталог Ассоциации «СФПП»: 76 федеральных и 3 биотехнологических меры, обзор 89 субъектов РФ",
        "Интерактивное дерево маршрутов, шорт-лист проекта и экспорт в PDF/CSV",
        "Публичный портал сервиса — поддержка.tech"
      ],
      href: "https://xn--80ahaefyxhn.tech/",
      cta: "Открыть поддержка.tech",
      ask: "Поддержка.Tech"
    },
    science: {
      kicker: "Научно-экспертный совет и вузы",
      title: "Наука и стандарты",
      desc: "Объединяем ведущие профильные университеты и отраслевых экспертов для научной экспертизы рецептур, разработки стандартов и подготовки кадров.",
      pts: [
        "Научно-экспертный совет Ассоциации и партнёрство с РЭУ, ВГУИТ и РУДН",
        "Апробация новых ингредиентов и методик оценки пищевой ценности",
        "Региональные программы и образовательные треки для технологов"
      ],
      href: "science.html",
      cta: "Открыть раздел «Наука»",
      ask: "Научно-экспертный совет"
    },
    agenda: {
      kicker: "Отраслевой диалог B2B и B2G",
      title: "Повестка и членство в СФПП",
      desc: "Представляем консолидированную позицию производителей в диалоге с органами власти, торговыми сетями и институтами развития в России и ЕАЭС.",
      pts: [
        "Отраслевые позиции по регулированию и стандартизации продукции",
        "Конгрессы, экспертные сессии и коллективные стенды на выставках",
        "Обсуждение вступления в Ассоциацию и запрос актуальных документов"
      ],
      href: "join.html",
      cta: "Обсудить участие в СФПП",
      ask: "Членство и контакты"
    }
  };

  var treeNodes = document.querySelectorAll("[data-tree-node]");
  var treeBranches = document.querySelectorAll("[data-tree-branch]");
  var treePulses = document.querySelectorAll("[data-tree-pulse]");
  var treeDetail = document.querySelector("[data-tree-detail]");
  function renderTree(key){
    var item = treeMap[key];
    if(!item || !treeDetail) return;
    treeNodes.forEach(function(n){
      var on = n.getAttribute("data-tree-node") === key;
      n.classList.toggle("is-active", on);
      n.setAttribute("aria-selected", on ? "true" : "false");
    });
    treeBranches.forEach(function(b){
      b.classList.toggle("is-active", b.getAttribute("data-tree-branch") === key);
      b.classList.remove("is-preview");
    });
    treePulses.forEach(function(b){
      b.classList.toggle("is-active", b.getAttribute("data-tree-pulse") === key);
    });
    if(treeDetail && treeDetail.getAttribute("data-tree-shown") !== key){
      treeDetail.setAttribute("data-tree-shown", key);
      treeDetail.classList.remove("is-switching");
      void treeDetail.offsetWidth;
      treeDetail.classList.add("is-switching");
    }
    var k = treeDetail.querySelector("[data-td-kicker]");
    var t = treeDetail.querySelector("[data-td-title]");
    var d = treeDetail.querySelector("[data-td-desc]");
    var ul = treeDetail.querySelector("[data-td-pts]");
    var a = treeDetail.querySelector("[data-td-link]");
    var askBtn = treeDetail.querySelector("[data-td-ask]");
    if(k) k.textContent = item.kicker;
    if(t) t.textContent = item.title;
    if(d) d.textContent = item.desc;
    if(ul){
      ul.innerHTML = "";
      item.pts.forEach(function(p){ var li = document.createElement("li"); li.textContent = p; ul.appendChild(li); });
    }
    if(a){
      a.setAttribute("href", item.href);
      a.textContent = item.cta;
      if(item.href.indexOf("http") === 0){ a.setAttribute("target","_blank"); a.setAttribute("rel","noopener noreferrer"); }
      else { a.removeAttribute("target"); a.removeAttribute("rel"); }
    }
    if(askBtn){ askBtn.setAttribute("data-td-ask", item.ask); }
  }
  treeNodes.forEach(function(n){
    n.addEventListener("click", function(){ renderTree(n.getAttribute("data-tree-node")); });
    n.addEventListener("mouseenter", function(){ renderTree(n.getAttribute("data-tree-node")); });
    n.addEventListener("focus", function(){ renderTree(n.getAttribute("data-tree-node")); });
  });
  treeBranches.forEach(function(b){
    b.addEventListener("click", function(){ renderTree(b.getAttribute("data-tree-branch")); });
  });

  function initSfppAdvisor(){
    if(document.querySelector(".sfpp-advisor-fab")) return;
    var isSub = location.pathname.indexOf("/news/") > -1 || location.pathname.indexOf("/nutriprotocol/") > -1 || location.pathname.indexOf("/nutridossier/") > -1;
    var pref = isSub ? "../" : "";

    var SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
    var ttsEnabled = false;
    var activeProvider = null;

    var fab = document.createElement("button");
    fab.type = "button";
    fab.className = "sfpp-advisor-fab";
    fab.setAttribute("aria-expanded", "false");
    fab.setAttribute("aria-controls", "sfpp-advisor-panel");
    fab.setAttribute("aria-label", "Открыть Цифрового советника СФПП");
    fab.innerHTML = '<span class="sfpp-advisor-dot" aria-hidden="true"></span><span class="sfpp-advisor-label">Советник СФПП</span>';

    var panel = document.createElement("aside");
    panel.className = "sfpp-advisor-panel";
    panel.id = "sfpp-advisor-panel";
    panel.hidden = true;
    panel.setAttribute("aria-label", "Цифровой советник СФПП");
    panel.innerHTML =
      '<div class="sfpp-advisor-head"><div><strong>Цифровой советник СФПП</strong><span>Навигация по сервисам, НутриПротоколу и каталогу 2027</span></div><div class="sfpp-advisor-head-actions">' +
      '<button type="button" class="sfpp-advisor-tts" aria-pressed="false" title="Озвучивать ответы">🔊 Озвучка</button>' +
      '<button type="button" class="sfpp-advisor-close" aria-label="Закрыть советника">✕</button></div></div>' +
      '<div id="advisor-voice-slot" class="sfpp-advisor-voice-slot" hidden></div>' +
      '<div class="sfpp-advisor-feed" aria-live="polite"><div class="sfpp-advisor-msg bot">Здравствуйте! Помогу сориентироваться в направлениях Ассоциации «СФПП», маршруте «НутриПротокол», сервисах «НутриДосье», «НеПростоЕда» и «Поддержка.Tech», а также скачать каталог 2027 года. Выберите тему, напишите или задайте вопрос голосом.</div></div>' +
      '<div class="sfpp-advisor-voice-status" aria-live="polite"></div>' +
      '<div class="sfpp-advisor-chips">' +
        '<button type="button" class="sfpp-advisor-chip" data-q="НутриПротокол">НутриПротокол</button>' +
        '<button type="button" class="sfpp-advisor-chip" data-q="НутриДосье">НутриДосье</button>' +
        '<button type="button" class="sfpp-advisor-chip" data-q="НеПростоЕда">НеПростоЕда</button>' +
        '<button type="button" class="sfpp-advisor-chip" data-q="Поддержка.Tech">Поддержка.Tech</button>' +
        '<button type="button" class="sfpp-advisor-chip" data-q="Каталог 2027">Каталог 2027</button>' +
        '<button type="button" class="sfpp-advisor-chip" data-q="Членство и контакты">Членство</button>' +
      '</div>' +
      '<form class="sfpp-advisor-form"><input type="text" placeholder="Например: НутриПротокол, гранты, членство..." aria-label="Вопрос советнику">' +
      (SpeechRec ? '<button type="button" class="sfpp-advisor-mic" aria-label="Голосовой вопрос" title="Голосовой вопрос">🎤</button>' : '') +
      '<button type="submit">Найти</button></form>';

    document.body.appendChild(fab);
    document.body.appendChild(panel);

    var feed = panel.querySelector(".sfpp-advisor-feed");
    var closeBtn = panel.querySelector(".sfpp-advisor-close");
    var ttsBtn = panel.querySelector(".sfpp-advisor-tts");
    var micBtn = panel.querySelector(".sfpp-advisor-mic");
    var voiceSlot = panel.querySelector("#advisor-voice-slot");
    var voiceStatus = panel.querySelector(".sfpp-advisor-voice-status");
    var advForm = panel.querySelector(".sfpp-advisor-form");
    var advInput = advForm.querySelector("input");

    var advisorVoiceFiles = {
      "Здравствуйте! Помогу сориентироваться в направлениях Ассоциации «СФПП», маршруте «НутриПротокол», сервисах «НутриДосье», «НеПростоЕда» и «Поддержка.Tech», а также скачать каталог 2027 года. Выберите тему, напишите или задайте вопрос голосом.": "sfpp-00-greeting.mp3",
      "Уточните, пожалуйста, задачу: «НутриПротокол», «НутриДосье», «НеПростоЕда», «Поддержка.Tech», «Научно-экспертный совет», «Каталог 2027» или «Членство».": "sfpp-01-default.mp3",
      "«НутриПротокол» — флагманский научно-клинический маршрут подтверждения заявляемых свойств специализированных и функциональных продуктов. Собирает требования ТР ТС, ГОСТ, лабораторную и клиническую доказательную базу.": "sfpp-02-nutriprotocol.mp3",
      "«НутриДосье» — цифровой паспорт специализированного или функционального пищевого продукта для работы с торговыми сетями, дистрибьюторами и экспертами.": "sfpp-03-nutridossier.mp3",
      "«НеПростоЕда» — сервис добровольной публичной проверки продуктов на полке, дополняющий государственные реестры и маркировку «Честный ЗНАК».": "sfpp-04-neprostoeda.mp3",
      "«Поддержка.Tech» помогает оценить готовность инвестиционного или научного проекта пищевой отрасли и подобрать федеральные и региональные меры государственной поддержки.": "sfpp-05-podderzhka.mp3",
      "Официальный публичный каталог Ассоциации «СФПП» на 2027 год доступен для скачивания в формате PDF.": "sfpp-06-catalog.mp3",
      "Научно-экспертный совет Ассоциации объединяет профильные вузы (РЭУ им. Г. В. Плеханова, ВГУИТ, РУДН) и отраслевых специалистов по оценке рецептур и стандартам.": "sfpp-07-science.mp3",
      "Условия вступления и пакет документов направляются по запросу в Ассоциацию (sfpp@sfpp.ru). Решение о приёме принимает Президиум.": "sfpp-08-membership.mp3"
    };
    var advisorVoiceUrls = {};
    function advisorVoiceUrl(file){
      if(advisorVoiceUrls[file]) return advisorVoiceUrls[file];
      var data = window.SFPP_ADVISOR_VOICE_DATA;
      var b64 = data && data[file];
      if(!b64 || typeof window.atob !== "function" || typeof URL === "undefined" || typeof URL.createObjectURL !== "function") return null;
      try{
        var bin = window.atob(b64);
        var bytes = new Uint8Array(bin.length);
        for(var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        advisorVoiceUrls[file] = URL.createObjectURL(new Blob([bytes], {type: "audio/mpeg"}));
        return advisorVoiceUrls[file];
      }catch(e){ return null; }
    }
    var advisorVoiceLoading = null;
    var advisorVoiceParts = ["advisor-voice-sfpp-00-greeting.js", "advisor-voice-sfpp-01-default.js", "advisor-voice-sfpp-02-nutriprotocol.js", "advisor-voice-sfpp-03-nutridossier.js", "advisor-voice-sfpp-04-neprostoeda.js", "advisor-voice-sfpp-05-podderzhka.js", "advisor-voice-sfpp-06-catalog.js", "advisor-voice-sfpp-07-science.js", "advisor-voice-sfpp-08-membership.js"];
    function advisorVoiceDataReady(){
      var d = window.SFPP_ADVISOR_VOICE_DATA;
      if(!d) return false;
      for(var k in advisorVoiceFiles){ if(!d[advisorVoiceFiles[k]]) return false; }
      return true;
    }
    function loadAdvisorVoiceData(done){
      if(advisorVoiceDataReady()){ done(); return; }
      if(advisorVoiceLoading){ advisorVoiceLoading.push(done); return; }
      advisorVoiceLoading = [done];
      var base = "";
      var scripts = document.getElementsByTagName("script");
      for(var i = 0; i < scripts.length; i++){
        var src = scripts[i].getAttribute("src") || "";
        if(/(^|\/)assets\/site\.js(\?|#|$)/.test(src)){ base = src.replace(/site\.js(\?.*)?(#.*)?$/, ""); break; }
      }
      var left = advisorVoiceParts.length;
      advisorVoiceParts.forEach(function(name){
        var el = document.createElement("script");
        el.src = base + name;
        el.onload = function(){
          left--;
          if(left > 0) return;
          var q = advisorVoiceLoading; advisorVoiceLoading = null;
          if(advisorVoiceDataReady()) q.forEach(function(f){ f(); });
        };
        el.onerror = function(){ left--; if(left === 0) advisorVoiceLoading = null; };
        document.head.appendChild(el);
      });
    }
    var advisorAudio = null;
    function advisorVoiceKey(text){
      return String(text || "").replace(/\s+/g, " ").trim();
    }
    function stopAdvisorVoice(){
      if(advisorAudio){
        try{ advisorAudio.pause(); advisorAudio.currentTime = 0; }catch(e){}
        advisorAudio = null;
      }
    }
    function speakText(text){
      if(!ttsEnabled || !text) return;
      if(activeProvider && typeof activeProvider.speak === "function"){
        activeProvider.speak(text);
        return;
      }
      var file = advisorVoiceFiles[advisorVoiceKey(text)];
      if(!file || typeof window.Audio === "undefined") return;
      if(!advisorVoiceDataReady()){
        loadAdvisorVoiceData(function(){ if(ttsEnabled) speakText(text); });
        return;
      }
      var url = advisorVoiceUrl(file);
      if(!url) return;
      stopAdvisorVoice();
      try{
        var a = new Audio(url);
        a.preload = "auto";
        advisorAudio = a;
        var pr = a.play();
        if(pr && typeof pr.catch === "function") pr.catch(function(){});
      }catch(e){}
    }

    function pushMsg(role, text, links){
      var d = document.createElement("div");
      d.className = "sfpp-advisor-msg " + role;
      var t = document.createElement("div");
      t.textContent = text;
      d.appendChild(t);
      if(links && links.length){
        var bar = document.createElement("div");
        bar.className = "sfpp-advisor-links";
        links.forEach(function(l){
          var a = document.createElement("a");
          a.href = l.href;
          a.textContent = l.label;
          if(l.href.indexOf("http") === 0){ a.target = "_blank"; a.rel = "noopener noreferrer"; }
          bar.appendChild(a);
        });
        d.appendChild(bar);
      }
      feed.appendChild(d);
      feed.scrollTop = feed.scrollHeight;
      if(role === "bot") speakText(text);
    }

    function answer(q){
      var s = (q || "").toLowerCase();
      if(/козыр[её]в|руководств|руководит|возглавля|президент|омельченко/.test(s) || s.indexOf("минин") > -1){
        return {text:FAQ.find(x=>x.id==="A2").answer,links:[{label:"Руководство Ассоциации",href:pref+"members.html#leadership"}]};
      }
      if(/гид|гайд|инструкц|каталог.*(сервис|ресурс)|цифров.*каталог/.test(s)){
        return {text:FAQ.find(x=>x.id==="guide").answer,links:[{label:"Открыть гид в PDF",href:pref+"assets/sfpp-digital-guide.pdf"}]};
      }
      if(s.indexOf("протокол") > -1 || s.indexOf("клинич") > -1 || s.indexOf("исследован") > -1){
        return {
          text: "«НутриПротокол» — флагманский научно-клинический маршрут подтверждения заявляемых свойств специализированных и функциональных продуктов. Собирает требования ТР ТС, ГОСТ, лабораторную и клиническую доказательную базу.",
          links: [{ label: "Открыть НутриПротокол", href: pref + "nutriprotocol/" }, { label: "Подготовить бриф", href: pref + "join.html#brief-builder" }]
        };
      }
      if(s.indexOf("досье") > -1 || s.indexOf("рецептур") > -1 || s.indexOf("маркиров") > -1){
        return {
          text: "«НутриДосье» — цифровой паспорт специализированного или функционального пищевого продукта для работы с торговыми сетями, дистрибьюторами и экспертами.",
          links: [{ label: "Перейти на нутридосье.рф", href: "https://xn--d1achthjkdi0h.xn--p1ai/" }, { label: "Обзор на сайте СФПП", href: pref + "nutridossier/" }]
        };
      }
      if(s.indexOf("непросто") > -1 || s.indexOf("полк") > -1 || s.indexOf("потребител") > -1){
        return {
          text: "«НеПростоЕда» — сервис добровольной публичной проверки продуктов на полке, дополняющий государственные реестры и маркировку «Честный ЗНАК».",
          links: [{ label: "Открыть непростоеда.рф", href: "https://xn--80ahca2bhagjll.xn--p1ai/" }]
        };
      }
      if(s.indexOf("поддерж") > -1 || s.indexOf("грант") > -1 || s.indexOf("субсид") > -1 || s.indexOf("гос") > -1){
        return {
          text: "«Поддержка.Tech» помогает оценить готовность инвестиционного или научного проекта пищевой отрасли и подобрать федеральные и региональные меры государственной поддержки.",
          links: [{ label: "Открыть поддержка.tech", href: "https://xn--80ahaefyxhn.tech/" }]
        };
      }
      if(s.indexOf("каталог") > -1 || s.indexOf("буклет") > -1 || s.indexOf("pdf") > -1){
        return {
          text: "Официальный публичный каталог Ассоциации «СФПП» на 2027 год доступен для скачивания в формате PDF.",
          links: [{ label: "Скачать каталог 2027 (PDF)", href: pref + "assets/sfpp-buklet.pdf?v=20261229vp" }, { label: "Стратегия 2027–2030", href: pref + "strategy.html" }]
        };
      }
      if(s.indexOf("наук") > -1 || s.indexOf("нэс") > -1 || s.indexOf("вуз") > -1 || s.indexOf("совет") > -1){
        return {
          text: "Научно-экспертный совет Ассоциации объединяет профильные вузы (РЭУ им. Г. В. Плеханова, ВГУИТ, РУДН) и отраслевых специалистов по оценке рецептур и стандартам.",
          links: [{ label: "Наука и регионы", href: pref + "science.html" }, { label: "Контакты", href: pref + "contacts.html" }]
        };
      }
      if(s.indexOf("член") > -1 || s.indexOf("вступ") > -1 || s.indexOf("контакт") > -1 || s.indexOf("почт") > -1){
        return {
          text: "Условия вступления и пакет документов направляются по запросу в Ассоциацию (sfpp@sfpp.ru). Решение о приёме принимает Президиум.",
          links: [{ label: "Обсудить членство", href: pref + "join.html" }, { label: "Контакты Ассоциации", href: pref + "contacts.html" }]
        };
      }
      return {
        text: "Уточните, пожалуйста, задачу: «НутриПротокол», «НутриДосье», «НеПростоЕда», «Поддержка.Tech», «Научно-экспертный совет», «Каталог 2027» или «Членство».",
        links: [{ label: "Подготовить бриф", href: pref + "join.html#brief-builder" }, { label: "Контакты", href: pref + "contacts.html" }]
      };
    }

    function openAdvisor(focusInput){
      panel.hidden = false;
      fab.setAttribute("aria-expanded", "true");
      window.dispatchEvent(new CustomEvent("advisor:open", { detail: { site: "sfpp" } }));
      if(focusInput) advInput.focus();
    }
    function closeAdvisor(){
      panel.hidden = true;
      fab.setAttribute("aria-expanded", "false");
      stopAdvisorVoice();
    }
    function submitQuery(q){
      var val = (q || "").trim();
      if(!val) return;
      pushMsg("user", val);
      window.dispatchEvent(new CustomEvent("advisor:query", { detail: { site: "sfpp", query: val } }));
      var res = answer(val);
      pushMsg("bot", res.text, res.links);
    }

    fab.addEventListener("click", function(){ if(panel.hidden) openAdvisor(true); else closeAdvisor(); });
    closeBtn.addEventListener("click", closeAdvisor);
    document.addEventListener("keydown", function(e){ if(e.key === "Escape" && !panel.hidden) closeAdvisor(); });

    if(ttsBtn){
      ttsBtn.addEventListener("click", function(){
        ttsEnabled = !ttsEnabled;
        ttsBtn.setAttribute("aria-pressed", ttsEnabled ? "true" : "false");
        if(!ttsEnabled) stopAdvisorVoice();
      });
    }

    if(micBtn && SpeechRec){
      var rec = null;
      var listening = false;
      micBtn.addEventListener("click", function(){
        if(activeProvider && typeof activeProvider.startListening === "function"){
          activeProvider.startListening();
          return;
        }
        if(listening && rec){ rec.stop(); return; }
        try{
          rec = new SpeechRec();
          rec.lang = "ru-RU";
          rec.interimResults = false;
          rec.maxAlternatives = 1;
          listening = true;
          micBtn.classList.add("is-listening");
          voiceStatus.textContent = "Слушаю ваш вопрос…";
          rec.onresult = function(ev){
            var transcript = ev.results && ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : "";
            voiceStatus.textContent = "";
            if(transcript){ advInput.value = transcript; submitQuery(transcript); advInput.value = ""; }
          };
          rec.onerror = function(){ voiceStatus.textContent = "Не удалось распознать речь — напишите вопрос или попробуйте ещё раз."; };
          rec.onend = function(){ listening = false; micBtn.classList.remove("is-listening"); };
          rec.start();
        }catch(err){
          listening = false;
          micBtn.classList.remove("is-listening");
          voiceStatus.textContent = "";
        }
      });
    }

    panel.querySelectorAll(".sfpp-advisor-chip").forEach(function(ch){
      ch.addEventListener("click", function(){ submitQuery(ch.getAttribute("data-q")); });
    });
    advForm.addEventListener("submit", function(e){
      e.preventDefault();
      var q = advInput.value.trim();
      if(!q) return;
      advInput.value = "";
      submitQuery(q);
    });
    document.querySelectorAll("[data-open-sfpp-advisor]").forEach(function(btn){
      btn.addEventListener("click", function(){ openAdvisor(true); });
    });
    document.querySelectorAll("[data-td-ask]").forEach(function(btn){
      btn.addEventListener("click", function(){
        openAdvisor(false);
        submitQuery(btn.getAttribute("data-td-ask"));
      });
    });

    function updateMobileFab(){
      if(window.innerWidth <= 768){
        fab.classList.toggle("is-visible-mobile", window.scrollY >= 420);
      } else {
        fab.classList.remove("is-visible-mobile");
      }
    }
    window.addEventListener("scroll", updateMobileFab, { passive: true });
    window.addEventListener("resize", updateMobileFab);
    updateMobileFab();

    window.SFPPAdvisorVoiceBridge = {
      version: "1.0",
      open: function(){ openAdvisor(true); },
      close: closeAdvisor,
      ask: function(query){ openAdvisor(false); submitQuery(query); },
      getVoiceSlot: function(){ voiceSlot.hidden = false; return voiceSlot; },
      registerVoiceProvider: function(provider){
        if(!provider || typeof provider !== "object") return false;
        activeProvider = provider;
        voiceSlot.hidden = false;
        voiceSlot.innerHTML = "";
        if(typeof provider.mount === "function"){
          provider.mount(voiceSlot, window.SFPPAdvisorVoiceBridge);
        }
        window.dispatchEvent(new CustomEvent("advisor:voice-provider-register", { detail: { site: "sfpp", name: provider.name || "external" } }));
        return true;
      }
    };
  }
  initSfppAdvisor();
})();

/* === News blog filters & sync from assets/news-feed.json === */
(function(){
  var root = document.querySelector("[data-news-blog]");
  if(!root) return;
  var grid = root.querySelector("[data-nb-grid]");
  var tabs = Array.prototype.slice.call(root.querySelectorAll("[data-nb-filter]"));
  var empty = root.querySelector("[data-nb-empty]");
  var updatedEl = root.querySelector("[data-nb-updated-label]");
  var RUBRICS = ["all","rbc","telegram","editorial","column"];
  var current = "all";

  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]; }); }

  function apply(filter){
    current = RUBRICS.indexOf(filter) >= 0 ? filter : "all";
    tabs.forEach(function(t){
      var on = t.getAttribute("data-nb-filter") === current;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
    });
    var shown = 0;
    if(grid){
      Array.prototype.forEach.call(grid.querySelectorAll("[data-nb-item]"), function(card){
        var ok = current === "all" || card.getAttribute("data-nb-cat") === current;
        card.hidden = !ok;
        if(ok) shown++;
      });
    }
    if(empty) empty.hidden = shown !== 0;
  }

  tabs.forEach(function(t){
    t.addEventListener("click", function(){ apply(t.getAttribute("data-nb-filter") || "all"); });
    t.addEventListener("keydown", function(e){
      if(e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var i = tabs.indexOf(t);
      var n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
      n.focus(); apply(n.getAttribute("data-nb-filter") || "all");
    });
  });

  function cardHtml(it){
    var cat = RUBRICS.indexOf(it.category) > 0 ? it.category : "editorial";
    var sub = "";
    if(it.links && it.links.length){
      sub = '<ul class="nb-sub" aria-label="Материалы выпуска">' + it.links.map(function(l){
        return '<li><a href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label) + '</a></li>';
      }).join("") + '</ul>';
    }
    return '<div class="nb-meta"><span class="nb-tag">' + esc(it.tag) + '</span><time datetime="' + esc(it.date) + '">' + esc(it.date_label) + '</time></div>'
      + '<h3>' + esc(it.title) + '</h3><p>' + esc(it.summary) + '</p>' + sub
      + '<div class="nb-foot"><span class="nb-source">' + esc(it.source) + '</span><a class="nb-link" href="' + esc(it.url) + '" target="_blank" rel="noopener noreferrer">' + esc(it.cta || "Читать") + '<span aria-hidden="true"> →</span></a></div>';
  }

  function updateCounts(items){
    RUBRICS.forEach(function(r){
      var el = root.querySelector('[data-nb-count="' + r + '"]');
      if(el) el.textContent = String(r === "all" ? items.length : items.filter(function(i){ return i.category === r; }).length);
    });
  }

  function sync(){
    if(!grid || typeof fetch !== "function") return;
    fetch("assets/news-feed.json", { cache: "no-cache" })
      .then(function(r){ if(!r.ok) throw new Error("feed"); return r.json(); })
      .then(function(data){
        if(!data || !Array.isArray(data.items)) return;
        var items = data.items.filter(function(i){ return i && i.id && i.title; });
        if(updatedEl && data.updated_label) updatedEl.textContent = data.updated_label;
        updateCounts(items);
        var prio = {column:0, telegram:1, editorial:2, rbc:3};
        items.sort(function(a,b){
          if(a.date !== b.date) return a.date < b.date ? 1 : -1;
          return (prio[a.category] || 0) - (prio[b.category] || 0);
        });
        var sig = function(it){ return [it.id, it.category, it.title, it.summary, it.url, it.date_label, it.tag].join("|"); };
        var existing = Array.prototype.slice.call(grid.querySelectorAll("[data-nb-item]"));
        var same = existing.length === items.length && existing.every(function(el, idx){
          return el.getAttribute("data-nb-id") === items[idx].id;
        });
        if(same){ apply(current); return; }
        var frag = document.createDocumentFragment();
        items.forEach(function(it){
          var cat = RUBRICS.indexOf(it.category) > 0 ? it.category : "editorial";
          var art = document.createElement("article");
          art.className = "nb-card is-" + cat;
          art.setAttribute("data-nb-item", "");
          art.setAttribute("data-nb-cat", cat);
          art.setAttribute("data-nb-id", it.id);
          art.innerHTML = cardHtml(it);
          frag.appendChild(art);
        });
        grid.innerHTML = "";
        grid.appendChild(frag);
        apply(current);
      })
      .catch(function(){ /* предразмеченная лента остаётся на странице */ });
  }

  apply("all");
  sync();
})();
