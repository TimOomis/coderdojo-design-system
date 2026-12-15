/*
 * Challenge "Koekjestrommel" (cookie jar): this script stores a cookie in your browser.
 * A cookie is a small piece of text that a website saves, as "name=value".
 * You can see every cookie in the developer tools, or with document.cookie in the console.
 */
(function () {
  "use strict";

  var lang = document.documentElement.lang === "en" ? "en" : "nl";

  // The name of the cookie and the answer, per language (base64, so it's not right there)
  var cookieName = { nl: "geheim-koekje", en: "secret-cookie" };
  var answer = { nl: atob("a2Vyc3RrcmFuc2pl"), en: atob("Z2luZ2VyYnJlYWQ=") };

  // max-age is in seconds: this cookie stays for one day
  document.cookie = cookieName[lang] + "=" + encodeURIComponent(answer[lang]) + "; max-age=86400; SameSite=Lax";
})();
