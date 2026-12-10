// Страница одного здания: заголовок, подписи и навигация на выбранном языке.
(function () {
  const { UI, B, esc } = GP;
  const i = Number(document.body.dataset.i);
  const b = B[i];
  const bar = document.querySelector(".bar");
  bar.style.setProperty("--c", b.c);
  document.getElementById("dl").style.setProperty("--c", b.c);
  const imgs = [...document.querySelectorAll("main img")];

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
    imgs.forEach((img) => (img.alt = `${t.t} — ${u.page(img.dataset.p, imgs.length)}`));
    const prev = B[i - 1], next = B[i + 1];
    document.getElementById("nav").innerHTML =
      (prev ? `<a href="${prev.f}.html">← ${esc(prev[lang].t)}</a>` : "<span></span>") +
      (next ? `<a href="${next.f}.html">${esc(next[lang].t)} →</a>` : "");
  }

  GP.mountControls(document.getElementById("controls"));
  GP.onChange(render);
})();
