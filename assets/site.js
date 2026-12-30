(function(){
  "use strict";

  // 1. Mobile menu
  var menuBtn = document.querySelector("[data-menu-btn]");
  var nav = document.querySelector("[data-nav]");
  if(menuBtn && nav){
    menuBtn.addEventListener("click", function(){
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function(link){
      link.addEventListener("click", function(){
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Interactive B2B Task Selector
  var b2bScenarios = {
    launch: {
      badges: ["НутриПротокол", "НутриДосье", "ТР ТС 021 / 022 / 027"],
      title: "Вывод нового или функционального продукта в федеральные сети",
      desc: "Выстраиваем доказательную базу от рецептуры и технологического паспорта до аргументов для категорийных менеджеров и экспертизы маркировки.",
      items: [
        "Сбор паспорта продукта и проверка стабильности заявленных свойств по конкретной версии рецептуры",
        "Пятиэтапный маршрут «НутриПротокол»: от доклинического обзора до матрицы исследования и структурированного вывода",
        "Проверка рисков по этикетке и заявлениям о пищевой ценности в России и ЕАЭС"
      ],
      effectTitle: "Что можно подготовить",
      effectText: "Комплект данных для обсуждения новинок с торговыми сетями и проверки обоснованности заявлений о свойствах продукта.",
      primaryHref: "sfpp/nutriprotocol/",
      primaryLabel: "Открыть НутриПротокол",
      secondaryHref: "https://нутридосье.рф/",
      secondaryLabel: "Открыть НутриДосье",
      prefillType: "Короткий лицензионный договор",
      prefillTopic: "Вывод функционального продукта в сети (НутриПротокол + НутриДосье)"
    },
    shelf: {
      badges: ["НеПростоЕда", "НутриДосье", "Доверие на полке"],
      title: "Прозрачность состава и доверие покупателя в точке продаж",
      desc: "Структурируем сведения о рецептуре, технологических условиях и заявленных свойствах продукта для покупателей и партнёров.",
      items: [
        "Демонстрация формата открытой карточки на «НеПростоЕда», без замены обязательной маркировки",
        "Разграничение состава, производственных условий и материалов о заявленных свойствах",
        "Подготовка структуры информации для хлебопечения, молочной и специализированной продукции"
      ],
      effectTitle: "Что можно подготовить",
      effectText: "Материалы для информирования покупателей и обсуждения состава продукта с дистрибьюторами.",
      primaryHref: "https://непростоеда.рф/",
      primaryLabel: "Открыть НеПростоЕда",
      secondaryHref: "https://нутридосье.рф/",
      secondaryLabel: "Посмотреть НутриДосье",
      prefillType: "Короткий лицензионный договор",
      prefillTopic: "Подключение продуктовой линейки к «НеПростоЕда» и «НутриДосье»"
    },
    grants: {
      badges: ["Поддержка.Tech", "Меры господдержки", "Инвестпроекты"],
      title: "Поиск грантов, субсидий и проектного финансирования на модернизацию",
      desc: "Помогаем оценить готовность производственного или R&D-проекта и системно подготовиться к диалогу с институтами развития.",
      items: [
        "Экспресс-диагностика проекта и подбор релевантных федеральных и региональных мер поддержки",
        "Структурирование пакета аргументов для Минпромторга, институтов развития и банковских программ",
        "Увязка технологической модернизации производства с повесткой биоэкономики и импортозамещения"
      ],
      effectTitle: "Что можно подготовить",
      effectText: "Перечень профильных программ и план подготовки заявки; решение о финансировании принимают соответствующие операторы.",
      primaryHref: "https://поддержка.tech/",
      primaryLabel: "Открыть Поддержка.Tech",
      secondaryHref: "#inquiry",
      secondaryLabel: "Запросить разбор проекта",
      prefillType: "Стратегическая сессия / аудит производства",
      prefillTopic: "Подготовка инвестпроекта к мерам государственной поддержки"
    },
    strategy: {
      badges: ["Ассоциация «СФПП»", "РЭУ им. Г. В. Плеханова", "R&D и стратегия"],
      title: "Научно-технологическое сопровождение и отраслевое позиционирование",
      desc: "Предлагаем проработку производственных задач с учётом управленческой практики, возможных форм научной кооперации и повестки Ассоциации «СФПП».",
      items: [
        "Стратегический аудит продуктового портфеля, рисков группы компаний и точек роста маржинальности",
        "Проработка возможной R&D-кооперации с профильными кафедрами (РЭУ им. Г. В. Плеханова, ВГУИТ, РУДН) и Научно-экспертным советом",
        "Участие в формировании отраслевых стандартов и диалоге с торговыми сетями и регуляторами"
      ],
      effectTitle: "Что можно подготовить",
      effectText: "Перечень управленческих задач и потенциальных партнёров для обсуждения; доступ к инфраструктуре определяется отдельными договорённостями.",
      primaryHref: "sfpp/",
      primaryLabel: "Материалы Ассоциации «СФПП»",
      secondaryHref: "#inquiry",
      secondaryLabel: "Запросить стратегическую сессию",
      prefillType: "Стратегическая сессия / аудит производства",
      prefillTopic: "Стратегическая сессия и научно-технологическое сопровождение предприятия"
    }
  };

  var b2bTabs = document.querySelectorAll("[data-b2b-tab]");
  var b2bStage = document.querySelector("[data-b2b-stage]");
  function renderB2B(key){
    var sc = b2bScenarios[key];
    if(!sc || !b2bStage) return;
    b2bTabs.forEach(function(btn){
      btn.setAttribute("aria-selected", btn.getAttribute("data-b2b-tab") === key ? "true" : "false");
    });
    var badgesEl = b2bStage.querySelector("[data-b2b-badges]");
    var titleEl = b2bStage.querySelector("[data-b2b-title]");
    var descEl = b2bStage.querySelector("[data-b2b-desc]");
    var listEl = b2bStage.querySelector("[data-b2b-list]");
    var effTitle = b2bStage.querySelector("[data-b2b-effect-title]");
    var effText = b2bStage.querySelector("[data-b2b-effect-text]");
    var priBtn = b2bStage.querySelector("[data-b2b-primary]");
    var secBtn = b2bStage.querySelector("[data-b2b-secondary]");
    var prefillBtn = b2bStage.querySelector("[data-b2b-prefill]");

    if(badgesEl){
      badgesEl.innerHTML = "";
      sc.badges.forEach(function(b, idx){
        var sp = document.createElement("span");
        sp.className = idx === 0 ? "stack-badge gold-pill" : "stack-badge";
        sp.textContent = b;
        badgesEl.appendChild(sp);
      });
    }
    if(titleEl) titleEl.textContent = sc.title;
    if(descEl) descEl.textContent = sc.desc;
    if(listEl){
      listEl.innerHTML = "";
      sc.items.forEach(function(it){
        var li = document.createElement("li");
        li.textContent = it;
        listEl.appendChild(li);
      });
    }
    if(effTitle) effTitle.textContent = sc.effectTitle;
    if(effText) effText.textContent = sc.effectText;
    if(priBtn){
      priBtn.setAttribute("href", sc.primaryHref);
      priBtn.textContent = sc.primaryLabel;
      if(sc.primaryHref.indexOf("http") === 0){
        priBtn.setAttribute("target","_blank");
        priBtn.setAttribute("rel","noopener noreferrer");
      } else {
        priBtn.removeAttribute("target");
        priBtn.removeAttribute("rel");
      }
    }
    if(secBtn){
      secBtn.setAttribute("href", sc.secondaryHref);
      secBtn.textContent = sc.secondaryLabel;
      if(sc.secondaryHref.indexOf("http") === 0){
        secBtn.setAttribute("target","_blank");
        secBtn.setAttribute("rel","noopener noreferrer");
      } else {
        secBtn.removeAttribute("target");
        secBtn.removeAttribute("rel");
      }
    }
    if(prefillBtn){
      prefillBtn.setAttribute("data-prefill-type", sc.prefillType);
      prefillBtn.setAttribute("data-prefill-topic", sc.prefillTopic);
    }
  }
  b2bTabs.forEach(function(btn){
    btn.addEventListener("click", function(){
      renderB2B(btn.getAttribute("data-b2b-tab"));
    });
  });

  // 3. Interactive SVG Ecosystem Diagram
  var ecoData = {
    nutriprotocol: {
      kicker: "Флагманский R&D-модуль",
      title: "НутриПротокол",
      desc: "Пятиэтапный научно-технологический маршрут планирования исследования свойств пищевого продукта — от паспорта рецептуры до структурированного вывода.",
      pts: [
        "Фиксация версии рецептуры, заявленного свойства и имеющихся материалов",
        "Оценка достаточности доклинической базы и формирование матрицы исследования",
        "Прозрачная архитектура доказательности для R&D, торговых сетей и научного совета"
      ],
      href: "sfpp/nutriprotocol/",
      cta: "Открыть НутриПротокол"
    },
    nutridossier: {
      kicker: "Проверка версии продукта",
      title: "НутриДосье",
      desc: "Открытая часть показывает структуру досье состава, условий производства и материалов о свойствах конкретной партии или версии продукта.",
      pts: [
        "Разграничение состава, стабильности функционального свойства и заявлений о пользе",
        "Пример структуры материалов для формирования паспорта в «НутриПротоколе»",
        "Удобный формат взаимодействия производителя, технолога и закупщика сети"
      ],
      href: "https://нутридосье.рф/",
      cta: "Перейти на нутридосье.рф"
    },
    neprostoeda: {
      kicker: "Доверие на полке",
      title: "НеПростоЕда",
      desc: "Открытый справочный ресурс о составе и заявленных свойствах продуктов; учебные карточки показывают формат информации.",
      pts: [
        "Витрина сведений о составе и заявленных свойствах продукта для покупателя",
        "Не заменяет государственную маркировку «Честный ЗНАК»",
        "Учебные карточки не подтверждают свойства реального продукта"
      ],
      href: "https://непростоеда.рф/",
      cta: "Перейти на непростоеда.рф"
    },
    support: {
      kicker: "Инвестиции и господдержка",
      title: "Поддержка.Tech",
      desc: "Навигатор мер государственной поддержки и самодиагностика готовности инвестиционных и R&D-проектов пищевой индустрии.",
      pts: [
        "Структурирование параметров проекта для федеральных и региональных программ",
        "Подготовка к переговорам с институтами развития и отраслевыми фондами",
        "Оценка узких мест до подачи официальной заявки"
      ],
      href: "https://поддержка.tech/",
      cta: "Перейти на поддержка.tech"
    },
    sfpp: {
      kicker: "Отраслевой контур",
      title: "Ассоциация «СФПП»",
      desc: "Объединение разработчиков, производителей и дистрибьюторов специализированных и функциональных пищевых продуктов в России и ЕАЭС.",
      pts: [
        "Согласованная позиция отрасли для торговых сетей и органов власти (B2B / B2G)",
        "Направления возможной научной кооперации с РЭУ им. Г. В. Плеханова, ВГУИТ, РУДН и НЭС",
        "Актуальный каталог возможностей Ассоциации на 2027 год"
      ],
      href: "sfpp/",
      cta: "Открыть раздел СФПП"
    }
  };

  var ecoNodes = document.querySelectorAll("[data-eco-node]");
  var ecoPanel = document.querySelector("[data-eco-detail]");
  function renderEco(key){
    var item = ecoData[key];
    if(!item || !ecoPanel) return;
    ecoNodes.forEach(function(n){
      n.classList.toggle("is-active", n.getAttribute("data-eco-node") === key);
    });
    var k = ecoPanel.querySelector("[data-eco-kicker]");
    var t = ecoPanel.querySelector("[data-eco-title]");
    var d = ecoPanel.querySelector("[data-eco-desc]");
    var pts = ecoPanel.querySelector("[data-eco-pts]");
    var link = ecoPanel.querySelector("[data-eco-link]");
    if(k) k.textContent = item.kicker;
    if(t) t.textContent = item.title;
    if(d) d.textContent = item.desc;
    if(pts){
      pts.innerHTML = "";
      item.pts.forEach(function(p){
        var li = document.createElement("li");
        li.textContent = p;
        pts.appendChild(li);
      });
    }
    if(link){
      link.setAttribute("href", item.href);
      link.textContent = item.cta;
      if(item.href.indexOf("http") === 0){
        link.setAttribute("target","_blank");
        link.setAttribute("rel","noopener noreferrer");
      } else {
        link.removeAttribute("target");
        link.removeAttribute("rel");
      }
    }
  }
  ecoNodes.forEach(function(n){
    n.addEventListener("click", function(){ renderEco(n.getAttribute("data-eco-node")); });
    n.addEventListener("keydown", function(ev){
      if(ev.key === "Enter" || ev.key === " "){
        ev.preventDefault();
        renderEco(n.getAttribute("data-eco-node"));
      }
    });
  });

  // 4. B2B Brief Builder
  var form = document.querySelector("[data-brief-form]");
  var preview = document.querySelector("[data-brief-preview]");
  var statusEl = document.querySelector("[data-brief-status]");
  var mailBtn = document.querySelector("[data-brief-mail]");

  function buildBrief(){
    if(!form || !preview) return "";
    var type = (form.querySelector("[name='type']") || {}).value || "";
    var ctx = (form.querySelector("[name='context']") || {}).value || "";
    var topic = ((form.querySelector("[name='topic']") || {}).value || "").trim();
    var notes = ((form.querySelector("[name='notes']") || {}).value || "").trim();
    var services = Array.prototype.slice.call(form.querySelectorAll("[name='service']:checked")).map(function(i){ return i.value; });

    var lines = [
      "Запрос с сайта omoeducation.online",
      "",
      "Направление обращения: " + type,
      "Профиль организации: " + ctx
    ];
    if(services.length) lines.push("Интересующие сервисы: " + services.join(", "));
    if(topic) lines.push("Задача предприятия: " + topic);
    if(notes) lines.push("Комментарий: " + notes);
    lines.push("", "Контакт для ответа (заполняется в письме): ");

    var text = lines.join("\n");
    preview.textContent = text;
    if(mailBtn){
      var subj = encodeURIComponent("B2B-запрос: " + type);
      var body = encodeURIComponent(text);
      mailBtn.setAttribute("href", "mailto:omosfpp@outlook.com?subject=" + subj + "&body=" + body);
    }
    return text;
  }

  if(form){
    form.addEventListener("input", buildBrief);
    form.addEventListener("change", buildBrief);
    buildBrief();
  }

  var programClearedServices = null;
  document.querySelectorAll("[data-b2b-prefill]").forEach(function(btn){
    btn.addEventListener("click", function(){
      if(!form) return;
      var tSel = form.querySelector("[name='type']");
      var topicInp = form.querySelector("[name='topic']");
      var pt = btn.getAttribute("data-prefill-type");
      var ptop = btn.getAttribute("data-prefill-topic");
      if(tSel && pt) tSel.value = pt;
      if(topicInp && ptop) topicInp.value = ptop;
      if(programClearedServices && pt === "Короткий лицензионный договор"){
        if(!form.querySelector("[name='service']:checked")){
          form.querySelectorAll("[name='service']").forEach(function(service){
            service.checked = programClearedServices.indexOf(service.value) !== -1;
          });
        }
        programClearedServices = null;
      }
      buildBrief();
      var target = document.getElementById("inquiry");
      if(target) target.scrollIntoView({behavior:"smooth"});
    });
  });

  // Educational inquiry: isolate the program CTA from the licensing defaults.
  var programCta = document.querySelector("#programs .program-callout a[href='#inquiry']");
  if(form && programCta){
    programCta.addEventListener("click", function(){
      var typeSel = form.querySelector("[name='type']");
      var topicInp = form.querySelector("[name='topic']");
      if(!programClearedServices){
        programClearedServices = Array.prototype.slice.call(form.querySelectorAll("[name='service']:checked")).map(function(service){ return service.value; });
      }
      if(typeSel) typeSel.value = "Научное и образовательное сотрудничество";
      if(topicInp && topicInp.value === "Вывод функционального продукта в сети (НутриПротокол + НутриДосье)"){
        topicInp.value = "";
      }
      form.querySelectorAll("[name='service']").forEach(function(service){
        service.checked = false;
      });
      buildBrief();
    });
  }

  var copyBtn = document.querySelector("[data-brief-copy]");
  if(copyBtn){
    copyBtn.addEventListener("click", function(){
      var txt = buildBrief();
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(txt).then(function(){
          if(statusEl) statusEl.textContent = "Текст запроса скопирован в буфер обмена.";
        });
      }
    });
  }
  var dlBtn = document.querySelector("[data-brief-download]");
  if(dlBtn){
    dlBtn.addEventListener("click", function(){
      var txt = buildBrief();
      var blob = new Blob([txt], {type:"text/plain;charset=utf-8"});
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url; a.download = "b2b-zapros-omoeducation.txt";
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function(){ URL.revokeObjectURL(url); }, 1000);
      if(statusEl) statusEl.textContent = "Файл запроса сохранён.";
    });
  }
  var printBtn = document.querySelector("[data-brief-print]");
  if(printBtn){
    printBtn.addEventListener("click", function(){ window.print(); });
  }

  // 5. Built-in Digital Advisor Bot
  var fab = document.querySelector("[data-advisor-open]");
  var panel = document.querySelector("[data-advisor-panel]");
  var closeBtn = document.querySelector("[data-advisor-close]");
  var feed = document.querySelector("[data-advisor-feed]");
  var advForm = document.querySelector("[data-advisor-form]");
  var advInput = document.querySelector("[data-advisor-input]");

  function addAdvisorMsg(role, text, links){
    if(!feed) return;
    var div = document.createElement("div");
    div.className = "advisor-msg " + role;
    var p = document.createElement("div");
    p.textContent = text;
    div.appendChild(p);
    if(links && links.length){
      var act = document.createElement("div");
      act.className = "advisor-msg-actions";
      links.forEach(function(l){
        var a = document.createElement("a");
        a.href = l.href;
        a.textContent = l.label;
        if(l.href.indexOf("http") === 0){
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        act.appendChild(a);
      });
      div.appendChild(act);
    }
    feed.appendChild(div);
    feed.scrollTop = feed.scrollHeight;
  }

  function resolveAdvisor(q){
    var s = (q || "").toLowerCase();
    var eduLinks = [
      {label:"Программы на сайте", href:"#programs"},
      {label:"Обсудить программу", href:"mailto:omosfpp@outlook.com?subject=" + encodeURIComponent("Авторские программы: обучение и консалтинг")}
    ];
    var eduGeneral = /(обуч|программ|образовательн|образовани|учебн|семинар|мастер-класс|тренинг|лекци|преподав|росбиотех)/.test(s) || /(^|[^а-яё])курс/.test(s);
    var eduAudience = /(собственник|владельц|руководител|директор|управленческ[а-яё]* команд|обучить команду|для команд|университет|вуз|кафедр|магистратур|студент)/.test(s);
    var eduNamed = /(стратегическ[а-яё]* маркетинг|управление fmcg|стратегия и управляемость|трансфер[а-яё]* технолог)/.test(s);
    var namesService = /(протокол|досье|непростоеда|поддержк|лиценз|каталог|грант|субсид)/.test(s);
    var namesProduct = /(протокол|досье|непростоеда|поддержк|каталог|грант|субсид)/.test(s);
    if((eduGeneral || eduNamed) ? !namesProduct : (eduAudience && !namesService)){
      if(/(собственник|владельц|стратегия и управляемость)/.test(s)){
        return {
          text: "Для собственников предназначена авторская программа «Стратегия и управляемость»: роль владельца, система контроля, полномочия команды и следующий этап компании. Это отдельный контур сопровождения собственника. Состав, календарь и условия согласуются после разбора задачи.",
          links: eduLinks
        };
      }
      if(/(управленческ[а-яё]* команд|управление fmcg|команд)/.test(s)){
        return {
          text: "Для управленческих команд предназначена авторская программа «Управление FMCG-бизнесом»: экономика предприятия, портфель, цена, коммерческая система, спрос и поставки, ответственность команды. Результат — план прибыльного роста и общие показатели функций. Состав, календарь и условия согласуются после разбора задачи.",
          links: eduLinks
        };
      }
      if(/(университет|вуз|кафедр|магистратур|трансфер|студент)/.test(s)){
        return {
          text: "Для университетов предназначена программа «Трансфер технологий и отраслевые кейсы»: гостевые модули, проектная работа студентов и связь разработок с задачами индустрии. Формат согласуется с кафедрой или центром трансфера. Есть и практика управленческой магистратуры РОСБИОТЕХ: девять групп, более 300 участников.",
          links: eduLinks
        };
      }
      if(/(руководител|директор|стратегическ[а-яё]* маркетинг)/.test(s)){
        return {
          text: "Для руководителей предназначена авторская программа «Стратегический маркетинг» — для генеральных, коммерческих и маркетинговых директоров FMCG. Результат работы — карта приоритетов роста и план проверки гипотез на материале компании. Состав, календарь и условия согласуются после разбора задачи.",
          links: eduLinks
        };
      }
      return {
        text: "Авторские программы для собственников, руководителей и университетов: «Стратегический маркетинг» для руководителей, «Управление FMCG-бизнесом» для управленческих команд, «Стратегия и управляемость» для собственников и «Трансфер технологий и отраслевые кейсы» для университетов. Возможны разбор одной управленческой задачи, модульная программа или серия встреч с собственником. Состав, календарь и условия согласуются после разбора задачи.",
        links: eduLinks
      };
    }
    if(s.indexOf("протокол") > -1 || s.indexOf("клинич") > -1 || s.indexOf("исследован") > -1){
      return {
        text: "«НутриПротокол» показывает пять этапов планирования исследования свойств продукта: паспорт рецептуры, оценку доклинической базы, матрицу исследования, проверку данных и структурированный вывод. Это не заменяет проведение исследований и экспертную оценку.",
        links: [
          {label:"Открыть НутриПротокол", href:"sfpp/nutriprotocol/"},
          {label:"Запросить лицензию", href:"mailto:omosfpp@outlook.com?subject=" + encodeURIComponent("Запрос по НутриПротоколу")}
        ]
      };
    }
    if(s.indexOf("досье") > -1 || s.indexOf("состав") > -1 || s.indexOf("рецептур") > -1 || s.indexOf("хлеб") > -1 || s.indexOf("функционал") > -1 || s.indexOf("сети") > -1 || s.indexOf("ритейл") > -1){
      return {
        text: "Для подготовки материалов о функциональном продукте можно использовать «НутриДосье» и «НутриПротокол»: структурировать сведения о составе и свойствах конкретной версии продукта и спланировать их проверку. Требования ТР ТС и обязательная оценка соответствия сохраняются.",
        links: [
          {label:"Открыть НутриДосье", href:"https://нутридосье.рф/"},
          {label:"Открыть НутриПротокол", href:"sfpp/nutriprotocol/"},
          {label:"Написать О. М. Омельченко", href:"mailto:omosfpp@outlook.com?subject=" + encodeURIComponent("Вывод продукта в сети")}
        ]
      };
    }
    if(s.indexOf("непростоеда") > -1 || s.indexOf("полк") > -1 || s.indexOf("покупател") > -1){
      return {
        text: "«НеПростоЕда» — открытый ресурс информации о составе и заявленных свойствах продуктов. Учебные карточки показывают формат сведений; они не подтверждают свойства реальных продуктов и не заменяют маркировку «Честный ЗНАК».",
        links: [
          {label:"Открыть НеПростоЕда", href:"https://непростоеда.рф/"},
          {label:"Обсудить подключение", href:"mailto:omosfpp@outlook.com?subject=" + encodeURIComponent("Подключение к НеПростоЕда")}
        ]
      };
    }
    if(s.indexOf("поддержк") > -1 || s.indexOf("грант") > -1 || s.indexOf("субсид") > -1 || s.indexOf("инвест") > -1 || s.indexOf("модерниз") > -1){
      return {
        text: "Сервис «Поддержка.Tech» помогает оценить готовность производственного проекта, подобрать федеральные и региональные меры господдержки и подготовить аргументацию для институтов развития.",
        links: [
          {label:"Открыть Поддержка.Tech", href:"https://поддержка.tech/"},
          {label:"Запросить разбор проекта", href:"mailto:omosfpp@outlook.com?subject=" + encodeURIComponent("Меры господдержки для производства")}
        ]
      };
    }
    if(s.indexOf("лиценз") > -1 || s.indexOf("договор") > -1 || s.indexOf("цен") > -1 || s.indexOf("стоимост") > -1 || s.indexOf("рцис") > -1){
      return {
        text: "Цифровые сервисы «НутриПротокол», «НутриДосье», «НеПростоЕда» и «Поддержка.Tech» — авторские разработки О. М. Омельченко. Открытые разделы доступны для ознакомления; предмет коммерческого внедрения, лицензия и доступ к закрытым функциям согласуются отдельно.",
        links: [
          {label:"Перейти к форме запроса", href:"#inquiry"},
          {label:"Запросить условия лицензии", href:"mailto:omosfpp@outlook.com?subject=" + encodeURIComponent("Короткий лицензионный договор")}
        ]
      };
    }
    if(s.indexOf("членств") > -1 || s.indexOf("сфпп") > -1 || s.indexOf("ассоциац") > -1 || s.indexOf("вступ") > -1){
      return {
        text: "По вопросам членства, партнёрства и каталога Ассоциации «СФПП» на 2027 год можно перейти в раздел материалов Ассоциации или направить обращение на официальную почту sfpp@sfpp.ru.",
        links: [
          {label:"Материалы СФПП", href:"sfpp/"},
          {label:"Написать в СФПП", href:"mailto:sfpp@sfpp.ru?subject=" + encodeURIComponent("Членство и партнёрство в Ассоциации СФПП")}
        ]
      };
    }
    if(s.indexOf("контакт") > -1 || s.indexOf("почт") > -1 || s.indexOf("связ") > -1 || s.indexOf("телеграм") > -1 || s.indexOf("аудит") > -1 || s.indexOf("сесси") > -1 || s.indexOf("выступл") > -1){
      return {
        text: "Для прямых B2B-заявок, стратегических сессий, аудита и лицензирования сервисов — omosfpp@outlook.com или Telegram @omo_education. Для официальных обращений в Ассоциацию «СФПП» — sfpp@sfpp.ru.",
        links: [
          {label:"Написать omosfpp@outlook.com", href:"mailto:omosfpp@outlook.com?subject=" + encodeURIComponent("Обращение с сайта omoeducation.online")},
          {label:"Telegram @omo_education", href:"https://t.me/omo_education"}
        ]
      };
    }
    return {
      text: "Могу подобрать решение под задачу вашего пищевого предприятия: «НутриПротокол» для доказательности рецептур, «НутриДосье» для проверки версии продукта, «НеПростоЕда» для доверия на полке, «Поддержка.Tech» для мер господдержки или стратегическую сессию. Выберите тему ниже или опишите задачу.",
      links: [
        {label:"НутриПротокол", href:"sfpp/nutriprotocol/"},
        {label:"Подготовить запрос", href:"#inquiry"}
      ]
    };
  }

  var SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  var ttsEnabled = false;
  var activeProvider = null;
  var ttsBtn = document.querySelector("[data-advisor-tts]");
  var micBtn = document.querySelector("[data-advisor-mic]");
  var voiceSlot = document.getElementById("advisor-voice-slot");
  var voiceStatus = document.querySelector("[data-advisor-voice-status]");

  if(ttsBtn) ttsBtn.hidden = false;
  if(micBtn && SpeechRec) micBtn.hidden = false;

  var advisorVoiceFiles = {
    "Здравствуйте! Подскажу, как выстроить доказательную базу рецептуры («НутриПротокол» и «НутриДосье»), подготовить проект к господдержке («Поддержка.Tech») или оформить лицензию для вашего предприятия. Выберите тему или задайте вопрос.": "omo-00-greeting.mp3",
    "Могу подобрать решение под задачу вашего пищевого предприятия: «НутриПротокол» для доказательности рецептур, «НутриДосье» для проверки версии продукта, «НеПростоЕда» для доверия на полке, «Поддержка.Tech» для мер господдержки или стратегическую сессию. Выберите тему ниже или опишите задачу.": "omo-01-default.mp3",
    "«НутриПротокол» выстраивает пять этапов доказательства свойств продукта: паспорт рецептуры, оценку доклинической базы, матрицу исследования, проверку данных и структурированный вывод. Помогает R&D-командам и при переговорах с торговыми сетями.": "omo-02-nutriprotocol.mp3",
    "Для вывода функционального продукта в торговые сети оптимальна связка «НутриДосье» + «НутриПротокол»: фиксируем состав и стабильность свойства конкретной версии продукта, а затем выстраиваем доказательную базу для закупщиков и маркировки по ТР ТС.": "omo-03-dossier.mp3",
    "«НеПростоЕда» — открытый сервис прозрачности и доверия на полке. Помогает покупателю проверить аргументацию состава и усиливает доверие к бренду в дополнение к системе «Честный ЗНАК».": "omo-04-neprostoeda.mp3",
    "Сервис «Поддержка.Tech» помогает оценить готовность производственного проекта, подобрать федеральные и региональные меры господдержки и подготовить аргументацию для институтов развития.": "omo-05-podderzhka.mp3",
    "Цифровые сервисы «НутриПротокол», «НутриДосье», «НеПростоЕда» и «Поддержка.Tech» — авторские разработки О. М. Омельченко, доступные для коммерческого внедрения по короткому лицензионному договору. Условия согласуются под масштаб продуктовой линейки предприятия.": "omo-06-license.mp3",
    "По вопросам членства, партнёрства и каталога Ассоциации «СФПП» на 2027 год можно перейти в раздел материалов Ассоциации или направить обращение на официальную почту sfpp@sfpp.ru.": "omo-07-membership.mp3",
    "Для прямых B2B-заявок, стратегических сессий, аудита и лицензирования сервисов — omosfpp@outlook.com или Telegram @omo_education. Для официальных обращений в Ассоциацию «СФПП» — sfpp@sfpp.ru.": "omo-08-contacts.mp3",
    "Авторские программы для собственников, руководителей и университетов: «Стратегический маркетинг» для руководителей, «Управление FMCG-бизнесом» для управленческих команд, «Стратегия и управляемость» для собственников и «Трансфер технологий и отраслевые кейсы» для университетов. Возможны разбор одной управленческой задачи, модульная программа или серия встреч с собственником. Состав, календарь и условия согласуются после разбора задачи.": "omo-09-programs.mp3",
    "Для руководителей предназначена авторская программа «Стратегический маркетинг» — для генеральных, коммерческих и маркетинговых директоров FMCG. Результат работы — карта приоритетов роста и план проверки гипотез на материале компании. Состав, календарь и условия согласуются после разбора задачи.": "omo-10-leaders.mp3",
    "Для управленческих команд предназначена авторская программа «Управление FMCG-бизнесом»: экономика предприятия, портфель, цена, коммерческая система, спрос и поставки, ответственность команды. Результат — план прибыльного роста и общие показатели функций. Состав, календарь и условия согласуются после разбора задачи.": "omo-11-teams.mp3",
    "Для собственников предназначена авторская программа «Стратегия и управляемость»: роль владельца, система контроля, полномочия команды и следующий этап компании. Это отдельный контур сопровождения собственника. Состав, календарь и условия согласуются после разбора задачи.": "omo-12-owners.mp3",
    "Для университетов предназначена программа «Трансфер технологий и отраслевые кейсы»: гостевые модули, проектная работа студентов и связь разработок с задачами индустрии. Формат согласуется с кафедрой или центром трансфера. Есть и практика управленческой магистратуры РОСБИОТЕХ: девять групп, более 300 участников.": "omo-13-universities.mp3"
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
  var advisorVoiceParts = ["advisor-voice-omo-00-greeting.js", "advisor-voice-omo-01-default.js", "advisor-voice-omo-02-nutriprotocol.js", "advisor-voice-omo-03-dossier.js", "advisor-voice-omo-04-neprostoeda.js", "advisor-voice-omo-05-podderzhka.js", "advisor-voice-omo-06-license.js", "advisor-voice-omo-07-membership.js", "advisor-voice-omo-08-contacts.js", "advisor-voice-omo-09-programs.js", "advisor-voice-omo-10-leaders.js", "advisor-voice-omo-11-teams.js", "advisor-voice-omo-12-owners.js", "advisor-voice-omo-13-universities.js"];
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
    if(!file){ if(voiceStatus) voiceStatus.textContent = "Обновлённый ответ доступен в текстовом виде."; return; }
    if(voiceStatus) voiceStatus.textContent = "";
    if(typeof window.Audio === "undefined") return;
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
      var p = a.play();
      if(p && typeof p.catch === "function") p.catch(function(){});
    }catch(e){}
  }

  function submitAdvisorQuery(q){
    var val = (q || "").trim();
    if(!val) return;
    addAdvisorMsg("user", val);
    window.dispatchEvent(new CustomEvent("advisor:query", { detail: { site: "omo", query: val } }));
    var ans = resolveAdvisor(val);
    addAdvisorMsg("bot", ans.text, ans.links);
    speakText(ans.text);
  }

  function openAdvisor(focusInput){
    if(!panel) return;
    panel.hidden = false;
    if(fab) fab.setAttribute("aria-expanded","true");
    window.dispatchEvent(new CustomEvent("advisor:open", { detail: { site: "omo" } }));
    if(focusInput !== false && advInput) advInput.focus();
  }
  function closeAdvisor(){
    if(!panel) return;
    panel.hidden = true;
    if(fab) fab.setAttribute("aria-expanded","false");
    stopAdvisorVoice();
  }

  document.querySelectorAll("[data-advisor-open]").forEach(function(btn){
    btn.addEventListener("click", function(){
      if(panel && !panel.hidden && btn === fab) closeAdvisor();
      else openAdvisor(true);
    });
  });
  if(closeBtn) closeBtn.addEventListener("click", closeAdvisor);
  document.addEventListener("keydown", function(e){ if(e.key === "Escape" && panel && !panel.hidden) closeAdvisor(); });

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
        if(voiceStatus) voiceStatus.textContent = "Слушаю ваш вопрос…";
        rec.onresult = function(ev){
          var transcript = ev.results && ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : "";
          if(voiceStatus) voiceStatus.textContent = "";
          if(transcript){ advInput.value = ""; submitAdvisorQuery(transcript); }
        };
        rec.onerror = function(){ if(voiceStatus) voiceStatus.textContent = "Не удалось распознать речь — напишите вопрос или попробуйте ещё раз."; };
        rec.onend = function(){ listening = false; micBtn.classList.remove("is-listening"); };
        rec.start();
      }catch(err){
        listening = false;
        micBtn.classList.remove("is-listening");
        if(voiceStatus) voiceStatus.textContent = "";
      }
    });
  }

  document.querySelectorAll("[data-advisor-chip]").forEach(function(chip){
    chip.addEventListener("click", function(){
      submitAdvisorQuery(chip.getAttribute("data-advisor-chip") || chip.textContent);
    });
  });

  if(advForm && advInput){
    advForm.addEventListener("submit", function(ev){
      ev.preventDefault();
      var val = advInput.value.trim();
      if(!val) return;
      advInput.value = "";
      submitAdvisorQuery(val);
    });
  }

  function updateMobileFab(){
    if(!fab) return;
    if(window.innerWidth <= 768){
      fab.classList.toggle("is-visible-mobile", window.scrollY >= 420);
    } else {
      fab.classList.remove("is-visible-mobile");
    }
  }
  window.addEventListener("scroll", updateMobileFab, { passive: true });
  window.addEventListener("resize", updateMobileFab);
  updateMobileFab();

  window.OMOAdvisorVoiceBridge = {
    version: "1.0",
    open: function(){ openAdvisor(true); },
    close: closeAdvisor,
    ask: function(query){ openAdvisor(false); submitAdvisorQuery(query); },
    getVoiceSlot: function(){ if(voiceSlot) voiceSlot.hidden = false; return voiceSlot; },
    registerVoiceProvider: function(provider){
      if(!provider || typeof provider !== "object") return false;
      activeProvider = provider;
      if(voiceSlot){
        voiceSlot.hidden = false;
        voiceSlot.innerHTML = "";
        if(typeof provider.mount === "function"){
          provider.mount(voiceSlot, window.OMOAdvisorVoiceBridge);
        }
      }
      window.dispatchEvent(new CustomEvent("advisor:voice-provider-register", { detail: { site: "omo", name: provider.name || "external" } }));
      return true;
    }
  };

  // Initialize default states
  renderB2B("launch");
  renderEco("nutriprotocol");

  // --- Author Telegram Column & Ecosystem Chronicle Feed ---
  var feedGrid = document.querySelector("[data-feed-grid]");
  var feedTabs = Array.prototype.slice.call(document.querySelectorAll("[data-feed-filter]"));
  var feedUpdatedEl = document.querySelector("[data-feed-updated-label]");
  var currentFeedFilter = "all";

  function applyFeedFilter(filter){
    currentFeedFilter = filter || "all";
    feedTabs.forEach(function(tab){
      var active = tab.getAttribute("data-feed-filter") === currentFeedFilter;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });
    if(!feedGrid) return;
    var cards = feedGrid.querySelectorAll("[data-feed-item]");
    cards.forEach(function(card){
      var cat = card.getAttribute("data-feed-cat");
      var show = currentFeedFilter === "all" || cat === currentFeedFilter;
      card.hidden = !show;
    });
  }

  feedTabs.forEach(function(tab){
    tab.addEventListener("click", function(){
      applyFeedFilter(tab.getAttribute("data-feed-filter") || "all");
    });
  });

  function createFeedCard(item){
    var art = document.createElement("article");
    var isTg = item.category === "telegram";
    art.className = "feed-card" + (item.featured ? " feed-card-featured" : "") + (isTg ? " is-telegram" : " is-integration");
    art.setAttribute("data-feed-item", "");
    art.setAttribute("data-feed-cat", item.category || "integration");
    art.setAttribute("data-feed-id", item.id || "");

    var meta = document.createElement("div");
    meta.className = "feed-card-meta";
    var tag = document.createElement("span");
    tag.className = "feed-tag";
    tag.textContent = item.tag || "";
    var tm = document.createElement("time");
    tm.setAttribute("datetime", item.date || "");
    tm.textContent = item.date_label || item.date || "";
    meta.appendChild(tag);
    meta.appendChild(tm);

    var h3 = document.createElement("h3");
    h3.textContent = item.title || "";
    var p = document.createElement("p");
    p.textContent = item.summary || "";

    var foot = document.createElement("div");
    foot.className = "feed-card-foot";
    var a = document.createElement("a");
    a.className = "feed-link";
    a.href = item.url || "#top";
    if(/^https?:\/\//i.test(a.getAttribute("href") || "") || /\.pdf$/i.test(a.getAttribute("href") || "")){
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    a.textContent = (item.cta || "Подробнее") + " →";
    foot.appendChild(a);

    art.appendChild(meta);
    art.appendChild(h3);
    art.appendChild(p);
    art.appendChild(foot);
    return art;
  }

  function syncFeedFromFile(){
    if(!feedGrid || typeof fetch !== "function") return;
    fetch("assets/feed.json", { cache: "no-cache" })
      .then(function(r){ return r.ok ? r.json() : null; })
      .then(function(data){
        if(!data || !Array.isArray(data.items) || !data.items.length) return;
        var existingIds = Array.prototype.slice.call(feedGrid.querySelectorAll("[data-feed-item]")).map(function(el){
          return el.getAttribute("data-feed-id");
        }).join(",");
        var incomingIds = data.items.map(function(it){ return it.id; }).join(",");
        if(feedUpdatedEl && data.updated_label){
          feedUpdatedEl.textContent = data.updated_label;
        }
        var countAll = data.items.length;
        var countTg = data.items.filter(function(it){ return it.category === "telegram"; }).length;
        var countInt = data.items.filter(function(it){ return it.category === "integration"; }).length;
        var elAll = document.querySelector('[data-feed-count="all"]');
        var elTg = document.querySelector('[data-feed-count="telegram"]');
        var elInt = document.querySelector('[data-feed-count="integration"]');
        if(elAll) elAll.textContent = String(countAll);
        if(elTg) elTg.textContent = String(countTg);
        if(elInt) elInt.textContent = String(countInt);
        if(existingIds !== incomingIds){
          feedGrid.innerHTML = "";
          data.items.forEach(function(item){
            feedGrid.appendChild(createFeedCard(item));
          });
          applyFeedFilter(currentFeedFilter);
        }
      })
      .catch(function(){ /* static fallback already rendered */ });
  }

  syncFeedFromFile();

})();
