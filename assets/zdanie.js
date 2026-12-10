// Страница одного здания.
// RU — оригинальные страницы PDF картинками; EN и KZ — переведённая история (assets/stories/<slug>.js).
(function () {
  const { UI, B, esc } = GP;
  const i = Number(document.body.dataset.i);
  const b = B[i];
  document.querySelector(".bar").style.setProperty("--c", b.c);
  document.body.style.setProperty("--c", b.c);
  const pagesEl = document.getElementById("pages");
  const storyEl = document.getElementById("story");
  const imgs = [...pagesEl.querySelectorAll("img")];
  const ph = (n) => `../pages/${b.f}/ph-${String(n).padStart(2, "0")}.jpg`;

  // Цвет плашки вердикта: правда / миф / спорно / преувеличение
  const VERDICT = {
    "true": ["True", "Шындық", "Правда"], myth: ["Myth", "Legend", "Аңыз", "Миф", "Легенда"],
    disputed: ["Disputed", "Даулы", "Спорно"], exag: ["Exaggeration", "Әсірелеу", "Преувеличение"],
  };
  const verdictClass = (v) => Object.keys(VERDICT).find((k) => VERDICT[k].includes(v)) || "disputed";

  const fig = (p, eager) => p.ph
    ? `<figure><img src="${ph(p.ph)}" alt="${esc(p.cap || "")}"${eager ? "" : ' loading="lazy"'}>${p.cap ? `<figcaption>${esc(p.cap)}</figcaption>` : ""}</figure>`
    : "";
  const paras = (arr) => (arr || []).map((t) => `<p>${esc(t)}</p>`).join("");

  function page(p, n, total) {
    const num = `<span class="pn">${n} / ${total}</span>`;
    if (p.k === "cover") {
      return `<section class="pg cover"><img src="../img/${b.f}.jpg" alt="">
        <div class="cv"><div class="kick">${esc(p.kicker)}</div>
        <h2>${esc(p.h)}</h2><div class="sub">${esc(p.sub)}</div><p class="tag">${esc(p.tag)}</p>
        <small class="cr">${esc(p.cr)}</small></div></section>`;
    }
    const head = `<div class="kick">${esc(p.kicker)}</div><h3>${esc(p.h)}</h3>`;
    let body = "";
    if (p.k === "facts") {
      body = `<dl class="facts">${p.items.map(([l, v, d]) => `<div><dt>${esc(l)}</dt><dd><b>${esc(v)}</b><span>${esc(d)}</span></dd></div>`).join("")}</dl>`;
    } else if (p.k === "tl") {
      body = paras(p.p) + `<ol class="tl">${p.items.map(([y, t]) => `<li><b>${esc(y)}</b><span>${esc(t)}</span></li>`).join("")}</ol>`;
    } else if (p.k === "myth") {
      body = paras(p.p) + p.items.map(([v, c, t]) => `<div class="myth"><span class="vd ${verdictClass(v)}">${esc(v)}</span><b>${esc(c)}</b><p>${esc(t)}</p></div>`).join("");
    } else {
      body = paras(p.p) + (p.note ? `<p class="note">${esc(p.note)}</p>` : "") + (p.src ? `<p class="src">${esc(p.src)}</p>` : "");
    }
    return `<section class="pg ${p.k}">${fig(p, n <= 2)}<div class="tx">${head}${body}${num}</div></section>`;
  }

  function render(lang) {
    const u = UI[lang], t = b[lang];
    document.title = `${t.t} — ${u.title}`;
    document.getElementById("title").textContent = t.t;
    const back = document.getElementById("back");
    back.title = u.all; back.setAttribute("aria-label", u.all);
    document.getElementById("note").textContent = u.note;
    document.getElementById("dl").textContent = u.pdf;
    const map = document.getElementById("map");
    map.href = GP.mapUrl(b);
    map.innerHTML = GP.PIN + " " + esc(u.map);

    const story = GP.story && GP.story[lang];
    if (story) {
      storyEl.innerHTML = story.map((p, k) => page(p, k + 1, story.length)).join("");
      storyEl.hidden = false; pagesEl.hidden = true;
    } else {
      storyEl.hidden = true; storyEl.innerHTML = ""; pagesEl.hidden = false;
      imgs.forEach((img) => (img.alt = `${t.t} — ${u.page(img.dataset.p, imgs.length)}`));
    }

    const prev = B[i - 1], next = B[i + 1];
    document.getElementById("nav").innerHTML =
      (prev ? `<a href="${prev.f}.html">← ${esc(prev[lang].t)}</a>` : "<span></span>") +
      (next ? `<a href="${next.f}.html">${esc(next[lang].t)} →</a>` : "");
  }

  GP.mountControls(document.getElementById("controls"));
  GP.onChange(render);
})();
