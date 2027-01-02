/* Glioblastoma, adults with a short child section. Batch 475, 2 Jan 2027. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
const D = x => `<a href="https://doi.org/${x}" target="_blank" rel="noopener">doi</a>`;
registerPage({
id: "glioblastoma",
title: "Glioblastoma",
subtitle: "New headache, seizure or changed personality: scan, careful steroid, early referral, honest care",
age: "Mainly adults", specs: ["neuro", "nsurg", "onc", "medicine", "emerg", "pall"],
keywords: ["glioblastoma", "glioblastoma multiforme", "GBM", "grade 4 glioma", "high grade glioma", "brain cancer", "brain tumour", "malignant glioma", "IDH wildtype", "MGMT", "temozolomide", "Temodal", "Stupp protocol", "dexamethasone brain swelling", "tumour treating fields", "Optune", "pseudoprogression", "bevacizumab", "lomustine", "seizure brain tumour"],
related: ["brain-tumour-adult","brain-tumours-child","raised-icp-adult","epilepsy-adult","first-seizure-adult","headache-adult","brain-abscess","neurocysticercosis","vte-adult","pneumocystis-pneumonia","palliative-care","syringe-driver-palliative"],
updated: "2 Jan 2027", review: "Jan 2028", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Glioblastoma is the most aggressive common cancer that starts in the brain. It shows as a headache that is changing, a first seizure, weakness, trouble with words, or a change in personality over weeks. There is no cure yet. Surgery, radiotherapy and temozolomide give most people more good time. Steroids relieve swelling fast but do harm when they go on too long. From the first day, good care also means honest talk, seizure control and support for the family.</p>
<div class="glance">
<div><h4>Think of it</h4><p>Any brain symptom that gets worse over days to weeks. A first seizure in an adult.</p></div>
<div><h4>Scan</h4><p>MRI with contrast is best.${r(1)} CT with contrast first if MRI is far.</p></div>
<div><h4>Steroid</h4><p>Only for symptoms from swelling. Not before biopsy if lymphoma is possible.${r(1, 11)}</p></div>
<div><h4>Seizure drugs</h4><p>After a seizure: yes. To prevent a first one: no.${r(1, 14)}</p></div>
<div><h4>Tissue</h4><p>Needed for the name, with IDH and MGMT tests.${r(1)}</p></div>
<div><h4>Treatment</h4><p>Safe removal, radiotherapy, then temozolomide. Shorter radiotherapy if old or frail.${r(1)}</p></div>
<div><h4>Watch</h4><p>Blood counts, sugar, infection, leg clots, mood.</p></div>
<div><h4>Outlook</h4><p>Half of trial patients lived about 15 months with full treatment.${r(2)}</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Standard Treatment Guidelines 2024 have no section on glioblastoma.${r(22)} CT is at the national and regional hospitals. MRI and neurosurgery are mainly at the national hospital. Radiotherapy and temozolomide usually need referral to India. Temozolomide is not on the 2025 medicines list.${r(24)} Dexamethasone injection is listed at every level, and the tablet at national and regional hospitals. Levetiracetam is listed from district level.${r(24)} A ring-shaped spot with a seizure may be a tapeworm cyst, TB or an abscess here, so do not call it cancer without tissue. Local practice may differ.</p>`)}
` },

{ id: "overview", title: "What it is, who gets it, and why it matters", html: `
<p>It is a grade 4 tumour of the supporting cells of the brain (glial cells). Under the 2021 World Health Organization naming, glioblastoma now means only the type <b>without</b> an IDH gene change ("IDH wild type"). A grade 4 tumour with an IDH change is called an astrocytoma and has a better outlook.${r(1, 4)}</p>
${tbl(["Question", "Answer"], [
["How common", `All gliomas together: about 6 new cases per 100,000 people each year${r(1)}`],
["Age", `Middle age at diagnosis 65 in a Canadian group of 528${r(16)}. Trial patients were younger, about 56${r(2)}`],
["Sex", `Gliomas are about 1.6 times as common in men${r(1)}`],
["Cause", `Mostly unknown. Past radiation to the head and rare family syndromes raise the risk${r(1)}`],
["Bhutan", "No reliable figure found"]])}
<h3>Why it matters</h3>
<ul>
<li>It changes thinking, speech and mood, so the whole family is affected from the start.</li>
<li>Early signs are vague. Many people first have only tiredness or headache.${r(1)}</li>
<li>Much of the suffering can be eased in any hospital: swelling, seizures, clots, infection and fear.</li></ul>
<p>See ${P("brain-tumour-adult", "brain tumours in adults")} for the general approach.</p>
` },

{ id: "patho", title: "Pathophysiology and natural history", html: `
<p>The tumour grows fast, outgrows its blood supply and dies in the middle. New vessels leak, and the leaked fluid makes the brain around it swell. Thin fingers of tumour run far beyond what a scan shows. That is why surgery alone never cures it.</p>
${F.chart("Why symptoms come, and why some improve quickly", [
F.s("Tumour plus leaking vessels"), F.a,
F.b([["Swelling", F.s("Headache, vomiting, drowsiness, weakness. Often better with a steroid")], ["Tumour itself", F.s("Lost function. Steroid helps little")], ["Irritated cortex", F.s("Seizures")]]), F.a,
F.e("Pressure rises: brain shifts, coma, death")])}
<h3>Two gene tests that matter</h3>
${tbl(["Test", "Plain meaning", "Use"], [
["IDH", "A change means a different, slower tumour", `A simple stain is enough over 55 years. If it is negative in someone under 55, the gene should be read in full${r(1)}`],
["MGMT methylation", "The tumour's repair gene is switched off, so temozolomide works better", `Found in 45% of 206 tumours in one trial${r(3)}. Most useful in older people, to choose between drug and radiotherapy${r(1)}`]])}
<p>After treatment, nearly all tumours grow back, most often near the first place.</p>
` },

{ id: "conflicts", title: "Where guidelines disagree", html: `
${tbl(["Question", "What the sources say", "What to do here"], [
["Steroid dose", `UK neurosurgery protocol: 16 mg a day for 3 days, then 8 mg a day${r(11)}. Alberta: 16 mg a day is the maximum after surgery${r(12)}. A trial in people with brain <i>metastases</i> found 4 mg a day as good as 16 mg after 1 week if the brain was not about to shift${r(13)}`, "Very ill or drowsy: 16 mg a day. Mild symptoms: 4–8 mg a day. No symptoms: none. This fits the 8–16 mg in our brain tumour page, with a lower step for mild cases"],
["Stomach tablet with steroid?", `UK protocol gives omeprazole to all but says proof is lacking${r(11)}. A children's study saw no clear gain${r(21)}`, "Adults: give it while the steroid runs, then stop both"],
["Pneumocystis prevention", `US label: for everyone during radiotherapy with temozolomide${r(10)}. Ontario study of 3,225 people: 18 cases. About 288 treated to prevent one, with a range that includes no gain, and one extra case of very low neutrophils for every 39 treated. It advises against routine use where the infection is rare${r(15)}. Canadian experts could not agree${r(5)}`, "Follow the centre's plan. If no one can be asked, the label is the safer default, above all with a steroid or low lymphocytes"],
["Tumour treating fields", `Large trial: longer time without growth and longer life${r(7)}. Europe: still disputed, as there was no sham device${r(1)}. Canada: agreed to offer it${r(5)}`, "Tell people it exists, its cost and its limits. Not being able to have it is not a failure of care"],
["Radiotherapy in older people", `Europe: 40 Gy in 15 visits over about 65–70 years${r(1)}. Canada: over 70${r(5)}`, "Fitness matters more than the birthday"],
["More than 6 cycles of temozolomide?", `No proven gain from 12${r(1)}. Canada allows 6–12${r(5)}`, "Six, unless the centre has a reason"]])}
` },

{ id: "presentation", title: "Clinical presentation", html: `
<h3>Common ways it shows</h3>
${tbl(["Sign", "What to ask or test"], [
["Headache", "New, or changed. Worse on waking, bending or coughing. With vomiting or blurred sight"],
["Seizure", "One side jerking, strange smell, blank spell, or a full fit. Ask a witness"],
["Changed personality", "Withdrawn, rude, careless with money, no drive. Often called depression or dementia at first"],
["Weakness or numbness", "One side, getting worse over days to weeks. Drift of the arm"],
["Words", "Cannot find or understand words"],
["Sight", "Bumps into things on one side. Test each side of vision"],
["Sudden worsening", "Bleeding in the tumour, a seizure, or blocked fluid"]])}
<h3>Examination</h3>
<ul>
<li>Glasgow Coma Scale, pupils, back of the eye, face, arms, legs, speech, walking.</li>
<li>A short memory and thinking test. Ask the family what has changed.</li>
<li>Look for another cancer: breast, lung, skin, bowel, and for HIV risk.</li>
<li>Look for fever, ear or sinus infection, and heart murmur: these point to an abscess.</li></ul>
${box("red", "Danger signs", `<p>Drowsy, repeated vomiting, one large pupil, a slow pulse with high blood pressure, or a fit that does not stop. Treat raised pressure at once and call neurosurgery: see ${P("raised-icp-adult", "raised pressure in the head")}. Do not do a lumbar puncture when a mass is suspected.</p>`)}
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue for it", "How to tell"], [
[P("brain-abscess", "Brain abscess"), "Fever, ear or tooth infection, heart disease. Smooth thin ring", "MRI diffusion scan is bright in the centre. Drain and culture"],
[P("neurocysticercosis", "Tapeworm cysts"), "Seizures in a well person, small ring, dot inside", "Scan pattern, blood test"],
["Tuberculoma", "TB contact, cough, other TB", "Chest X-ray, sputum, response to treatment on scan"],
["Spread from another cancer", "More than one spot, edge of grey and white matter", "Chest, breast, skin and belly check. Biopsy the easiest site"],
["Brain lymphoma", "HIV or weak immunity. Even bright enhancement", "<b>No steroid before biopsy</b> unless life is in danger"],
[P("stroke-adult", "Stroke"), "Sudden, fits one artery", "MRI. Repeat if it does not behave like a stroke"],
[P("chronic-subdural-adult", "Old blood under the skull"), "Fall, old age, blood thinner", "CT"],
["Multiple sclerosis attack", "Young, open ring", "MRI of brain and spine"],
["Depression or dementia", "No weakness or seizures", "Scan if the change is fast, new after middle age, or with headache"]])}
<p>For lone headache, see ${P("headache-adult", "headache in adults")}.</p>
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why", "Note"], [
["CT head, with contrast if kidneys allow", "Mass, swelling, blood, blocked fluid", "First test where MRI is not near"],
["MRI with contrast (T2, FLAIR, 3D T1)", `Best test. Typical: thick uneven ring, dead centre, wide swelling, may cross to the other side${r(1)}`, "Also needed to plan surgery"],
["MRI within 24–48 hours after surgery", "Shows what is left, and any small stroke", `CT if MRI is not possible${r(1)}`],
["Blood count, sodium, creatinine, liver tests, sugar, clotting", "Base line for steroid, surgery and temozolomide", "HIV and hepatitis B tests too"],
["Chest X-ray, body CT if spread is likely", "Another cancer or TB", "Above all if more than one spot"],
["EEG", "Odd behaviour or slow waking after a seizure", "Not needed for every patient"],
["Tissue", `Removal if it is safe, biopsy if not${r(1)}`, "Send for grade, IDH and MGMT"]])}
${box("amber", "When a biopsy may be skipped", `<p>Very frail people with a typical scan may choose comfort care without surgery. Record that the diagnosis is likely but not proved, and that abscess, TB and lymphoma were thought about.</p>`)}
` },

{ id: "staging", title: "Severity and when to refer", html: `
<p>There is no stage 1 to 4 as in other cancers. Fitness guides treatment, using the Karnofsky score (KPS).</p>
${tbl(["KPS", "Meaning", "Usual plan"], [
["70 or more", "Looks after self", `Full treatment if under about 70 years${r(1)}`],
["About 50–60", "Needs help", `Shorter radiotherapy, or temozolomide alone if MGMT is methylated${r(1)}`],
["Below 50", "In bed much of the day", `Comfort care is a proper choice${r(1, 5)}`]])}
${tbl(["How fast", "Who", "Where"], [
["Now", "Drowsy, fit not stopping, one large pupil, repeated vomiting", "Nearest hospital for first treatment, then neurosurgery"],
["Same week", "New focal loss, first adult seizure with a mass, papilloedema", "Hospital with CT, then the national hospital"],
["Within 2 weeks", "Changing headache or personality with normal examination", "Scan"]])}
<h3>Check before the next temozolomide dose</h3>
<p>For patients sent home between cycles. It checks the centre's plan. It does not replace it.</p>
<div class="calc" data-calc="gbmtmzcheck"></div>
<h3>Referral pack from Bhutan</h3>
<p>Scan files, steroid dose with start date, seizure drug, sugar, blood count, a list of blood thinners, KPS, what the patient knows, and who will speak for them if thinking gets worse.</p>
` },

{ id: "manage", title: "Management", html: `
<h3>First hours</h3>
<ol>
<li>Airway, oxygen if low, sugar, head up 30 degrees. Stop a fit: see ${P("epilepsy-adult", "epilepsy")}.</li>
<li>Drowsy with a mass: dexamethasone now, and the steps in ${P("raised-icp-adult", "raised pressure in the head")}.</li>
<li>Fever or immune weakness: think of abscess and ask before the steroid, unless life is in danger.</li>
<li>Call neurosurgery with the images.</li></ol>
<h3>The standard plan</h3>
${tbl(["Step", "What", "Time"], [
["1. Surgery", `Remove as much as is safe. Keeping speech and movement matters more than removing the last piece${r(1)}`, "Within days to weeks"],
["2. Radiotherapy", `60 Gy in 30 visits, 2 Gy each${r(1, 2)}`, `Starts 3–5 weeks after surgery${r(1)}, lasts 6 weeks`],
["3. Temozolomide with it", `75 mg/m² once a day, 7 days a week, during radiotherapy${r(2, 10)}`, "42–49 days"],
["4. Rest", "No drug", `4 weeks${r(10)}`],
["5. Temozolomide alone", `150 mg/m², then 200 mg/m² from cycle 2 if well, for 5 days in every 28${r(2, 10)}. If it was not raised at cycle 2, do not raise it later${r(10)}`, "6 cycles"]])}
<p><b>What it gives:</b> in the key trial of 573 people, half lived 14.6 months with temozolomide and 12.1 months without.${r(2)} Nearly all the gain is in tumours with methylated MGMT.${r(1, 3)}</p>
<h3>Older or frail people</h3>
${tbl(["Who", "Option", "Evidence"], [
["65 and over, fit", "40 Gy in 15 visits with temozolomide", `562 people: 9.3 against 7.6 months. If methylated, 13.5 against 7.7${r(6)}`],
["Not fit for both, methylated", "Temozolomide alone, 5 days in 28", `European guideline, from two trials${r(1)}`],
["Not fit for both, not methylated or unknown", "Short radiotherapy alone", `European guideline${r(1)}`],
["Very frail", "Comfort care", `Canada and Europe${r(1, 5)}`]])}
<h3>Tumour treating fields, honestly</h3>
<p>This is a battery device with pads stuck to a shaved scalp, worn at least 18 hours a day. In a trial of 695 people who had finished radiotherapy, the time without growth was 6.7 against 4.0 months, and people lived longer.${r(7)} The trial was open, with no dummy device, and it began after radiotherapy, so those who had already got worse were left out. Experts still argue about it.${r(1)} It needs a daily helper, and it is costly. We found no supply in Bhutan.</p>
<h3>Swelling and steroid</h3>
<ul>
<li>Most people improve within hours. The best effect comes in 1–3 days.${r(11)}</li>
<li>Give doses at 8 in the morning and at noon, to protect sleep.${r(11)}</li>
<li>Review at 3 days. Always write a stop or step-down plan.</li>
<li>Steroid use goes with shorter life in three large groups, perhaps because sicker people need more. Use the least that works.${r(1)}</li></ul>
<h3>Seizures</h3>
<ul>
<li>One seizure with a brain tumour is enough to start treatment.${r(1)} ${dr("levetiracetam", "Levetiracetam")} is a good first choice, with fewer side effects than older drugs.${r(14)}</li>
<li>No seizure: do not start a drug to prevent one. Around surgery the evidence is too weak to advise it.${r(14)}</li>
<li>Avoid ${dr("phenytoin", "phenytoin")} where there is a choice. It weakens dexamethasone and other drugs.</li></ul>
<h3>Clots</h3>
<p>Between 10 and 30 in 100 people get a leg or lung clot during the illness.${r(17)} A swollen leg or sudden short breath needs a scan the same day. A brain tumour alone is not a reason to refuse a blood thinner, but bleeding in the tumour happens in 2–12%.${r(17)} In one study of high-grade glioma, major brain bleeding was 14.7% in those treated with heparin for a clot and 2.5% in those with no clot. Another study found no such link.${r(17)} After surgery, low-dose heparin is usual for up to 10 days.${r(17)} Ask neurosurgery when it is safe to start. Long-term prevention in people who walk is not proved.</p>
<h3>When it comes back</h3>
<p>First ask whether it is real. Growth on the scan in the first 12 weeks after radiotherapy may be a reaction to treatment (pseudoprogression).${r(5)} If the patient is stable, repeat the MRI in 4–8 weeks.${r(1)} Choices then are a second operation for about 20–30%, more radiotherapy for a few, lomustine, temozolomide again, or a trial.${r(1)} Bevacizumab slows growth on scans and may cut steroid need, but added to lomustine it did not lengthen life: 9.1 against 8.6 months.${r(8)} Comfort care alone is a good answer too.</p>
<h3>Palliative care and the last weeks</h3>
<p>Start it at diagnosis. A European guideline gives advice on headache, seizures, mood, rehabilitation, families and end-of-life planning.${r(9)}</p>
${tbl(["Problem", "What helps"], [
["Cannot swallow", `Often the first sign of the last phase, about 4–5 weeks before death in one Italian group${r(18)}. Stop tablets that no longer help. Plan another route for the seizure drug`],
["Seizures at home", "Teach the family first aid. Agree on a rescue drug with the team: " + P("syringe-driver-palliative", "syringe driver")],
["Restless", `Look for pain, full bladder, steroid effect. Bhutan guideline: midazolam 2–3 mg under the skin, repeated every 30 minutes until settled${r(22)}, with a clinician present. It states no maximum: if three doses fail, call the palliative team (practical limit). Supply: national, regional and district with theatre${r(24)}`],
["Noisy chest", `Turn on the side. Glycopyrrolate 0.2 mg under the skin, up to 3–4 times a day${r(22)}, so not above 0.8 mg a day. Supply: national and regional${r(24)}`],
["Steroid in the last days", "If it no longer helps or cannot be swallowed, stopping may be right. Watch for headache, and treat it"],
["Decisions", "Ask early who will speak for the patient. Thinking may fail before the body does"]])}
<p>See also ${P("palliative-care", "palliative care")} and ${P("palliative-sedation", "sedation at the end of life")}.</p>
` },

{ id: "drugs", title: "Medicines and doses", html: `
<p>Under 18, weigh the patient first and ask the children's cancer team.</p>
${tbl(["Medicine", "Adult", "Child", "Limits, speed and supply"], [
[dr("dexamethasone", "Dexamethasone") + " for swelling", `Severe: 8 mg at 8:00 and 8 mg at noon for 3 days, then 4 mg twice daily${r(11)}. In danger: 10 mg into a vein, then 4 mg every 6 hours${r(20, 23)}. Mild: 4–8 mg a day${r(13)}. Daily maximum 16 mg after the first 10 mg`, `0.2 mg/kg a day in 1 or 2 doses. Single and daily maximum 8 mg${r(21)}. 20 kg: 4 mg a day, or 2 mg twice a day. Much higher doses exist for a child about to die from swelling: specialist only`, `Give by mouth with food. Into a vein slowly over some minutes: a fast push can cause burning between the legs (no source read for the speed). No kidney or dialysis change found. 4 mg tablet: national and regional. Injection: all levels${r(24)}`],
[dr("omeprazole", "Omeprazole"), `20 mg once a day before breakfast. That is the daily maximum here${r(11)}`, `2–17 years: 10–20 mg once a day, only if needed${r(23)}`, `No kidney change${r(23)}. Stop when the steroid stops. District level and up${r(24)}`],
[dr("levetiracetam", "Levetiracetam") + " after a seizure", `500 mg twice daily. Raise by 500 mg twice daily every 2 weeks if needed. Single maximum 1,500 mg, daily maximum 3,000 mg${r(19)}. The Bhutan formulary starts at 250 mg twice daily${r(23)}`, `4–15 years: 10 mg/kg twice daily, up to 30 mg/kg twice daily. Single maximum 1,500 mg, daily maximum 3,000 mg${r(19, 23)}. 20 kg: 200 mg twice daily, up to 600 mg twice daily. At 20 kg or less use the liquid, as tablets are swallowed whole${r(19)}. Bhutan lists no liquid: ask the pharmacy. Under 4 years: children's team`, `Into a vein: in 100 mL over 15 minutes. For a child, not stronger than 15 mg/mL. Adult by clearance: 50–80, 500–1,000 mg twice daily; 30–50, 250–750 mg; below 30, 250–500 mg. Dialysis: 500–1,000 mg once a day and 250–500 mg after each session${r(19)}. Can cause anger and low mood. Do not stop suddenly. District level and up${r(24)}`],
[`Temozolomide (centre only)`, `As in the standard plan. Worked sum: 165 cm and 60 kg gives 1.66 m². 75 × 1.66 = 125 mg a day. 150 × 1.66 = 249, so 250 mg a day for 5 days. Maximum 200 mg/m² in one day${r(10)}`, `Not proved to work in children${r(10)}. No dose here`, `Swallow whole at bedtime or on an empty stomach, with an anti-sickness drug. Do not open. No dose is known if clearance divided by surface area is below 36 mL/min per m², on dialysis, or in severe liver disease${r(10)}. At 1.66 m² that is a clearance below about 60 mL/min. Ask the centre. <b>Not listed in Bhutan</b>`],
[dr("cotrimoxazole", "Co-trimoxazole") + " to prevent Pneumocystis", `160 mg trimethoprim with 800 mg sulfamethoxazole (two 400/80 tablets) once a day${r(19, 23)}. Daily maximum for this use: 2 tablets`, `Over 2 months: trimethoprim 75 mg/m² twice a day, 3 days in a row each week. Daily maximum 320 mg of trimethoprim${r(19, 23)}. At 0.8 m²: 60 mg twice a day`, `Clearance 15–30: half dose. Below 15 or dialysis: not advised${r(19)}. Not with sulfa allergy. Can lower counts and raise potassium. All levels${r(24)}`],
[dr("enoxaparin", "Enoxaparin") + " for a proved clot", `1 mg/kg under the skin every 12 hours. 60 kg: 60 mg. No milligram ceiling found: ask if over 100 kg${r(19)}`, `Over 2 months: 1 mg/kg every 12 hours, specialist only${r(23)}`, `Clearance below 30: 1 mg/kg <b>once</b> a day. Dialysis: ask; heparin by drip is safer. Check platelets. Call neurosurgery first if surgery was recent. National and regional; some districts${r(24)}`]])}
<p class="small">Where reference 19 is given, it means the US labels for levetiracetam, co-trimoxazole and enoxaparin.</p>
<h3>Steroid step-down</h3>
${tbl(["Time on steroid", "How to stop"], [
["Under 1 week", "May often be cut quickly. A US label takes 5–7 days after surgery" + r(20)],
["1–3 weeks", "Halve the dose every 3–4 days, if symptoms allow"],
["Over 3 weeks", "Slower, over weeks. Watch for weakness, low pressure and vomiting: the body may have stopped making its own steroid"],
["Symptoms return", `Go back to the last dose that worked, and ask the team${r(11)}`]])}
<p class="small">The middle two rows are practical advice. No trial sets one best way.</p>
<h3>Sugar</h3>
<p>Check finger-prick sugar once a day before the evening meal. In diabetes, four times a day.${r(11)} Treat high sugar, and cut insulin or tablets as the steroid comes down.</p>
<h3>Temozolomide and the blood count</h3>
${tbl(["Phase", "Count", "Action"], [
["To start or start again", "Neutrophils 1.5 or more <b>and</b> platelets 100 or more", "May give"],
["With radiotherapy, weekly count", "Neutrophils 0.5 to under 1.5, or platelets 10 to under 100", "Hold"],
["With radiotherapy", "Neutrophils below 0.5, or platelets below 10", "Stop for this phase"],
["5-day cycles, count on day 22, then weekly until recovered", "Neutrophils below 1, or platelets below 50", "Hold until 1.5 and 100, then lower the next cycle by 50 mg/m². Stop if 100 mg/m² is not borne"]])}
<p>Counts are ×10⁹/L, from the drug label.${r(10)} Counts fall lowest at about 4 weeks. Liver tests are needed before treatment, in the middle of cycle 1 and before each cycle.${r(10)}</p>
` },

{ id: "populations", title: "Special populations", html: `
${tbl(["Group", "What changes"], [
["Over 70", "Shorter plans. Steroid confusion, falls, and sugar are common. Watch counts closely"],
["Children", `Rare, and often a different kind of tumour. Under 15, clumsiness, head tilt, morning vomiting and squint need a scan within 48 hours: ${P("brain-tumours-child", "brain tumours in children")}. Surgery and radiotherapy are led by a children's centre. Radiotherapy is avoided as long as possible in the very young. Half of children on dexamethasone in one hospital had it for 8 days or less. Harm rose from 6% under 14 days to 45% over 30 days${r(21)}`],
["Pregnancy", `Temozolomide can harm the baby${r(10)}. MRI without contrast is preferred. Seizures and raised pressure are treated as an emergency. Joint plan with obstetrics`],
["Could become pregnant", `Contraception during temozolomide and for 6 months after for women. Men use condoms during it and for 3 months after${r(10)}. Ask about sperm or egg storage first`],
["Breastfeeding", "Do not breastfeed on temozolomide"],
["HIV or TB", "Think of lymphoma, toxoplasma and TB. Rifampicin makes dexamethasone weaker"],
["Hepatitis B", "Test before temozolomide and long steroid use. It can flare"],
["Diabetes", "Four sugar checks a day on steroid. Plan insulin before the first dose"]])}
` },

{ id: "scenarios", title: "Scenarios and a worked case", html: `
<h3>Worked case: "he is not himself"</h3>
<p>A 61-year-old shopkeeper from Gelephu, 60 kg and 165 cm, has been quiet and careless with money for 6 weeks. His family thinks he is depressed. For a week he wakes with headache. Today his left arm jerked for 2 minutes. He is awake, GCS 15, with mild left weakness. Temperature 36.7 °C.</p>
<ol>
<li><b>Why scan today?</b> Three things together: fast change in behaviour, morning headache, first focal seizure.</li>
<li><b>CT with contrast at the regional hospital:</b> a thick uneven ring in the right front of the brain, with wide swelling. No fever, teeth and ears clean, chest X-ray clear, HIV negative.</li>
<li><b>Steroid:</b> mild weakness, awake. After a call to neurosurgery: dexamethasone 4 mg at 8:00 and 4 mg at noon, with omeprazole 20 mg. Sugar before supper each day.</li>
<li><b>Seizure drug:</b> levetiracetam 500 mg twice daily, because he has had a seizure.</li>
<li><b>National hospital:</b> MRI, then removal of most of the tumour. Glioblastoma, IDH wild type, MGMT methylated. Steroid stopped over 10 days.</li>
<li><b>In India:</b> creatinine clearance 78 mL/min, which is 47 per m². 60 Gy in 30 visits with temozolomide 125 mg a day.</li>
<li><b>Home, cycle 1, day 22:</b> neutrophils 0.9, platelets 88. He looks well. The next cycle is <b>held</b>, because neutrophils are below 1. Count repeated weekly. The centre lowers the next dose by 50 mg/m².</li>
<li><b>At the same time:</b> he names his daughter to speak for him, stops driving, and meets the palliative team.</li></ol>
<h3>Other situations</h3>
${tbl(["Situation", "What to do"], [
["On steroid for 2 months, cannot climb stairs", "Steroid muscle weakness is likely. Check for cord and clot problems. Lower the dose, exercise"],
["Sudden short breath", "Lung clot until proved otherwise: " + P("vte-adult", "clots in adults") + ". Also think of Pneumocystis if dry cough and low oxygen come over days: " + P("pneumocystis-pneumonia", "Pneumocystis pneumonia")],
["Scan worse 6 weeks after radiotherapy, patient well", "May be a treatment reaction. Ask the centre. Repeat in 4–8 weeks"],
["Fever in cycle 2", "Count and culture. Antibiotic within 1 hour: " + P("febrile-neutropenia", "febrile neutropenia")],
["Family asks you not to tell the patient", "Ask what they fear. Ask the patient how much he wants to know. Do not lie"],
["Steroid stopped suddenly, now weak and vomiting", "Could be swelling or lack of natural steroid. Give the steroid back, check sugar and sodium, call the team"]])}
` },

{ id: "complications", title: "Complications and prognosis", html: `
${tbl(["Group", "Half of people live about"], [
["Trial patients, full treatment", `14.6 months${r(2)}`],
["65 and over, short radiotherapy with temozolomide", `9.3 months. 13.5 if methylated${r(6)}`],
["65 and over, short radiotherapy alone", `7.6 months${r(6)}`],
["After it comes back, in a trial", `About 9 months${r(8)}`]])}
<p>Across Canada, half of all people diagnosed in 2010–2017 lived only about 8 months.${r(5)} Figures from some hospitals are longer, 22–27 months for treated IDH wild type tumours in studies named by the Canadian group.${r(5)} These are selected patients. Give ranges, not a date. Better signs are younger age, good fitness, most of the tumour removed, and methylated MGMT.</p>
${tbl(["Complication", "Watch for", "First step"], [
["Raised pressure", "Drowsy, vomiting", "Steroid, mannitol as per the pressure page, neurosurgery"],
["Seizures", "Any fit, odd spells", "Check doses were taken, raise dose"],
["Clot", "Leg swelling, short breath", "Scan, blood thinner after a call"],
["Bleeding in the tumour", "Sudden headache or loss", "CT, stop blood thinner"],
["Steroid harm", "High sugar, infection, thin skin, weak thighs, poor sleep, anger", "Lower the dose"],
["Low counts", "Fever, bruises", "Hold temozolomide"],
["Mood and thinking", "Tears, anger, apathy", "Treat, support the carer"]])}
` },

{ id: "followup", title: "Follow-up and counselling", html: `
<ul>
<li><b>During treatment:</b> weekly blood count with radiotherapy, then day 22 of each cycle.${r(10)}</li>
<li><b>Scans:</b> every 2–6 months.${r(1)}</li>
<li><b>Every visit:</b> seizures, steroid dose and plan, sugar, weight, legs, mood, skin, carer strain.</li></ul>
<h3>Driving</h3>
<p>Stop driving from the day of a seizure or the diagnosis. We found no Bhutan rule written for brain tumours. The UK rule is no car driving for at least 2 years after treatment ends, and no bus or truck driving again.${r(25)} Use it as a guide, write the advice in the notes, and tell the family. Also avoid heights, open fires, deep water alone and heavy machines.</p>
<h3>Words that help</h3>
<ul>
<li>"This is a serious brain cancer. We cannot cure it. We can treat it, and we can treat your symptoms."</li>
<li>"Some days your mood or words may change. That is the illness, not you."</li>
<li>"Never stop the steroid suddenly."</li></ul>
${box("red", "Come back at once for", `<p>A fit, sudden or growing headache, more sleepiness, new weakness, fever of 38 °C, short breath, a swollen leg, bleeding, or vomiting of tablets.</p>`)}
` },

{ id: "images", title: "Images", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Clinical flowcharts", html: `
${F.chart("New mass on a brain scan", [
F.d("Drowsy, pupil change or fit not stopping?"), F.a,
F.b([["Yes", F.e("Treat pressure and fit now. Call neurosurgery")], ["No", F.s("Look for infection, TB, HIV and another cancer")]]), F.a,
F.d("Could it be lymphoma or abscess?"), F.a,
F.b([["Yes", F.s("Ask before any steroid. Early tissue")], ["No", F.s("Symptoms from swelling: dexamethasone, lowest dose that works")]]), F.a,
F.s("MRI with contrast. Neurosurgery opinion. Tissue with IDH and MGMT"), F.a,
F.b([["Fit", F.ok("Surgery, radiotherapy and temozolomide")], ["Older or frail", F.s("Short radiotherapy or temozolomide alone")], ["Very frail", F.s("Comfort care, well done")]])])}
${F.chart("Worse again after treatment", [
F.s("Check fit, sodium, sugar, infection, steroid cut too fast, clot"), F.a,
F.d("Still worse?"), F.a,
F.b([["No", F.ok("Treat the cause found")], ["Yes", F.s("MRI")]]), F.a,
F.d("Within 12 weeks of radiotherapy and stable?"), F.a,
F.b([["Yes", F.s("May be a reaction. Repeat in 4–8 weeks")], ["No", F.s("Likely regrowth. Team meeting and honest talk")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why it harms", "Better"], [
["Steroid for every mass", "May hide lymphoma and feed infection", "Only for symptoms, after a quick call"],
["Evening steroid dose", "No sleep, night confusion", "Morning and noon"],
["No stop date", "Weak muscles, diabetes, infection", "Write the plan on day 1"],
["Seizure drug for all", "Side effects and no gain", "Only after a seizure"],
["Calling a ring \"cancer\" without tissue", "Abscess, TB and tapeworm can be cured", "Look for infection first"],
["Temozolomide without a blood count", "Severe infection or bleeding", "No count, no capsule"],
["\"Nothing more can be done\"", "Leaves the family alone", "Name what you will do next"],
["Refusing a blood thinner because of the tumour", "Lung clots kill", "Discuss it with neurosurgery the same day"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What does \"IDH wild type\" mean for the name?", `Only tumours without an IDH change are now called glioblastoma. Those with a change are grade 4 astrocytoma.${r(4)}`)}
${qa("Student", "Why does surgery alone not cure it?", "Thin fingers of tumour spread into normal-looking brain beyond what scans show.")}
${qa("Student", "How does MGMT methylation help?", `It turns off a repair gene, so temozolomide works better.${r(3)}`)}
${qa("Intern/MO", "A new brain mass and no seizures. Start levetiracetam?", `No. Prevention does not work and adds side effects.${r(14)}`)}
${qa("Intern/MO", "When do you give dexamethasone, and when in the day?", `For symptoms from swelling only. Give it at 8:00 and noon with food, and add omeprazole in adults.${r(11)}`)}
${qa("Intern/MO", "During radiotherapy the platelets are 90. What now?", `Hold temozolomide. Restart at 100 or more with neutrophils at 1.5 or more.${r(10)}`)}
${qa("Intern/MO", "Worked sum: height 165 cm, weight 60 kg. Dose at 75 mg/m²?", "Surface area is the square root of (165 × 60 ÷ 3,600) = 1.66 m². 75 × 1.66 = about 125 mg once a day.")}
${qa("Specialist", "Does bevacizumab lengthen life at return?", `No. With lomustine it was 9.1 against 8.6 months, though growth on scans was delayed.${r(8)}`)}
${qa("Specialist", "What weakens the trial of tumour treating fields?", `No sham device, open design, and entry only after radiotherapy was completed.${r(1, 7)}`)}
${qa("Specialist", "A fit 74-year-old with a methylated tumour?", `40 Gy in 15 visits with temozolomide, then monthly cycles: 13.5 against 7.7 months in the methylated group.${r(6)}`)}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Weller M, et al. EANO guidelines on diffuse gliomas of adulthood. Nat Rev Clin Oncol 2021. ${D("10.1038/s41571-020-00447-z")}</li>
<li id="ref-2">Stupp R, et al. Radiotherapy plus temozolomide for glioblastoma. N Engl J Med 2005. ${D("10.1056/nejmoa043330")}</li>
<li id="ref-3">Hegi ME, et al. MGMT gene silencing and temozolomide. N Engl J Med 2005. ${D("10.1056/nejmoa043331")}</li>
<li id="ref-4">Wen PY, et al. SNO–EANO consensus on glioblastoma. Neuro Oncol 2025. ${D("10.1093/neuonc/noaf177")}</li>
<li id="ref-5">Mason WP, et al. Canadian expert consensus for the diagnosis and management of glioblastoma. Curr Oncol 2025;32:207. ${D("10.3390/curroncol32040207")}</li>
<li id="ref-6">Perry JR, et al. Short-course radiation plus temozolomide in elderly patients. N Engl J Med 2017. ${D("10.1056/nejmoa1611977")}</li>
<li id="ref-7">Stupp R, et al. Tumor-treating fields plus temozolomide. JAMA 2017. ${D("10.1001/jama.2017.18718")}</li>
<li id="ref-8">Wick W, et al. Lomustine and bevacizumab in progressive glioblastoma. N Engl J Med 2017. ${D("10.1056/nejmoa1707358")}</li>
<li id="ref-9">Pace A, et al. EANO guidelines for palliative care in adults with glioma. Lancet Oncol 2017. ${D("10.1016/s1470-2045(17)30345-5")}</li>
<li id="ref-10">US Food and Drug Administration. Temozolomide capsules, prescribing information, Dec 2026.</li>
<li id="ref-11">The Walton Centre, UK. Dexamethasone in adults with brain and nervous system tumours, 2021. <a href="https://www.wuth.nhs.uk/media/22712/dexamethasone-guidelines-wcnn.pdf" target="_blank" rel="noopener">link</a></li>
<li id="ref-12">Kostaras X, et al. Dexamethasone in high-grade glioma: a clinical practice guideline. Curr Oncol 2014;21:e493. <a href="https://www.mdpi.com/1718-7729/21/3/1769" target="_blank" rel="noopener">link</a></li>
<li id="ref-13">Vecht CJ, et al. Dexamethasone 4, 8 and 16 mg a day in metastatic brain tumours. Neurology 1994. ${D("10.1212/wnl.44.4.675")}</li>
<li id="ref-14">Walbert T, et al. SNO and EANO guideline update: anticonvulsant prophylaxis in newly diagnosed brain tumors. Neuro Oncol 2021. ${D("10.1093/neuonc/noab152")}</li>
<li id="ref-15">Climans SA, et al. Pneumocystis prevention in people having temozolomide chemoradiotherapy, Ontario. Neuro Oncol 2022. ${D("10.1093/neuonc/noac072")}</li>
<li id="ref-16">Binjabal D, et al. Venous thromboembolism in newly diagnosed glioblastoma. Curr Oncol 2025. ${D("10.3390/curroncol32080449")}</li>
<li id="ref-17">Venous thromboembolism in patients with glioblastoma: mechanisms and clinical implications. Thromb Haemost 2024. ${D("10.1055/s-0044-1789592")}</li>
<li id="ref-18">Wagner-Ballon C, et al. Defining end of life in glioblastoma: a systematic review. J Neurooncol 2025. ${D("10.1007/s11060-025-05051-8")}</li>
<li id="ref-19">US Food and Drug Administration. Prescribing information for levetiracetam tablets and injection, sulfamethoxazole–trimethoprim, and enoxaparin (read Jan 2027).</li>
<li id="ref-20">US Food and Drug Administration. Dexamethasone sodium phosphate injection, prescribing information (read Jan 2027).</li>
<li id="ref-21">Dexamethasone in paediatric neuro-oncosurgery: 10-year study. Childs Nerv Syst 2022. ${D("10.1007/s00381-022-05569-6")}</li>
<li id="ref-22">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024: palliative care chapter (no glioblastoma section).</li>
<li id="ref-23">Ministry of Health, Bhutan. National Essential Medicines Formulary 2022: dexamethasone, omeprazole, levetiracetam, co-trimoxazole, enoxaparin.</li>
<li id="ref-24">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
<li id="ref-25">UK government. Neurological disorders: assessing fitness to drive. <a href="https://www.gov.uk/guidance/neurological-disorders-assessing-fitness-to-drive" target="_blank" rel="noopener">link</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Item", "Status", "Note"], [
["Needed parts read in the full text", "<span class='pass'>Yes</span>", "1, 5, 10, 11, 16–25"],
["Read as an abstract only", "<span class='flag'>Abstract</span>", "2, 3, 4, 6, 7, 8, 9, 12, 13, 14, 15"],
["Adult dexamethasone", "<span class='pass'>Checked</span>", "UK protocol, US label and Bhutan formulary. The low dose for mild symptoms comes from a trial in metastases, not glioblastoma"],
["Child dexamethasone", "<span class='flag'>One hospital</span>", "0.2 mg/kg a day is the advice of one 10-year study. The US label gives a similar figure"],
["Temozolomide and kidneys", "<span class='flag'>Note the unit</span>", "The label limit is 36 mL/min per m² of body surface, not plain mL/min"],
["Levetiracetam", "<span class='pass'>Checked</span>", "US label against the Bhutan formulary. The start dose for adults differs and is shown"],
["Surface area", "<span class='flag'>Common formula</span>", "Square root of height (cm) × weight (kg) ÷ 3,600 (Mosteller). US labels name this formula for other drugs. The temozolomide label does not say which to use"],
["No trial behind it", "<span class='flag'>Gap</span>", "Steroid step-down after the first week, referral times, CT before MRI, the three-dose midazolam limit, and the speed of a steroid injection"],
["Supply of levetiracetam injection", "<span class='flag'>Ask</span>", "The note on the medicines list is unclear. Ask the pharmacy"],
["Bhutan figures and driving law", "<span class='flag'>Not found</span>", "No local count and no local driving rule found"],
["Calculator", "<span class='pass'>Tested</span>", "gbmtmzcheck"]], "qc")}
` }
]
});
})();
