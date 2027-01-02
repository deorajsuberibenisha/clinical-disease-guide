/* Herpes simplex keratitis — adults, children and newborns */
registerPage({
id: "herpes-simplex-keratitis",
title: "Herpes Simplex Keratitis (Cold Sore Virus in the Cornea)",
subtitle: "Branching corneal ulcer: antiviral early, never a steroid drop alone, and prevent the next attack",
age: "Newborn to adult", specs: ["eye", "medicine", "emerg", "paeds", "neo", "id"],
keywords: ["herpes simplex keratitis", "HSV keratitis", "dendritic ulcer", "dendritic keratitis", "geographic ulcer", "stromal keratitis", "disciform keratitis", "endothelial keratitis", "herpetic eye disease", "HEDS", "eye herpes", "cold sore eye", "aciclovir eye ointment", "acyclovir", "Zovirax", "ganciclovir gel", "Zirgan", "Virgan", "trifluridine", "valaciclovir", "corneal sensation", "red eye"],
related: ["keratitis","recurrent-corneal-erosion","redeye-adult","redeye-child","herpes-zoster-ophthalmicus","contact-lens-complications","neonatal-herpes","corneal-transplant-care","corneal-abrasion","fungal-keratitis","thygeson-keratitis","uveitis","genital-herpes","squint-amblyopia","eye-pain-approach"],
updated: "2 Jan 2027", review: "Jan 2028", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Herpes simplex virus hides in the nerve of the face and comes back in the cornea. Surface disease is the virus itself and needs an antiviral. Deeper disease is mostly inflammation and needs a steroid drop under antiviral cover, given by an eye doctor. A steroid drop alone on a branching ulcer can cost the eye.</p>
<div class="glance">
<div><h4>Typical sign</h4><p>One red, watery, light-shy eye with a branching ulcer that stains green with fluorescein.${r(1, 26)}</p></div>
<div><h4>Useful clue</h4><p>The cornea feels less. Test it before any numbing drop.${r(22)}</p></div>
<div><h4>Surface ulcer, adult</h4><p>Aciclovir 3% ointment 5 times a day, or aciclovir 400 mg by mouth 3–5 times a day for 7–10 days.${r(1, 12)}</p></div>
<div><h4>Large map-like ulcer</h4><p>Aciclovir 800 mg 5 times a day for 14–21 days.${r(1)}</p></div>
<div><h4>Steroid drops</h4><p>Not for surface ulcers. For deeper disease only with an antiviral and a slit lamp.${r(1)}</p></div>
<div><h4>Prevention</h4><p>Aciclovir 400 mg twice a day for a year cut attacks from 32% to 19%.${r(2)}</p></div>
<div><h4>Baby under 3 months</h4><p>Admit. Aciclovir into a vein, 20 mg/kg every 8 hours, over 1 hour. Look for brain disease.${r(14, 16)}</p></div>
<div><h4>Contact lens wearer</h4><p>Stop lenses. Amoeba and bacteria can look the same.${r(1, 30)}</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Standard Treatment Guidelines 2024 cover corneal ulcer in general, and herpes of the mouth and genitals, but not herpes of the cornea. In the 2025 medicines list, aciclovir 3% eye ointment goes to referral hospitals and district hospitals with an eye doctor. Aciclovir 400 mg tablets go down to district hospitals. The 500 mg vial for a vein is only at the national and regional referral hospitals. Ganciclovir gel, trifluridine, valaciclovir and famciclovir were not found in the list.${r(28)} Local practice may differ.</p>`)}
` },

{ id: "overview", title: "What it is, who gets it, and why it matters", html: `
<p>Herpes simplex type 1 is the usual cause. Most attacks are the old virus waking up, not a new infection.${r(1)}</p>
${tbl(["Question", "Figure"], [
["New and repeat cases in the world", `About 24 per 100,000 people a year, or 1.7 million people${r(19)}`],
["Eyes newly losing sight each year", `About 230,000 people${r(19)}`],
["Comes back after the first attack", `About 20% by 2 years, 40% by 5 years, 67% by 7 years${r(20)}`],
["Comes back in the first year, children", `45–50%, against 18% in adults${r(1)}`],
["Both eyes, children", `3.4–26%, against 1.3–12% in adults${r(1)}`],
["Bhutan", "No figures found"]])}
<h3>The forms</h3>
${tbl(["Layer", "Name", "What you see", "Main problem"], [
["Surface (epithelium)", "Dendritic ulcer", `Thin branches with swollen ends; the base stains with fluorescein${r(1, 27)}`, "Live virus"],
["Surface", "Geographic ulcer", `Wide, map-like ulcer with scalloped edges; may follow steroid drops${r(27)}`, "Live virus"],
["Middle (stroma)", "Stromal disease without an ulcer", `Grey haze or new vessels under a whole surface${r(1)}`, "Immune reaction"],
["Middle", "Stromal disease with an ulcer (necrotising)", `Dense white area with a defect over it; can melt fast${r(1, 21)}`, "Virus and immune reaction"],
["Inner (endothelium)", "Endothelial or disciform disease", `Round area of swelling with deposits behind it and iritis${r(1, 26)}`, "Inflammation of the inner layer"]])}
<h3>What brings it back</h3>
<p>Textbooks name fever, sunlight, periods, weak immunity and steroids.${r(26)} A careful study of 308 people found no link with stress, sun, periods, contact lenses or eye injury.${r(6)} The strongest known predictor is past stromal disease, which raised the risk of another stromal attack about ten times.${r(7)}</p>
` },

{ id: "patho", title: "Pathophysiology and natural history", html: `
${F.chart("From cold sore virus to corneal scar", [
F.s("First infection in childhood, often silent or only a red eye with lid blisters"), F.a,
F.s("Virus sleeps in the trigeminal nerve ganglion"), F.a,
F.s("Wakes and travels down the nerve to the cornea"), F.a,
F.b([["Surface", F.s("Virus kills surface cells: branching ulcer")], ["Stroma", F.s("Immune cells attack viral proteins: haze, vessels, melting")], ["Endothelium", F.s("Inner pump fails: swelling, iritis, high pressure")]]), F.a,
F.e("Each deep attack adds scar, thinning and nerve loss")])}
<p>A surface ulcer may heal alone, but treatment makes healing faster and more certain.${r(8)} In the trial, 3 extra weeks of tablets after a surface ulcer did not lower the chance of deep disease in the next year: 11% with tablets and 10% without.${r(5)}</p>
<p>Nerve damage explains the numb cornea. Sensation was lower in the sick eye, and nerve changes were also seen in the other eye.${r(22)} A numb cornea heals badly and can keep an open defect even when the virus has gone.${r(1)}</p>
` },

{ id: "conflicts", title: "Where guidelines disagree", html: `
${tbl(["Question", "What the sources say", "What to do here"], [
["Ointment or tablets for a dendritic ulcer?", `Both heal about equally well${r(8)}. The eye guideline prefers tablets when drops are hard to use, in lens wearers, and when treatment will be long; drops or ointment in kidney disease, old age, pregnancy and breastfeeding${r(1)}`, "Use the one the patient can get and use today"],
["How many days of tablets?", `7–10 days for a dendritic ulcer, 14–21 for a geographic one${r(1)}`, `Our <a href="#/d/keratitis">keratitis page</a> says 10–14 days (EyeWiki). Review at 7 days; go on if it has not healed`],
["Ganciclovir or aciclovir on the eye?", `Ganciclovir gel was better tolerated${r(10)} and heals at least as well${r(8)}`, "Use aciclovir: it is the one supplied here"],
["Ointment and tablets together?", `Not clearly faster${r(1, 8)}`, "One is enough"],
["Scrape the ulcer?", `Scraping alone is not enough${r(1)}. Adding it to an antiviral gave mixed results${r(8)}`, "Eye doctor only"],
["Tablets for stromal disease already on steroid and antiviral drops?", `No extra benefit in 104 people${r(4)}. The later guideline still prefers tablets as the antiviral cover${r(1)}`, "Every steroid drop needs antiviral cover, by drop or tablet"],
["How long to prevent?", `The trial gave 12 months${r(2)}. The guideline says at least 1 year, longer if the risk stays${r(1)}`, "Review each year. Protection ends when the tablets stop"],
["Child dose?", `No tested dose for the cornea. Some specialists use the adult dose, others half the adult dose under 20 kg${r(29)}`, "See the medicines section; an eye doctor chooses"],
["Steroid for a stromal ulcer?", `United States: small dose with care${r(1)}. A European children's review: none; aciclovir into a vein${r(29)}`, "Eye hospital only"]])}
<h3>HEDS and ZEDS are different studies</h3>
<p>HEDS studied herpes simplex. ZEDS studied <a href="#/d/herpes-zoster-ophthalmicus">shingles of the eye</a>: valaciclovir 1 g a day for a year. The main result at 12 months was not clearly better (new or worse disease in 28% with the drug and 33% without; P = 0.09). At 18 months it was 32% and 40%.${r(25)} Do not use ZEDS to choose a herpes simplex dose.</p>
` },

{ id: "presentation", title: "Clinical presentation", html: `
<h3>History</h3>
<ul>
<li>One eye: watering, gritty pain, light hurts, blurred sight.</li>
<li>Past red eye on the same side, past cold sores, past corneal scar.</li>
<li>Steroid drops or mixed antibiotic–steroid drops, even from a shop.</li>
<li>Contact lenses, water on lenses, plant or soil injury.</li>
<li>Corneal graft, recent eye surgery or laser, HIV, transplant, chemotherapy.</li>
<li>In a baby: mother's genital herpes, kissing by someone with a cold sore.</li></ul>
<h3>Examination in order</h3>
<ol>
<li>Visual acuity in each eye, with glasses or a pinhole.</li>
<li>Lids and face: small blisters or crusts. A rash on one side of the forehead or nose tip suggests shingles.</li>
<li><b>Corneal feeling before any numbing drop.</b> Bring a fine wisp of clean cotton from the side and touch each cornea. Compare the blink and ask what is felt.</li>
<li>Fluorescein with blue light. Look for branches with swollen ends, a map-like ulcer, or pinpoint staining.</li>
<li>White spot, haze, thinning, pus level, or a dark bulge.</li>
<li>Pupil shape and reaction. Eye pressure by an eye worker, never if a hole is possible.</li>
<li>The other eye.</li></ol>
${tbl(["Finding", "Points to"], [
["Branches with swollen ends, base stains", `Herpes simplex${r(27, 31)}`],
["Raised, stuck-on branches with thin ends and weak staining, with a forehead rash", `<a href="#/d/herpes-zoster-ophthalmicus">Shingles</a>`],
["Pain on waking that comes and goes, normal feeling", `<a href="#/d/recurrent-corneal-erosion">Recurrent erosion</a>`],
["Pain far worse than the signs, lens and tap water", "Acanthamoeba"],
["White spot with pus level", `Bacterial or fungal <a href="#/d/keratitis">keratitis</a>`],
["Round hazy swelling, surface whole, deposits behind", "Endothelial herpes, or graft rejection in a grafted eye"]])}
<h3>First infection</h3>
<p>The first attack often looks like a one-sided red eye with lid blisters. In 108 adults, 84% had marked conjunctivitis and only 15% had a branching ulcer. Both eyes were affected in 19%.${r(1)}</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "For it", "Against it", "Test"], [
["Bacterial ulcer", "Lens wear, white infiltrate, pus", "Clean branching ulcer", "Scrape and culture"],
[`<a href="#/d/fungal-keratitis">Fungal ulcer</a>`, "Plant or soil injury, feathery edge, slow", "Repeat attacks in the same eye", "Scrape: KOH and culture"],
["Acanthamoeba", `Lens wearer, severe pain, no response to treatment. It can make a false branching ulcer${r(1)}`, "No lens, no water contact", "Special scrape or PCR"],
["Shingles of the eye", "Skin rash on one side of the forehead", "No rash, younger", "Clinical; PCR if unsure"],
[`<a href="#/d/corneal-abrasion">Healing abrasion</a> or erosion`, "Recent injury; a line that mends within days", "No injury, numb cornea", "Look again in 24–48 hours"],
[`<a href="#/d/thygeson-keratitis">Thygeson keratitis</a>`, "Both eyes, small grey dots, white eye", "One eye, red", "Slit lamp"],
["Adenovirus", "Both eyes, sticky, neck node, family contacts", "One eye, ulcer", "Clinical"],
["Drop damage", "Many drops for weeks; pinpoint staining below", "Early disease", "Stop needless drops"],
["Numb cornea with an open defect", "Smooth oval defect", "Branches", "Feeling test"],
["Syphilis and other deep haze", `Whole surface, vessels${r(1)}`, "Past branching ulcer", "Syphilis blood test"],
["Graft rejection", "Graft, line of deposits", "Branching ulcer", "Same-day eye surgeon"]])}
${box("red", "Do not miss", `<p>A contact lens wearer with a "dendritic ulcer". In a study from south-east England, Acanthamoeba was a commoner cause of surface keratitis in lens wearers than herpes simplex.${r(30)}</p>`)}
` },

{ id: "invest", title: "Investigations", html: `
<p>A typical branching ulcer is diagnosed by eye. Tests are usually not needed.${r(1)}</p>
${tbl(["Test", "When", "What to know"], [
["Fluorescein stain", "Every red eye with pain or poor sight", `Interferes with the antibody swab test, so take that swab first${r(1)}`],
["Corneal feeling", "Every suspected case, before numbing drops", `Low in herpes, but also after shingles and long lens wear. Normal feeling does not exclude herpes${r(22)}`],
["Viral PCR swab", "Unusual ulcer, child, newborn, weak immunity, no response", `Very sensitive, but can be positive from silent shedding: in one study sensitivity 100% and specificity 67.9%${r(1)}`],
["Scrape for bacteria, fungus and amoeba", "White infiltrate, pus, lens wearer, plant injury", "Before antibiotics if this causes no delay"],
["Blood antibodies", "Rarely", `Most adults are positive. Of little use, except a negative result in a child${r(1)}`],
["Creatinine", "Before full tablet doses in old age or kidney disease", "Needed to set the dose"],
["Eye pressure", "Deep disease, steroid drops", "Steroids and iritis both raise it"],
["Newborn", "Always", `Spinal fluid, blood PCR, liver tests, brain scan, dilated eye exam${r(16)}`]])}
<p>Ask the laboratory whether viral PCR can be done in Bhutan. Do not wait for it.</p>
` },

{ id: "staging", title: "Severity and when to refer", html: `
${tbl(["Group", "Features", "Act within"], [
["Emergency", "Thinning, leak, flat front chamber, dark bulge, pus level, white infiltrate, baby under 3 months, only seeing eye, corneal graft", "Same day, by phone first"],
["Urgent", "Any branching or geographic ulcer, child, contact lens wearer, poor sight, haze under a whole surface, steroid drops already used", "24 hours if possible"],
["Soon", "Healed attack, for prevention and glasses; old scar", "Weeks, by local clinic"],
["Back at once", "More pain, worse sight, new white spot, not better at 7 days", "Same day"]])}
<p>These times are practical advice. The sources ask for prompt eye referral but give no hours.${r(1, 14)}</p>
<h3>Dose and steroid helper</h3>
<div class="calc" data-calc="hskcalc"></div>
<p>If you are not sure which form it is, refer.</p>
` },

{ id: "manage", title: "Management", html: `
${tbl(["Step", "Time", "What to do"], [
["1. Protect", "First minutes", "Check sight. If a hole is possible: hard shield, no pressure, nothing in the eye, nil by mouth, refer now. Do not pad a herpes ulcer"],
["2. Look", "First 15 minutes", "Feeling test, then fluorescein and blue light. Ask about lenses and steroid drops"],
["3. Stop harm", "Now", "Stop contact lenses. No numbing drops to take home. No steroid drop for a surface ulcer. If steroid drops have been used for weeks, phone the eye doctor before stopping"],
["4. Start antiviral", "Same visit", `Surface ulcer: 3% ointment or tablets${r(1, 12)}`],
["5. Cover bacteria if unsure", "Same visit", `White spot or lens wearer: this is a corneal ulcer until shown otherwise. The Bhutan guide uses an antibiotic drop every 1–2 hours and refers${r(28)}`],
["6. Ease pain", "Same visit", `A pupil-widening drop helps light pain when there is iritis${r(26)}. Dark glasses. Simple pain tablets`],
["7. Refer", "Within 24 hours", "Slit lamp to find deep disease"],
["8. Look again", "Day 2–3 and day 7", "The ulcer should be shrinking. Not healed by 7 days: wrong diagnosis, poor use, drop damage or resistance"],
["9. Prevent", "After healing", "Decide on a year of tablets"]])}
<h3>By form</h3>
${tbl(["Form", "Adult treatment", "Who"], [
["Dendritic ulcer", `One of: aciclovir 3% ointment 5 times a day until at least 3 days after healing${r(12)}; aciclovir 400 mg 3–5 times a day for 7–10 days; ganciclovir 0.15% gel 5 times a day until healed, then 3 times a day for 7 days${r(1, 11)}`, "Any doctor can start; eye doctor reviews"],
["Geographic ulcer", `Aciclovir 800 mg 5 times a day for 14–21 days${r(1)}`, "Eye doctor"],
["Stromal, surface whole", `Prednisolone 1% drops 6–8 times a day, tapered over more than 10 weeks, with aciclovir 400 mg twice a day for as long as the steroid goes on${r(1)}`, "Eye doctor only"],
["Stromal with ulcer", `Aciclovir 800 mg 3–5 times a day for 7–10 days with careful low-dose steroid (prednisolone 1% twice a day), then 400 mg twice a day while on steroid${r(1)}`, "Eye hospital"],
["Endothelial", `Prednisolone 1% drops 6–8 times a day with aciclovir 400 mg 3–5 times a day; after 7–10 days go down to 400 mg twice a day while on steroid${r(1)}`, "Eye doctor only"]])}
<p>Why steroid in deep disease: in 106 patients, steroid drops with antiviral drops cut lasting or worsening inflammation by 68%. Treatment failed in 26% with steroid and 73% without, during 10 weeks of treatment. Sight at 6 months was the same.${r(3)} Ten weeks may be too short: about half flared within 6 weeks of stopping the steroid.${r(1)}</p>
${F.chart("Painful red eye: could it be herpes?", [
F.s("Sight, lids, corneal feeling, then fluorescein"), F.a,
F.d("Thinning, leak, pus or white spot?"), F.a,
F.b([["Yes", F.e("Shield if a hole is possible. Same-day eye specialist")], ["No", F.d("Branching or map-like stain?")]]), F.a,
F.b([["Yes", F.s("Antiviral today. No steroid. Ask about lenses. Eye doctor within 24 hours")], ["No, but haze or iritis", F.s("No steroid at the clinic. Same-day or next-day slit lamp")]]), F.a,
F.d("Healed by 7 days?"), F.a,
F.b([["Yes", F.ok("Finish the course. Discuss prevention")], ["No", F.e("Think amoeba, fungus, drop damage, resistance")]])])}
<h3>Where to treat in Bhutan</h3>
${tbl(["Place", "What can be done"], [
["Primary health centre", "Check sight, test feeling, stain if strips are in stock, stop steroid drops for a surface ulcer after phone advice, shield, refer the same day. Aciclovir is not supplied at this level"],
["10-bedded or district hospital", "Aciclovir 400 mg tablets. Ointment if the hospital has an eye doctor. Start the same day, then send for a slit lamp"],
["Regional referral hospital and JDWNRH", "Slit lamp, steroid drops under cover, aciclovir into a vein. Ask JDWNRH about glue, patch and graft surgery"]])}
<p>If travel takes more than a day and the ulcer is clearly branching, start tablets before the journey and send a photo with the patient's consent.</p>
<h3>Surgery</h3>
<p>In 377 Indian patients who needed surgery, a ruptured ulcer was the commonest reason (35%). That unit used glue and a bandage lens for holes up to 2 mm, a tissue patch for 2–6 mm, and a graft above 6 mm.${r(21)} A planned graft for a scar should wait until the eye is quiet.${r(27)}</p>
` },

{ id: "drugs", title: "Medicines and doses", html: `
${tbl(["Medicine", "Adult", "Child", "Safety"], [
["Aciclovir 3% eye ointment", `1 cm ribbon inside the lower lid 5 times a day, about every 4 hours, until at least 3 days after healing${r(12)}`, `Same dose${r(12)}. From 3 months: 14 days or 3 days after healing, whichever is shorter${r(14)}`, "Stings, blurs, can roughen the surface. No contact lenses"],
[dr("aciclovir") + " tablets, surface or endothelial", `400 mg 3–5 times a day for 7–10 days. Most in a day: 2,000 mg${r(1)}`, "See the child table", "Drink enough. Lower dose in kidney disease"],
[dr("aciclovir") + " tablets, geographic", `800 mg 5 times a day for 14–21 days. Most in a day: 4,000 mg${r(1)}`, "Specialist only", "Check creatinine over 65"],
[dr("aciclovir") + " tablets, prevention", `400 mg twice a day (800 mg a day) for at least 1 year${r(1, 2)}`, "See the child table", "Creatinine before, then by risk"],
["Ganciclovir 0.15% gel", `1 drop 5 times a day until healed, then 3 times a day for 7 days${r(1, 11)}`, `From 2 years, same dose${r(11)}`, "Not in the Bhutan list. No lenses"],
["Trifluridine 1% drops", `1 drop every 2 hours awake, at most 9 a day, for 7 days or until healed; then 5 a day for 7 days. Never over 21 days${r(1)}`, `From 6 years${r(1)}`, "Damages the surface if used long. Not in the Bhutan list"],
["Valaciclovir tablets", `500 mg twice a day for 7–10 days; prevention 500 mg once a day${r(1)}`, "No dose found for the cornea", `As good as aciclovir for prevention in one small trial${r(24)}. Not in the Bhutan list`],
["Prednisolone acetate 1% drops", "By form, above. Eye doctor only", "Eye doctor only", "Always with an antiviral. Check eye pressure. District hospitals with an eye doctor"],
["Atropine 1%", `Up to 3 times a day for iritis pain${r(26)}`, "No child figure found; eye doctor decides", `Blurs near sight for days. Not if the angle is narrow. Bhutan lists a 1% eye ointment (district hospitals)${r(28)}`]])}
<h3>Child doses by mouth</h3>
<p>No study has set a dose for the cornea in children.${r(29)} The figures below are general herpes doses. An eye doctor may choose a higher dose and sets the length: none is proven. Review at 7 days. <b>Age 12–17: the adult doses above are only for 40 kg or more</b> (practical limit).</p>
${tbl(["Use", "Dose", "Highest single dose", "Highest in a day"], [
["Treatment, 3 months to 18 years (Perth)", `10 mg/kg 5 times a day${r(14)}`, "200 mg", "1,000 mg"],
["Treatment, by age (maker's label)", `From 2 years: 200 mg 5 times a day. Under 2 years: 100 mg 5 times a day${r(13)}`, "200 mg; 100 mg under 2 years", "1,000 mg; 500 mg under 2 years"],
["Prevention, 3 months to 18 years", `10 mg/kg every 12 hours, review at 6 months${r(14)}`, "400 mg", "800 mg"]])}
<p><b>Worked sum.</b> Child of 16 kg, treatment: 10 × 16 = 160 mg, 5 times a day = 800 mg a day. Both are under the limits. Bhutan lists the 400 mg tablet, so ask the pharmacist how to give a part dose. Weigh again at each visit: children have relapsed when they outgrew the dose.${r(17)}</p>
<h3>Aciclovir into a vein</h3>
${tbl(["Who", "Dose", "Limits", "How to give"], [
["Under 3 months", `20 mg/kg every 8 hours${r(14, 16)}`, `20 mg/kg a dose, 60 mg/kg a day${r(15)}`, "Over 1 hour. Never a fast push, into muscle or under the skin"],
["Older child or adult with severe melting disease", `Specialist decision${r(29)}. General child dose for herpes, 3 months to 18 years: 10 mg/kg every 8 hours${r(14)}. No adult dose for the cornea was found`, `750 mg a dose, 2,250 mg a day for children${r(14)}`, "As above"]])}
<p>Dilute to 5 mg/mL, and never stronger than 7 mg/mL in a small vein.${r(14, 15)} Keep the patient well hydrated: fast or dry infusion can block the kidneys. The fluid is very alkaline and burns if it leaks.${r(14)} <b>Worked sum.</b> Baby of 3.5 kg: 20 × 3.5 = 70 mg. At 5 mg/mL that is 14 mL, run at 14 mL an hour for 1 hour.</p>
<h3>Kidney disease, adults, tablets</h3>
${tbl(["Creatinine clearance (mL/min)", "400 mg dose (dendritic)", "800 mg dose (geographic)", "400 mg twice a day (prevention, or with steroid drops)"], [
["Over 25", `3–5 times a day${r(1)}`, `Up to 5 times a day${r(1)}`, "No change"],
["Over 10, up to 25", "Every 8 hours", "Every 8 hours", "No change"],
["10 or less", `Every 12 hours. The maker says 200 mg every 12 hours${r(13)}`, "Every 12 hours", `<b>200 mg every 12 hours</b>${r(1)}`]])}
<p>On dialysis: the guideline gives no aciclovir dose. Use ointment for a surface ulcer and ask the kidney doctor.</p>
` },

{ id: "populations", title: "Special populations", html: `
<h3>Newborn and baby under 3 months</h3>
<p>Eye disease can be the first sign of herpes in the brain or whole body. Admit, take spinal fluid and blood, and start aciclovir into a vein. Do not rely on ointment. In one report, a baby treated 14 days for an eye ulcer had no spinal tap. Brain infection appeared at 4 months of age.${r(16)} Length of treatment and the 6 months of tablets that follow are on the <a href="#/d/neonatal-herpes">neonatal herpes page</a>.</p>
<h3>Children</h3>
<p>In a series of 53 children, 30% of those with corneal herpes were first given another diagnosis. Of these eyes, 74% had stromal disease, 79% were left with a scar and 26% saw 20/40 or worse. Attacks came back in 80% of the children.${r(17)} Check glasses and <a href="#/d/squint-amblyopia">lazy eye</a> early.</p>
<h3>Pregnancy and breastfeeding</h3>
<p>Ointment is preferred for a surface ulcer.${r(1)} For deep disease do not withhold tablets. In a Danish study of 837,795 births, birth defects were 2.2% after an antiviral of this family in the first 3 months and 2.4% without.${r(18)} Aciclovir has the most data. An active eye attack does not mean genital herpes, but ask about it: see <a href="#/d/genital-herpes">genital herpes</a>.</p>
<h3>Contact lens wearers</h3>
<p>Stop lenses, keep the lens and case for culture, and refer the same day. One study found attacks twice as often in lens wearers with past herpes: 0.4 against 0.2 a year.${r(23)} The larger trial group saw no link.${r(6)} After herpes, glasses are safer; if lenses are needed, an eye doctor should agree.</p>
<h3>Weak immunity</h3>
<p>Ask about eczema and other allergic disease when both eyes are affected or the attack is severe.${r(1)} Offer HIV testing. Resistance to aciclovir is found in up to 6.4% even with normal immunity.${r(1)}</p>
<h3>Kidney disease and old age</h3>
<p>Ointment is the safer choice. If tablets are needed, cut the dose. New confusion or shaking on aciclovir means stop and check creatinine.</p>
<h3>Corneal graft or eye surgery</h3>
<p>Without prevention, herpes came back in 27–50% of grafts within 2 years; with a year of aciclovir tablets, 0–5%.${r(1)} Pooled trials agree, but are small: fewer attacks (risk 0.29 of control) and fewer failed grafts (0.40).${r(9)} Cover laser and cataract surgery too. Avoid prostaglandin glaucoma drops in people with past herpes if there is another choice.${r(1)}</p>
` },

{ id: "scenarios", title: "Scenarios and a worked case", html: `
${tbl(["Scene", "What to do"], [
["Red eye from a shop, given steroid–antibiotic drops, now worse", "Stain. If branching or map-like: antiviral now, phone the eye doctor about the steroid, same-day referral"],
["Lens wearer, branching ulcer, severe pain", "Think Acanthamoeba. Scrape before treatment. Same day"],
["Ulcer healed, sight now hazy, surface whole", "Possible stromal disease. Slit lamp. Steroid only by the eye doctor"],
["Third attack in 2 years", "Year of prevention. Check the other eye and glasses"],
["Baby of 20 days with one red eye and lid blister", "Admit, spinal tap, aciclovir into a vein. Do not send home with ointment"]])}
<h3>Worked case: a farmer with a watering eye</h3>
<p>A 38-year-old farmer has had a watery, gritty right eye for 5 days. She used drops from a shop for 3 days; the label reads "dexamethasone and neomycin". She has had "the same eye" twice before. She does not wear lenses. Sight is 6/18 on the right and 6/6 on the left.</p>
<p><b>Question 1.</b> What do you test before numbing the eye? <b>Answer.</b> Corneal feeling. It is clearly less on the right.</p>
<p><b>Question 2.</b> Fluorescein shows a wide stained area with scalloped edges and two thin branches. What is it? <b>Answer.</b> A geographic herpes ulcer, made worse by the steroid.</p>
<p><b>Question 3.</b> What do you give? <b>Answer.</b> Her creatinine is normal. Aciclovir 800 mg 5 times a day, for 14–21 days.${r(1)} The steroid had been used only 3 days; after a phone call to the eye doctor it was stopped. She saw a slit lamp the next day.</p>
<p><b>Question 4.</b> It heals at day 16. What next? <b>Answer.</b> This was her third attack, with a faint scar near the centre. She starts aciclovir 400 mg twice a day for a year, and is told never to use shop eye drops again.</p>
` },

{ id: "complications", title: "Complications and prognosis", html: `
${tbl(["Problem", "How to spot it", "What to do"], [
["Scar and blurred sight", "Haze on torch light, irregular glasses test", "Glasses or hard lens by a specialist; graft when quiet"],
["Melting or hole", "Sudden watering, less pain, flat chamber", "Shield, same-day surgeon"],
["Numb cornea, defect that stays open", "Smooth oval ulcer for over 2 weeks", "Stop toxic drops, lubricate, eye doctor"],
["Iritis and high pressure", "Ache, haloes, mid-size pupil", `Pressure check. ${dr("timolol")} or ${dr("acetazolamide")} by the eye doctor`],
["Bacteria on top", "New white spot or pus", "Scrape, antibiotic drops"],
["Steroid harm", "Ulcer grows, pressure rises, cataract", "Eye doctor review"],
["Lazy eye in a child", "Poor sight after healing", "Glasses, patching"]])}
<p>Most surface ulcers heal well. Loss of sight comes mainly from repeated deep disease. In the prevention trial, people with past stromal disease had stromal attacks in 14% with aciclovir and 28% without over 12 months.${r(2)}</p>
` },

{ id: "followup", title: "Follow-up and counselling", html: `
${tbl(["When", "What to check"], [
["Day 2–3", "Ulcer smaller? Using the medicine 5 times a day?"],
["Day 7", "Healed? If not, think again"],
["While on steroid drops", "Sight, pressure, surface and thinning, by the eye doctor"],
["3 months and yearly on prevention", "Attacks, creatinine if at risk, still needed?"],
["Children", "Glasses and lazy eye; new weight, new dose"]])}
<h3>Who should have prevention</h3>
<ul>
<li>Repeated attacks, above all of stromal disease.</li>
<li>Scar or vessels near the centre of sight.</li>
<li>More than one attack with an ulcer.</li>
<li>After a graft, or before any eye surgery or laser.</li>
<li>Weak immunity.${r(1)}</li></ul>
<h3>What to tell the patient</h3>
<ul>
<li>The virus stays for life. New attacks are common and not your fault.</li>
<li>Come the same day if the eye is red, painful, or hates light.</li>
<li>Never use steroid or mixed drops left over or from a shop.</li>
<li>Do not touch the eye after touching a cold sore. Wash hands. Do not share towels.</li>
<li>Do not kiss newborn babies while you have a cold sore.</li>
<li>Do not stop prevention tablets without a visit: protection ends when they stop.${r(2)}</li></ul>
` },

{ id: "images", title: "Images", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Clinical flowcharts", html: `
${F.chart("Steroid drop: yes or no?", [
F.d("Does the surface stain?"), F.a,
F.b([["Branching or map-like", F.e("No steroid. Antiviral alone")], ["Stromal ulcer", F.s("Eye hospital only: antiviral first, small steroid dose with care")], ["Surface whole, haze or swelling", F.d("Slit lamp and eye doctor present?")]]), F.a,
F.b([["Yes", F.ok("Steroid drop with antiviral cover. Slow taper. Pressure checks")], ["No", F.e("Do not start. Refer")]])])}
${F.chart("Baby under 3 months with a red eye and blisters or a corneal ulcer", [
F.e("Admit. This may be whole-body herpes"), F.a,
F.s("Swabs, blood PCR, liver tests, spinal fluid, eye exam"), F.a,
F.s("Aciclovir 20 mg/kg into a vein over 1 hour, every 8 hours"), F.a,
F.s("Transfer to a hospital with newborn and eye care"), F.a,
F.s("Length of treatment and tablets after it: neonatal herpes page")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why it harms", "Do this"], [
["Steroid or mixed drops for any red eye", "Turns a small ulcer into a large one", "Stain first"],
["Numbing drop before the feeling test", "You lose the best clue", "Cotton wisp first"],
["Calling it herpes in a lens wearer without a scrape", "Acanthamoeba is missed", "Same-day eye doctor"],
["Stopping the antiviral while steroid drops go on", "Virus returns under the steroid", "Keep cover to the end"],
["Going on with drops for many weeks", "The drops damage the surface", "Review at 7 days"],
["Full tablets in kidney failure", "Confusion, kidney harm", "Cut the dose"],
["Ointment alone for a baby", "Brain disease is missed", "Admit"],
["Using a shingles trial", "Different virus", "Check which herpes it is"]])}
<p>Same eye, third time: think herpes first.</p>
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What does a dendritic ulcer look like with fluorescein?", "Thin green branches with swollen ends.")}
${qa("Student", "Which form is mostly live virus, and which mostly immune reaction?", "Surface disease is live virus. Stromal disease with a whole surface is mostly immune reaction.")}
${qa("Intern/MO", "Give an adult treatment for a dendritic ulcer that a Bhutan district hospital can supply.", `Aciclovir 400 mg by mouth 3–5 times a day for 7–10 days, after asking about kidney disease.${r(1, 28)}`)}
${qa("Intern/MO", "A child weighs 25 kg. What is the general herpes treatment dose at 10 mg/kg?", `10 × 25 = 250 mg, but the highest single dose is 200 mg. So 200 mg 5 times a day.${r(14)}`)}
${qa("Intern/MO", "The ulcer has not healed at 7 days. Name four reasons.", "Not using the medicine, drop damage, wrong diagnosis (amoeba, fungus, shingles), resistant virus.")}
${qa("Specialist", "What did the HEDS prevention trial show?", `703 people took 400 mg twice a day or placebo for 12 months. Any eye attack: 19% against 32%. No lasting benefit after stopping.${r(2)}`)}
${qa("Specialist", "Did 3 weeks of tablets after a surface ulcer prevent stromal disease?", `No: 11% with aciclovir, 10% with placebo.${r(5)}`)}
${qa("Specialist", "A grafted eye with past herpes: how long is prevention continued?", `At least a year, and for as long as steroid drops are used.${r(1)}`)}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">White ML, Chodosh J. Herpes simplex virus keratitis: a treatment guideline. Ocular Microbiology and Immunology Group, accepted by the American Academy of Ophthalmology, 2014. <a href="https://aao.org/education/clinical-statement/herpes-simplex-virus-keratitis-treatment-guideline" target="_blank" rel="noopener">page</a></li>
<li id="ref-2">Herpetic Eye Disease Study Group. Acyclovir for the prevention of recurrent herpes simplex virus eye disease. N Engl J Med 1998;339:300–6. <a href="https://doi.org/10.1056/nejm199807303390503" target="_blank" rel="noopener">doi</a></li>
<li id="ref-3">Wilhelmus KR, et al. Herpetic Eye Disease Study: topical corticosteroids for herpes simplex stromal keratitis. Ophthalmology 1994;101:1883–95. <a href="https://doi.org/10.1016/s0161-6420(94)31087-6" target="_blank" rel="noopener">doi</a></li>
<li id="ref-4">Barron BA, et al. Herpetic Eye Disease Study: oral acyclovir for herpes simplex stromal keratitis. Ophthalmology 1994;101:1871–82. <a href="https://doi.org/10.1016/s0161-6420(13)31155-5" target="_blank" rel="noopener">doi</a></li>
<li id="ref-5">Herpetic Eye Disease Study Group. The Epithelial Keratitis Trial. Arch Ophthalmol 1997;115:703–12. <a href="https://doi.org/10.1001/archopht.1997.01100150705001" target="_blank" rel="noopener">doi</a></li>
<li id="ref-6">Herpetic Eye Disease Study Group. Psychological stress and other potential triggers for recurrences. Arch Ophthalmol 2000;118:1617–25. <a href="https://doi.org/10.1001/archopht.118.12.1617" target="_blank" rel="noopener">doi</a></li>
<li id="ref-7">Herpetic Eye Disease Study Group. Predictors of recurrent herpes simplex virus keratitis. Cornea 2001;20:123–8. <a href="https://doi.org/10.1097/00003226-200103000-00001" target="_blank" rel="noopener">doi</a></li>
<li id="ref-8">Wilhelmus KR. Antiviral treatment and other therapeutic interventions for herpes simplex virus epithelial keratitis. Cochrane Database Syst Rev 2015;CD002898. <a href="https://doi.org/10.1002/14651858.cd002898.pub5" target="_blank" rel="noopener">doi</a></li>
<li id="ref-9">Bhatt UK, et al. Oral antivirals for preventing recurrent herpes simplex keratitis in people with corneal grafts. Cochrane Database Syst Rev 2016;CD007824. <a href="https://doi.org/10.1002/14651858.cd007824.pub2" target="_blank" rel="noopener">doi</a></li>
<li id="ref-10">Colin J, et al. Ganciclovir ophthalmic gel in the treatment of herpes simplex keratitis. Cornea 1997;16:393–9. <a href="https://doi.org/10.1097/00003226-199707000-00004" target="_blank" rel="noopener">doi</a></li>
<li id="ref-11">Ganciclovir 0.15% eye gel (Zirgan), United States label. DailyMed, 2026. <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ea25e7ac-7a93-4ec8-975b-2cec197e1c27" target="_blank" rel="noopener">label</a></li>
<li id="ref-12">Aciclovir 3% eye ointment, product information. <a href="https://assets.hpra.ie/products/Human/32861/LicenseSPC_PPA1328-067-001_12042007021632.pdf" target="_blank" rel="noopener">Ireland</a>, <a href="https://www.medicines.org.uk/emc/product/12988/smpc" target="_blank" rel="noopener">United Kingdom</a></li>
<li id="ref-13">Zovirax suspension, United Kingdom product information. <a href="https://www.medicines.org.uk/emc/product/5471/smpc" target="_blank" rel="noopener">page</a></li>
<li id="ref-14">Perth Children's Hospital. Aciclovir monograph. <a href="https://pch.health.wa.gov.au/~/media/Files/Hospitals/PCH/General%20documents/Health%20professionals/ChAMP%20Monographs/Aciclovir.pdf" target="_blank" rel="noopener">pdf</a></li>
<li id="ref-15">Acyclovir sodium injection, United States label. DailyMed. <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=23a7cf9e-f21b-06c2-e063-6394a90aa623" target="_blank" rel="noopener">label</a></li>
<li id="ref-16">Sasan MS, et al. Neonatal herpes simplex virus keratitis: bitter lessons from a case report. Clin Case Rep 2026;14:e72894. <a href="https://doi.org/10.1002/ccr3.72894" target="_blank" rel="noopener">doi</a></li>
<li id="ref-17">Liu S, Pavan-Langston D, Colby KA. Pediatric herpes simplex of the anterior segment. Ophthalmology 2012;119:2003–8. <a href="https://doi.org/10.1016/j.ophtha.2012.05.008" target="_blank" rel="noopener">doi</a></li>
<li id="ref-18">Pasternak B, Hviid A. Acyclovir, valacyclovir and famciclovir in the first trimester and the risk of birth defects. JAMA 2010;304:859–66. <a href="https://doi.org/10.1001/jama.2010.1206" target="_blank" rel="noopener">doi</a></li>
<li id="ref-19">McCormick I, et al. Incidence of herpes simplex virus keratitis and other ocular disease. Ophthalmic Epidemiol 2022;29:353–62. <a href="https://doi.org/10.1080/09286586.2021.1962919" target="_blank" rel="noopener">doi</a></li>
<li id="ref-20">Azher TN, et al. Herpes simplex keratitis: challenges in diagnosis and clinical management. Clin Ophthalmol 2017;11:185–91. <a href="https://doi.org/10.2147/opth.s80475" target="_blank" rel="noopener">doi</a></li>
<li id="ref-21">Garg A, et al. Surgical interventions in herpes simplex virus keratitis: outcomes in a large cohort. Indian J Ophthalmol 2026;74:S245–52. <a href="https://doi.org/10.4103/IJO.IJO_1819_25" target="_blank" rel="noopener">doi</a></li>
<li id="ref-22">Hamrah P, et al. Corneal sensation and subbasal nerve alterations in herpes simplex keratitis. Ophthalmology 2010;117:1930–6. <a href="https://doi.org/10.1016/j.ophtha.2010.07.010" target="_blank" rel="noopener">doi</a></li>
<li id="ref-23">Mucci JJ, et al. Recurrence rates of herpes simplex virus keratitis in contact lens and non-contact lens wearers. Eye Contact Lens 2009;35:185–7. <a href="https://doi.org/10.1097/icl.0b013e3181a9d788" target="_blank" rel="noopener">doi</a></li>
<li id="ref-24">Miserocchi E, et al. Valacyclovir vs acyclovir for the prevention of recurrent herpes simplex virus eye disease. Am J Ophthalmol 2007;144:547–51. <a href="https://doi.org/10.1016/j.ajo.2007.06.001" target="_blank" rel="noopener">doi</a></li>
<li id="ref-25">Cohen EJ, et al. Low-dose valacyclovir in herpes zoster ophthalmicus: the Zoster Eye Disease randomized clinical trial. JAMA Ophthalmol 2025;143:269–76. <a href="https://doi.org/10.1001/jamaophthalmol.2024.6114" target="_blank" rel="noopener">doi</a></li>
<li id="ref-26">Herpes simplex keratitis. Merck Manual Professional. <a href="https://www.merckmanuals.com/professional/eye-disorders/corneal-disorders/herpes-simplex-keratitis" target="_blank" rel="noopener">page</a></li>
<li id="ref-27">Herpes simplex virus keratitis. EyeWiki, American Academy of Ophthalmology. <a href="https://eyewiki.org/Herpes_Simplex_Virus_Keratitis" target="_blank" rel="noopener">page</a></li>
<li id="ref-28">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
<li id="ref-29">HSV keratitis in children. EuroTimes, European Society of Cataract and Refractive Surgeons, 2017. <a href="https://escrs.org/eurotimes/hsv-keratitis-children" target="_blank" rel="noopener">page</a></li>
<li id="ref-30">Sanchez S, et al. Acanthamoeba more commonly causes epithelial keratitis than herpes simplex in South-East England contact lens users. Infection 2022;50:1619–22. <a href="https://doi.org/10.1007/s15010-022-01857-0" target="_blank" rel="noopener">doi</a></li>
<li id="ref-31">Labib BA, Chigbu DI. Clinical management of herpes simplex virus keratitis. Diagnostics 2022;12:2368. <a href="https://doi.org/10.3390/diagnostics12102368" target="_blank" rel="noopener">doi</a></li>
</ol>` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [
["References 1, 12–16, 28", "<span class='pass'>Main parts read</span>", "Guideline, product information, hospital monograph, labels, case report, Bhutan documents"],
["References 19–21, 26, 27, 29, 31", "<span class='pass'>Main parts read</span>", "Open papers and reference pages"],
["References 2–11, 17, 18, 22–25", "<span class='flag'>Summary or label only</span>", "Abstracts of trials; label for reference 11"],
["Reference 30", "<span class='flag'>Title only</span>", "The full article was not open"],
["Adult aciclovir doses for the cornea", "<span class='flag'>One guideline</span>", "400 mg and 800 mg doses rest on reference 1 (2014; no newer one found). A University of Arizona sheet repeats them"],
["Child oral doses", "<span class='flag'>Not tested for the cornea</span>", "General herpes doses from two sources. They differ for small children"],
["Newborn dose 20 mg/kg every 8 hours", "<span class='pass'>Checked</span>", "Hospital monograph, case report and our neonatal herpes page. The United States label gives 10 mg/kg and 20 mg/kg as the ceiling"],
["Referral times, review days, steroid phone advice, 40 kg limit, first aid, follow-up plan, complications table", "<span class='flag'>Practical advice</span>", "Usual care, no source read"],
["Bhutan PCR and graft service, case numbers", "<span class='flag'>Not confirmed</span>", "Ask locally"],
["Calculator", "<span class='pass'>Tested</span>", "Empty, usual and impossible entries"]], "qc")}
` }
]
});
