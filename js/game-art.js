/* Clinical Quest artwork (24 Dec 2026): department icons, rank insignia and medals.
   Everything is drawn here as SVG, so it is sharp at any size, works offline and needs no outside licence. */
(function () {
  "use strict";
  let uid = 0;
  const G = (d, o = 1) => `<path d="${d}" fill="#fff"${o < 1 ? ` opacity="${o}"` : ""}/>`;
  const L = (d, w = 2.4, o = 1, c = "#fff") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o < 1 ? ` opacity="${o}"` : ""}/>`;
  const C = (x, y, r, o = 1, c = "#fff") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"${o < 1 ? ` opacity="${o}"` : ""}/>`;
  const K = "var(--k)";   // the ward's own deep colour, for details cut into the white shapes

  /* ---------- glyphs on a 48 x 48 grid ---------- */
  const GLYPH = {
    heart: G("M24 40S8 30.4 8 19.2C8 13.4 12.2 9.5 17 9.5c3 0 5.6 1.5 7 4 1.4-2.5 4-4 7-4 4.8 0 9 3.9 9 9.7C40 30.4 24 40 24 40z") + L("M11 24h7l2.6-5.4 5 10.6 2.9-5.2H37", 2.6, 1, K),
    lungs: G("M20.5 17.5c-1.4-3-4.2-3.4-6.3-.6C10.6 21.7 8.5 28 8.5 34.5c0 3.4 2 5 4.8 4.5l4.7-1c2.3-.5 3.5-2 3.5-4.3V20c0-.9-.4-1.7-1-2.5z") + G("M27.5 17.5c1.4-3 4.2-3.4 6.3-.6 3.6 4.8 5.7 11.1 5.7 17.6 0 3.4-2 5-4.8 4.5l-4.7-1c-2.3-.5-3.5-2-3.5-4.3V20c0-.9.4-1.7 1-2.5z") + L("M24 8.5v10.5M24 19c0 3.5-3.5 3.2-6 6.2M24 19c0 3.5 3.5 3.2 6 6.2", 2.8, 1) + L("M20 22.5c-1 .9-1.7 1.7-2.3 2.8l-3 5.7M28 22.5c1 .9 1.7 1.7 2.3 2.8l3 5.7", 1.8, .85, K),
    kidney: G("M17.8 9C11.2 9 7 14.8 7 22.3c0 7.3 4 12.7 9.3 12.7 3.3 0 5.2-2.3 5.2-5 0-2.5-2-3.8-2-6.5 0-2.6 2.6-4.2 2.6-8.3C22.1 11.5 20.4 9 17.8 9z") + G("M30.2 9C36.8 9 41 14.8 41 22.3c0 7.3-4 12.7-9.3 12.7-3.3 0-5.2-2.3-5.2-5 0-2.5 2-3.8 2-6.5 0-2.6-2.6-4.2-2.6-8.3C25.9 11.5 27.6 9 30.2 9z") + L("M19 24.5c2.5.8 3.2 3 3.2 6V40M29 24.5c-2.5.8-3.2 3-3.2 6V40", 2.4, .8) + L("M13 17c-2 2-2.3 6.5-1 9.5M35 17c2 2 2.3 6.5 1 9.5", 1.8, .7, K),
    gut: G("M18.5 7.5h5.3v7.2c0 2 1.5 3 3.7 2.4 6-1.7 12 2.3 12 9.6 0 8.3-6.7 13.8-15 13.8-4.5 0-8.3-1.4-10.7-3.7l-4.3 3.7-3-3.3 4.5-4.7c1.4-1.5 3-1.5 4.4-.3 1.7 1.5 3.6 1.8 5 .7 1.5-1.2.700-3-.6-5.4-1.2-2.2-1.3-4.5-1.3-7.5z") + L("M28.5 22.5c3.5-.8 6 1.2 6 4.7 0 3.7-2.6 6.6-6.5 7.6", 2, .8, K),
    brain: G("M22.7 10.5c-2.2-2.3-6.5-1.9-8 1.1-3.5.1-5.6 3.4-4.5 6.4-3 1.8-3.5 6-1 8.5-.8 3.6 1.7 6.7 5.2 6.8 1.6 3.2 6 3.9 8.3 1.4z") + G("M25.3 10.5c2.2-2.3 6.5-1.9 8 1.1 3.5.1 5.6 3.4 4.5 6.4 3 1.8 3.5 6 1 8.5.8 3.6-1.7 6.7-5.2 6.8-1.6 3.2-6 3.9-8.3 1.4z") + L("M15 18.5c2.3-.4 4 .8 4.2 3M12.8 26.5c2-1.3 4.2-1 5.5.6M33 18.5c-2.3-.4-4 .8-4.2 3M35.2 26.5c-2-1.3-4.2-1-5.5.6", 2, .85, K) + L("M24 34v5.5", 3, .75),
    hormone: G("M22.3 21c-1.5-6-5-10-9-9.3C8.7 12.5 7 18 8.5 24.5S14 36 18.5 35c2.8-.6 3.8-3 3.8-6z") + G("M25.7 21c1.5-6 5-10 9-9.3 4.6.8 6.3 6.3 4.8 12.8S34 36 29.5 35c-2.8-.6-3.8-3-3.8-6z") + G("M20 22.5h8v5.5h-8z") + L("M24 6.5v13M20.5 9h7M20.5 13.5h7", 2.2, .7) + C(14, 21, 1.9, .9, K) + C(16.5, 27.5, 1.5, .7, K) + C(34, 21, 1.9, .9, K) + C(31.5, 27.5, 1.5, .7, K),
    germ: L("M24 6v6M24 36v6M6 24h6M36 24h6M11.3 11.3l4.2 4.2M32.5 32.5l4.2 4.2M36.7 11.3l-4.2 4.2M15.5 32.5l-4.2 4.2", 2.8, .8) + [[24, 6], [24, 42], [6, 24], [42, 24], [11.3, 11.3], [36.7, 36.7], [36.7, 11.3], [11.3, 36.7]].map(p => C(p[0], p[1], 2.5)).join("") + C(24, 24, 12) + C(20, 20.5, 2.6, .9, K) + C(28.5, 22.5, 1.9, .75, K) + C(22.5, 28.7, 2.1, .8, K),
    blood: G("M24 6s13 14.2 13 23.3A13 13 0 0 1 11 29.3C11 20.2 24 6 24 6z") + L("M17 29.5c0 4 2.7 6.8 6.5 7.2", 2.6, .85, K) + L("M24 19v9M19.5 23.5h9", 2.8, .9, K),
    bone: G("M31.5 8.5a5 5 0 0 1 4.3 3.7 5 5 0 0 1 3.7 4.3 4.8 4.8 0 0 1-7.6 4.3L20.8 31.9a4.8 4.8 0 0 1-4.3 7.6 5 5 0 0 1-4.3-3.7 5 5 0 0 1-3.7-4.3 4.8 4.8 0 0 1 7.6-4.3l11.1-11.1a4.8 4.8 0 0 1 4.3-7.6z") + L("M18.5 27l8.5-8.5", 2, .5, K),
    skin: `<g transform="rotate(-38 24 24)"><rect x="5" y="15.5" width="38" height="17" rx="8.5" fill="#fff"/><rect x="16.5" y="15.5" width="15" height="17" fill="${K}" opacity=".22"/>` + C(21, 21, 1.3, .8, K) + C(27, 21, 1.3, .8, K) + C(21, 27, 1.3, .8, K) + C(27, 27, 1.3, .8, K) + C(24, 24, 1.3, .8, K) + "</g>",
    women: C(21.5, 10.5, 5) + G("M17 17.5h8c2 0 3 1.2 3.5 3l.6 2.5c4.2.4 6.9 3.2 6.9 6.8 0 4-3.2 6.7-7.5 6.7H28V42h-9.5V29.5l-2.8 2.5-2.6-3z") + L("M30.5 31.5c-1.5-1-2.7-1.9-2.7-3.3 0-1.2 1.8-1.7 2.7-.3.9-1.4 2.7-.9 2.7.3 0 1.4-1.2 2.3-2.7 3.3z", 1.5, 1, K),
    newborn: G("M27.5 17.5c6.5 0 9.5 4.8 8.8 10.5-.7 5.5-4.8 5.5-5.3 9.5-.5 3.8-2.8 6-6.3 6-4.2 0-6.7-3-6.7-7.3 0-3.5 1.2-5.5 1.2-9.2 0-5.5 3-9.5 8.3-9.5z") + C(33.5, 11, 3.6) + C(26.2, 9.8, 2.7) + C(20.5, 11.3, 2.4) + C(16, 14.7, 2.2) + C(13, 19, 2),
    child: C(17.5, 12, 5) + G("M11 20.5c0-1.1.9-2 2-2h9c1.1 0 2 .9 2 2V31h-2.5v11h-3V32.5h-2V42h-3V31H11z") + L("M33 7v35M33 8.5h7M33 15h4.5M33 21.5h7M33 28h4.5M33 34.5h7M33 41h4.5", 2.4, .8),
    mind: G("M23.5 7C14.5 7 8.5 13 8.5 21c0 4.5 2 7.8 5 10.3V41H28v-5h4.2c2 0 3.3-1.3 3.3-3.3v-4l3.3-1.3c.8-.3 1-1.2.6-1.9L36 19.5C35.5 12.5 30.8 7 23.5 7z") + G("M22.5 28s-7-4.3-7-9c0-2.5 1.8-4 3.8-4 1.3 0 2.5.7 3.2 1.9.7-1.2 1.9-1.9 3.2-1.9 2 0 3.8 1.5 3.8 4 0 4.7-7 9-7 9z").replace('fill="#fff"', `fill="${K}"`),
    eye: G("M24 12C13.5 12 6.5 20 4.5 24c2 4 9 12 19.5 12s17.5-8 19.5-12c-2-4-9-12-19.5-12z") + C(24, 24, 8, 1, K) + C(24, 24, 3.6, .95, "#0c1230") + C(27, 21, 2),
    ear: G("M25 6.5C16.5 6.5 11 12.5 11 20h5.5c0-4.8 3.5-8 8.3-8 4.9 0 8.4 3.4 8.4 8 0 3.6-1.8 5.6-4.2 8-2.4 2.5-3.5 4.3-3.5 7.2 0 2.2-1.4 3.5-3.3 3.5-2 0-3.4-1.5-3.4-3.7h-5.3c0 5.2 3.6 8.7 8.7 8.7 5 0 8.6-3.4 8.7-8.5 0-1.5.6-2.3 2.3-4 3-3 5.5-6.2 5.5-11.2 0-7.7-5.8-13.5-13.7-13.5z") + L("M20.5 20.5c0-2.5 1.7-4.2 4.2-4.2s4.3 1.8 4.3 4c0 3.7-5 3.7-5 7.7", 2.6, .85),
    tooth: G("M16 7.5c-5 0-8 4-8 9 0 6 3 9 4 14 .8 4.5 1.6 11 4.8 11 3.4 0 3-9.5 7.2-9.5s3.8 9.5 7.2 9.5c3.2 0 4-6.5 4.8-11 1-5 4-8 4-14 0-5-3-9-8-9-4 0-5.5 2-8 2s-4-2-8-2z") + L("M13.5 17c.3-2.2 1.6-3.7 3.6-4", 2.6, .55, K),
    knife: G("M36.5 7.5c3.5 3.5 1.5 8.5-1 11L22.8 31.2l-6-6z") + G("M15.3 26.7l6 6-3 3c-1 1-2.3 1.5-3.6 1.2L9 36l.900-5.7c.2-1.1.6-1.8 1.4-2.6z", .7) + L("M28 40h12M33 35h7", 2.6, .7) + L("M33.5 12.5l-10 10", 1.8, .5, K),
    siren: G("M12.5 33V24a11.5 11.5 0 0 1 23 0v9z") + G("M9 34.5h30c1.4 0 2.5 1.1 2.5 2.5v3h-35v-3c0-1.4 1.1-2.5 2.5-2.5z", .75) + L("M24 4v4M8.5 10.5l3 2.7M39.5 10.5l-3 2.7", 2.8, .9) + L("M24 19.5v8.5M19.7 23.8h8.6", 3, 1, K),
    poison: G("M24 7C13.5 7 6.5 13.5 6.5 22c0 2 1.5 3 3.5 3h28c2 0 3.5-1 3.5-3C41.5 13.5 34.5 7 24 7z") + G("M18.5 27h11l1.5 10.5c.3 2.2-1.2 3.5-3.2 3.5h-7.6c-2 0-3.5-1.3-3.2-3.5z", .78) + C(16.5, 17.5, 2.8, .85, K) + C(26, 13.5, 2.3, .85, K) + C(32.5, 19, 2.6, .85, K),
    home: G("M22.2 8.3 6.5 21.5c-1 .9-.5 2.5.9 2.5H10v13.5c0 1.4 1.1 2.5 2.5 2.5h23c1.4 0 2.5-1.1 2.5-2.5V24h2.6c1.4 0 1.9-1.6.9-2.5L25.8 8.3c-1-.9-2.6-.9-3.6 0z") + G("M24 34.5s-7.5-4.6-7.5-9.7c0-2.7 1.9-4.3 4-4.3 1.4 0 2.7.7 3.5 2 .8-1.3 2.1-2 3.5-2 2.1 0 4 1.6 4 4.3 0 5.1-7.5 9.7-7.5 9.7z").replace('fill="#fff"', `fill="${K}"`),
    steth: L("M11 8h-1.5C8.1 8 7 9.1 7 10.5V18a9 9 0 0 0 18 0v-7.5C25 9.1 23.9 8 22.5 8H21", 3.4) + L("M16 27v4a9.5 9.5 0 0 0 19 0v-3.5", 3.4) + C(35, 23, 5) + C(35, 23, 2, 1, K),
    book: G("M7 10.5C7 9.1 8.1 8 9.5 8H20c1.7 0 3 1.3 3 3v29c-1-1.3-2.5-2-4.3-2H9.5C8.1 38 7 36.9 7 35.5z") + G("M41 10.5C41 9.1 39.9 8 38.5 8H28c-1.7 0-3 1.3-3 3v29c1-1.3 2.5-2 4.3-2h9.2c1.4 0 2.5-1.1 2.5-2.5z", .8) + L("M11.5 15.5h7M11.5 21h7M29.5 15.5h7M29.5 21h7", 2, .7, K),
    hospital: G("M10 14.5C10 13.1 11.1 12 12.5 12h23c1.4 0 2.5 1.1 2.5 2.5V41H10z") + G("M19 6h10v8H19z") + L("M24 17.5v9M19.5 22h9", 3.2, 1, K) + G("M20.5 32h7v9h-7z").replace('fill="#fff"', `fill="${K}"`),
    pulse: L("M5 25h8.5l4-13 8 24 5-15 2.8 4H43", 3.8),
    bolt: G("M27.5 5 10.5 27h10.3L18.5 43l18-23.5H26z"),
    star: G("m24 6 5.5 11.3 12.3 1.7-9 8.7 2.2 12.3L24 34.1 13 40l2.2-12.3-9-8.7 12.3-1.7z"),
    crown: G("M7 15l8.5 7L24 9l8.5 13 8.5-7-3.5 20h-27z") + G("M11 37.5h26V41H11z", .75) + C(24, 29, 2.6, 1, K) + C(16, 30, 1.8, .8, K) + C(32, 30, 1.8, .8, K),
    cap: G("M24 9 3.5 18.5 24 28l20.5-9.5z") + G("M12 25v8c3 3.3 7.2 5 12 5s9-1.7 12-5v-8l-12 5.5z", .8) + L("M42 20v11", 2.8) + C(42, 33, 2.5),
    shield: G("M24 5.5 9 11v12c0 9.5 6.3 16.5 15 19.5 8.7-3 15-10 15-19.5V11z") + L("m17 23.5 5 5 9.5-10", 3.8, 1, K),
    leaf: G("M40 8C22 8 9 15 9 28c0 6.5 4.5 11 10.5 11C33 39 40 26 40 8z") + L("M8 42c4-10 11-17 21-22", 2.8, .9, K),
    target: C(24, 24, 17, .45) + C(24, 24, 11.5, .7) + C(24, 24, 5.5),
    gem: G("M14 9h20l8 10.5L24 41 6 19.5z") + L("M6 19.5h36M17.5 19.5 24 40l6.5-20.5L24 9.5z", 1.8, .6, K),
    lifebuoy: C(24, 24, 17) + C(24, 24, 7, 1, K) + L("M12 12l7 7M36 12l-7 7M12 36l7-7M36 36l-7-7", 5, .55, K),
    flame: G("M24.5 43C15.5 43 10 37.3 10 29.5c0-7.5 5.5-12 8-18.5 1.5 3.5 3.5 5.7 6 7C24 12 27 7.5 32 5c-.8 5.5 1.3 9.5 4 13.5 2.2 3 3 6.5 3 10.5 0 8.5-6 14-14.5 14z") + G("M24.5 40c-4.3 0-7.3-2.7-7.3-6.7 0-3.9 3.5-6 5.3-9.8 3.3 2 9 5 9 10 0 4-2.7 6.5-7 6.5z").replace('fill="#fff"', `fill="${K}" opacity=".45"`),
    calendar: G("M9 13c0-1.7 1.3-3 3-3h24c1.7 0 3 1.3 3 3v24c0 1.7-1.3 3-3 3H12c-1.7 0-3-1.3-3-3z") + L("M16 6.5v7M32 6.5v7", 3.4) + L("M9.5 19.5h29", 2.2, .8, K) + L("m17 29 5 5 9-9.5", 3.4, 1, K),
    bulb: G("M24 5.5a13.5 13.5 0 0 0-8 24.4c1.6 1.2 2.5 2.6 2.5 4.6h11c0-2 .9-3.4 2.5-4.6a13.5 13.5 0 0 0-8-24.4z") + L("M19 38.5h10M21 42.5h6", 2.8, .8) + L("M24 34V23l-4-3.5M24 23l4-3.5", 2, .8, K),
    swords: L("M9 8l22 22M39 8 17 30", 4.2) + L("M28 35l7-7M13 28l7 7M33 33l6 6M15 33l-6 6", 3.6, .8),
    trophy: G("M14 7h20v12a10 10 0 0 1-20 0z") + L("M14 11H8.5c0 6 2 9.5 6.5 10M34 11h5.5c0 6-2 9.5-6.5 10", 3) + G("M21.5 28h5v7h-5z", .8) + G("M15 35h18v5.5H15z")
  };

  /* ---------- wards: [name, short line, hue, glyph] ---------- */
  const WARDS = {
    emergency: ["Emergency", "Minutes matter", 4, "siren"], heart: ["Heart", "Chest pain, failure, rhythm", 350, "heart"],
    lungs: ["Lungs", "Breath, cough, TB", 200, "lungs"], brain: ["Brain and nerves", "Stroke, fits, headache", 268, "brain"],
    gut: ["Gut and liver", "Belly, liver, bleeding", 28, "gut"], kidney: ["Kidney and urine", "Kidneys, stones, salts", 330, "kidney"],
    infect: ["Infections", "Fevers of hill and plain", 142, "germ"], hormone: ["Hormones and diet", "Diabetes, thyroid, food", 172, "hormone"],
    blood: ["Blood and cancer", "Anaemia, clots, tumours", 356, "blood"], bone: ["Bones and joints", "Fractures, backs, arthritis", 218, "bone"],
    surgery: ["Surgery", "Operate, drain, repair", 188, "knife"], women: ["Women and birth", "Pregnancy to menopause", 322, "women"],
    newborn: ["Newborns", "The first 28 days", 300, "newborn"], child: ["Children", "Weight, fluids, growth", 40, "child"],
    mind: ["Mind", "Mood, psychosis, alcohol", 246, "mind"], skin: ["Skin", "Rashes, wounds, burns", 18, "skin"],
    eye: ["Eyes", "Save the sight", 206, "eye"], ent: ["Ear, nose, throat", "Airway, hearing, balance", 158, "ear"],
    tooth: ["Teeth and mouth", "Pain, swelling, trauma", 190, "tooth"], poison: ["Poisons and bites", "Snakes, mushrooms, drugs", 96, "poison"],
    medicine: ["General medicine", "The undifferentiated adult", 214, "steth"],
    care: ["Community and systems", "Prevention, services, comfort", 232, "hospital"] };
  // One family: a deep, quiet ground that the department's hue only tints, and an ivory glyph
  const tile = (glyph, hue, cls = "") => { const id = "gt" + (++uid);
    return `<svg class="gq-tile ${cls}" viewBox="0 0 64 64" aria-hidden="true" style="--k:hsl(${hue} 40% 24%)"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="hsl(${hue} 34% 36%)"/><stop offset="1" stop-color="hsl(${hue} 42% 20%)"/></linearGradient></defs>
      <rect width="64" height="64" rx="15" fill="url(#${id})"/><rect x=".6" y=".6" width="62.8" height="62.8" rx="14.4" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="1.2"/>
      <g transform="translate(13.5 13.5) scale(.77)" opacity=".96">${GLYPH[glyph] || GLYPH.star}</g></svg>`; };
  const ward = (id, cls) => { const w = WARDS[id] || WARDS.care; return tile(w[3], w[2], cls); };

  /* ---------- medals: a plain struck disc, engraved ---------- */
  const METAL = { 0: ["#8c95a3", "#6f7886", "#535c6a"], 1: ["#d9a27a", "#a9683d", "#6f3f20"], 2: ["#e8edf3", "#a9b4c1", "#66727f"], 3: ["#f4d98b", "#c99a35", "#7d5712"] };
  const medal = (glyph, tier, cls = "") => { const m = METAL[tier] || METAL[0], id = "gm" + (++uid);
    return `<svg class="gq-medal t${tier} ${cls}" viewBox="0 0 64 64" aria-hidden="true" style="--k:${m[2]}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${m[0]}"/><stop offset=".55" stop-color="${m[1]}"/><stop offset="1" stop-color="${m[2]}"/></linearGradient></defs>
      <circle cx="32" cy="32" r="31" fill="url(#${id})"/><circle cx="32" cy="32" r="27" fill="${m[2]}"/><circle cx="32" cy="32" r="26" fill="url(#${id})" opacity=".5"/><circle cx="32" cy="32" r="23.5" fill="none" stroke="${m[0]}" stroke-opacity=".55" stroke-width=".8" stroke-dasharray="1.2 2.2"/>
      <g transform="translate(17.6 17.6) scale(.6)" opacity=".95">${GLYPH[glyph] || GLYPH.star}</g></svg>`; };

  /* ---------- rank emblems: a shield with a laurel that grows with the rank ---------- */
  const RANK_ART = [["book", 214], ["steth", 214], ["pulse", 214], ["heart", 214], ["bolt", 214], ["star", 214], ["hospital", 214], ["cap", 214]];
  const emblem = (i, cls = "") => { const [g, h] = RANK_ART[i] || RANK_ART[0], id = "ge" + (++uid);
    const leaves = Math.min(7, i + 1); let lr = "";
    for (let k = 0; k < leaves; k++) { const a = (118 + k * 17) * Math.PI / 180, x = 40 + 35 * Math.cos(a), y = 41 + 35 * Math.sin(a), rot = 118 + k * 17 - 62;
      lr += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6.2" ry="2.7" transform="rotate(${rot} ${x.toFixed(1)} ${y.toFixed(1)})"/><ellipse cx="${(80 - x).toFixed(1)}" cy="${y.toFixed(1)}" rx="6.2" ry="2.7" transform="rotate(${-rot} ${(80 - x).toFixed(1)} ${y.toFixed(1)})"/>`; }
    return `<svg class="gq-emblem ${cls}" viewBox="0 0 80 80" aria-hidden="true" style="--k:hsl(${h} 50% 24%)"><defs><linearGradient id="${id}" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="hsl(${h} 46% 38%)"/><stop offset="1" stop-color="hsl(${h} 56% 17%)"/></linearGradient><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ecd08a"/><stop offset="1" stop-color="#a8782a"/></linearGradient></defs>
      <g fill="url(#${id}g)">${lr}</g><path d="M40 7 17 15v20c0 16 9.5 27 23 32 13.5-5 23-16 23-32V15z" fill="url(#${id}g)"/><path d="M40 11.5 21 18v17c0 13.5 7.7 22.7 19 27.2C51.3 57.7 59 48.5 59 35V18z" fill="url(#${id})"/><path d="M40 11.5 21 18v17c0 3 .4 5.7 1.1 8.2C32 40 48 32 59 24v-6z" fill="#fff" opacity=".07"/>
      <g transform="translate(24.5 20) scale(.645)">${GLYPH[g]}</g></svg>`; };

  /* ---------- pleth wave for the monitor: one beat is 60 units wide ---------- */
  const plethPath = n => { let d = "M0 30"; for (let i = 0; i < n; i++) { const x = i * 60; d += `C${x + 5} 30 ${x + 8} 5 ${x + 16} 5C${x + 23} 5 ${x + 25} 17 ${x + 30} 18C${x + 34} 18.6 ${x + 35} 15.5 ${x + 39} 16.5C${x + 47} 19 ${x + 50} 30 ${x + 60} 30`; } return d; };
  window.CDG_ART = { GLYPH, WARDS, tile, ward, medal, emblem, plethPath };
})();
