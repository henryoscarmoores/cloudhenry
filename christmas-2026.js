/* CH_XMAS_2026: festive overlay JS (banner, snow, baubles, garland, decorations). Loaded from the footer code injection. */
(function () {
  // CH_XMAS_2026: banner, snow, baubles, garland and decorations. Wrapped so a failure never breaks the page.
  try {
    if (document.getElementById("ch-xmas-bar")) return;
    var reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    var narrow = window.innerWidth <= 600;
    var dismissed = false;
    try { dismissed = sessionStorage.getItem("ch_xmas_dismissed") === "1"; } catch (e) {}

    if (!dismissed) {
      var bar = document.createElement("div");
      bar.id = "ch-xmas-bar";
      bar.className = "ch-xmas-bar";
      var FLAKE = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 2v20M3.6 7l16.8 10M3.6 17L20.4 7"/></g></svg>';
      bar.innerHTML = '<span class="ch-xmas-pill"><span class="ch-xmas-flake">' + FLAKE + '</span>' +
        '<span class="ch-xmas-msg">Merry Christmas from CloudHenry</span>' +
        '<span class="ch-xmas-flake">' + FLAKE + '</span></span>' +
        '<a class="ch-xmas-cta" href="/search/">Find a Christmas getaway &rarr;</a>' +
        '<button type="button" aria-label="Close Christmas banner">&times;</button>';
      bar.querySelector("button").addEventListener("click", function () {
        try { sessionStorage.setItem("ch_xmas_dismissed", "1"); } catch (e) {}
        bar.remove();
      });
      document.body.insertBefore(bar, document.body.firstChild);
    }

    // Baubles on strings across the top
    var colours = ["#C8102E", "#F5C242", "#1E7B4A", "#FFFFFF", "#0E6FB6"];
    var baubles = document.createElement("div");
    baubles.className = "ch-xmas-baubles";
    baubles.setAttribute("aria-hidden", "true");
    var count = narrow ? 12 : 22;
    for (var b = 0; b < count; b++) {
      var left = (b + 0.5) * (100 / count);
      var string = document.createElement("span");
      string.className = "ch-xmas-string";
      string.style.left = "calc(" + left + "% - 0.5px)";
      string.style.height = (12 + (b % 3) * 4) + "px";
      baubles.appendChild(string);
      var bauble = document.createElement("span");
      bauble.className = "ch-xmas-bauble";
      bauble.style.left = "calc(" + left + "% - 6.5px)";
      bauble.style.top = (12 + (b % 3) * 4 + 1) + "px";
      bauble.style.background = colours[b % colours.length];
      bauble.style.animationDelay = (-(b % 5) * 0.8) + "s";
      if (reduce) bauble.style.animation = "none";
      baubles.appendChild(bauble);
    }
    document.body.appendChild(baubles);

    // Garland along the bottom
    var garland = document.createElement("div");
    garland.className = "ch-xmas-garland";
    garland.setAttribute("aria-hidden", "true");
    document.body.appendChild(garland);

    var TREE = '<svg viewBox="0 0 60 84" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +
      '<polygon points="30,2 37,14 33,14 45,30 40,30 53,50 7,50 20,30 15,30 27,14 23,14" fill="#1E7B4A"/>' +
      '<polygon points="30,30 40,30 53,50 7,50 20,30" fill="#17653D" opacity=".35"/>' +
      '<rect x="26" y="50" width="8" height="12" fill="#7A4B2A"/>' +
      '<polygon points="30,0 31.8,4.2 36.2,4.5 32.8,7.3 33.9,11.6 30,9.2 26.1,11.6 27.2,7.3 23.8,4.5 28.2,4.2" fill="#F5C242"/>' +
      '<circle cx="28" cy="30" r="2.6" fill="#C8102E"/><circle cx="38" cy="42" r="2.6" fill="#F5C242"/>' +
      '<circle cx="19" cy="44" r="2.6" fill="#FFFFFF"/><circle cx="33" cy="22" r="2.2" fill="#0E6FB6"/>' +
      '</svg>';
    var GIFT = '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +
      '<rect x="4" y="15" width="32" height="23" rx="2" fill="#C8102E"/>' +
      '<rect x="3" y="9" width="34" height="8" rx="2" fill="#F5C242"/>' +
      '<rect x="18" y="9" width="4" height="29" fill="#FFFFFF"/>' +
      '<circle cx="15" cy="7" r="4.5" fill="none" stroke="#F5C242" stroke-width="2.5"/>' +
      '<circle cx="25" cy="7" r="4.5" fill="none" stroke="#F5C242" stroke-width="2.5"/>' +
      '</svg>';
    var CANE = '<svg viewBox="0 0 20 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +
      '<path d="M16 78 V24 A6 6 0 1 0 4 24" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M16 78 V24 A6 6 0 1 0 4 24" fill="none" stroke="#C8102E" stroke-width="7" stroke-dasharray="4 4"/>' +
      '</svg>';

    var decor = [
      ["tree-l", TREE], ["tree-r", TREE], ["tree-m", TREE],
      ["gift-1", GIFT], ["gift-2", GIFT], ["gift-3", GIFT],
      ["cane-l", CANE], ["cane-r", CANE]
    ];
    decor.forEach(function (d) {
      var el = document.createElement("div");
      el.className = "ch-xmas-deco " + d[0];
      el.setAttribute("aria-hidden", "true");
      el.innerHTML = d[1];
      document.body.appendChild(el);
    });

    if (!reduce) {
      var layer = document.createElement("div");
      layer.className = "ch-xmas-snow";
      layer.setAttribute("aria-hidden", "true");
      var flakes = narrow ? 18 : 36;
      for (var n = 0; n < flakes; n++) {
        var f = document.createElement("i");
        var size = 4 + Math.random() * 6;
        f.style.left = (Math.random() * 100) + "vw";
        f.style.width = size + "px";
        f.style.height = size + "px";
        f.style.opacity = (0.4 + Math.random() * 0.5).toFixed(2);
        f.style.setProperty("--ch-drift", (Math.random() * 60 - 30) + "px");
        f.style.animationDuration = (9 + Math.random() * 12).toFixed(1) + "s";
        f.style.animationDelay = (-Math.random() * 20).toFixed(1) + "s";
        layer.appendChild(f);
      }
      document.body.appendChild(layer);
    }
  } catch (err) {
    // Festive extras only. The site works without them.
  }
})();

