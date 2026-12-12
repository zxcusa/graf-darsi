/* Darslar menyusi va har bir darsdagi PDF materiallar bloki.
   Global nom e'lon qilmaydi, shuning uchun istalgan sahifaga ulanadi. */
(function () {
  const D = [
    ["01", "To‘plamlar va ular ustida amallar"],
    ["02", "Kombinatorika haqida umumiy tushuncha"],
    ["03", "O‘rin almashtirish, o‘rinlashtirish va guruhlash"],
    ["04", "Takroriy kombinatsiyalar"],
    ["05", "Paskal uchburchagi va Nyuton binomi"],
    ["06", "Kombinatorik algoritmlar"],
    ["07", "Hosil qiluvchi funksiyalar"],
    ["08", "Graflar nazariyasiga kirish"],
    ["09", "Graflar uchun ma’lumotlar tuzilmalari"],
    ["10", "Graf amallari, Eyler va Gamilton"],
    ["11", "Daraxtlar va ostov daraxti"],
    ["12", "Graflarda masofa va DFS"],
    ["13", "BFS — sath bo‘yicha izlash"],
    ["14", "Eng qisqa yo‘llar. Deykstra algoritmi"],
    ["15", "Yo‘naltirilgan graflar"]
  ];
  /* PDF fayllari bor darslar (pdf/NN-maruza.pdf, pdf/NN-amaliyot.pdf) */
  const PDF = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "13", "14", "15"];
  window.DARSLAR = D;

  function init() {
    if (document.getElementById("dmb")) return;
    const cur = (location.pathname.match(/dars-(\d\d)/) || [])[1];

    const b = document.createElement("button");
    b.id = "dmb"; b.type = "button"; b.textContent = "☰ Darslar";
    const p = document.createElement("div"); p.id = "dmp";
    const home = document.createElement("a"); home.href = "index.html"; home.textContent = "🏠 Bosh sahifa"; p.appendChild(home);
    D.forEach(d => {
      const a = document.createElement("a");
      a.href = "dars-" + d[0] + ".html"; a.textContent = d[0] + ". " + d[1];
      if (d[0] === cur) a.className = "cur";
      p.appendChild(a);
    });
    b.onclick = e => { e.stopPropagation(); p.classList.toggle("open"); };
    document.addEventListener("click", () => p.classList.remove("open"));
    document.body.appendChild(b);
    document.body.appendChild(p);

    /* Materiallar bloki: ma'ruza va amaliyot PDF'lari */
    if (cur && PDF.includes(cur) && !document.querySelector(".mat")) {
      const box = document.createElement("div");
      box.className = "mat";
      box.innerHTML = '<b>📚 Dars materiallari:</b>' +
        '<a href="pdf/' + cur + '-maruza.pdf" target="_blank" rel="noopener">📄 Ma’ruza (PDF)</a>' +
        '<a href="pdf/' + cur + '-amaliyot.pdf" target="_blank" rel="noopener">📝 Amaliyot (PDF)</a>';
      const main = document.querySelector("main");
      if (main) main.insertBefore(box, main.firstChild);
    }

    /* Oldingi / keyingi dars tugmalari bo'lmasa, qo'shamiz */
    if (cur && !document.querySelector(".pn")) {
      const i = D.findIndex(d => d[0] === cur), pn = document.createElement("div");
      pn.className = "pn";
      pn.innerHTML = (i > 0 ? '<a href="dars-' + D[i - 1][0] + '.html">← Oldingi dars</a>' : '<a href="index.html">🏠 Bosh sahifa</a>') +
        (i < D.length - 1 ? '<a href="dars-' + D[i + 1][0] + '.html">Keyingi dars →</a>' : '<a href="index.html">🏠 Bosh sahifa</a>');
      (document.querySelector("main") || document.body).appendChild(pn);
    }
  }
  if (document.body) init(); else addEventListener("DOMContentLoaded", init);
})();
