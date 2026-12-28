/* Bhutan guidelines: malaria, 5th edition 2019 (replaced by the 6th edition 2024). Our own summary; pages are printed page numbers (PDF page = printed + 1) */
(function () {
const topics = [
{ id: "changed", pg: "8–19", pdf: 13, t: "What the 6th edition changed",
  one: ["**Do not treat from the 2019 book.** The primaquine doses and the drug for early pregnancy have changed."],
  b: [
    ["tb", "2019 and 2024 side by side", ["Subject", "5th edition, 2019", "**6th edition, 2024: use this**"], [
      ["Vivax: primaquine", "0.25 mg/kg a day for **14 days**", "**0.5 mg/kg a day for 7 days**. Same total, 3.5 mg/kg"],
      ["Adult, vivax", "2 tablets a day (15 mg)", "**4 tablets a day (30 mg)**"],
      ["G6PD deficiency", "Decide by risk and benefit; no weekly dose", "**0.75 mg/kg once a week for 8 weeks**"],
      ["Falciparum: single primaquine", "0.25 mg/kg on day 0", "0.5 mg/kg (WHO still 0.25)"],
      ["Mixed infection", "Coartem 3 days + primaquine 14 days", "Coartem 3 days + primaquine **7 days**"],
      ["Falciparum, **first 3 months of pregnancy**", "Quinine 600 mg every 8 hours + clindamycin 10 mg/kg every 12 hours, 7 days", "**Coartem** in every trimester"],
      ["Primaquine after birth, baby 6 months old", "2 tablets for 14 days", "4 tablets for 7 days, after a G6PD test"],
      ["Film again, falciparum", "Day 1, 2, 3, 14, 28", "Day 0, 1, 2, 28"],
      ["Film again, vivax", "Day 1, 2, 3, 14, 28, 3 months, up to 1 year", "Day 0, 1, 2, 7, 28, 3 months, up to 1 year"]]],
    ["s", "Not changed", ["Chloroquine 3 days for vivax, Coartem 6 doses for falciparum", "Artesunate 2.4 mg/kg, under 20 kg 3 mg/kg, at 0, 12, 24 hours, then daily", "Second line: dihydroartemisinin with piperaquine", "Admission for 3 days, every dose watched", "No preventive drug for travel inside Bhutan"]]],
  cmp: [
    ["Vivax: 7 or 14 days", "14 days", "WHO accepts 7 days with 0.5 mg/kg; more patients finish a short course", "Use 7 days", "diff", ["whomal26"]],
    ["Early pregnancy", "Quinine with clindamycin", "WHO since 2022: artemether with lumefantrine", "Use Coartem", "diff", ["whomal26"]]],
  flag: ["34 kg stands in two rows of the Coartem table (page 13); on page 14 the last group is “over 35 kg”, so 35 kg has no row.", "Table for the second line, 17–24 kg: 1¼ tablets gives less than the 24 mg/kg of the text. Same mistake as in the 6th edition; WHO: 1½.", "Page 13 says that primaquine damage is “mild and self-limiting in most cases”. It can be severe: look at the urine every day."],
  rel: [["malaria-adult", "Malaria, adults"], ["malaria-pregnancy", "Malaria in pregnancy"]] },

{ id: "numbers", pg: "5–7", pdf: 6, t: "Malaria in Bhutan up to 2018",
  one: ["From **39,852** cases in 1993–94 to **54** in 2018. Three of four were imported."],
  b: [
    ["tb", "Cases", ["Year", "Cases", "Deaths"], [["1993–94", "39,852", "62"], ["2010", "436", "–"], ["2018", "54", "1"]]],
    ["s", "Where and when", ["Below 1700 m, April to September, one peak before the monsoon and one at its end", "Active places 2016–2018: Sarpang, Samtse, Samdrup Jongkhar; at the end of 2018 six active and 18 old ones", "2014–2018: 75% imported, Indian nationals", "2018: 67% vivax, 33% falciparum"]]],
  flag: ["The foreword plans elimination by 2020 in one place and by 2022 in another. The 6th edition has the later story: the last local case was in November 2021."] },

{ id: "stillgood", pg: "10–11, 19–20, 23–30", pdf: 11, t: "Parts that still help",
  one: ["The roles in watched treatment, the stock list and the talk about primaquine are explained well here."],
  b: [
    ["tb", "Who does what in watched treatment (DOT)", ["Who", "Task"], [
      ["Doctor, clinical officer, health assistant", "Tells the malaria focal person of the case"],
      ["**Malaria or laboratory technician**", "Finds the watcher, hands over patient and tablets, visits again on the follow-up days, sends the form"],
      ["Watcher: village health worker, teacher, colleague, relative", "Gives each dose; reports when the patient moves; sends him back for pallor, tiredness, breathlessness, yellow eyes, dark urine"],
      ["District health officer", "Teaches the village health workers"],
      ["Chief medical officer", "Checks that the papers are complete"]]],
    ["tb", "Must be in stock", ["Hospital", "PHC"], [
      ["Rapid tests, microscopy", "Rapid tests; microscopy in malaria areas"],
      ["Chloroquine, primaquine, Coartem", "The same"],
      ["Artesunate or artemether, quinine injection", "The same"],
      ["G6PD test", "–"]]],
    ["s", "Drug checks (iDES)", ["Every case: type, G6PD in vivax, dried blood on day 0 and on the day of failure", "Treatment failure: second-line drug and a whole new follow-up"]],
    ["s", "Fever with another cause", ["Sore throat, ear, rash, painful glands, belly, diarrhoea, urine, boil, wound, joints, nose bleed: look for that cause **and test all the same in a malaria area**"]]] }
];

const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/malaria19.pdf", 1);
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "malaria19", title: "Malaria 2019 (5th edition): what has changed", pdf: PDF, topics,
subtitle: "Older edition, kept for comparison. Treat by the 6th edition, 2024",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["malaria-adult", "malaria-child", "malaria-pregnancy"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead"><b>For patients use <a href="#/bt/malaria">the malaria chapter of 2024</a>.</b> This page is only for those who learned the 2019 rules or find an old copy on the wall.</p>
<div class="glance">
<div><h4>Primaquine, vivax</h4><p>Old: 14 days, half dose. Now: 7 days, 0.5 mg/kg.</p></div>
<div><h4>Early pregnancy</h4><p>Old: quinine. Now: Coartem.</p></div>
<div><h4>G6PD deficiency</h4><p>Now a weekly dose for 8 weeks.</p></div>
<div><h4>Severe malaria</h4><p>Same: artesunate at once.</p></div>
</div>
${chart("An old treatment sheet of 2019 hangs on the wall", [d("What does the patient have?"), b([["Severe malaria", ok("The artesunate dose is still right")], ["Vivax", e("Primaquine: use 0.5 mg/kg for 7 days")], ["Falciparum in early pregnancy", e("Coartem instead of quinine")], ["On the 14-day course now", s("0.25 mg/kg for 14 days is a full course too: let the patient finish it")]]), a, s("Replace the sheet by the one of 2024")])}
${drugs(["chloroquine", "chloroquine"], ["primaquine", "primaquine"], ["artemether_lumefantrine", "Coartem"], ["artesunate", "artesunate"])}` },
top("changed"), top("numbers"), top("stillgood"),
{ id: "compare", title: "The 2019 edition compared with WHO", html: `<p>The full comparison stands in <a href="#/bt/malaria">the 2024 chapter</a>.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Is the total primaquine dose of 2024 higher?", "No: 14 × 0.25 and 7 × 0.5 are both 3.5 mg/kg.")}
${qa("Student", "Why 7 days?", "More people finish it.")}
${qa("Intern", "A patient took 0.25 mg/kg for 7 days because he mixed the two rules. Enough?", "No, only half. Ask the programme; complete to 3.5 mg/kg and follow up for relapse.")}
${qa("Intern", "Woman, 8 weeks pregnant, falciparum, not severe.", "Coartem, 4 tablets, 6 doses in 3 days. No primaquine.")}
${qa("Doctor", "The daily dose doubled. What do I watch?", "G6PD first. In deficiency the daily course is dangerous: 0.75 mg/kg once a week for 8 weeks, watched. Dark urine: stop.")}` },
refs("malaria19", ["whomal26"])
]});
})();
