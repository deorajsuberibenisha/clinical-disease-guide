/* Batch N-10 drug cards (4 Dec 2026). New: fluticasone_nasal.
   Sources: DailyMed label Flonase Sensimist (fluticasone furoate 27.5 mcg/spray, setid 107100af-7ca2-44e8-b067-c0ab0a19a6dc), read 4 Dec 2026;
   Merck Allergic Rhinitis (Sept 2026); Rhinitis 2020 practice parameter (Dykewicz, JACI 2020); Bhutan NEML 2025. */
if (!GUIDE.drugs.fluticasone_nasal) GUIDE.drugs.fluticasone_nasal = {
    name: "Fluticasone furoate nasal spray", cls: "Intranasal corticosteroid", brands: "Flonase Sensimist, Avamys, Veramyst",
    bt: "Listed — fluticasone furoate nasal spray 27.5 micrograms per actuation (120 actuations), to PHC (NEML 2025; replaced budesonide nasal spray).",
    moa: "<p>Reduces allergic inflammation of the nasal lining: less congestion, sneezing, itch and runny nose, and often eye symptoms. Full effect builds over several days of regular use.</p>",
    ind: "<p>Persistent or moderate–severe allergic rhinitis (first choice — Merck, Rhinitis 2020); nasal polyps; adjunct in chronic rhinosinusitis.</p>",
    ci: "<p>Untreated nasal infection, recent nasal surgery or trauma until healed; children under 2 years.</p>",
    adult: "<p><b>12 years and over: 2 sprays in each nostril once daily</b> (110 micrograms/day) for the first week, then <b>1–2 sprays each nostril once daily</b> as needed for control.</p>",
    child: "<p><b>2–11 years: 1 spray in each nostril once daily</b> (55 micrograms/day), adult-supervised; use the shortest time needed. Under 2 years: do not use.</p>",
    preg: "<p>Intranasal steroids are acceptable in pregnancy when needed; use the lowest effective dose.</p>", bf: "<p>Compatible.</p>",
    renal: "<p>No change.</p>", hep: "<p>No change at nasal doses.</p>",
    ae: "<p>Nosebleeds, nasal dryness or crusting, headache; rarely septal perforation. Slower growth in some children with long use — check height.</p>",
    inter: "<p>Ritonavir and cobicistat raise steroid levels (Cushing syndrome) — avoid together.</p>",
    mon: "<p>Children on long-term use: height every 6–12 months.</p>",
    counsel: "<p>Shake, prime, point the nozzle slightly outward (away from the septum), breathe in gently. Use every day — it is not a rescue spray. Expect benefit over 1–2 weeks.</p>",
    src: "<p>DailyMed fluticasone furoate (Flonase Sensimist) label; Merck Allergic Rhinitis 2026; NEML 2025.</p>"
};
