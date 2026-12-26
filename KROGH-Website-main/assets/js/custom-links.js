/* Ссылки на страницы релизов.
   Название слева должно точно совпадать с названием на сайте. */
window.CUSTOM_RELEASE_PAGES = {
  "Our Death Scenario": "pages/our-death-scenario.html",
  "Fascinating Impulses": "pages/fascinating-impulses.html",
  "My Endless Sorrow": "pages/my-endless-sorrow.html",
  "Wistful Autumn Dance": "pages/wistful-autumn-dance.html",
  "Tear of Beauty": "pages/tear-of-beauty.html"
};

/* Соответствие файлов обложек и страниц релизов. */
window.CUSTOM_COVER_PAGES = {
  "ods.jpeg": "pages/our-death-scenario.html",
  "fim.jpeg": "pages/fascinating-impulses.html",
  "mes.jpeg": "pages/my-endless-sorrow.html",
  "wad.png": "pages/wistful-autumn-dance.html",
  "tob.jpeg": "pages/tear-of-beauty.html"
};

document.addEventListener("DOMContentLoaded", function () {
  setTimeout(function () {
    var titleMap = window.CUSTOM_RELEASE_PAGES || {};
    var coverMap = window.CUSTOM_COVER_PAGES || {};

    // 1. Кликабельные названия альбомов
    document.querySelectorAll("h1, h2, h3, h4, p, span, div, a").forEach(function (el) {
      if (el.children.length > 0) return;
      var text = (el.textContent || "").trim();
      if (titleMap[text]) {
        var a = document.createElement("a");
        a.href = titleMap[text];
        a.textContent = text;
        a.style.color = "inherit";
        a.style.textDecoration = "none";
        el.textContent = "";
        el.appendChild(a);
      }
    });

    // 2. Кликабельные обложки по имени файла
    document.querySelectorAll("img").forEach(function (img) {
      var src = img.getAttribute("src") || "";
      Object.keys(coverMap).forEach(function (file) {
        if (src.indexOf(file) !== -1) {
          var link = document.createElement("a");
          link.href = coverMap[file];
          link.style.display = "inline-block";
          img.parentNode.insertBefore(link, img);
          link.appendChild(img);
        }
      });
    });
  }, 300);
// Плавная прокрутка для кнопок hero
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener('click', function (e) {
    var targetId = this.getAttribute('href').substring(1);
    var target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
});
