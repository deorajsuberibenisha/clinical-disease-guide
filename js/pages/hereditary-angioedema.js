/* Hereditary angioedema and other bradykinin angioedema (incl. ACE-inhibitor angioedema). NEW disease (batch N-48, 6 Dec 2026).
   Sources read directly: WAO/EAACI international HAE guideline 2021 revision (Maurer et al., World Allergy Organ J 2022, full text
   PMC9023902: 1 in 50,000; SERPING1, de novo 20–25%; bradykinin via B2 receptor, degraded by ACE; suspicion features incl. family
   history absent in up to 25%, childhood onset, abdominal attacks, upper airway oedema, no response to antihistamines/steroids/
   adrenaline/omalizumab, prodrome, no wheals; test C1-INH function, protein, C4, repeat if positive; on-demand icatibant, ecallantide or
   IV C1-INH, treat early, every airway attack, carry 2 doses; SDP then FFP if first line unavailable; no tranexamic acid or androgens for
   attacks; STP: IV pdC1-INH first line, androgens 5 days before and 2–3 days after; LTP first line pdC1-INH (SC 60 U/kg twice weekly),
   lanadelumab, berotralstat 150 mg daily; androgens second line (100 mg alternate days to 200 mg tds danazol; > 200 mg/day long term not
   recommended); tranexamic acid not recommended for LTP, 30–50 mg/kg/day in 2–3 doses max 6 g when nothing else; children < 12 C1-INH or
   icatibant, pdC1-INH LTP; pregnancy/lactation pdC1-INH; triggers: trauma, dental work, oestrogen, ACE inhibitors, stress, infection,
   menses; ACEI-AE patients should be tested for HAE; screen family). Merck Manual Professional "Hereditary and Acquired C1 Inhibitor
   Deficiency or Dysfunction" (Sept 2026: type 1 85%, type 2 15%; lab table incl. C1q low in acquired; no urticaria, pruritus or
   bronchospasm; laryngeal oedema can kill; swelling resolves in 1–3 days; triggers; airway first; glucocorticoids, adrenaline and
   antihistamines usually not effective; FFP if nothing else; androgens 5 days before to 2 days after or 2 units FFP; C1-INH 1 h before
   procedures; LTP doses: IV pdC1-INH 1000 U every 3–4 days, SC 60 U/kg twice weekly, lanadelumab 300 mg every 2 weeks, berotralstat
   150 mg daily; androgens not in children). Bhutan: STG 2024 §16.2.6 urticaria mentions angioedema only; NEML 2025 has no C1-INH,
   icatibant or danazol; tranexamic acid is listed; plasma via blood bank. */
registerPage({
id: "hereditary-angioedema",
title: "Hereditary Angioedema and Bradykinin Angioedema",
subtitle: "Recurrent deep swellings of the skin, gut or throat without hives or itch, caused by bradykinin rather than histamine — so adrenaline, antihistamines and steroids do not work. Hereditary angioedema (C1-inhibitor deficiency) is rare but can kill through throat swelling. ACE-inhibitor angioedema works the same way and is far more common.",
age: "Children (onset usually in childhood or adolescence) and adults; ACE-inhibitor angioedema in adults", specs: ["medicine", "emerg", "ent"],
keywords: ["hereditary angioedema", "HAE", "C1 inhibitor deficiency", "C1-INH", "C1 esterase inhibitor", "bradykinin angioedema", "ACE inhibitor angioedema", "enalapril angioedema", "angioedema without urticaria", "swelling without hives", "recurrent abdominal pain swelling", "laryngeal oedema", "icatibant", "lanadelumab", "danazol angioedema", "acquired angioedema", "C4 low"],
related: ["urticaria", "anaphylaxis-adult", "anaphylaxis-child", "htn-adult", "oedema-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Two kinds of angioedema exist. <b>Mast-cell (histamine)</b> angioedema comes with hives and itch and responds to antihistamines and adrenaline. <b>Bradykinin</b> angioedema has no hives or itch and does not respond to those drugs (WAO/EAACI; Merck).${r(1)}${r(2)}</p>
<div class="glance">
<div><h4>How common</h4><p>HAE about 1 in 50,000 (WAO/EAACI).</p></div>
<div><h4>Clue</h4><p>Swelling with <b>no hives</b>, lasting 1–3 days; abdominal attacks; family history (Merck; WAO).</p></div>
<div><h4>Test</h4><p><b>C4</b>, C1-INH level and function (C1q if adult-onset).</p></div>
<div><h4>Danger</h4><p>Throat swelling can suffocate — airway first.</p></div>
<div><h4>Attack treatment</h4><p>Icatibant or IV C1-INH; if unavailable, plasma (SDP, then FFP).</p></div>
<div><h4>Never</h4><p>ACE inhibitors or oestrogen pills in HAE.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 mentions angioedema only under urticaria (§16.2.6), and has no HAE section. NEML 2025 has <b>no C1-inhibitor concentrate, icatibant or danazol</b>. <b>Fresh frozen plasma</b> from the blood bank is therefore the realistic emergency treatment for an attack (WAO/EAACI; Merck), while the airway is secured. Tranexamic acid is on the NEML but is not recommended for attacks. Confirmed patients need a written action plan and specialist referral, often outside Bhutan, for C1-INH or icatibant supply. Stop <b>enalapril</b> or another ACE inhibitor in anyone with angioedema.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Mechanism", "Clues (WAO/EAACI; Merck)"], [
["HAE type 1 (about 85%)", "Low C1-INH level and function (SERPING1 gene)", "Family history (absent in up to 25%); onset in childhood or adolescence"],
["HAE type 2 (about 15%)", "Normal or high C1-INH level, low function", "Same clinical picture"],
["HAE with normal C1-INH", "Factor XII, plasminogen, kininogen and other gene variants", "Normal tests; more often women, oestrogen-sensitive"],
["Acquired C1-INH deficiency", "Consumption or autoantibody — lymphoma, monoclonal gammopathy", "Later adult onset; <b>low C1q</b>"],
["ACE-inhibitor angioedema", "ACE normally breaks down bradykinin", "On an ACE inhibitor; lips, tongue, throat"],
["Mast-cell angioedema", "Histamine (urticaria, allergy)", "Hives, itch; responds to antihistamines"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Bradykinin angioedema", [F.s("Low or faulty C1-inhibitor (or ACE blocked)"), F.a, F.e("Uncontrolled kallikrein → excess bradykinin"), F.a, F.e("Bradykinin B2 receptor → leaky blood vessels"), F.a, F.d("Where?"), F.a, F.b([["Skin", F.e("Face, hands, feet, genitals")], ["Gut / throat", F.e("Colicky pain, vomiting / airway obstruction")]])])}
<p>Bradykinin acts on the B2 receptor and is broken down partly by ACE (WAO/EAACI). That is why ACE inhibitors provoke attacks and why icatibant, a B2-receptor blocker, works.${r(1)}</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "WAO/EAACI 2021", "Merck 2026", "This guide"], [
["Tranexamic acid", "Not for attacks; not recommended for long-term prophylaxis (only if nothing else)", "Second-line long-term prophylaxis in children and pregnancy; for attacks only in the EU if nothing else", "Not for attacks; last-resort prophylaxis"],
["Pre-procedure androgens", "5 days before and 2–3 days after", "5 days before to 2 days after", "Only if C1-INH is unavailable"],
["Plasma for attacks", "Solvent-detergent plasma first, then FFP", "FFP if nothing else", "FFP in Bhutan"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Skin swelling", "Firm, non-itchy, asymmetric, mildly painful; face, lips, tongue, hands, feet, genitals; resolves in about 1–3 days (Merck)"],
["No urticaria or itch", "Hives and bronchospasm do not occur in HAE (Merck) — but chronic urticaria can coexist (WAO)"],
["Abdominal attacks", "Colicky pain, nausea, vomiting — often mistaken for a surgical abdomen (Merck; WAO)"],
["Upper airway", "Voice change, difficulty swallowing, stridor — can be fatal (Merck)"],
["Prodrome", "Tingling, rash-like erythema marginatum before swelling (WAO)"],
["Triggers", "Minor trauma, dental work, infection, stress, menses, pregnancy, oestrogen pills, ACE inhibitors (WAO; Merck)"],
["Age of onset", "Half of patients have their first attack by about age 12–13 (WAO)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Allergic angioedema / anaphylaxis", "Hives, itch, wheeze, low BP; rapid onset after exposure — give adrenaline"],
["Chronic spontaneous urticaria with angioedema", "Wheals; responds to antihistamines (WAO)"],
["Acute abdomen (appendicitis, obstruction)", "HAE abdominal attacks recur and resolve on their own; ask about skin swellings and family history"],
["Cellulitis, dental abscess", "Fever, redness, warmth"],
["Superior vena cava obstruction, hypothyroidism", "Persistent, not episodic"],
["Facial swelling from NSAIDs", "Often histamine-type with hives"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "HAE type 1", "HAE type 2", "Acquired", "HAE normal C1-INH"], [
["C4", "Low (even between attacks)", "Low", "Low", "Normal"],
["C1-INH level", "Low", "Normal or high", "Low", "Normal"],
["C1-INH function", "Low", "Low", "Low", "Normal"],
["C1q", "Normal", "Normal", "<b>Low</b>", "Normal"]])}
<p>Repeat positive tests to confirm (WAO/EAACI). Test all relatives, including children, as early as possible — inheritance is autosomal dominant with a 50% risk for each child (WAO/EAACI). Patients with ACE-inhibitor angioedema should also be tested for HAE (WAO/EAACI). In acquired deficiency, look for lymphoma or a monoclonal gammopathy.${r(1)}</p>
` },

{ id: "staging", title: "Angioedema type and attack plan", html: `
<p>Answer about the swelling; the tool suggests whether it is likely histamine or bradykinin, and what to give.</p>
<div class="calc" data-calc="haeplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Acute attack</h4>
<ul>
<li><b>Airway first</b>: any swelling of the tongue, throat or larynx — senior help, early intubation or a surgical airway if it is progressing (WAO; Merck).${r(2)}</li>
<li>If you cannot yet tell histamine from bradykinin, give anaphylaxis treatment (${dr("adrenaline_im")}, antihistamine, steroid). This is right while the diagnosis is unclear (WAO), but it does not work for HAE.</li>
<li>Confirmed or likely HAE: treat every throat attack, and treat early with <b>IV C1-INH, icatibant or ecallantide</b> (WAO). Dose these by the product label: our sources give no on-demand dose.</li>
<li>If none is available: <b>solvent-detergent plasma</b>, or else <b>fresh frozen plasma</b> (WAO; Merck).</li>
<li>Abdominal attacks: analgesia (e.g. ibuprofen), antiemetic (ondansetron) and IV fluids (Merck).</li>
<li>Do <b>not</b> use tranexamic acid or androgens for attacks (WAO).</li>
</ul>
<h4>Before procedures (short-term prophylaxis)</h4>
<ul>
<li>IV plasma-derived C1-INH about 1 hour before dental, surgical or airway procedures (WAO; Merck).</li>
<li>If unavailable: FFP (Merck mentions 2 units), or an attenuated androgen such as danazol from 5 days before until 2–3 days after (WAO; Merck). Have on-demand treatment ready.</li>
</ul>
<h4>Long-term prophylaxis</h4>
<ul>
<li>First line: plasma-derived C1-INH, <b>lanadelumab</b> or <b>berotralstat</b> (WAO). Doses as given by Merck: IV pdC1-INH 1000 U every 3–4 days, SC 60 U/kg twice weekly, lanadelumab 300 mg SC every 2 weeks, berotralstat 150 mg daily with food (age ≥ 12).</li>
<li>Second line: danazol at the minimum effective dose, between 100 mg on alternate days and 200 mg three times a day. Doses above 200 mg/day are not recommended long term. Do not use in children (WAO; Merck).</li>
<li>Tranexamic acid only when nothing else is possible: 30–50 mg/kg/day in 2–3 doses, maximum 6 g/day (WAO).</li>
</ul>
<h4>ACE-inhibitor angioedema</h4>
<ul><li>Stop the ACE inhibitor permanently, protect the airway, and change to a non-ACE-inhibitor antihypertensive. Test for HAE (WAO).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use (source)", "Bhutan"], [
["C1-INH (plasma-derived or recombinant)", "Attacks, pre-procedure, long-term (WAO; Merck)", "Not on NEML"],
["Icatibant (B2 receptor blocker)", "Attacks; adults and children (WAO)", "Not on NEML"],
["Lanadelumab, berotralstat", "Long-term prophylaxis (WAO; Merck)", "Not on NEML"],
["Fresh frozen plasma", "Attacks and pre-procedure when nothing else (WAO; Merck)", "Blood bank"],
["Danazol", "Second-line prophylaxis (WAO)", "Not on NEML"],
[dr("tranexamic_acid"), "Last-resort prophylaxis 30–50 mg/kg/day, max 6 g (WAO)", "NEML; not for attacks"],
[dr("adrenaline_im"), "Only for histamine angioedema / anaphylaxis", "Not effective in HAE (Merck)"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children under 12", "C1-INH or icatibant for attacks; pdC1-INH for long-term prophylaxis. Androgens not to be used in children (WAO; Merck)"],
["Pregnancy and breastfeeding", "Plasma-derived C1-INH preferred (WAO). Tranexamic acid is second line (Merck)"],
["Women on contraception", "Avoid oestrogen; progestogen-only methods may help (WAO)"],
["People with hypertension", "Never use an ACE inhibitor in HAE (WAO)"],
["Older adult with new angioedema", "Acquired C1-INH deficiency — look for lymphoma"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Tongue swelling on enalapril, no hives, adrenaline did not help", "ACE-inhibitor angioedema — airway, stop enalapril, FFP if worsening and no specific drug"],
["Teenager with recurrent abdominal pain, negative laparotomy, swollen hands", "Check C4 and C1-INH — HAE"],
["Known HAE needs a tooth extraction", "C1-INH 1 hour before; if unavailable, FFP or danazol course; treatment on hand"],
["Woman with HAE wants the combined pill", "Avoid oestrogen; progestogen-only method"],
["Family member of HAE patient, no symptoms", "Test C4 and C1-INH"]])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Death from laryngeal oedema (Merck)</li><li>Unnecessary abdominal surgery</li><li>Missed school or work, anxiety</li><li>Androgen side effects: weight gain, virilisation, liver and lipid changes</li><li>Plasma: infection and sensitisation risk (WAO)</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<p>Specialist review with a written action plan (WAO). Patients should carry on-demand medicine for at least 2 attacks and learn to self-inject where licensed (WAO). Review attack frequency, control and the need for prophylaxis at every visit. Screen relatives.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Hand swelling during a hereditary angioedema attack", src: "images/hae-hand.jpg", mod: "Clinical photograph", ctx: "Patient with HAE during an attack", loc: "Back of the hand and fingers", find: "Smooth, tense swelling of the hand with no wheals or redness", interp: "Typical peripheral HAE attack — non-itchy swelling lasting 1–3 days (Merck)", by: "LucyHAE", page: "https://commons.wikimedia.org/wiki/File:Swollen_hand_during_a_hereditary_angioedema_attack..jpg", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Angioedema", [F.d("Airway involved?"), F.a, F.b([["Yes", F.e("Senior help; prepare intubation")], ["No", F.s("Assess type")]]), F.a, F.d("Hives / itch / allergen?"), F.a, F.b([["Yes", F.ok("Histamine: adrenaline, antihistamine, steroid")], ["No", F.e("Bradykinin: ACE inhibitor? family history?")]]), F.a, F.ok("Stop ACE inhibitor; icatibant or C1-INH; else FFP; check C4, C1-INH")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Relying on adrenaline and steroids in HAE", "They do not work (Merck)", "Specific drug or FFP"],
["Continuing the ACE inhibitor after angioedema", "Recurrence, possibly fatal", "Stop for life; switch class"],
["Operating on HAE abdominal attacks", "Needless surgery", "Ask about swellings and family; check C4"],
["Prescribing oestrogen pills in HAE", "Triggers attacks", "Progestogen-only"],
["Not testing relatives", "Missed diagnosis in children", "Screen the family (WAO)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which mediator causes swelling in HAE?", "Bradykinin (via the B2 receptor).")}
${qa("Intern/MO", "Best single screening test between attacks?", "C4 (low in HAE types 1 and 2), with C1-INH level and function.")}
${qa("Intern/MO", "What to give for a throat attack if no specific drug is available?", "Fresh frozen plasma (or solvent-detergent plasma), while securing the airway.")}
${qa("Specialist", "Which test separates acquired from hereditary C1-INH deficiency?", "C1q — low in acquired.")}
${qa("Specialist", "Preferred treatment in pregnancy?", "Plasma-derived C1-INH (WAO/EAACI).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Maurer M, Magerl M, Betschel S, et al. The international WAO/EAACI guideline for the management of hereditary angioedema — the 2021 revision and update. World Allergy Organ J 2022;15(3):100627. <a href="https://doi.org/10.1016/j.waojou.2022.100627" target="_blank" rel="noopener">doi:10.1016/j.waojou.2022.100627</a></li>
<li id="ref-2">Merck Manual Professional. Hereditary and acquired C1 inhibitor deficiency or dysfunction (angioedema). Reviewed Sept 2026. <a href="https://www.merckmanuals.com/professional/immunology-allergic-disorders/allergic,-autoimmune,-and-other-hypersensitivity-disorders/hereditary-and-acquired-angioedema" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (§16.2.6 Urticaria); National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["WAO/EAACI 2021 guideline", "<span class='pass'>Read directly</span>", "Full text PMC9023902 (WAO Journal copy)"],
["Merck C1-INH deficiency", "<span class='pass'>Read directly</span>", "Sept 2026"],
["On-demand C1-INH and icatibant doses", "<span class='unv'>Not read</span>", "Neither source gives doses — use product label"],
["Long-term prophylaxis doses", "<span class='unv'>1 source</span>", "Merck (SC 60 U/kg also in WAO); berotralstat 150 mg in both"],
["Danazol and tranexamic acid ranges", "<span class='unv'>1 source</span>", "WAO only"],
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No HAE section; no specific drugs"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "haeplan"]], "qc")}` }
]
});
