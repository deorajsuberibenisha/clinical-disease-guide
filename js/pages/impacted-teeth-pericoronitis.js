/* Impacted wisdom teeth and pericoronitis — operculum infection over a partly erupted lower third molar; local treatment first,
   antibiotics only for spread or systemic signs; when to extract; nerve risk on X-ray.
   NEW page (batch N-72, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026:
   - Merck Manual Professional — Toothache and Infection (Hennessy; Full Review Mar 2026): pericoronitis = inflammation/infection of
     tissue between tooth and operculum, usually an erupting lower wisdom tooth; constant dull pain worse chewing, inflammation ± pus,
     trismus may limit opening; trismus common only with pericoronitis among dental infections; red flags — headache, fever, floor of
     mouth swelling/tenderness, cranial nerve signs (Ludwig angina, cavernous sinus thrombosis); antibiotics can be deferred if same-day
     dentist; penicillin/amoxicillin preferred; allergy — cefalexin (no anaphylaxis/angioedema/urticaria), azithromycin, clarithromycin,
     clindamycin; chlorhexidine 0.12% rinses or hot salt-water (1 tbsp in a glass, no hotter than usual tea) held on the affected side
     until cool, 3–4 glasses/day; bupivacaine 0.5% + adrenaline 1:200,000 block for severe pain pending dentist.
   - Schmidt J, Kunderova M, Pilbauerova N, Kapitan M. A review of evidence-based recommendations for pericoronitis management and a
     systematic review of antibiotic prescribing for pericoronitis among dentists. Int J Environ Res Public Health 2021;18:6796
     (PMC8296928, CC-BY, read via Europe PMC full text): incidence 4.92%, 95% lower third molar, peak 20–29 y, rare in children and > 40;
     transient vs non-transient, acute vs chronic; anaerobes (Actinomyces, Prevotella, Veillonella…) + streptococci/staphylococci;
     vertical (Winter) and Pell–Gregory position A more prone; triggers — food trapping, trauma from opposing tooth, poor hygiene,
     URTI (33–37.9% preceding), stress, menstruation; warning signs of spread — bilateral nodes, fever, palatoglossal asymmetry, facial
     asymmetry, malaise, dysphagia, trismus; local treatment — irrigation (saline, H2O2, chlorhexidine), debridement, drain pus, relieve
     occlusal trauma (consider extracting opposing upper tooth), chlorhexidine 0.12–0.2% BD 1 min; antibiotics only with spread/systemic
     involvement; metronidazole and amoxicillin first-line (FGDP UK 2020 table: metronidazole 400 mg TDS up to 5 days, child > 10 y
     200–250 mg; amoxicillin 500 mg 8-hourly up to 5 days, 1 g in severe infection; erythromycin if penicillin allergic; avoid alcohol
     with metronidazole; warfarin interaction); NSAIDs analgesic of choice; transfer to hospital if significant trismus, swollen floor
     of mouth or difficult breathing; NICE TA1 quoted: first episode (unless severe) not an indication for extraction; second or
     subsequent episodes are; operculectomy (laser/cautery) alternative; ~75% of dentists in surveys prescribed antibiotics.
   - Juodzbalys G, Daugela P. Mandibular third molar impaction: review of literature and a proposal of a classification. J Oral
     Maxillofac Res 2013;4(2):e1 (PMC3886113, via Europe PMC): impaction in up to 73% of young European adults; eruption 17–21 y;
     Winter and Pell–Gregory classifications; panoramic X-ray first; CBCT when roots near canal; Rood and Shehab signs — root darkening,
     deflection, narrowing, bifid apex; canal diversion, narrowing, interrupted white line; IAN injury 0.81–22%, permanent 1–4%;
     lingual nerve injury 0.4–25%. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "impacted-teeth-pericoronitis",
title: "Impacted Wisdom Teeth and Pericoronitis",
subtitle: "A painful swollen gum flap over a half-erupted lower wisdom tooth in a young adult — clean under it, rinse with hot salt water, give an NSAID; antibiotics only if infection is spreading; trismus with a swollen floor of mouth is an emergency",
age: "Teenagers and adults (peak 20–29 years)", specs: ["dental", "ent", "surg"],
keywords: ["pericoronitis", "wisdom tooth", "impacted wisdom tooth", "third molar", "impacted third molar", "operculum", "operculectomy", "dentitio difficilis", "trismus wisdom tooth", "wisdom tooth extraction", "Winter classification", "Pell and Gregory", "inferior alveolar nerve injury", "lingual nerve injury", "Rood and Shehab"],
related: ["toothache", "dental-caries", "gum-disease", "postextraction-problems", "deep-neck-infection", "dental-emergency-procedures", "tooth-development-anomalies", "jaw-tumours-cysts", "halitosis", "tmj-joint-disorders"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Oct 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Picture</h4><p>Young adult, dull throbbing pain behind the last lower molar, swollen red flap ± pus, bad taste, pain on biting ${r(1)} ${r(2)}.</p></div>
<div><h4>First-line</h4><p>Irrigate and clean under the flap, hot salt-water or chlorhexidine rinses, ${dr("ibuprofen")} ${r(1)} ${r(2)}.</p></div>
<div><h4>Antibiotics only if</h4><p>Fever, spreading swelling, bilateral nodes, trismus, dysphagia — ${dr("amoxicillin")} and/or ${dr("metronidazole")} ${r(2)}.</p></div>
<div><h4>Emergency</h4><p>Swollen floor of mouth, raised tongue, drooling, breathing difficulty → hospital (Ludwig angina) ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG has no separate pericoronitis section; treat as a dental infection: local care, analgesia, and refer to the dental unit for irrigation, operculectomy or extraction ${LB.loc()}. Dental surgeons and oral surgery services are in regional/referral hospitals; panoramic X-ray (OPG) is not available everywhere — refer when roots look close to the nerve canal ${LB.loc()}. Hot salt-water rinses are cheap and available in every home ${r(1)}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Definition", "Inflammation/infection of soft tissue around the crown of a partly erupted tooth " + r(2)],
["Site", "95% lower third molar " + r(2)],
["Incidence", "~5%; peak 20–29 years; rare in children and > 40 " + r(2)],
["Impaction", "Up to 73% of young European adults have an impacted third molar; eruption 17–21 years " + r(3)],
["Types", "Transient (during eruption) vs non-transient; acute vs chronic " + r(2)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Once a third molar breaks through, the space under the gum flap (operculum) is colonised by oral bacteria — mainly anaerobes (Actinomyces, Prevotella, Veillonella) plus streptococci and staphylococci. Plaque and food collect in this hard-to-clean pocket. Trauma from the opposing upper tooth, a recent cold (URTI precedes ~1/3 of episodes) and stress trigger flare-ups. Vertical teeth and those at the occlusal level (Pell–Gregory A) are more prone ${r(2)}. Infection may spread to the masticator, submandibular and parapharyngeal spaces ${r(1)} ${P("deep-neck-infection", "Deep neck infection")}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Antibiotics", "Merck: may be given, preferably penicillin/amoxicillin, defer if same-day dentist; Schmidt 2021: only for spread/systemic signs; metronidazole and/or amoxicillin " + r(1) + " " + r(2)],
["Extraction timing", "NICE (via Schmidt): first episode (unless severe) not an indication; second episode is. Surgery in acute phase debated " + r(2)],
["Rinse", "Chlorhexidine 0.12% or hot salt water — both " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Pulsating pain behind the last molar, radiating to ear, throat, TMJ, floor of mouth; worse on biting ${r(2)}.</li>
<li>Swollen red flap, sometimes ulcerated by the upper tooth; pus; halitosis and bad taste ${r(2)} ${P("halitosis", "Halitosis")}.</li>
<li>Usually one-sided submandibular nodes ${r(2)}.</li>
<li>Trismus — common in pericoronitis, unusual in other dental infections ${r(1)}.</li>
<li><b>Spread warnings:</b> fever, malaise, bilateral nodes, facial or palatoglossal asymmetry, dysphagia, marked trismus ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Tooth tender to tapping, deep cavity", "Periapical abscess " + P("toothache", "Toothache")],
["Pain lingers after cold", "Irreversible pulpitis " + r(1)],
["Unilateral throat swelling, uvula deviated", "Peritonsillar abscess " + P("peritonsillar-abscess", "Quinsy")],
["Jaw pain with clicking, no gum swelling", "TMJ disorder " + P("tmj-joint-disorders", "TMJ")],
["Swelling around unerupted tooth, no inflammation", "Dentigerous cyst " + P("jaw-tumours-cysts", "Jaw cysts")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Clinical diagnosis ${r(2)}.</li>
<li>Panoramic X-ray (OPG) for position (Winter, Pell–Gregory) and root–canal relation ${r(3)}.</li>
<li>CBCT if Rood and Shehab signs: root darkening, deflection, narrowing, bifid apex; canal diversion, narrowing, lost white line ${r(3)}.</li>
<li>Pus swab before antibiotics where possible ${r(2)}.</li>
<li>CT if deep space infection suspected ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Pericoronitis triage and antibiotic dose", html: `<div class="calc" data-calc="pericorplan"></div>` },

{ id: "manage", title: "Management", html: `
<ol>
<li><b>Local:</b> irrigate under the flap (saline, chlorhexidine, hydrogen peroxide), gently debride, drain pus ${r(2)}.</li>
<li>Relieve bite trauma — smooth or extract the opposing upper third molar ${r(2)}.</li>
<li><b>Home:</b> hot salt-water mouthfuls held on the side until cool, 3–4 glasses a day; or chlorhexidine 0.12–0.2% 1 min BD; soft brush to the area ${r(1)} ${r(2)}.</li>
<li><b>Analgesia:</b> ${dr("ibuprofen")} ± ${dr("paracetamol")} ${r(2)}.</li>
<li><b>Antibiotics</b> only for spread or systemic signs: ${dr("metronidazole")} 400 mg TDS and/or ${dr("amoxicillin")} 500 mg TDS up to 5 days ${r(2)}.</li>
<li><b>Hospital:</b> significant trismus, swollen floor of mouth, difficulty breathing or swallowing ${r(2)}.</li>
<li><b>Prevent recurrence:</b> extraction after a second episode (or severe first) or operculectomy ${r(2)}.</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose"], [
[dr("metronidazole"), "Adult 400 mg TDS up to 5 days; child > 10 y 200–250 mg TDS — avoid alcohol; warfarin interaction " + r(2)],
[dr("amoxicillin"), "500 mg TDS up to 5 days; 1 g TDS if severe " + r(2)],
["Penicillin allergy", "Cefalexin (if no anaphylaxis/urticaria), azithromycin, clarithromycin, clindamycin " + r(1)],
[dr("ibuprofen"), "Analgesic of choice " + r(2)],
["Chlorhexidine 0.12–0.2%", "Rinse 1 min BD " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Teenagers:</b> transient pericoronitis with eruption — local care usually enough ${r(2)}.</li>
<li><b>Pregnancy:</b> local care first; avoid elective extraction in first trimester ${LB.exp("PREG TIMING")}.</li>
<li><b>Immunosuppressed/diabetes:</b> lower threshold for antibiotics ${r(2)}.</li>
<li><b>Anticoagulants:</b> metronidazole raises INR on warfarin ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["22-year-old, swollen flap, no fever, opens 4 cm", "Irrigate, salt water, ibuprofen; no antibiotic " + r(2)],
["Fever, trismus 1.5 cm, cheek swelling", "Antibiotics + urgent dental/OMFS review " + r(2)],
["Raised tongue, drooling", "Ludwig angina — airway, hospital " + r(1)],
["Third flare in a year", "Extraction " + r(2)],
["OPG: roots crossing canal with lost white line", "CBCT; consent for nerve risk " + r(3)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Spread to deep neck spaces, Ludwig angina, cavernous sinus thrombosis (rare) ${r(1)}.</li>
<li>Caries/periodontal damage of the second molar ${r(3)}.</li>
<li>After extraction: dry socket, inferior alveolar nerve injury 0.81–22% (permanent 1–4%), lingual nerve 0.4–25% ${r(3)} ${P("postextraction-problems", "Post-extraction problems")}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Review after local treatment to check resolution ${r(2)}.</li>
<li>Plan definitive treatment once acute phase settles ${r(2)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Pain behind last lower molar", [F.s("Swollen flap over partly erupted tooth"), F.a, F.d("Floor of mouth swelling / airway?"), F.a, F.b([["Yes", F.s("Hospital now")], ["No", F.s("Check fever, trismus, spread")]]), F.a, F.d("Spread or systemic signs?"), F.a, F.b([["Yes", F.s("Local care + antibiotics")], ["No", F.s("Local care, rinses, NSAID")]]), F.a, F.e("Recurrent → extract or operculectomy")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Antibiotics alone, no local cleaning", "Source persists", "Irrigate/debride " + r(2)],
["Ignoring trismus with fever", "Deep space infection", "Check opening and floor of mouth " + r(2)],
["Extracting without X-ray", "Nerve injury", "OPG ± CBCT " + r(3)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Most common tooth for pericoronitis?", "Lower third molar (95%).")}
${qa("Intern/MO", "When are antibiotics needed?", "Spread of infection or systemic signs (fever, trismus, bilateral nodes, dysphagia).")}
${qa("Registrar", "When is extraction indicated?", "Second or subsequent episode, or a severe first episode.")}
${qa("Specialist", "Name radiographic signs of close root–canal relation.", "Root darkening, deflection, narrowing, bifid apex; canal diversion, narrowing, interrupted white line.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Toothache and Infection. Hennessy BJ. Mar 2026. <a href="https://www.merckmanuals.com/professional/dental-disorders/symptoms-of-dental-and-oral-disorders/toothache-and-infection" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Schmidt J, Kunderova M, Pilbauerova N, Kapitan M. A review of evidence-based recommendations for pericoronitis management and a systematic review of antibiotic prescribing for pericoronitis among dentists. Int J Environ Res Public Health 2021;18:6796. <a href="https://europepmc.org/article/PMC/PMC8296928" target="_blank" rel="noopener">Europe PMC</a></li>
<li id="ref-3">Juodzbalys G, Daugela P. Mandibular third molar impaction: review of literature and a proposal of a classification. J Oral Maxillofac Res 2013;4(2):e1. <a href="https://europepmc.org/article/PMC/PMC3886113" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck toothache", "<span class='pass'>Read</span>", "Mar 2026"],
["Schmidt 2021 review", "<span class='pass'>Read</span>", "Doses from FGDP table"],
["Pregnancy timing", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
