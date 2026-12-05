// The site's 404 page's words and moves (decision 97), added by tools/build-site.sh to the
// page Starlight builds from src/content/docs/404.mdx, with the versions built and the
// newest in place of __VERSIONS__ and __LATEST__. GitHub Pages serves that one page for
// every path the site does not have, a Help topic no page claims yet among them:
// - /latest/…: the same path in the newest version;
// - /{version}/{language}/… in a language the Guide does not have: the same path in
//   English;
// - anything else: the page, in the address's language, its link to that version's start
//   page, or the newest version's.
(() => {
  const versions = __VERSIONS__;
  const latest = "__LATEST__";
  const words = {
    en: {
      lang: "en-GB",
      site: "Apertrust Guide",
      title: "This page isn't here",
      body: "Perhaps it doesn't exist, or isn't written yet.",
      start: "Go to the start page",
    },
    uk: {
      lang: "uk",
      site: "Посібник Apertrust",
      title: "Цієї сторінки тут немає",
      body: "Можливо, її не існує або її ще не написано.",
      start: "На головну сторінку",
    },
    pl: {
      lang: "pl",
      site: "Przewodnik Apertrust",
      title: "Tej strony tu nie ma",
      body: "Być może nie istnieje albo nie jest jeszcze napisana.",
      start: "Przejdź do strony głównej",
    },
  };

  const [version, language, ...rest] = location.pathname.split("/").filter(Boolean);
  const tail = rest.length ? rest.join("/") + "/" : "";
  const known = versions.includes(version);
  if (version === "latest") {
    location.replace(`/${latest}/${language ? language + "/" : ""}${tail}`);
    return;
  }
  if (known && language && !(language in words)) {
    location.replace(`/${version}/en/${tail}`);
    return;
  }
  const lang = known && language in words ? language : "en";
  const w = words[lang];
  document.documentElement.lang = w.lang;
  document.title = `${w.title} | ${w.site}`;
  document.querySelector("h1#_top").textContent = w.title;
  document.getElementById("guide-404-body").textContent = w.body;
  const start = document.getElementById("guide-404-start");
  start.textContent = w.start;
  start.href = `/${known ? version : latest}/${lang}/`;
})();
