/* Infectious mononucleosis (glandular fever, EBV) with parotid-swelling differential incl. mumps — adolescents and adults. NEW page (batch N-34,
   5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional — Infectious mononucleosis (Jan 2026, updated Sept 2026: EBV infects 50% of children < 5;
   > 95% adults seropositive; kissing; only ~5% from someone with acute infection; incubation 30–50 days; triad fever, pharyngitis, adenopathy;
   posterior cervical/generalised nodes; splenomegaly ~50%, maximal weeks 2–3; hepatomegaly; periorbital oedema, palatal petechiae; rash up to ~20%,
   antibiotics may not increase it; DDx — primary HIV, CMV, toxoplasmosis, strep, hepatitis; complications — encephalitis, GBS, cranial nerve palsies;
   granulocytopenia/thrombocytopenia in 50%, haemolytic anaemia (anti-i cold); splenic rupture days 10–21, half without trauma; airway obstruction —
   steroids; ALT 2–3× normal in ~90%; X-linked lymphoproliferative; atypical lymphocytes up to 30%; heterophile positive 85–90% adolescents/adults but
   only 50% aged 2–5; EBV-specific serology; HIV RNA/p24 if at risk; supportive; avoid heavy lifting/contact sports 1 month and until spleen normal;
   steroids not for uncomplicated — for airway obstruction, severe thrombocytopenia, haemolytic anaemia; aciclovir not warranted; acute phase ~2 weeks;
   fatigue months in up to 10%). Mumps (Oct 2026: incubation 12–25 days; parotitis, ear lifted; orchitis 30% unvaccinated postpubertal males; isolate
   5 days; RT-PCR buccal swab) and Bhutan STG 2024 §8.5.7 Mumps (symptomatic treatment, isolation, MMR) — used for the parotid differential only;
   mumps is covered in detail on measles-child. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "infectious-mononucleosis",
title: "Infectious Mononucleosis (Glandular Fever, EBV)",
subtitle: "Fever, severe sore throat and big neck glands in a teenager with a palpable spleen is glandular fever — supportive care, no contact sport for a month, and test for HIV if at risk",
age: "Adolescent + adult", specs: ["id", "medicine", "paeds", "ent"],
keywords: ["infectious mononucleosis", "glandular fever", "EBV", "Epstein-Barr virus", "kissing disease", "monospot", "heterophile antibody", "Paul-Bunnell", "atypical lymphocytes", "splenomegaly sore throat", "splenic rupture", "exudative tonsillitis", "posterior cervical lymphadenopathy", "amoxicillin rash", "CMV mononucleosis", "primary HIV", "parotid swelling", "mumps differential", "mono"],
related: ["urti-adult", "urti-child", "peritonsillar-abscess", "lymphnode-adult", "hiv-adult", "hepatitis-adult", "haemolytic-anaemia", "measles-child", "leukaemia-lymphoma", "diphtheria", "gbs-adult", "fever-approach"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Suspect</h4><p>Adolescent/young adult: fever, exudative pharyngitis, posterior cervical or generalised nodes, splenomegaly, palatal petechiae, eyelid swelling ${r(1)}.</p></div>
<div><h4>Test</h4><p>FBC (atypical lymphocytes), monospot (85–90% positive in adults; only ~50% at age 2–5), EBV serology; LFT ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Rest, fluids, paracetamol; no steroids or aciclovir for uncomplicated cases ${r(1)}.</p></div>
<div><h4>Warn</h4><p>No heavy lifting or contact sport for 1 month and until the spleen is normal — splenic rupture days 10–21 ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Monospot/EBV serology may only be available at referral laboratories ${LB.exp("BHUTAN EBV TEST AVAILABILITY")}. Exclude diphtheria in unvaccinated children with a grey membrane ${P("diphtheria", "Diphtheria")} and mumps when the swelling is parotid (STG §8.5.7) ${r(3)} ${P("measles-child", "Mumps")}. Archery and contact sports should wait until the spleen has settled ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `<p>EBV infects half of children by age 5 (usually silently) and > 95% of adults. Symptomatic glandular fever mainly affects adolescents and adults; spread by saliva (kissing), incubation 30–50 days. EBV persists for life and is linked to some lymphomas and nasopharyngeal carcinoma ${r(1)}.</p>` },

{ id: "patho", title: "Pathophysiology", html: `<p>EBV infects B lymphocytes; reactive CD8 T cells appear as atypical lymphocytes and clear infected cells. Lymphoid hyperplasia causes tonsillar, nodal and splenic enlargement ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Amoxicillin rash", "Historically 'almost universal'; recent data ~20% with or without antibiotics; does not predict true allergy " + r(1)],
["Steroids", "Hasten recovery but not for uncomplicated disease — reserve for airway obstruction, severe thrombocytopenia, haemolysis " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Fever (afternoon/evening peaks ~39.5 °C), severe sore throat with exudate, symmetrical cervical (anterior and posterior) nodes ${r(1)}.</li>
<li>Splenomegaly (~50%), mild hepatomegaly, periorbital oedema, palatal petechiae, maculopapular rash, rarely jaundice ${r(1)}.</li>
<li>Fatigue maximal first 2–3 weeks; may persist months in up to 10% ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>An 18-year-old student has 6 days of fever, very sore throat with white tonsils, tender nodes behind the sternomastoids and a palpable spleen tip. Strep test negative; lymphocytes 60% with many atypical cells; monospot positive. → Supportive care; no football for at least a month ${r(1)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Streptococcal pharyngitis", "Anterior nodes, no splenomegaly; strep can co-exist " + r(1) + " " + P("urti-adult", "Sore throat")],
["Primary HIV", "Rash, mouth ulcers, risk history — HIV RNA/p24 " + r(1) + " " + P("hiv-adult", "HIV")],
["CMV, toxoplasmosis", "Mononucleosis without severe pharyngitis " + r(1)],
["Viral hepatitis", "Much higher ALT " + r(1)],
["Diphtheria", "Grey adherent membrane, unvaccinated " + P("diphtheria", "Diphtheria")],
["Mumps / bacterial parotitis", "Swelling at the angle of the jaw lifting the ear lobe; orchitis " + r(2) + " " + r(3)],
["Leukaemia/lymphoma", "Cytopenias, blasts, persistent nodes " + P("leukaemia-lymphoma", "Leukaemia")],
["Peritonsillar abscess", "Unilateral, uvula deviation, trismus " + P("peritonsillar-abscess", "Quinsy")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>FBC and film: lymphocytosis with atypical lymphocytes (up to 30% of WBC); mild neutropenia/thrombocytopenia common ${r(1)}.</li>
<li>Heterophile (monospot) — may be negative early and in young children; EBV-specific antibodies (VCA IgM) if negative ${r(1)}.</li>
<li>LFT: ALT 2–3 × normal in ~90% ${r(1)}.</li>
<li>HIV RNA and antigen/antibody test if any risk ${r(1)}.</li>
<li>Ultrasound to confirm spleen size before return to contact sport ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Glandular fever helper", html: `<div class="calc" data-calc="monocheck"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Supportive: rest in the acute phase, fluids, ${dr("paracetamol")} or ${dr("ibuprofen")} for fever and pain ${r(1)} ${LB.exp("ANALGESIC CHOICE")}.</li>
<li>Resume activity as fever, sore throat and malaise settle; avoid heavy lifting and contact sports for 1 month and until splenomegaly resolves ${r(1)}.</li>
<li>${dr("prednisolone")} only for impending airway obstruction, severe thrombocytopenia or haemolytic anaemia ${r(1)} ${LB.exp("STEROID DOSE")}.</li>
<li>Aciclovir is not recommended ${r(1)}.</li>
<li>Splenic rupture (sudden left upper quadrant/shoulder-tip pain, shock): resuscitate, surgical emergency ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Note"], [
[dr("paracetamol"), "Fever, pain " + r(1)],
[dr("prednisolone"), "Complications only " + r(1)],
[dr("amoxicillin"), "Not needed unless proven strep; rash can occur " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Young children:</b> usually mild or silent; monospot often negative — use EBV serology ${r(1)}.</li>
<li><b>Immunocompromised / transplant:</b> lymphoproliferative disease risk ${r(1)}.</li>
<li><b>Boys with overwhelming EBV and family history:</b> X-linked lymphoproliferative syndrome ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Drooling, stridor, huge tonsils", "Airway emergency — steroids, ENT/anaesthesia " + r(1)],
["Footballer wants to play in week 2", "No — wait at least 1 month and until spleen normal " + r(1)],
["Monospot negative day 3", "Repeat later or EBV VCA IgM; consider HIV, CMV " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<p>Splenic rupture, airway obstruction, encephalitis, GBS, cranial nerve palsies, thrombocytopenia, haemolytic anaemia (cold agglutinins), hepatitis. Usually self-limited: acute phase ~2 weeks; death rare ${r(1)} ${P("haemolytic-anaemia", "Haemolytic anaemia")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review if not improving by 2–3 weeks; fatigue may last months; graded return to school/work/sport ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Fever + sore throat + nodes", [F.d("Stridor / drooling?"), F.a, F.b([["Yes", F.s("Airway emergency; steroids")], ["No", F.s("FBC film, monospot ± EBV serology, LFT; HIV if risk")]]), F.a, F.s("Supportive care"), F.a, F.e("No contact sport ≥ 1 month and until spleen normal")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Missing primary HIV", "Missed early diagnosis", "Test if any risk " + r(1)],
["Early return to rugby/football", "Splenic rupture", "1 month + spleen normal " + r(1)],
["Trusting a negative monospot in a 4-year-old", "Only ~50% positive", "EBV serology " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Classic triad?", "Fever, pharyngitis, lymphadenopathy.")}
${qa("Intern/MO", "When is splenic rupture most likely?", "Days 10–21 of illness.")}
${qa("Registrar", "Indications for steroids?", "Impending airway obstruction, severe thrombocytopenia, haemolytic anaemia.")}
${qa("Specialist", "Antibody type in EBV-related haemolysis?", "Cold agglutinin, anti-i.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Infectious mononucleosis. Jan 2026 (updated Sept 2026). <a href="https://www.merckmanuals.com/professional/infectious-diseases/herpesviruses/infectious-mononucleosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Mumps. Oct 2026. <a href="https://www.merckmanuals.com/professional/pediatrics/miscellaneous-viral-infections-in-infants-and-children/mumps" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, §8.5.7 Mumps.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck IM", "<span class='pass'>Read</span>", "2026"], ["Merck mumps + STG §8.5.7", "<span class='pass'>Read</span>", "Differential only"]], "qc")}` }
]
});
})();
