window.CUSTOM_RELEASE_PAGES = {
  "Our Death Scenario": "pages/our-death-scenario.html",
  "Fascinating Impulses": "pages/fascinating-impulses.html",
  "My Endless Sorrow": "pages/my-endless-sorrow.html",
  "Wistful Autumn Dance": "pages/wistful-autumn-dance.html",
  "Tear of Beauty": "pages/tear-of-beauty.html"
};

window.CUSTOM_COVER_PAGES = {
  "ods.jpeg": "pages/our-death-scenario.html",
  "fim.jpeg": "pages/fascinating-impulses.html",
  "mes.jpeg": "pages/my-endless-sorrow.html",
  "wad.png": "pages/wistful-autumn-dance.html",
  "tob.jpeg": "pages/tear-of-beauty.html"
};

function initCustomLinks() {
  var titleMap = window.CUSTOM_RELEASE_PAGES || {};
  var coverMap = window.CUSTOM_COVER_PAGES || {};

  // 1. Кликабельные названия альбомов
  document.querySelectorAll("h1, h2, h3, h4, p, span, div, a").forEach(function (el) {
    if (el.children.length > 0 || el.dataset.linked) return;
    var text = (el.textContent || "").trim();
    if (titleMap[text]) {
      var a = document.createElement("a");
      a.href = titleMap[text];
      a.textContent = text;
      a.style.color = "inherit";
      a.style.textDecoration = "none";
      el.textContent = "";
      el.appendChild(a);
      el.dataset.linked = "1";
    }
  });

  // 2. Кликабельные обложки
  document.querySelectorAll("img").forEach(function (img) {
    if (img.dataset.linked) return;
    var src = img.getAttribute("src") || "";
    Object.keys(coverMap).forEach(function (file) {
      if (src.indexOf(file) !== -1) {
        var link = document.createElement("a");
        link.href = coverMap[file];
        link.style.display = "inline-block";
        img.parentNode.insertBefore(link, img);
        link.appendChild(img);
        img.dataset.linked = "1";
      }
    });
  });

  // 3. Плавная прокрутка для кнопок
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    if (link.dataset.scrollInit) return;
    link.dataset.scrollInit = "1";
    link.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href').substring(1);
      var target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// Запускаем несколько раз с интервалом, пока сайт строится
document.addEventListener("DOMContentLoaded", function () {
  initCustomLinks();
  setTimeout(initCustomLinks, 500);
  setTimeout(initCustomLinks, 1500);
  setTimeout(initCustomLinks, 3000);
});
