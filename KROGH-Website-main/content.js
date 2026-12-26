/* =====================================================================
   YOUR BAND'S CONTENT
   ---------------------------------------------------------------------
   This is the only file you need to edit. Change the text between the
   quotes, save, and refresh the page in your browser.

   A few rules so nothing breaks:
   - Keep the quotes around text:          name: "",
   - Keep the comma at the end of a line.
   - Lists live inside [ square brackets ], one item per { curly braces }.
   - To hide a whole section, delete it or set it to null:  press: null,
   - In longer text you can use **bold**, *italic* and [a link](https://...)

   Pictures go in the /images folder. Point to them like "images/gallery/01.jpg".
   ===================================================================== */

window.BAND = {

  /* ---------- Basics ---------- */
  name: "DIATHRA",
  location: "Беларусь, Могилев",

  // Used by Google and by link previews on Facebook, Messenger, Slack etc.
  description: "Atmospheric Gothic Doom Metal",
  // Your website's address once it's online (no slash at the end). Needed for link-preview images.
  siteUrl: "https://diathra.onrender.com",
  // Image shown when someone shares your link. 1200x630 works best.
  shareImage: "images/hero.png",

  // Language/region for dates, e.g. "en-GB", "da-DK", "de-DE", "en-US".
  locale: "en-US",


  /* ---------- Look and feel ----------
     preset: "midnight" (pink + yellow ink on deep blue)
             "newsprint" (red + blue ink on grey paper, light)
             "moss"      (coral + ice blue on dark green)
     Or set your own colors below (hex codes). Leave them "" to use the preset.
     mode: "dark" or "light", tells the site whether your background is dark or light.
     duotone: true prints photos in your two ink colors, like a gig poster.
              Gallery photos show their real colors when hovered or opened. */
  theme: {
    preset: "moss",
    duotone: true,
    colors: {
      background: "",
      text: "",
      ink1: "",
      ink2: "",
      mode: "",
    },
  },


  /* ---------- Top of the page ---------- */
  hero: {
    image: "images/hero.png",
    imageAlt: "",
    buttons: [
      { label: "слушать DIATHRA:", url: "#music" },
      { label: "наши соцсети", url: "#contact" },
    ],
  },


  /* ---------- Music ---------- */
  music: {
    heading: "Музыка",

    // Your newest or most important release, shown big.
    featured: {
      title: "Our Death Scenario",
      type: "Альбом",
      year: 2025,
      cover: "images/releases/ods.jpeg",
      // Paste a Spotify, YouTube, Bandcamp, SoundCloud or Apple Music link to show a player.
      // Spotify example:  "https://open.spotify.com/album/YOUR_ALBUM_ID"
      // Bandcamp: use the "src" from Bandcamp's Share/Embed code (it contains EmbeddedPlayer).
      embed: "",
      links: [
        { label: "Spotify", url: "https://open.spotify.com/album/74QDiX6Jhl8TLCBBeEPRoT?si=1SaCNom8TDymSKb_j4jL5g" },
        { label: "Apple Music", url: "https://music.apple.com/us/album/our-death-scenario/1802258568" },
        { label: "YouTube", url: "https://youtube.com/playlist?list=OLAK5uy_m7pSYrC1u0N9xLQAuXlN42Al3PqqKhrhg&si=SI6mGIbrKyO3nJUy"},
	{ label: "Я.Музыка", url: "https://music.yandex.ru/album/35873978?utm_source=desktop&utm_medium=copy_link" },
      ],
    },

    // Older releases. Newest first.
    releases: [
      {
        title: "Fascinating Impulses",
        type: "Album",
        year: 2014,
        cover: "images/releases/fim.jpeg",
        links: [
          { label: "Spotify", url: "https://open.spotify.com/album/63LpTvikfuOJBytTNTKuzr?si=oOZmD9e2RUyn1U-BD72JEQ" },
          { label: "Apple Music", url: "https://music.apple.com/us/album/fascinating-impulses/1805187384" },
          { label: "YouTube", url: "https://youtube.com/playlist?list=OLAK5uy_kFEurjyW2bvJEZX6BbSxTJx6QZR8EUuOQ&si=FRr6mzEGF1zI7cBJ"},
	  { label: "Я.Музыка", url: "https://music.yandex.ru/album/36082317?utm_source=desktop&utm_medium=copy_link" },
        ],
      },
      {
        title: "My Endless Sorrow",
        type: "Album",
        year: 2008,
        cover: "images/releases/mes.jpeg",
        links: [
          { label: "Spotify", url: "https://open.spotify.com/album/3hsfxwjzPX5hXOcyE1D7N7?si=qe_TE5HVQMOu6-jvPQV_iA" },
          { label: "Apple Music", url: "https://music.apple.com/us/album/my-endless-sorrow/303874085" },
          { label: "YouTube", url: "https://youtube.com/playlist?list=OLAK5uy_mU-i60PbuUFwHqq41NrHVIBZ8b0ciX-hc&si=jri8dsLLY75C4nUA"},
	  { label: "Я.Музыка", url: "https://music.yandex.ru/album/1004987?utm_source=desktop&utm_medium=copy_link" },
        ],
      },
      {
        title: "Wistful Autumn Dance",
        type: "Album",
        year: 2002,
        cover: "images/releases/wad.png",
        links: [
          { label: "Spotify", url: "https://open.spotify.com/album/64uWFWnEhseLjGSIzhQXKH?si=AvkwWNeXRc6Lg8DTikUUnw" },
          { label: "Apple Music", url: "https://music.apple.com/us/album/wistful-autumn-dance/1802259641" },
          { label: "YouTube", url: "https://youtube.com/playlist?list=OLAK5uy_ngmCxbDfIyNOFhmnxI6slsMtgTljp5DDM&si=0QZtToIDia1inD8N"},
	  { label: "Я.Музыка", url: "https://music.yandex.ru/album/35873981?utm_source=desktop&utm_medium=copy_link" },
        ],
      },
      {
        title: "Tear of Beauty",
        type: "Album",
        year: 1998,
        cover: "images/releases/tob.jpeg",
        links: [
          { label: "Spotify", url: "https://open.spotify.com/album/0ZWXmvAWZ6jEspcJzI8XDy?si=dV2cog8bSk29GFTwg_lh3Q" },
          { label: "YouTube", url: "https://youtube.com/playlist?list=OLAK5uy_lVAWLjHxrcBt6UxoaC4Tf7WSIZwsMxswA&si=JjFY35ceEa8y46a8"},
	  { label: "Я.Музыка", url: "https://music.yandex.ru/album/35873816?utm_source=desktop&utm_medium=copy_link" },
        ],
      },
    ],

    // YouTube videos. "youtube" is the ID at the end of the link:
    // https://youtu.be/NmYOs0MWWV8?si=iunGM5CsdGLuO83k  -> youtube: "THIS_PART"
    // "thumbnail" is optional; YouTube's own thumbnail is used if you leave it out.
    videos: [
      { title: "Forgive Me", youtube: "NmYOs0MWWV8&list=RDNmYOs0MWWV8&start_radio=1"},
    ],
  },


  /* ---------- About / history ---------- */
  about: {
    heading: "История группы",
    paragraphs: [
  "DIATHRA — метал-группа из Могилева, Беларусь, основанная в 1995 году Дмитрием Лаптенком (барабаны) и Дмитрием Трацевским (гитара). Изначально группа называлась Destiny, но позже сменила название на DIATHRA из-за критики местных журналов.",
  "Ранний стиль группы сочетал doom metal с элементами классической музыки. В 1998 году записано демо «Tear of Beauty», включавшее 10 композиций (3 из них инструментальные). Из-за отсутствия промо-поддержки и недостаточно профессионального качества записи демо не получило широкого распространения, однако группа дала интервью на M1 TV Mogilev. Так же был записан клип на песню Tear of Beauty.",
  "В 1999 году группа начала запись второго альбома «Wistful Autumn Dance». В этот период в состав вошёл вокалист Дмитрий Шийка, а Ирина Берестнева взяла на себя клавишные и женский вокал. Запись заняла около года, но из-за проблем с финансированием материал вышел только в 2001 году на брестском лейбле The Flaming Arts в формате MC. В 2002 году российский лейбл Stygian Crypt Productions выпустил CD-версию альбома после чего интервью с группой и об альбоме напечатали в местном Rock in Mogilev.",
  "После выхода альбома группу покинули басист Алексей Савченко, вокалист Дмитрий Шийка и Ирина Берестнева, и группа впала в состояние «комы».",
  "В 2004–2008 годах DIATHRA существовала как студийный проект в составе Дмитрия Лаптенка (клавишные, вокал), Дмитрия Трацевского (гитара, бас) и Михаила Соболя (гитара). В 2007 году группа нашла новую вокалистку Марину Воловик, и результатом сотрудничества стал альбом 2008 года «My Endless Sorrow», выпущенный на Stygian Crypt Productions. В 2009 году Дмитрий Лаптенок дал интервью украинскому журналу Terroraiser",
  "После выхода альбома Дмитрий Трацевский и Михаил Соболь покинули музыкальную деятельность. Дмитрий Лаптенок привлек новых участников: Георгия Холодцова (гитара) и Алексея Адамченко (бас). Позже в группу вернулся вокалист Дмитрий Шийка, а также присоединились Юрий Павлов (гитара) и Кристина Лаптенок (клавишные).",
  "22 октября 2010 года группа начала запись нового альбома, а в начале 2011 года возобновила концертную деятельность. Весной 2014 года группа анонсировала выход полноформатного альбома «Fascinating Impulses». После выпуска альбома Дмитрий снова дал интервью журналу Terroraiser.",
  "В 2025 году группа выпустила альбом «Our Death Scenario» на лейбле SoundAge Productions. Цифровой релиз состоялся 21 марта, а на CD — 26 марта. Альбом включает 7 композиций, включая инструментальную «Outro / Organ» и песню «Без конца и края». Релиз вышел после почти 11 лет молчания группы в связи с огромными переменами в составе.",
],
    // Milestones, oldest first. Leave the list empty [] to hide it.
    timeline: [
      { year: "1995", text: "создание группы" },
      { year: "1998", text: "первый альбом(MC), интервью" },
      { year: "2001", text: "смена названия и выпуск MC" },
      { year: "2002", text: "выпуск CD, интервью" },
      { year: "2008", text: "выпуск CD" },
      { year: "2009", text: "интервью" },
      { year: "2014", text: "выпуск CD, интервью" },
      { year: "2025", text: "выпуск CD" },
    ],
    members: [
      { name: "Dmitriy Laptenok", role: "Drums"},
      { name: "Mikhail Sobol", role: "Guitar" },
      { name: "Alexey Zakharchenko", role: "Bass"},
      { name: "Elena Medvedeva", role: "Keyboard"},
      { name: "Marina Volovik", role: "Vocal"},
      { name: "Dmitriy Shiyka", role: "Vocal"},
    ],
  },


  
  /* ---------- Gallery ----------
     Any size works; the layout adjusts. Keep files under ~500 KB each
     so the page loads fast (export at around 1600 px wide). */
  gallery: {
    heading: "Фото",
    images: [
      { src: "images/gallery/1.jpg", alt: "", caption: "" },
      { src: "images/gallery/2.jpg", alt: "", caption: "" },
      { src: "images/gallery/3.jpg", alt: "", caption: "" },
      { src: "images/gallery/4.jpg", alt: "", caption: "" },
      { src: "images/gallery/5.jpg", alt: "", caption: "" },
      { src: "images/gallery/6.jpg", alt: "", caption: "" },
      { src: "images/gallery/7.jpg", alt: "", caption: "" },
      { src: "images/gallery/8.jpg", alt: "", caption: "" },
      { src: "images/gallery/9.jpg", alt: "", caption: "" },
{ src: "images/gallery/10.jpg", alt: "", caption: "" },
{ src: "images/gallery/11.jpg", alt: "", caption: "" },
{ src: "images/gallery/12.jpg", alt: "", caption: "" },
{ src: "images/gallery/13.jpg", alt: "", caption: "" },
{ src: "images/gallery/14.jpg", alt: "", caption: "" },
{ src: "images/gallery/15.jpg", alt: "", caption: "" },
    ],
  },


  /* ---------- Contact ---------- */
  contact: {
    heading: "Контакты",
    intro: "ЭТО НЕ ОФИЦИАЛЬНЫЙ САЙТ по всем вопросам свяжитесь с автором сайта",
    people: [
      { label: "контакты", name: "ден", email: "krechinski97@gmail.com", phone: "@den_97_rabochiy (Телеграмм)" },
    ],
    // Link to a press kit (PDF, Google Drive folder, Dropbox...). Leave "" to hide.
    pressKit: "",

    // Contact form. Create a free form at https://formspree.io and paste its URL here,
    // e.g. "https://formspree.io/f/abcdwxyz". Leave "" to hide the form.
    formEndpoint: "",
  },


  /* ---------- Social links ----------
     Shown in the contact section and the footer. Add or remove as you like. */
  social: [
    { label: "Instagram", url: "https://www.instagram.com/diathraofficial?jplx=MWl5bGwwbXR4dmhwYQ==" },
    { label: "VK", url: "https://vk.ru/diathraofficial" },
    { label: "Facebook", url: "https://www.facebook.com/share/1DBogVoy33/" },
    { label: "Twitter", url: "https://twitter.com/DiathraOfficial" },
    { label: "YouTube", url: "https://youtube.com/@diathraofficial?si=EzxpO6zA6w_678SS" },
  ],


  /* ---------- Words used by the site itself ----------
     Translate these if your site is in another language. */
  labels: {
    menu: "Меню",
    close: "Закрыть",
    listen: "Слушать",
    discography: "Дискография",
    videos: "Видео",
    playVideo: "Смотреть видео",
    timeline: "История",
    members: "Участники",
    follow: "Подписывайтесь",
    backToTop: "Tilbage til toppen",
  },
};
