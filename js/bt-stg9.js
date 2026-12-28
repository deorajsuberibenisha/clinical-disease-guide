/* Bhutan Standard Treatment Guidelines, 5th edition 2024, chapter 9 (Sexually transmitted infections), pages 184 to 194. Our own summary; PDF page = printed + 23 */
(function () {
const topics = [
{ id: "start", pg: "184, 186", pdf: 207, t: "First: talk, examine, five things for all",
  one: ["Private, respectful, no blame. **Treat the same day by the signs (syndrome).** HIV and syphilis test for everybody, and treat the partner."],
  b: [
    ["do", "Do", ["Private room. Ask about sex, partners, protection, past infections, medicines, pregnancy.", "Examine genitals and anus.", "Treat by syndrome when tests are not there."]],
    ["s", "Everybody gets", ["**HIV and syphilis test**", "**Treatment of the partner**", "Condoms, and how to use them", "Other prevention", "See again in 1 week if not better; later regular tests"]]],
  cmp: [
    ["No sex until", "Not mentioned", "7 days after one-dose treatment, or until the course ends, and the partner is treated", "Say it clearly", "adds", ["whosti21"]],
    ["Hepatitis B and HPV vaccine", "“Other prevention”", "Offer; also PrEP against HIV", "", "adds", ["whosti21"]],
    ["Child or forced sex", "Not mentioned", "Think of abuse", "1098 is Bhutan’s line for women and children", "adds", ["whosti21"]]],
  rel: [["sti-adult", "Sexual infections"]] },
{ id: "vagina", pg: "184–187", pdf: 207, t: "Vaginal discharge",
  one: ["**Curds + itch: Candida. Fishy, thin: bacterial vaginosis. Yellow foam: Trichomonas. Pus at the cervix: gonorrhoea, chlamydia.** Pain low in the belly: PID."],
  b: [
    ["tb", "What you see", ["Cause", "Discharge", "Other"], [["Candida", "White, thick, **curds**", "Itching"], ["Bacterial vaginosis", "White or grey, thin, **smells**", "Little itching"], ["Trichomonas", "Yellow-green, **foam**", "Red walls"], ["Gonorrhoea, chlamydia", "Pus **from the cervix**", "Often **no signs** (half in gonorrhoea, most in chlamydia); pain with sex or urine, bleeding"]]],
    ["tb", "Treatment (adult)", ["Infection", "First", "Other"], [
      ["Bacterial vaginosis", "Metronidazole 400 mg twice a day, 7 days (the book: best not in the first 3 months of pregnancy)", "2 g once"],
      ["Trichomonas", "Metronidazole 400 mg twice a day, 7 days, or 2 g once", "Tinidazole 2 g once"],
      ["Candida", "Clotrimazole 200 mg vaginal tablet, 3 nights", "Fluconazole 150 mg once; **not in pregnancy**"],
      ["Gonorrhoea", "Ceftriaxone 250 mg IM once **+** azithromycin 1 g once (or doxycycline 100 mg twice a day, 7 days)", "Pregnancy: ceftriaxone + azithromycin"],
      ["Chlamydia", "Doxycycline 100 mg twice a day, 7 days", "Azithromycin 1 g once, or erythromycin 500 mg every 6 hours, 7 days"]]]],
  cmp: [
    ["Gonorrhoea: ceftriaxone", "**250 mg** + azithromycin", "WHO 2024: **1 g IM once, alone**. Add chlamydia treatment if not excluded", "250 mg is no longer enough. Ask your STI programme for the new dose", "diff", ["whosti24"]],
    ["Metronidazole in early pregnancy", "Avoid", "Allowed when needed", "Untreated infection can start early birth", "diff", ["whosti21"]],
    ["Trichomonas in women", "7 days or 2 g once", "7 days works better", "Partner too", "same", ["whosti21"]],
    ["Partner in Candida and vaginosis", "All partners treated", "Not needed: these are not classic sexual infections", "Spares worry at home", "diff", ["whosti21"]]],
  flag: ["The text calls Trichomonas and Candida the most common causes. In most studies **bacterial vaginosis** is at least as common, and the book’s own table treats it."],
  rel: [["vaginal-discharge-approach", "Vaginal discharge"], ["bacterial-vaginosis", "Bacterial vaginosis"], ["vulvovaginal-candidiasis", "Candida"], ["pid-adult", "PID"]] },
{ id: "urethra", pg: "187–189", pdf: 210, t: "Discharge from the penis",
  one: ["Pus from the urethra, burning. **Treat gonorrhoea AND chlamydia the same day.** Swollen testicle: under pain and sudden, think of torsion."],
  b: [
    ["s", "Germs", ["**Gonorrhoea, chlamydia**; also Mycoplasma genitalium, Trichomonas"]],
    ["s", "Signs", ["Pus (press along the penis if you see none), burning, itching", "Sometimes swollen painful scrotum, pain in the rectum"]],
    ["s", "Tests", ["Gram stain and culture where you can"]],
    ["do", "It stays or comes back: four questions", ["Infected again?", "Partner treated?", "All tablets taken?", "All well: **Mycoplasma or Trichomonas**. Best: refer for resistance tests."]]],
  cmp: [
    ["Medicine", "Ceftriaxone 250 mg + doxycycline or azithromycin", "WHO 2024: ceftriaxone **1 g** + doxycycline 7 days", "Doxycycline is better than azithromycin for chlamydia", "diff", ["whosti24"]],
    ["Still pus", "Mycoplasma or Trichomonas", "Metronidazole for Trichomonas; test for Mycoplasma", "Culture: resistant gonorrhoea?", "same", ["whosti21"]]],
  rel: [["epididymo-orchitis", "Infected testicle"], ["testicular-torsion", "Testicular torsion"]] },
{ id: "ulcer", pg: "189–192", pdf: 212, t: "Genital ulcer",
  one: ["**Many small painful blisters: herpes. One clean painless hard ulcer: syphilis.** No test at hand: treat both today."],
  b: [
    ["tb", "What you see", ["Disease", "Ulcer", "Nodes"], [["**Herpes** (most common)", "Group of **painful** blisters, comes back", "Tender"], ["**Syphilis**", "One, **painless**, clean, hard edge; test can still be negative", "Hard, no pain"], ["Chancroid", "**Painful**, deep, soft edge, dirty", "Painful, may burst"], ["LGV", "Small, often not seen", "**One side, soft, with a groove**"]]],
    ["tb", "Treatment (adult)", ["Infection", "First", "Other", "Pregnancy"], [
      ["Herpes, first time", "Aciclovir 400 mg 3 times a day, **10 days**", "Often back: long prevention, refer", "The same, if needed"],
      ["Herpes again", "Aciclovir 400 mg 3 times a day, **5 days**", "", "The same"],
      ["Syphilis under 1 year", "**Benzathine penicillin 2.4 million units IM once**, half in each buttock", "Allergy: doxycycline 100 mg twice a day, 14 days, or erythromycin 500 mg 4 times a day, 14 days", "Benzathine penicillin; allergy: refer"],
      ["Syphilis over 1 year or unknown", "The same **each week, 3 times**", "Procaine penicillin 1.2 million units a day, 20 days, or doxycycline 30 days", "Benzathine, 3 times"],
      ["Chancroid", "Ceftriaxone 250 mg IM once", "Azithromycin 1 g once", ""],
      ["Chlamydia", "Doxycycline 100 mg twice a day, 7 days", "Azithromycin 1 g once, or erythromycin 500 mg every 6 hours, 7 days", "Not given in the table. Use azithromycin; no doxycycline"]]],
    ["s", "After syphilis", ["RPR and TPHA after **6 months**: the RPR number must fall"]]],
  cmp: [
    ["Allergy in pregnancy", "Refer", "**Desensitise and give penicillin**: nothing else surely protects the baby", "Erythromycin does not reach the baby enough", "adds", ["whosti24"]],
    ["RPR has fallen when?", "“A fall”", "**Four times** lower (for example 1:32 to 1:8) by 6 to 12 months", "TPHA stays positive for life", "adds", ["whosti21"]],
    ["Signs of the nerves, eyes, ears", "Not mentioned", "**Lumbar puncture and IV penicillin** 10 to 14 days", "New deafness or red eye with syphilis: refer", "adds", ["whosti21"]],
    ["Fever hours after penicillin", "Not mentioned", "Jarisch-Herxheimer reaction, not allergy", "Paracetamol; warn before", "adds", ["whosti21"]]],
  flag: ["“Test dose” of penicillin: a negative test does not exclude a strong reaction. Keep adrenaline ready and watch 30 minutes."],
  rel: [["genital-herpes", "Genital herpes"], ["syphilis", "Syphilis"], ["syphilis-serology", "Reading syphilis tests"], ["genital-ulcer-approach", "Genital ulcer"]] },
{ id: "bubo", pg: "193–194", pdf: 216, t: "Swollen nodes in the groin (bubo)",
  one: ["Look for the ulcer first; it tells the cause. **Groove = LGV: doxycycline for 21 days.** Do not cut the bubo open."],
  b: [
    ["tb", "The book’s chart", ["With the nodes", "Treat as"], [["Groove, earlier bump or painful ulcer", "**LGV**"], ["Group of blisters or shallow ulcers, again and again", "**Herpes**"], ["Painful deep ulcer with pus, soft edge", "**Chancroid**"], ["Painless clean hard ulcer, or wet patches; rash on trunk, palms, soles; nodes elsewhere", "**Syphilis**, test"]]],
    ["s", "Then", ["Better: finish the course. Not better: refer"]]],
  cmp: [
    ["LGV: how long", "Table gives doxycycline **7 days** for chlamydia; LGV has no line", "**21 days**", "7 days is too short", "diff", ["whosti21"]],
    ["Soft bubo", "Not mentioned", "Empty with a **needle through healthy skin**; a cut heals badly", "", "adds", ["whosti21"]]],
  flag: ["LGV is described but no dose is given."] }
];
const { P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/stg.pdf", 23);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "stg9", title: "Sexually transmitted infections: STG 2024, chapter 9", pdf: "pdf/bt/stg.pdf", topics,
subtitle: "Discharge, ulcer and groin nodes: treat the same day by the signs, compared with WHO 2021 and 2024",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026", related: ["sti-adult", "syphilis", "genital-herpes", "pid-adult"],
sections: [
{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Curds and itching</h4><p>Clotrimazole 200 mg, 3 nights.</p></div>
<div><h4>Fishy or foamy</h4><p>Metronidazole 400 mg twice a day, 7 days.</p></div>
<div><h4>Pus, penis or cervix</h4><p>Ceftriaxone (WHO: 1 g) + doxycycline 7 days.</p></div>
<div><h4>Painful blisters</h4><p>Aciclovir 400 mg 3 times a day.</p></div>
<div><h4>Painless ulcer</h4><p>Benzathine penicillin 2.4 million units.</p></div>
<div><h4>Everybody</h4><p>HIV, syphilis, partner, condoms.</p></div>
</div>` },
top("start"),
top("vagina", chart("Vaginal discharge without a laboratory (health centre)", [d("Low belly pain, fever, pain on moving the cervix, or pregnant with bleeding?"), a, b([
 ["Any of these", e("PID or ectopic: pregnancy test, treat, refer")],
 ["None of these", d("Can you use a speculum?"), b([
   ["Yes", d("Pus or bleeding at the cervix?"), b([["Seen", s("Gonorrhoea + chlamydia, and metronidazole")], ["Not seen", s("Metronidazole if discharge; clotrimazole if curds or itching")]])],
   ["No", d("Discharge seen, or high risk?"), b([["Either one", s("Gonorrhoea + chlamydia, and metronidazole")], ["Neither", s("Explain; HIV and syphilis test")]])]])]]), a, s("HIV and syphilis test, partner, condoms"), a, ok("Not better in 1 week: refer")]),
 drugs(["metronidazole", "metronidazole"], ["clotrimazole", "clotrimazole"], ["fluconazole", "fluconazole"], ["ceftriaxone", "ceftriaxone"], ["doxycycline", "doxycycline"], ["azithromycin", "azithromycin"])),
top("urethra", chart("Discharge from the penis", [d("Discharge seen, also after pressing?"), a, b([["Seen", s("Ceftriaxone + doxycycline today")], ["Not seen", s("Urine or swab test; HIV and syphilis test")]]), a, s("Partner, condoms, HIV and syphilis"), a, d("Gone after 1 week?"), a, b([["Gone", ok("Finish")], ["Still there", d("Infected again or tablets missed?"), b([["Yes, one of these", s("Treat again, with the partner")], ["No, all taken", e("Metronidazole for Trichomonas; culture, refer")]])]])]), drugs(["ceftriaxone", "ceftriaxone"], ["doxycycline", "doxycycline"], ["metronidazole", "metronidazole"])),
top("ulcer", chart("Genital ulcer, no laboratory", [d("Blisters, or came back at the same place?"), a, b([
 ["Yes, blisters or again", s("Aciclovir"), a, d("Syphilis treated in the last 3 months?"), b([["Treated", s("No penicillin")], ["Not treated", s("Benzathine penicillin too")]])],
 ["No, first ulcer", s("Aciclovir + benzathine penicillin")]]), a, s("HIV and syphilis test, partner"), a, d("Healed in 1 to 2 weeks?"), a, b([["Healed", ok("RPR after 6 months")], ["Not healed", e("Refer: chancroid, LGV, HIV, cancer")]])]), drugs(["aciclovir", "aciclovir"], ["doxycycline", "doxycycline"], ["erythromycin", "erythromycin"])),
top("bubo"),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>The WHO guidelines on sexual infections were read as summaries.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Painful or painless: herpes, syphilis, chancroid?", "Herpes and chancroid hurt. Syphilis does not.")}
${qa("Student", "Groove sign?", "LGV: nodes above and below the groin fold.")}
${qa("Student", "Why treat two germs together?", "Gonorrhoea and chlamydia often come together and look the same.")}
${qa("Student", "Which syphilis test falls after treatment?", "RPR. TPHA stays positive.")}
${qa("Intern", "Tablets metronidazole: what to say?", "No alcohol until 2 days after. Metal taste is normal.")}
${qa("Intern", "Painless ulcer, RPR negative. No syphilis?", "It can be too early. Treat, test again after 2 to 4 weeks.")}
${qa("Intern", "Woman with curds, partner well. Treat him?", "No.")}
${qa("Intern", "Fever 6 hours after penicillin for syphilis?", "Jarisch-Herxheimer reaction: paracetamol. Pregnant: watch for labour.")}
${qa("Doctor", "Ceftriaxone 250 mg or 1 g?", "WHO has recommended 1 g since 2024. The STG still says 250 mg. Ask the national programme; do not under-treat a throat infection.")}
${qa("Doctor", "Pregnant, syphilis, says she is allergic to penicillin?", "Check the story. If real: desensitise in hospital, then penicillin.")}
${qa("Doctor", "RPR 1:64 to 1:32 after a year?", "Only one step, not enough. New infection? HIV? Nerves? Treat again, refer.")}
${qa("Case", "Man of 26, 3 days pus from the penis, girlfriend is well.", O(["Ceftriaxone and doxycycline today.", "HIV and syphilis test.", "Girlfriend: treat too, even without signs.", "No sex for 7 days.", "Still pus after 1 week: taken? infected again? Trichomonas? resistant?"]))}
${qa("Case", "Woman of 23, discharge, low belly pain, 38.3 °C, cervix hurts on moving.", O(["Pregnancy test first.", "PID: ceftriaxone + doxycycline + metronidazole for 14 days.", "Vomiting, pregnant, abscess or very ill: hospital.", "HIV and syphilis test, partner.", "Look again after 3 days."]))}
${qa("Case", "Pregnant 14 weeks, RPR 1:16, TPHA positive, no signs, never treated.", O(["Late or unknown length: benzathine penicillin 2.4 million units each week, 3 times.", "Adrenaline ready, watch 30 minutes.", "Partner: test and treat. HIV test.", "RPR again in pregnancy and at birth.", "Examine and test the baby."]))}` },
refs("stg9", ["whosti21", "whosti24"])
]});
})();
