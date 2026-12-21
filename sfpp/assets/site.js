const FAQ=[
  {id:"A1",q:"Что такое СФПП? Чем вы занимаетесь?",answer:"Ассоциация «СФПП» объединяет разработчиков, производителей и дистрибьюторов специализированных и функциональных пищевых продуктов в России и странах ЕАЭС. Мы связываем науку с производством, формируем отраслевую позицию и помогаем подтверждать свойства продукции."},
  {id:"A2",q:"Кто руководит Ассоциацией?",answer:"Президент: Игорь Витальевич Минин. Исполнительный вице-президент: Олег Михайлович Омельченко. Вице-президент по работе с отраслевыми союзами: Роман Сергеевич Козырев."},
  {id:"A3",q:"Где вы находитесь? Как связаться?",answer:"Офис: Москва, ул. Щепкина, д. 29. Телефон +7 495 222-55-18. Официальная почта Ассоциации: sfpp@sfpp.ru. Для прямых заявок: omosfpp@outlook.com."},
  {id:"A7",q:"Есть ли у Ассоциации стратегия?",answer:"Стратегия 2027–2030 утверждена 16 сентября 2026 года. Приоритеты: доказательность, регулирование, наука и кадры, регионы и ингредиентные технологии."},
  {id:"D1",q:"Как научной организации начать сотрудничество?",answer:"Опишите направление исследований и предмет сотрудничества. Научная база Ассоциации включает РЭУ им. Г. В. Плеханова, ВГУИТ и РУДН."},
  {id:"D2",q:"В каких мероприятиях участвует Ассоциация?",answer:"В 2026 году СФПП организовала коллективную экспозицию на ЗОЖ-Экспо, участвовала в БИОПРОМ и представила отраслевые доклады на стратегических сессиях."},
  {id:"E1",q:"Нужен комментарий эксперта для СМИ",answer:"Опишите тему, формат и срок публикации. Запрос можно направить на sfpp@sfpp.ru или omosfpp@outlook.com."},
  {id:"E2",q:"Я из органа власти или отраслевого союза",answer:"Для запроса позиции отрасли подготовьте обращение и направьте его на официальную почту Ассоциации sfpp@sfpp.ru."},
  {id:"F1",q:"Ты бот или человек?",answer:"Это справочный навигатор по материалам сайта. Для прямого общения со специалистами используйте раздел «Контакты»."},
  {id:"F4",q:"Как связаться с человеком?",answer:"Напишите на sfpp@sfpp.ru или omosfpp@outlook.com либо позвоните: +7 495 222-55-18."},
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
    $("draft").value="Тема: "+TOPICS[k]+"\n\nЗдравствуйте!\n\n"+hints[k]+"\n\nОфициальная почта Ассоциации: sfpp@sfpp.ru\nДля прямых заявок: omosfpp@outlook.com\n\nПросим сообщить порядок дальнейшего взаимодействия.";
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
    "Для прямых заявок: omosfpp@outlook.com",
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
    $("brief-mail-direct").href=mailtoHref("omosfpp@outlook.com",data);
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
      priHref: "assets/sfpp-buklet.pdf",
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
      kicker: "Меры господдержки",
      title: "Поддержка.Tech",
      desc: "Самодиагностика инвестпроекта и навигация по федеральным и региональным мерам поддержки пищевой индустрии.",
      pts: [
        "Оценка готовности производственного или R&D-проекта",
        "Подбор релевантных программ и институтов развития",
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
      href: "assets/sfpp-buklet.pdf",
      cta: "Скачать каталог 2027"
    }
  };

  var ecoNodes = document.querySelectorAll("[data-sfpp-eco-node]");
  var ecoDetail = document.querySelector("[data-sfpp-eco-detail]");
  function renderEco(key){
    var item = ecoMap[key];
    if(!item || !ecoDetail) return;
    ecoNodes.forEach(function(n){ n.classList.toggle("is-active", n.getAttribute("data-sfpp-eco-node") === key); });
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
  ecoNodes.forEach(function(n){
    n.addEventListener("click", function(){ renderEco(n.getAttribute("data-sfpp-eco-node")); });
    n.addEventListener("keydown", function(ev){
      if(ev.key === "Enter" || ev.key === " "){ ev.preventDefault(); renderEco(n.getAttribute("data-sfpp-eco-node")); }
    });
  });

  function initSfppAdvisor(){
    if(document.querySelector(".sfpp-advisor-fab")) return;
    var isSub = location.pathname.indexOf("/nutriprotocol/") > -1 || location.pathname.indexOf("/nutridossier/") > -1;
    var pref = isSub ? "../" : "";

    var fab = document.createElement("button");
    fab.type = "button";
    fab.className = "sfpp-advisor-fab";
    fab.setAttribute("aria-expanded", "false");
    fab.setAttribute("aria-controls", "sfpp-advisor-panel");
    fab.innerHTML = '<span class="sfpp-advisor-dot" aria-hidden="true"></span><span>Советник СФПП</span>';

    var panel = document.createElement("aside");
    panel.className = "sfpp-advisor-panel";
    panel.id = "sfpp-advisor-panel";
    panel.hidden = true;
    panel.setAttribute("aria-label", "Цифровой советник СФПП");
    panel.innerHTML =
      '<div class="sfpp-advisor-head"><div><strong>Цифровой советник СФПП</strong><span>Навигация по сервисам, НутриПротоколу и каталогу 2027</span></div><button type="button" class="sfpp-advisor-close" aria-label="Закрыть советника">✕</button></div>' +
      '<div class="sfpp-advisor-feed" aria-live="polite"><div class="sfpp-advisor-msg bot">Здравствуйте! Помогу сориентироваться в направлениях Ассоциации «СФПП», маршруте «НутриПротокол», сервисах «НутриДосье», «НеПростоЕда» и «Поддержка.Tech», а также скачать каталог 2027 года. Выберите тему или напишите вопрос.</div></div>' +
      '<div class="sfpp-advisor-chips">' +
        '<button type="button" class="sfpp-advisor-chip" data-q="НутриПротокол">НутриПротокол</button>' +
        '<button type="button" class="sfpp-advisor-chip" data-q="НутриДосье">НутриДосье</button>' +
        '<button type="button" class="sfpp-advisor-chip" data-q="НеПростоЕда">НеПростоЕда</button>' +
        '<button type="button" class="sfpp-advisor-chip" data-q="Поддержка.Tech">Поддержка.Tech</button>' +
        '<button type="button" class="sfpp-advisor-chip" data-q="Каталог 2027">Каталог 2027</button>' +
        '<button type="button" class="sfpp-advisor-chip" data-q="Членство и контакты">Членство</button>' +
      '</div>' +
      '<form class="sfpp-advisor-form"><input type="text" placeholder="Например: НутриПротокол, гранты, членство..." aria-label="Вопрос советнику"><button type="submit">Найти</button></form>';

    document.body.appendChild(fab);
    document.body.appendChild(panel);

    var feed = panel.querySelector(".sfpp-advisor-feed");
    var closeBtn = panel.querySelector(".sfpp-advisor-close");
    var advForm = panel.querySelector(".sfpp-advisor-form");
    var advInput = advForm.querySelector("input");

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
    }

    function answer(q){
      var s = (q || "").toLowerCase();
      if(s.indexOf("протокол") > -1 || s.indexOf("клинич") > -1 || s.indexOf("исследован") > -1){
        return {
          text: "«НутриПротокол» описывает пять этапов доказательства свойств продукта: паспорт рецептуры, доклиническое досье, матрицу исследования, проверку данных и структурированный вывод.",
          links: [
            {label:"Открыть НутриПротокол", href: pref + "nutriprotocol/"},
            {label:"Написать по проекту", href:"mailto:omosfpp@outlook.com?subject=" + encodeURIComponent("Вопрос по НутриПротоколу")}
          ]
        };
      }
      if(s.indexOf("досье") > -1 || s.indexOf("состав") > -1 || s.indexOf("проверк") > -1){
        return {
          text: "«НутриДосье» (нутридосье.рф) помогает разобрать состав, производственные условия и доказательность заявленных свойств конкретной версии продукта.",
          links: [
            {label:"Открыть нутридосье.рф", href:"https://xn--d1achthjkdi0h.xn--p1ai/"},
            {label:"НутриПротокол", href: pref + "nutriprotocol/"}
          ]
        };
      }
      if(s.indexOf("непростоеда") > -1 || s.indexOf("покупател") > -1 || s.indexOf("полк") > -1){
        return {
          text: "«НеПростоЕда» (непростоеда.рф) — открытый сервис добровольной проверки продуктов для покупателей, дополняющий систему «Честный ЗНАК».",
          links: [{label:"Открыть непростоеда.рф", href:"https://xn--80ahca2bhagjll.xn--p1ai/"}]
        };
      }
      if(s.indexOf("поддержк") > -1 || s.indexOf("грант") > -1 || s.indexOf("субсид") > -1 || s.indexOf("инвест") > -1){
        return {
          text: "«Поддержка.Tech» (поддержка.tech) предназначен для самодиагностики инвестиционного проекта и навигации по федеральным и региональным мерам поддержки пищевой индустрии.",
          links: [{label:"Открыть поддержка.tech", href:"https://xn--80ahaefyxhn.tech/"}]
        };
      }
      if(s.indexOf("каталог") > -1 || s.indexOf("буклет") > -1 || s.indexOf("pdf") > -1){
        return {
          text: "Публичный каталог Ассоциации «СФПП» на 2027 год доступен для скачивания в PDF — в нём собраны направления работы, научная база и точки входа.",
          links: [{label:"Скачать каталог 2027 (PDF)", href: pref + "assets/sfpp-buklet.pdf"}]
        };
      }
      if(s.indexOf("членств") > -1 || s.indexOf("вступ") > -1 || s.indexOf("контакт") > -1 || s.indexOf("почт") > -1 || s.indexOf("лиценз") > -1){
        return {
          text: "Актуальные условия членства и пакет документов запрашиваются у Ассоциации (решение о приёме принимает Президиум). Официальная почта: sfpp@sfpp.ru; прямые заявки и лицензирование сервисов: omosfpp@outlook.com.",
          links: [
            {label:"Порядок вступления", href: pref + "join.html"},
            {label:"Написать sfpp@sfpp.ru", href:"mailto:sfpp@sfpp.ru?subject=" + encodeURIComponent("Членство в Ассоциации СФПП")},
            {label:"Написать omosfpp@outlook.com", href:"mailto:omosfpp@outlook.com?subject=" + encodeURIComponent("Прямая заявка СФПП")}
          ]
        };
      }
      return {
        text: "Могу подсказать по «НутриПротоколу», «НутриДосье», «НеПростоЕда», «Поддержка.Tech», каталогу 2027 года, научной базе (РЭУ, ВГУИТ, РУДН) или порядку вступления в Ассоциацию. Выберите тему ниже.",
        links: [
          {label:"НутриПротокол", href: pref + "nutriprotocol/"},
          {label:"Каталог 2027", href: pref + "assets/sfpp-buklet.pdf"}
        ]
      };
    }

    function openPanel(){ panel.hidden = false; fab.setAttribute("aria-expanded","true"); advInput.focus(); }
    function closePanel(){ panel.hidden = true; fab.setAttribute("aria-expanded","false"); }

    fab.addEventListener("click", function(){ if(panel.hidden) openPanel(); else closePanel(); });
    closeBtn.addEventListener("click", closePanel);
    document.querySelectorAll("[data-sfpp-advisor-open]").forEach(function(btn){
      btn.addEventListener("click", openPanel);
    });
    panel.querySelectorAll(".sfpp-advisor-chip").forEach(function(ch){
      ch.addEventListener("click", function(){
        var q = ch.getAttribute("data-q") || ch.textContent;
        pushMsg("user", q);
        var res = answer(q);
        pushMsg("bot", res.text, res.links);
      });
    });
    advForm.addEventListener("submit", function(ev){
      ev.preventDefault();
      var val = advInput.value.trim();
      if(!val) return;
      pushMsg("user", val);
      advInput.value = "";
      var res = answer(val);
      pushMsg("bot", res.text, res.links);
    });
  }

  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", initSfppAdvisor);
  else initSfppAdvisor();
})();
