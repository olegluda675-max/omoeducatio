const FAQ=[
  {id:"A1",q:"Что такое СФПП? Чем вы занимаетесь?",answer:"Ассоциация «СФПП» объединяет разработчиков, производителей и дистрибьюторов специализированных и функциональных пищевых продуктов в России и странах ЕАЭС. Мы связываем науку с производством, формируем отраслевую позицию и помогаем подтверждать свойства продукции."},
  {id:"A2",q:"Кто руководит Ассоциацией?",answer:"Президент: Игорь Витальевич Минин. Исполнительный вице-президент: Олег Михайлович Омельченко. Вице-президент по работе с отраслевыми союзами: Роман Сергеевич Козырев."},
  {id:"A3",q:"Где вы находитесь? Как связаться?",answer:"Офис: Москва, ул. Щепкина, д. 29. Телефон +7 495 222-55-18. Официальная почта Ассоциации: sfpp@sfpp.ru. Для прямых заявок: omosfpp@outlook.com."},
  {id:"A7",q:"Есть ли у Ассоциации стратегия?",answer:"Стратегия 2027–2030 утверждена 16 сентября 2026 года. Приоритеты: доказательность, регулирование, наука и кадры, регионы и ингредиентные технологии."},
  {id:"D1",q:"Как научной организации начать сотрудничество?",answer:"Опишите направление исследований и предмет сотрудничества. Научная база Ассоциации включает РЭУ им. Г. В. Плеханова, ВГУИТ и РУДН."},
  {id:"D2",q:"В каких мероприятиях участвует Ассоциация?",answer:"В 2026 году СФПП организовала коллективную экспозицию на ЗОЖ-Экспо, участвовала в БИОПРОМ и представила отраслевые доклады на стратегических сессиях."},
  {id:"E1",q:"Нужен комментарий эксперта для СМИ",answer:"Опишите тему, формат и срок публикации. Запрос можно направить на sfpp@sfpp.ru или omosfpp@outlook.com."},
  {id:"E2",q:"Я из органа власти или отраслевого союза",answer:"Для запроса позиции отрасли подготовьте обращение и направьте его на официальную почту Ассоциации sfpp@sfpp.ru."},
  {id:"F1",q:"Ты бот или человек?",answer:"Я сценарный помощник и показываю подготовленные ответы. Чтобы связаться с сотрудником, используйте контакты Ассоциации."},
  {id:"F4",q:"Как связаться с человеком?",answer:"Напишите на sfpp@sfpp.ru или omosfpp@outlook.com либо позвоните: +7 495 222-55-18."},
  {id:"F5",q:"Вопрос не распознан",answer:"Точного ответа нет. Откройте контакты Ассоциации. Сайт не отправляет обращения и не хранит персональные данные."},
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
    "Сайт не отправляет и не хранит эти сведения.",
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
    status.textContent="Бриф собран в браузере. Сайт ничего не отправил и не сохранил.";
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

/* Track A: nav-more dropdown close */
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
