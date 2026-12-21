(() => {
  "use strict";

  const nav = document.getElementById("site-nav");
  const toggle = document.querySelector(".menu-toggle");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("open", open);
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("open");
      });
    });
  }

  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll(".nav a[href^='#']")];
  const markNav = () => {
    const y = window.scrollY + 110;
    let current = sections[0]?.id;
    for (const section of sections) {
      if (section.offsetTop <= y) current = section.id;
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) {
      current = sections[sections.length - 1]?.id || current;
    }
    navLinks.forEach((link) => {
      link.setAttribute("aria-current", link.getAttribute("href") === `#${current}` ? "true" : "false");
    });
  };
  window.addEventListener("scroll", markNav, { passive: true });
  markNav();

  const form = document.getElementById("inquiry-form");
  if (!form) return;

  const typeLabels = {
    speaking: "Приглашение к выступлению",
    council: "Экспертный совет / отраслевая экспертиза",
    research: "Научное или образовательное сотрудничество",
    license: "Короткий лицензионный договор на цифровые сервисы",
  };
  const audienceLabels = {
    company: "Компания пищевой промышленности или FMCG",
    university: "Университет или научная организация",
    association: "Отраслевое объединение или институт развития",
    media: "СМИ или организатор мероприятия",
    other: "Иной профессиональный контекст",
  };
  const formatLabels = {
    online: "Онлайн",
    offline: "Очно",
    hybrid: "Смешанный формат",
    written: "Письменная экспертная позиция",
    discuss: "Формат нужно согласовать",
  };
  const serviceLabels = {
    nutridossier: "НутриДосье",
    neprostoeda: "НеПростоЕда",
    support: "Поддержка.Tech",
    bundle: "Комплект цифровых сервисов",
  };

  const fields = {
    type: form.elements.namedItem("inquiry-type"),
    audience: form.elements.namedItem("inquiry-audience"),
    format: form.elements.namedItem("inquiry-format"),
    service: form.elements.namedItem("inquiry-service"),
    topic: form.elements.namedItem("inquiry-topic"),
    notes: form.elements.namedItem("inquiry-notes"),
  };
  const serviceWrap = document.getElementById("license-service");
  const output = document.getElementById("brief-text");
  const status = document.getElementById("brief-status");
  const printRoot = document.getElementById("print-brief");

  const selectedServices = () =>
    [...form.querySelectorAll("input[name='inquiry-service']:checked")].map((el) => serviceLabels[el.value] || el.value);

  const syncLicense = () => {
    const isLicense = fields.type.value === "license";
    serviceWrap.hidden = !isLicense;
  };

  const buildBrief = () => {
    const type = typeLabels[fields.type.value] || "Профессиональное обращение";
    const audience = audienceLabels[fields.audience.value] || "Не указан";
    const format = formatLabels[fields.format.value] || "Не указан";
    const topic = (fields.topic.value || "").trim() || "Тема будет уточнена в переписке.";
    const notes = (fields.notes.value || "").trim();
    const services = selectedServices();
    const lines = [
      "БРИФ ПРОФЕССИОНАЛЬНОГО ОБРАЩЕНИЯ",
      "Олег Михайлович Омельченко",
      "Персональный сайт: https://omoeducation.online/",
      "",
      `Тип обращения: ${type}`,
      `Контекст: ${audience}`,
      `Предпочтительный формат: ${format}`,
    ];
    if (fields.type.value === "license") {
      lines.push(`Цифровые сервисы: ${services.length ? services.join(", ") : "состав будет уточнён"}`);
      lines.push("Основание: короткий лицензионный договор на личные объекты интеллектуальной собственности.");
      lines.push("Сервисы используются добровольно и не заменяют государственные реестры и процедуры: ФСА, Честный ЗНАК, ТР ТС.");
    }
    lines.push("", "Тема / задача:", topic);
    if (notes) lines.push("", "Дополнительные сведения без персональных данных:", notes);
    lines.push(
      "",
      "Контакты для ответа указываются отправителем в собственном письме.",
      "Этот бриф сформирован в браузере. Сайт не собирает, не хранит и не передаёт персональные данные."
    );
    return lines.join("\n");
  };

  const render = () => {
    syncLicense();
    const text = buildBrief();
    output.value = text;
    if (printRoot) printRoot.textContent = text;
    const mailto = document.getElementById("brief-mailto");
    if (mailto) {
      const subject = encodeURIComponent(`Обращение: ${typeLabels[fields.type.value] || "сотрудничество"}`);
      mailto.href = `mailto:omosfpp@outlook.com?subject=${subject}&body=${encodeURIComponent(text)}`;
    }
  };

  form.addEventListener("input", render);
  form.addEventListener("change", render);
  form.addEventListener("submit", (event) => event.preventDefault());
  render();

  const setStatus = (message) => {
    status.textContent = message;
  };

  document.getElementById("brief-copy")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(output.value);
      setStatus("Текст брифа скопирован. Его можно вставить в письмо.");
    } catch {
      output.focus();
      output.select();
      setStatus("Скопируйте текст брифа вручную.");
    }
  });

  document.getElementById("brief-download")?.addEventListener("click", () => {
    const blob = new Blob(["\uFEFF" + output.value], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "brief-omelchenko.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus("Текстовый бриф сохранён на этом устройстве.");
  });

  document.getElementById("brief-print")?.addEventListener("click", () => {
    window.print();
    setStatus("Откроется диалог печати. В нём можно сохранить PDF.");
  });
})();
