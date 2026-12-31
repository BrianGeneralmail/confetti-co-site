/* =====================================================================
   Confetti & Co. — automatic seasonal features (homepage only)

   The homepage looks at today's date and shows the matching season:
   the pill above the headline, the main button, the big featured kit,
   and the row of products under it. Nothing to swap by hand.

   TO CHANGE A DATE:    edit "from" / "to" below (month-day, both included).
   TO PREVIEW A SEASON: add ?season=halloween (any key below) to the
                        homepage address, e.g.
                        https://confettiandcopapershop.com/?season=halloween
   TO ADD A PRODUCT:    add it to PRODUCTS, then use its name in a season.

   If a date is ever left uncovered, or scripts are off, visitors see the
   default feature written in index.html (XOXO, You're Dead).
   ===================================================================== */
(function () {
  var SHOP = "https://confetticopapershop.etsy.com/listing/";
  var IMG = "https://i.etsystatic.com/66786483/r/il/";

  /* page: optional, a page on this site showing the kit ("See inside the kit" link)
     photo: the Etsy photo address, with the size part written as {size} */
  var PRODUCTS = {
    hollyManor:   { name: "Murder at Holly Manor", price: "$22.00", url: SHOP + "4556608887/murder-at-holly-manor-christmas-murder", photo: IMG + "04060a/8742850743/il_{size}.8742850743_kvcv.jpg", alt: "Christmas murder mystery dinner party printable kit", text: "A Christmas Eve whodunit for 10 players, adaptable for 8 to 12." },
    uncorked:     { name: "Uncorked: A New Year's Eve Whodunit", price: "$22.00", url: SHOP + "4556898896/uncorked-new-years-eve-whodunit-dinner", photo: IMG + "a72d1f/8742854065/il_{size}.8742854065_25t8.jpg", alt: "New Year's Eve murder mystery dinner party printable kit", text: "A murder in the family wine cellar, minutes before midnight. Fillable kit for 10 guests." },
    xoxo:         { name: "XOXO, You're Dead", page: "/kits/xoxo-youre-dead-valentines-murder-mystery.html", price: "$22.00", url: SHOP + "4558658834/valentines-day-murder-mystery-dinner", photo: "/assets/img/kits/xoxo-cover.jpg", alt: "Valentine's Day murder mystery dinner party printable kit", text: "A Valentine's gala whodunit for 10 players: dossiers, evidence, and a full host solution." },
    cupid:        { name: "Cupid's Code: Valentine's Escape Room", price: "$14.00", url: SHOP + "4544107075/cupids-code-valentines-day-escape-room", photo: "/assets/img/scenes/cupids-code.jpg", alt: "Illustrated Valentine's Day table with printable escape room puzzles, hearts, and candles", text: "Six puzzles and five keys to beat the Ice Imp and unlock the Heart Vault. 3–8 players, ages 8+, 30–60 minutes." },
    hauntedHollow:{ name: "Haunted Hollow", price: "$20.00", url: SHOP + "4546596036/haunted-hollow-halloween-murder-mystery", photo: IMG + "e1b74b/8452773306/il_{size}.8452773306_sljj.jpg", alt: "Halloween murder mystery dinner party printable kit", text: "A small-town Halloween mystery for up to 15 players." },
    xmasEscape:   { name: "Christmas Escape Room Kit", price: "$16.00", url: SHOP + "4542994872/christmas-escape-room-kit-3-8-players", photo: IMG + "706193/8695022844/il_{size}.8695022844_83yr.jpg", alt: "Christmas printable escape room kit for families", text: "Help Mrs. Claus crack the safe before the sleigh leaves. 4 puzzles, 3–8 players, ages 10+." },
    stuffed:      { name: "Stuffed & Stuck: Thanksgiving Escape Room", price: "$17.00", url: SHOP + "4544343764/thanksgiving-escape-room-kit-stuffed", photo: "/assets/img/scenes/thanksgiving.jpg", alt: "Illustrated Thanksgiving table with printable escape room puzzles, pumpkins, and candles", text: "Five puzzles, one 5-digit code, and a feast to unlock. 3–8 players, ages 8+, 30–60 minutes." },
    friendsgiving:{ name: "Friendsgiving Party Games Bundle", price: "$5.00", url: SHOP + "4537384171/friendsgiving-party-games-bundle-trivia", photo: IMG + "217826/8296494845/il_{size}.8296494845_n7eq.jpg", alt: "Friendsgiving party games printable bundle", text: "Trivia and table games to keep the conversation going between courses." },
    ultimate:     { name: "Ultimate Party Games Bundle", price: "$5.00", url: SHOP + "4537411732/ultimate-party-games-bundle-editable-pdf", photo: IMG + "9325f8/8452181516/il_{size}.8452181516_e8pp.jpg", alt: "Ultimate printable party games bundle", text: "Trivia, would-you-rather, and charades for any get-together." },
    birthday:     { name: "Operation Birthday Rescue", price: "$14.00", url: SHOP + "4556052701/operation-birthday-rescue-printable", photo: "/assets/img/kits/birthday-rescue-cover.jpg", alt: "Kids birthday printable escape room", text: "A printable escape room for kids' birthdays, with two levels for ages 5–12 and a clue about the birthday star." },
    gender:       { name: "Gender Reveal Planning Kit", price: "$10.00", url: SHOP + "4550639750/gender-reveal-party-planning-reveal", photo: IMG + "d713d8/8453428796/il_{size}.8453428796_65r0.jpg", alt: "Gender reveal party planning kit printable", text: "9 fillable pages to plan the whole event, from guest list to reveal moment." },
    bridal:       { name: "Bridal Shower Games Bundle", price: "$10.99", url: SHOP + "4531622095/bridal-shower-games-bundle-20-printable", photo: IMG + "b95f3e/8327614614/il_{size}.8327614614_db8a.jpg", alt: "Boho bridal shower games printable bundle", text: "20 printable boho-styled games your bridal party will actually enjoy." },
    baby:         { name: "Baby Shower Games Bundle", price: "$5.00", url: SHOP + "4533709632/baby-shower-games-bundle-20-printable", photo: IMG + "b438d1/8458520798/il_{size}.8458520798_au9i.jpg", alt: "Gender-neutral baby shower games printable bundle", text: "20 gender-neutral games, including bingo, word scrambles, and advice cards." }
  };

  /* In a row, ["product", "12-25"] means: stop showing it after that date. */
  var SEASONS = [
    { key: "valentines", from: "01-01", to: "02-14", star: "xoxo",
      pill: "Valentine's & Galentine's murder mystery is here", heroButton: "Get the Valentine's Mystery",
      heading: "Love is in the air (and so is poison)", badge: "For Valentine's & Galentine's", script: "A Valentine's gala whodunit",
      text: "A famous matchmaker collapses at her own Valentine's gala, and all ten guests had a reason to want her quiet. Everyone gets a character dossier, a secret, and a motive, and nine evidence cards reveal the truth across three rounds.",
      details: "For 10 players · Couples or Galentine's · Instant download", starButton: "Get the Mystery on Etsy",
      rowHeading: "More for Valentine's and winter parties", row: ["cupid", "ultimate", "birthday", "bridal"] },

    { key: "showers", from: "02-15", to: "05-31", star: "bridal",
      pill: "Shower season: bridal & baby games, ready to print", heroButton: "Get the Bridal Shower Games",
      heading: "Shower season, sorted", badge: "For bridal showers", script: "No awkward icebreakers",
      text: "Twenty printable, boho-styled games your bridal party will actually enjoy. Download the bundle, print as many copies as your guest list needs, and spend the shower with the bride instead of the to-do list.",
      details: "20 games · Print at home · Instant download", starButton: "Get the Bridal Shower Games on Etsy",
      rowHeading: "More for spring parties", row: ["baby", "gender", "birthday", "ultimate"] },

    { key: "summer", from: "06-01", to: "08-31", star: "birthday",
      pill: "A printable escape room for summer birthdays", heroButton: "Get the Birthday Escape Room",
      heading: "Summer birthdays, sorted", badge: "For kids' birthdays", script: "No locks, no props, no problem",
      text: "Turn a birthday party into a mission. Operation Birthday Rescue is a ready-made printable escape room with two levels for ages 5–12 and a clue about the birthday star. Print it, hide the clues, and press start.",
      details: "Ages 5–12 · Two levels · Print at home · Instant download", starButton: "Get the Escape Room on Etsy",
      rowHeading: "More for summer parties", row: ["ultimate", "gender", "bridal", "baby"] },

    { key: "halloween", from: "09-01", to: "10-31", star: "hauntedHollow",
      pill: "Halloween murder mystery for up to 15 players", heroButton: "Get the Halloween Mystery",
      heading: "Spooky season, solved", badge: "For Halloween", script: "A whodunit for a small, spooky town",
      text: "Neighbors, shopkeepers, and one town full of secrets. Haunted Hollow gives every guest a character dossier and a reason to suspect everyone else, with three rounds of evidence and a host solution script.",
      details: "For up to 15 players · Print at home · Instant download", starButton: "Get the Mystery on Etsy",
      rowHeading: "More for fall parties", row: ["stuffed", "friendsgiving", "ultimate", "birthday"] },

    { key: "thanksgiving", from: "11-01", to: "11-20", star: "stuffed",
      pill: "Thanksgiving escape room for the whole family", heroButton: "Get the Thanksgiving Escape Room",
      heading: "Thanksgiving, unlocked", badge: "For Thanksgiving", script: "The feast is locked. Can you crack the code?",
      text: "Stuffed & Stuck locks the feast behind five puzzles: a cipher, a riddle, an anagram, a logic grid, and a word scramble. Solve them all to find the 5-digit code and set dinner free. It fills the wait before the meal, or the food coma after.",
      details: "3–8 players · Ages 8+ · 30–60 minutes · Instant download", starButton: "Get the Escape Room on Etsy",
      rowHeading: "Friendsgiving games and holiday mysteries", row: ["friendsgiving", "hollyManor", "xmasEscape", "uncorked"] },

    { key: "christmas", from: "11-21", to: "12-21", star: "hollyManor",
      pill: "Christmas & New Year's Eve murder mysteries", heroButton: "Get the Christmas Mystery",
      heading: "Holiday hosting, sorted", badge: "For Christmas", script: "A Christmas Eve whodunit",
      text: "Solve a Christmas Eve murder before dessert is served. Everyone at the table gets a character, a motive, and a secret, and nine evidence cards reveal the truth across three rounds. Fillable start to finish, with a confession monologue for the host.",
      details: "For 10 players (adaptable 8–12) · Ages 16+ · Instant download", starButton: "Get the Mystery on Etsy",
      rowHeading: "More for the holidays", row: [["stuffed", "11-28"], ["friendsgiving", "11-28"], "uncorked", "xmasEscape", "ultimate", "xoxo"] },

    { key: "newyear", from: "12-22", to: "12-31", star: "uncorked",
      pill: "New Year's Eve murder mystery: print it tonight", heroButton: "Get the New Year's Eve Mystery",
      heading: "Ring in the new year with a whodunit", badge: "For New Year's Eve", script: "A New Year's Eve whodunit",
      text: "A murder in the family wine cellar, minutes before midnight, and everyone at your table is a suspect. Type in your guests' names, print the kit at home, and have the case closed by the countdown.",
      details: "For 10 guests · Fillable PDF · Instant download", starButton: "Get the Mystery on Etsy",
      rowHeading: "More for the holidays", row: [["hollyManor", "12-25"], ["xmasEscape", "12-25"], "ultimate", "xoxo", "birthday", "baby"] }
  ];

  var ALL_YEAR = ["birthday", "bridal", "baby", "gender", "ultimate", "xoxo", "hauntedHollow", "friendsgiving", "hollyManor"];

  function two(n) { return (n < 10 ? "0" : "") + n; }
  function dayOf(d) { return two(d.getMonth() + 1) + "-" + two(d.getDate()); }
  function seasonFor(day) {
    return SEASONS.filter(function (s) {
      return s.from <= s.to ? (day >= s.from && day <= s.to) : (day >= s.from || day <= s.to);
    })[0];
  }
  function rowFor(season, day) {
    return season.row.filter(function (r) { return typeof r === "string" || day <= r[1]; })
      .map(function (r) { return typeof r === "string" ? r : r[0]; }).slice(0, 4);
  }
  function photo(p, size) { return p.photo.replace("{size}", size); }
  function card(key) {
    var p = PRODUCTS[key], a = document.createElement("a");
    a.className = "product-card"; a.href = p.url; a.target = "_blank"; a.rel = "noopener";
    a.innerHTML = '<div class="thumb"><img loading="lazy"></div><div class="body"><h4></h4><p></p>' +
      '<div class="meta"><span class="price"></span><span class="view">View on Etsy &rarr;</span></div></div>';
    var img = a.querySelector("img"); img.alt = p.alt; img.src = photo(p, "570xN");
    a.querySelector("h4").textContent = p.name;
    a.querySelector("p").textContent = p.text;
    a.querySelector(".price").textContent = p.price;
    return a;
  }
  function fill(id, keys) {
    var box = document.getElementById(id); if (!box) return;
    box.textContent = ""; keys.forEach(function (k) { box.appendChild(card(k)); });
  }
  function text(id, value) { var el = document.getElementById(id); if (el) el.textContent = value; }

  function show(season, day) {
    var star = PRODUCTS[season.star], row = rowFor(season, day);
    text("seasonPill", season.pill + " ↓");
    text("heroKit", season.heroButton); document.getElementById("heroKit").href = star.url;
    text("seasonHeading", season.heading);
    text("starBadge", season.badge); text("starScript", season.script); text("starName", star.name);
    text("starText", season.text); text("starDetails", season.details); text("starPrice", star.price);
    text("starButton", season.starButton); document.getElementById("starButton").href = star.url;
    document.getElementById("starArt").href = star.url;
    var peek = document.getElementById("starPeek");
    if (peek) { peek.hidden = !star.page; if (star.page) peek.href = star.page; }
    var img = document.getElementById("starPhoto"); img.alt = star.alt; img.src = photo(star, "794xN");
    text("rowHeading", season.rowHeading); fill("seasonRow", row);
    fill("allYearRow", ALL_YEAR.filter(function (k) { return k !== season.star && row.indexOf(k) < 0; }).slice(0, 4));
    document.documentElement.setAttribute("data-season", season.key);
  }

  var asked = (location.search.match(/[?&]season=([a-z]+)/) || [])[1];
  var preview = SEASONS.filter(function (s) { return s.key === asked; })[0];
  var today = dayOf(new Date());
  var season = preview || seasonFor(today);
  if (season) show(season, preview ? preview.from : today);
  window.confettiSeasons = { seasonFor: seasonFor, rowFor: rowFor, products: PRODUCTS, seasons: SEASONS };
})();
