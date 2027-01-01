/* Scrotal and testicular injury — adults and children */
registerPage({
id: "scrotal-trauma",
title: "Scrotal and Testicular Injury",
subtitle: "Find the torn testis and the twisted testis early: examine, scan fast, and explore when in doubt",
age: "Adults and children", specs: ["surg", "uro", "emerg", "paeds"],
keywords: ["scrotal trauma", "testicular trauma", "testicular rupture", "testicular fracture", "haematocele", "hematocele", "kick to testicle", "straddle injury", "scrotal laceration", "degloving scrotum", "scrotal avulsion", "testicular dislocation", "traumatic torsion", "dog bite genitals", "swollen scrotum after injury", "ruptured testis"],
related: ["testicular-torsion","acute-scrotum-child","genitourinary-trauma","scrotal-swelling-approach","epididymo-orchitis","testicular-cancer","necfasc-fournier","animal-bite-wounds","child-abuse","male-infertility"],
updated: "1 Jan 2027", review: "Jan 2028", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Most scrotal injuries are bruises. The job is to find the few that will cost a testis: a torn testis, a large blood collection, a penetrating wound and a twisted testis hidden behind a story of minor injury. Ultrasound helps, but it can miss a tear. If doubt remains, a surgeon should look.</p>
<div class="glance">
<div><h4>Explore</h4><p>Rupture, an unclear scan, a penetrating wound, a large haematocele, or any suspicion of torsion.${r(1)}</p></div>
<div><h4>Large haematocele</h4><p>More than 3 times the size of the other testis: operate, even if the testis looks whole.${r(1)}</p></div>
<div><h4>Early surgery</h4><p>Saves the testis in over 90%. Delayed surgery ends in removal in 45–55%.${r(1)}</p></div>
<div><h4>Torsion trap</h4><p>A small knock can come before torsion. Pain that is too strong, or lasts, is torsion until disproved.${r(7, 8)}</p></div>
<div><h4>Ultrasound</h4><p>Uneven texture and a broken outline mean rupture. A normal report does not cancel a worrying examination.${r(1, 4, 5)}</p></div>
<div><h4>Blood at the urethral opening</h4><p>Do not pass a urethral catheter. Image the urethra first.</p></div>
<div><h4>Open wound</h4><p>Wash, cover, tetanus cover, antibiotic before surgery. Bites also need rabies care.</p></div>
<div><h4>Child</h4><p>Ask how it happened, and check that the story fits. Genital injury may be abuse.${r(10)}</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Standard Treatment Guidelines 2024 have no section on scrotal injury, and no Bhutanese figures were found.${r(24)} A primary health centre can give pain relief, wound care and tetanus vaccine and must send the patient quickly. Exploration needs a surgeon and anaesthesia. Ultrasound with Doppler may not be available at night; do not wait for it if torsion or rupture is likely. Local practice may differ.</p>`)}
` },

{ id: "overview", title: "What it is, who gets it, and why it matters", html: `
<p>Scrotal injury means damage to the skin, the coverings, the testis, the epididymis or the cord. It can be blunt, penetrating, a skin-stripping (degloving) injury, a burn or a bite.</p>
${tbl(["Question", "Figure", "Source"], [
["Share of all injuries", "Less than 1% of injured patients have testicular injury", "Trauma registers" + r(11)],
["Blunt or penetrating?", "About 80% of genital injuries are blunt. One United States national bank had about half penetrating, mostly from guns" , r(1, 11)],
["Age", "Most often 15–40 years", r(1)],
["Both sides hurt?", "About 1% in blunt injury; 30% in penetrating scrotal injury", r(1)],
["How often is the testis torn?", "In about half of direct blunt scrotal injuries that reach these series", r(1)],
["Typical causes", "Sport, kick or fight, motorbike, bicycle, fall astride, machinery, animal attack", r(1, 11, 12)]])}
<p>In a two-year review from a hospital in western Nepal, road crashes and falls from height were common causes. Single cases followed a fall from a tree, a tractor injury and family violence.${r(12)} Similar injuries can be expected in Bhutan, though local numbers were not found.</p>
<h3>Words used on this page</h3>
${tbl(["Word", "Meaning"], [
["Testicular rupture (also called fracture)", "The tough white coat of the testis, the tunica albuginea, is torn and the soft tissue can push out"],
["Contusion or haematoma of the testis", "Bruise or blood inside a testis with its coat intact"],
["Haematocele", "Blood in the sac around the testis"],
["Dislocation", "The testis is pushed out of the scrotum, often to the groin"],
["Degloving", "Skin is torn off and the deeper parts are exposed"]])}
` },

{ id: "patho", title: "Pathophysiology and natural history", html: `
<p>The testis is well protected. It moves freely, lies in a thin film of fluid and has a strong coat. Injury happens when it is caught and crushed against the pubic bone or the thigh. About 50 kg of force is needed to tear the coat.${r(1)}</p>
${F.chart("How a blow can cost a testis", [
F.s("Direct blow traps the testis against bone"), F.a,
F.b([["Coat tears", F.e("Tubules push out, bleed and die")], ["Coat holds", F.s("Blood collects inside or around the testis")], ["Cord twists", F.e("Blood flow stops")]]), F.a,
F.s("Swelling in a closed space raises pressure"), F.a,
F.d("Treated early?"), F.a,
F.b([["Yes", F.ok("Testis usually saved")], ["No", F.e("Ischaemia, infection, shrinkage or removal")]])])}
<h3>Why a whole testis can still die</h3>
<p>A large blood collection presses on the testis. So a big haematocele is treated by surgery even when the coat is intact.${r(1)} A 15-year-old who hid a football injury from his parents came after two weeks. There was no rupture, only blood inside the testis, yet the whole testis was dead.${r(21)}</p>
<h3>Why minor injury can lead to torsion</h3>
<p>A knock makes the cremaster muscle pull hard. In a boy whose testis hangs loosely, this can twist the cord.${r(9)} Between 4% and 8% of torsion cases have a history of injury.${r(8, 9)}</p>
` },

{ id: "conflicts", title: "Where guidelines disagree", html: `
${tbl(["Question", "Different views", "What this page does, and why"], [
["Scan everyone, or operate on clinical signs?", "European and American urology guidelines support ultrasound in blunt injury. Studies of its accuracy disagree" + r(1, 2), "Scan if it is quick. Do not delay surgery for a clear rupture, open wound or likely torsion"],
["How good is ultrasound for rupture?", "Sensitivity 100% and specificity 65% in 33 operated patients; 100% and 93.5% in another series; only 28% and 78% in a third" + r(1, 4, 5), "Treat a positive scan as real. Treat an unclear scan as positive. Do not trust a normal scan against strong signs"],
["Children: operate or observe?", "A review of 253 children found no agreement. Shrinkage was least common after early surgery" + r(3), "Early exploration when rupture is seen or cannot be excluded; observe only small, clear injuries"],
["Small haematocele", "European guideline: observe if smaller than 3 times the other testis. An Italian team would operate on every haematocele that can be felt" + r(1, 26), "Observe if small, the testis is clearly whole with good flow, and review is certain"],
["Bites", "Merck Manual: give preventive antibiotics and do not close. WHO book: treat infected wounds; prevention only for high-risk patients or places" + r(14, 17), "Genital bites that break the skin are discussed with the surgeon; the area has a high price if it is infected"]])}
<p>This page agrees with <a href="#/d/genitourinary-trauma">genitourinary trauma</a> and <a href="#/d/testicular-torsion">testicular torsion</a> in this app: explore when in doubt.</p>
` },

{ id: "presentation", title: "Clinical presentation", html: `
<p>First treat the whole patient: airway, breathing, circulation, pelvis, abdomen and spine. Scrotal swelling may come from a pelvic fracture or a torn urethra. See <a href="#/d/trauma-adult">trauma</a>.</p>
<h3>Ask</h3>
<ul><li>Exact time and mechanism. How hard was the blow?</li>
<li>Was there pain before the injury? Did the pain settle and then return?</li>
<li>Vomiting or fainting? Blood in urine? Able to pass urine?</li>
<li>One testis only, earlier undescended testis, hernia or surgery?</li>
<li>Blood thinners or a bleeding disorder? Tetanus vaccine dates?</li>
<li>Speak to older boys alone. They may hide the injury.</li></ul>
${tbl(["Sign", "Think of"], [
["Strong pain at once, vomiting, tender swollen blue scrotum, testis cannot be felt", "Rupture" + r(1)],
["Firm tender mass that does not let light through", "Haematocele" + r(14)],
["Testis high or lying sideways, pain greater than the injury", "Torsion" + r(9)],
["Empty half of the scrotum, lump in the groin", "Dislocated testis, often after a motorbike crash" + r(1, 23)],
["Small wound in the skin", "Deep injury. A wound may be tiny: a nail was found inside the scrotum with intact skin" + r(22)],
["Blood at the urethral opening, cannot pass urine, butterfly bruise of the perineum", "Urethral injury"],
["Skin missing, testes showing", "Degloving; the testes may still be healthy"],
["Crackling, grey skin, foul smell, severe illness", "<a href=\"#/d/necfasc-fournier\">Necrotising infection</a>"]])}
<h3>Examine</h3>
<ol><li>Give pain relief first. It does not hide the signs that matter.</li>
<li>Look at the skin, penis, urethral opening, perineum and groin.</li>
<li>Feel the good side first, then the injured side: size, outline, position and cord.</li>
<li>Test the cremaster reflex, but do not use it alone to rule out torsion.</li>
<li>Write what you find, with a drawing, and the time.</li></ol>
${box("amber", "When swelling blocks the examination", `<p>If you cannot feel a smooth whole testis, you have not excluded rupture. Arrange a scan at once, or exploration.</p>`)}
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue", "Next step"], [
["Simple bruise of the skin", "Testis feels normal and is not very tender", "Rest, support, review"],
["Testicular rupture", "Testis not felt or outline lost", "Explore"],
["Haematocele with whole testis", "Firm swelling, no light through it", "Scan; explore if large or unclear"],
["<a href=\"#/d/testicular-torsion\">Torsion</a>", "High testis, severe pain, vomiting, pain returns after a pain-free time", "Urgent surgery; do not wait for a scan if likely"],
["Torsion of a testicular appendage", "Boy before puberty, small tender spot at the top", "See <a href=\"#/d/acute-scrotum-child\">acute scrotum in children</a>"],
["<a href=\"#/d/epididymo-orchitis\">Epididymo-orchitis</a>", "Slow start, urinary symptoms, fever", "Urine test; if it follows injury, scan before giving this label"],
["<a href=\"#/d/testicular-cancer\">Testicular tumour</a>", "Painless lump noticed after a minor knock, or bleeding after a very small injury", "Scan; do not open through the scrotum if a tumour is suspected"],
["<a href=\"#/d/inguinal-hernia-adult\">Inguinal hernia</a>", "Swelling reaches the groin, cough impulse", "Examine the groin; surgeon if stuck"],
["<a href=\"#/d/hydrocele-varicocele\">Hydrocele</a>", "Soft, light passes through", "Scan if it appeared after injury"],
["Blood from above", "Pelvic fracture or abdominal injury", "Trauma assessment"]])}
<p>In a scoping review, one seminoma was found by chance during surgery for injury in a young patient.${r(3)} A swelling that does not shrink after a bruise should be scanned again.</p>
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When", "What it tells you"], [
["Urine test", "Every genital injury" + r(1), "Visible blood needs a study of the urethra in a male" + r(1)],
["Ultrasound with colour Doppler", "Blunt injury when surgery is not already decided", "Outline and texture of the testis, size of the blood collection, blood flow"],
["X-ray or ultrasound for foreign body", "Nail, glass, pellet", "A negative bedside scan does not exclude it" + r(22)],
["Retrograde urethrogram", "Blood at the opening, cannot pass urine, or visible blood in urine", "Urethral tear"],
["Blood count, group, clotting", "Large swelling, open wound, surgery, blood thinner", "Bleeding and readiness for theatre"],
["CT or MRI", "Other injuries, or unclear scan with no urgent need to operate", "May help, but has not clearly improved detection of rupture" + r(1)],
["Tumour markers", "A mass that does not fit the injury", "See testicular cancer"]])}
<h3>Ultrasound signs</h3>
${tbl(["Sign", "Meaning", "Strength"], [
["Broken or lost outline with uneven texture", "Rupture", "The best pair of signs" + r(4, 5)],
["A visible break in the white coat", "Rupture", "Seen in only 8 of 16 proven ruptures, so its absence proves little" + r(5)],
["Mixed fluid around the testis", "Haematocele", "Sensitivity 87%, specificity 89%" + r(5)],
["Dark or mixed area inside the testis", "Blood inside", "Sensitivity 71%, specificity 77%" + r(5)],
["No flow", "Torsion, torn cord or severe pressure", "Surgery now"],
["Injury to the epididymis", "Often missed", "3 of 7 were misread in one series" + r(5)]])}
${box("red", "Do not let the scan cost the testis", `<p>In a remote hospital, calling for transport should start before the scan. If torsion is likely, go straight to surgery.</p>`)}
` },

{ id: "staging", title: "Severity and when to refer", html: `
<p>A Turkish team used three practical grades in 41 patients and followed them for one year.${r(6)} The grades are simple, but other centres have not yet tested them widely.</p>
${tbl(["Grade", "Findings", "Usual action"], [
["1", "Bruise or small haematocele; coat intact", "Observe"],
["2", "Haematocele more than 3 times the other side, or a torn coat that can be repaired", "Operate and repair"],
["3", "Torn coat that cannot be repaired", "Remove the testis"]])}
<div class="calc" data-calc="scrtraumacalc"></div>
${tbl(["Place", "Can do", "Send"], [
["Primary health centre", "Pain relief, cold pack over cloth, scrotal support, clean dressing, tetanus vaccine, urine test", "Same hour: severe pain, swelling, testis not felt, open wound, high testis, blood at urethra, any doubt"],
["10-bedded or district hospital", "The same, plus blood tests, ultrasound if someone is trained, IV antibiotic, skin closure of a shallow wound", "Call a surgeon at once if exploration may be needed"],
["Regional or national referral hospital", "Exploration, repair, orchidectomy, urethral imaging, skin cover", "Plastic or urology care for major skin loss"]])}
<p>In a rural region of the United States, over half of explored patients lost the testis, against about a quarter in the national bank. Among those transferred who had surgery, half lost it.${r(11)} Long transfer may be one reason, though the numbers were small.</p>
<p>Before transfer: nothing by mouth, pain relief, dressing, time of injury written down, and a phone call to the receiving surgeon.</p>
` },

{ id: "manage", title: "Management", html: `
${tbl(["Time", "Step", "Detail"], [
["0–15 minutes", "Whole-body check", "Stop outside bleeding with pressure. Treat life-threatening injury first"],
["Within 30 minutes", "Pain relief and first examination", "Ask about torsion and check the urethral opening"],
["Within 1 hour", "Decide: theatre, scan or observe", "Likely torsion, open wound or clear rupture goes to theatre"],
["As soon as possible", "Explore when needed", "Aim for the same day. In series, results were worse when surgery was delayed beyond 72 hours" + r(3, 6)],
["Next day", "Review everyone sent home", "Examine again; scan if swelling or pain is greater"]])}
<h3>Blunt injury with a clearly normal testis</h3>
<ul><li>Rest, scrotal support, cold pack wrapped in cloth for short periods, paracetamol.</li>
<li>Review within 24–48 hours. This time is a practical suggestion.</li>
<li>Return at once for worse pain, vomiting, fever, growing swelling or trouble passing urine.</li></ul>
<h3>Haematocele</h3>
<ul><li><b>Small</b> (less than 3 times the other testis), testis whole, flow good: observe.${r(1)}</li>
<li><b>Large</b> (more than 3 times), growing, very painful, or testis not clearly seen: explore and wash out the clot.${r(1)}</li>
<li>Do not put a needle in an acute haematocele to avoid surgery. It can miss a torn testis, clot blocks the needle, and it may bring infection.</li></ul>
<h3>Rupture: what the surgeon does</h3>
<ol><li>Opens the scrotum and removes clot.</li>
<li>Cuts away only tissue that is clearly dead.</li>
<li>Closes the coat with absorbable stitches.${r(1)}</li>
<li>If the coat cannot be closed, uses a flap of nearby tunica vaginalis.${r(1)}</li>
<li>Removes the testis only if it cannot be saved or the patient is unstable.</li></ol>
<p>In one series of 30 ruptures, 83% were saved. Four of the five testes that were removed belonged to patients who came after 48 hours.${r(4)}</p>
<h3>Torsion after injury</h3>
<p>Treat it as torsion: untwist and fix both sides, as on the <a href="#/d/testicular-torsion">torsion page</a>. In 15 boys with torsion after minor injury, 6 were first called inflammation or bruise. The mean delay was 138 hours and only 33% of testes were saved.${r(7)}</p>
<h3>Dislocated testis</h3>
<p>A surgeon may replace it by hand, with fixation later. If this fails, fixation is done at once.${r(1)}</p>
<h3>Penetrating injury</h3>
<p>The European guideline advises exploration with removal of dead tissue.${r(1)} Check the other testis, the cord, the urethra, the rectum and the thigh vessels. For bullets, see <a href="#/d/gunshot-wounds">gunshot wounds</a>.</p>
<h3>Skin loss and degloving</h3>
<ul><li>Cover exposed testes with gauze kept wet with clean saline. Do not let them dry.</li>
<li>Wash well. Scrotal skin stretches, so most wounds can be closed even when much skin is torn.${r(1)}</li>
<li>Keep skin that is still attached, even by a small bridge.</li>
<li>Large loss needs staged repair with grafts or flaps in a referral centre.${r(1)}</li></ul>
<h3>Bites</h3>
<p>Wash for about 15 minutes with soap and water.${r(17)} Assess rabies and tetanus at once; see <a href="#/d/animal-bite-wounds">animal bites</a> and <a href="#/d/rabies-adult">rabies</a>. Merck advises plenty of washing, removal of dead tissue, preventive antibiotic and no first-day closure of genital bites.${r(14)} For a human bite, also consider hepatitis B and HIV protection.${r(1)}</p>
<h3>Urethra</h3>
<p>With blood at the opening, do not push a urethral catheter. Arrange a urethrogram or a suprapubic catheter; see <a href="#/d/genitourinary-trauma">genitourinary trauma</a>.</p>
` },

{ id: "drugs", title: "Medicines and doses", html: `
${tbl(["Medicine", "Adult", "Child", "Notes"], [
[dr("paracetamol"), "500 mg–1 g 4–6-hourly; maximum 4 g a day" + r(17, 25), "10–15 mg/kg 6-hourly by mouth" + r(17) + ". IV from 2 years: 15 mg/kg 6-hourly, maximum 75 mg/kg a day" + r(25), "First choice. Use 15 mg/kg for adults under 50 kg"],
[dr("ibuprofen"), "200–400 mg 6–8-hourly; maximum 2.4 g a day" + r(17), "5–10 mg/kg 6–8-hourly; not under 3 months" + r(17), "Avoid while bleeding is a concern, in dehydration, kidney disease or ulcer"],
[dr("morphine"), "For severe pain, small IV doses repeated to effect", "By weight, with monitoring", "Use the doses on the medicine card; never leave severe pain untreated"],
[dr("cefazolin") + " before surgery or for a dirty wound", "2 g IV once" + r(17), "50 mg/kg IV once, maximum 2 g" + r(17, 18), "Within 60 minutes before the cut. An Australian child guide uses 50 mg/kg for wounds that need surgical cleaning and 30 mg/kg for other surgery" + r(18) + ". For a contaminated operation the WHO book adds metronidazole once: adult 500 mg, child 7.5 mg/kg IV" + r(17) + ". Supplied to district hospitals that have a surgeon" + r(24) + ". The United States label uses 1 g in adults" + r(19)],
[dr("coamoxiclav", "Co-amoxiclav") + " for a bite or infected wound", "500/125 mg by mouth 8-hourly" + r(17), "80–90 mg/kg a day of amoxicillin in 2 doses; from 20 kg, 500 mg 8-hourly or 1 g 12-hourly" + r(17), "5 days to treat infection; 3 days if given for prevention" + r(17)],
[dr("td_vaccine", "Tetanus vaccine"), "One dose if due", "Under 7 years use the childhood vaccine; from 7 years Td" + r(16), "See the table below"],
[dr("tetanus_ig", "Tetanus immunoglobulin"), "250 units IM once" + r(15, 16), "250 units IM once. The label also allows 4 units/kg in small children but says the full 250 units may be wiser" + r(16), "Other limb, separate syringe"]])}
<h3>Tetanus decision</h3>
${tbl(["Vaccine history", "Clean small wound", "Dirty or large wound"], [
["Full course, last dose under 5 years ago", "Nothing", "Nothing"],
["Full course, last dose 5–9 years ago", "Nothing", "Vaccine"],
["Full course, last dose 10 years ago or more", "Vaccine", "Vaccine"],
["Unknown or not complete", "Vaccine", "Vaccine <b>and</b> immunoglobulin"]])}
<p>People with HIV or severe immune weakness also receive immunoglobulin for a dirty or large wound.${r(15)}</p>
<h3>Worked sums</h3>
<ul><li><b>Boy, 24 kg, dirty wound going to theatre:</b> cefazolin 50 × 24 = 1,200 mg IV once.</li>
<li><b>Teenager, 52 kg:</b> 50 × 52 = 2,600 mg, so give the maximum, 2 g.</li>
<li><b>Boy, 24 kg, pain:</b> paracetamol 15 × 24 = 360 mg 6-hourly.</li></ul>
<p>A closed bruise does not need an antibiotic. Do not give antibiotics for "orchitis" after injury without a scan.</p>
` },

{ id: "populations", title: "Children, abuse, older men and other groups", html: `
<h3>Children</h3>
<p>A review collected 253 children from 36 studies.${r(3)} The evidence is weak, but the pattern is useful.</p>
${tbl(["Plan", "Children", "Testis shrank later"], [
["Early surgery", "116", "6 (5.2%)"],
["Delayed surgery (mean 3 days)", "14", "5 (35.7%)"],
["No surgery", "123", "19 (15.4%)"]])}
<p>These groups were not chosen by chance, so the table does not prove cause. Children are hard to examine when frightened. Use a calm parent, pain relief and a quick scan.</p>
${box("red", "Could this be abuse?", `<p>In a British series of 86 boys sent to doctors because abuse was suspected, 63 injuries were judged to have been inflicted and only 6 accidental.${r(10)} This was a selected group, so it does not mean most injured boys are abused. Be concerned if:</p>
<ul><li>the story changes, does not fit the injury or the child's age, or there is no story;</li>
<li>there was delay in seeking care;</li>
<li>there are burns, cuts, scars, many bruises, mouth injury or anal injury;</li>
<li>the child is fearful, underfed or has old fractures.</li></ul>
<p>Keep the child safe, treat the injury, examine once and gently, record words exactly, and follow the local child protection route. See <a href="#/d/child-abuse">child abuse</a>.</p>`)}
${tbl(["Group", "What changes"], [
["Infants", "Bites by pet puppies have caused loss of genital skin and testes in infants left on the floor" + r(13) + ". Do not leave a baby alone with a dog"],
["Adults who do not explain", "Ask in private about assault, sexual violence or self-injury. Offer support and follow the law"],
["Older or dependent men", "Think of <a href=\"#/d/elder-abuse\">abuse or neglect</a>, falls and blood thinners"],
["On blood thinners or with haemophilia", "Scan early, correct clotting with the specialist, and expect late bleeding"],
["One testis only", "Low threshold for exploration in a referral hospital. Discuss sperm storage if available"],
["Poorly controlled diabetes", "Wound infection can become necrotising; review daily" + r(14)]])}
` },

{ id: "scenarios", title: "Scrotal injury with other conditions, and a worked case", html: `
${tbl(["Situation", "What to do"], [
["Pelvic fracture", "Blood may track down to the scrotum. Check urethra and bladder"],
["Burn of the genital area", "See <a href=\"#/d/burns-adult\">burns</a>; urine drainage and early specialist care"],
["Lump found after injury that stays", "Scan again and think of tumour"],
["Late visit with a shrunken testis", "Scan both sides; surgery to remove the dead testis if painful, and check the other"],
["Old blood collection", "A man came three months after a fall with a 150 mL clot around a dead ruptured testis" + r(20) + ". Painless swelling does not mean it healed"]])}
<h3>Worked case: a boy hit by a football</h3>
<p>A 13-year-old was hit in the groin during a match at 3 pm. He rested and felt a little better. At 8 pm the pain became much worse and he vomited twice. At the local clinic he was told it was a bruise. At 10 pm the scrotum is only slightly swollen. The left testis is high and very tender. There is no blood in the urine.</p>
<ol><li><b>What does not fit a bruise?</b> The pain came back stronger, he vomited, there is little swelling and the testis is high.</li>
<li><b>What is the danger?</b> Torsion set off by a knock.</li>
<li><b>Scan?</b> No Doppler is available until morning. The surgeon does not wait.</li>
<li><b>Operation at 11 pm:</b> the cord is twisted once. The testis turns pink after untwisting. Both testes are fixed.</li>
<li><b>Lesson:</b> pain returned at 8 pm, so surgery came about three hours later. Waiting for the morning scan could have cost the testis.</li></ol>
` },

{ id: "complications", title: "Complications and prognosis", html: `
${tbl(["Complication", "Who", "What to do"], [
["Loss of the testis", "Late surgery, severe rupture, missed torsion", "Early exploration"],
["Shrinkage", "30 of 253 children in the review" + r(3), "Compare size at follow-up"],
["Infected blood collection or abscess", "Untreated haematocele, open wound", "Drain and give antibiotics"],
["Long-lasting pain", "After injury or surgery", "Rule out missed clot; pain plan"],
["Wound problems after penetrating injury", "Complications in 8% after testicular repair" + r(1), "Early wound review"],
["Lower fertility or testosterone", "Mainly when both testes are hurt" + r(6), "Tests below"],
["Distress, fear about sex or body image", "Any age", "Ask, and offer counselling early" + r(1)]])}
<h3>Hormones and sperm after one year</h3>
<p>In 41 men, those with injury to one testis had normal testosterone and sperm results, even after removal of that testis, though FSH and LH were slightly raised after the worse injuries. Men with severe injury on both sides had poor sperm results, and no sperm and no testosterone when both testes were removed.${r(6)} A man who loses both testes needs hormone treatment; see <a href="#/d/male-hypogonadism">low testosterone</a>. One small study cannot promise the same result for every man.</p>
` },

{ id: "followup", title: "Follow-up and counselling", html: `
${tbl(["When", "Check"], [
["24–48 hours", "Pain, swelling, fever, urine. Scan if worse"],
["1–2 weeks", "Wound, lump, return to school or work"],
["About 6 weeks", "Scan again if a blood collection was watched or a lump remains"],
["3–6 months", "Testis size on both sides"],
["About 1 year", "For injury to both testes, a single testis, or worry about fertility: FSH, LH, testosterone and semen test. For boys, puberty review"]])}
<p>These times are practical suggestions, apart from the one-year tests, which follow the Turkish study.${r(6)}</p>
<h3>Words for the patient</h3>
<ul><li>"One healthy testis is usually enough for hormones and for having children."</li>
<li>"Come back at once if pain returns, even in the middle of the night."</li>
<li>"Do not play sport until you can run without pain and we have checked you."</li>
<li>"A protective cup helps in contact sport and riding."</li>
<li>"It was not your fault, and you can talk to us alone."</li></ul>
<p>See <a href="#/d/male-infertility">male infertility</a> and <a href="#/d/male-hypogonadism">low testosterone</a> for later tests.</p>
` },

{ id: "images", title: "Images and what they show", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Clinical flowcharts", html: `
${F.chart("1 · Blunt scrotal injury", [
F.s("Whole-body check, pain relief, examine, urine test"), F.a,
F.d("Likely torsion or clear rupture?"), F.a,
F.b([["Yes", F.e("Surgeon and theatre now")], ["No or unsure", F.s("Ultrasound with Doppler")]]), F.a,
F.b([["Rupture, no flow, or unclear", F.e("Explore")], ["Haematocele more than 3 times", F.e("Explore and wash out")], ["Small, whole testis, good flow", F.ok("Support, review in 24–48 h")]])])}
${F.chart("2 · Open scrotal wound", [
F.s("Pressure, cover with wet saline gauze, tetanus check"), F.a,
F.d("Blood at the urethral opening?"), F.a,
F.b([["Yes", F.e("No urethral catheter; urethrogram")], ["No", F.s("Go on")]]), F.a,
F.d("Deeper than skin, bullet, stab or bite?"), F.a,
F.b([["Yes", F.e("Antibiotic, exploration, rabies care if animal bite")], ["Shallow clean cut", F.ok("Wash and close; review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
<ul><li><b>Pain much greater than the injury means torsion until proved otherwise.</b></li>
<li>If the testis cannot be felt, the examination is not finished.</li>
<li>Always look at the urethral opening before a catheter.</li>
<li>An empty half of the scrotum after a motorbike crash: feel the groin.</li>
<li>Scrotal skin heals and stretches well. Save what is attached.</li></ul>
${tbl(["Mistake", "Why it harms", "Better"], [
["Calling it a bruise without feeling the testis", "Missed rupture", "Scan or explore"],
["Calling it orchitis and giving tablets", "Missed torsion or clot", "Ask about injury and scan first"],
["Waiting until morning for Doppler", "The testis may die", "Operate if likely"],
["Watching a large haematocele", "Higher chance of losing the testis", "Early wash-out"],
["Trusting one normal scan", "A break in the coat is often not seen", "Repeat examination; explore if signs are strong"],
["Needle into an acute blood collection", "Infection; missed tear", "Exploration if it needs emptying"],
["Forgetting tetanus or rabies", "Preventable death", "Use the checklists"],
["Not asking how a child was hurt", "Abuse continues", "Private, careful history"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is torn in a testicular rupture?", "The tunica albuginea, the strong white coat of the testis.")}
${qa("Student", "What is a haematocele?", "Blood in the sac around the testis. It is tender, firm and does not let light through.")}
${qa("Student", "Why is the testis usually protected in a fall?", "It is mobile, lies in a little fluid and has a strong coat.")}
${qa("Intern/MO", "Which two ultrasound signs best suggest rupture?", "Uneven texture and loss of the smooth outline.")}
${qa("Intern/MO", "A haematocele is four times the size of the other testis, and the testis looks whole. What now?", "Exploration. The European guideline operates on collections more than three times the other testis, whether or not there is rupture.")}
${qa("Intern/MO", "A boy has returning pain five hours after a knock. Doppler is not available. What do you do?", "Treat as torsion: call the surgeon and go to theatre, or transfer at once.")}
${qa("Intern/MO", "A 30 kg boy has a dirty wound that needs surgery. What is the cefazolin dose?", "50 × 30 = 1,500 mg IV once, before the cut.")}
${qa("Intern/MO", "Who needs tetanus immunoglobulin?", "A person with a dirty or large wound and an unknown or incomplete vaccine course; also HIV or severe immune weakness.")}
${qa("Specialist", "What did early surgery show in the paediatric review?", "Shrinkage in 5.2%, against 35.7% after delayed surgery and 15.4% without surgery. The groups were not randomised.")}
${qa("Specialist", "How do you manage a torn coat that will not close?", "Remove dead tissue and use a tunica vaginalis flap. Remove the testis only if it cannot be saved.")}
${qa("Specialist", "What do you tell a man who lost one testis about fertility?", "In a small one-year study, men with injury to one side kept normal testosterone and sperm results. Offer tests if he is worried.")}
${qa("Viva", "A scan does not show a break in the coat. Is rupture excluded?", "No. In one surgical series the break was seen in only 8 of 16 ruptures.")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">European Association of Urology. Guidelines on urological trauma, chapter 4.5 genital trauma. Read January 2027. <a href="https://uroweb.org/guidelines/urological-trauma/chapter/urogenital-trauma-guidelines" target="_blank" rel="noopener">EAU</a></li>
<li id="ref-2">Morey AF, Broghammer JA, Hollowell CMP, et al. Urotrauma guideline 2020: AUA guideline. J Urol 2021;205:30–5. <a href="https://doi.org/10.1097/JU.0000000000001408" target="_blank" rel="noopener">doi</a></li>
<li id="ref-3">Patterson K, Hennessey DB, O'Kelly F. A scoping review of management strategies for paediatric scrotal trauma. Ir J Med Sci 2025;194:995–1001. <a href="https://doi.org/10.1007/s11845-025-03929-0" target="_blank" rel="noopener">doi</a></li>
<li id="ref-4">Buckley JC, McAninch JW. Use of ultrasonography for the diagnosis of testicular injuries in blunt scrotal trauma. J Urol 2006;175:175–8. <a href="https://doi.org/10.1016/S0022-5347(05)00048-0" target="_blank" rel="noopener">doi</a></li>
<li id="ref-5">Guichard G, El Ammari J, Del Coro C, et al. Accuracy of ultrasonography in diagnosis of testicular rupture after blunt scrotal trauma. Urology 2008;71:52–6. <a href="https://doi.org/10.1016/j.urology.2007.09.014" target="_blank" rel="noopener">doi</a></li>
<li id="ref-6">Ebiloglu T, Bulut NG, Sarıkaya S, et al. A new grading system for testicular trauma and one-year follow-up. Ulus Travma Acil Cerrahi Derg 2024;30:868–74. <a href="https://doi.org/10.14744/tjtes.2024.32035" target="_blank" rel="noopener">doi</a></li>
<li id="ref-7">Zhong H, Bi Y. Pediatric trauma-induced testicular torsion: a surgical emergency. Urol Int 2021;105:221–4. <a href="https://doi.org/10.1159/000511747" target="_blank" rel="noopener">doi</a></li>
<li id="ref-8">Seng YJ, Moissinac K. Trauma induced testicular torsion: a reminder for the unwary. J Accid Emerg Med 2000;17:381–2. <a href="https://doi.org/10.1136/emj.17.5.381" target="_blank" rel="noopener">doi</a></li>
<li id="ref-9">Ogbetere FE. Traumatic testicular torsion: a call to look beyond the obvious. Urol Ann 2021;13:431–3. <a href="https://doi.org/10.4103/UA.UA_159_20" target="_blank" rel="noopener">doi</a></li>
<li id="ref-10">Hobbs CJ, Osman J. Genital injuries in boys and abuse. Arch Dis Child 2007;92:328–31. <a href="https://doi.org/10.1136/adc.2006.111195" target="_blank" rel="noopener">doi</a></li>
<li id="ref-11">Mitchell K, Morley C, Barnard J. Traumatic testicular injuries in Appalachia: a ten-year review. Front Urol 2023;3:1105513. <a href="https://doi.org/10.3389/fruro.2023.1105513" target="_blank" rel="noopener">doi</a></li>
<li id="ref-12">Atreya A, Baral S, Menezes RG, et al. Male genital injuries treated at a tertiary hospital in the western region of Nepal. F1000Res 2021;10:337. <a href="https://doi.org/10.12688/f1000research.52053.2" target="_blank" rel="noopener">doi</a></li>
<li id="ref-13">Raina P, Sharma GK, Barwal KC, et al. Male genital injuries in infants caused by the bite of pet pups. J Indian Assoc Pediatr Surg 2022;27:491–4. <a href="https://doi.org/10.4103/jiaps.jiaps_121_21" target="_blank" rel="noopener">doi</a></li>
<li id="ref-14">Merck Manual Professional Edition. Genital trauma. Reviewed January 2025. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/genitourinary-tract-trauma/genital-trauma" target="_blank" rel="noopener">Merck</a></li>
<li id="ref-15">Centers for Disease Control and Prevention. Tetanus: clinical guidance for wound management. Read January 2027. <a href="https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-16">Tetanus immune globulin (HyperTET), United States label (Grifols), 2026. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=393fa198-7e07-4162-bd0a-9d873f1544a9" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-17">World Health Organization. The WHO AWaRe antibiotic book: web annex, infographics. Geneva: WHO; 2022. <a href="https://www.who.int/publications/i/item/9789240062382" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-18">Perth Children's Hospital. Cephazolin monograph (ChAMP). <a href="https://www.pch.health.wa.gov.au/~/media/Files/Hospitals/PCH/General-documents/Health-professionals/ChAMP-Monographs/Cephazolin.pdf" target="_blank" rel="noopener">PDF</a></li>
<li id="ref-19">Cefazolin for injection, United States label (WG Critical Care), 2026. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=00dd6da7-50a8-44c9-b2dc-7948973df392" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-20">Mucunguzi D, Lema DD, Mbwambo OJ, et al. Unilateral testicular rupture after blunt scrotal trauma. Int J Surg Case Rep 2025;136:112089. <a href="https://doi.org/10.1016/j.ijscr.2025.112089" target="_blank" rel="noopener">doi</a></li>
<li id="ref-21">Zeng FTA, Cabala VPK, Feza GMB, et al. Delayed presentation of blunt scrotal trauma, an avoidable cause of testicular necrosis. Int J Surg Case Rep 2026;138:1934–7. <a href="https://doi.org/10.1097/RC9.0000000000000456" target="_blank" rel="noopener">doi</a></li>
<li id="ref-22">Pavia MP, Fabiani A, Principi E, et al. Ultrasound of a patient with penetrating scrotal trauma. Radiol Case Rep 2021;16:769–71. <a href="https://doi.org/10.1016/j.radcr.2021.01.022" target="_blank" rel="noopener">doi</a></li>
<li id="ref-23">Aristizabal H, Aristizabal-Mazo D, Giraldo-Villegas C. Testicular luxation secondary to scrotal trauma. Cureus 2025;17:e83809. <a href="https://doi.org/10.7759/cureus.83809" target="_blank" rel="noopener">doi</a></li>
<li id="ref-24">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
<li id="ref-25">Acetaminophen injection, United States label (Baxter), 2024. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=0f67c1bd-915b-4681-88dd-22f5154a80b3" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-26">Manno S, Cicione A, Bagalà L, et al. Scrotal trauma: interest of preoperative ultrasound in the prediction of the rupture of the tunica albuginea. Med Glas (Zenica) 2021;18:128–32. <a href="https://doi.org/10.17392/1286-21" target="_blank" rel="noopener">doi</a></li>
</ol>` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [
["European guideline, genital section", "<span class='pass'>Read in full</span>", "Testicular, bite, penetrating and follow-up parts"],
["Paediatric review (reference 3)", "<span class='pass'>Read in full</span>", "Small, weak studies"],
["References 6, 9, 11–13 and 20–23", "<span class='pass'>Main parts read</span>", "Most are case reports or one-hospital series"],
["References 2, 4, 5, 7, 8, 10 and 26", "<span class='flag'>Summary only</span>", "The American guideline text is behind a login, so only its published summary was used"],
["Tetanus and child cefazolin doses", "<span class='pass'>Checked</span>", "Two sources each"],
["Adult cefazolin 2 g", "<span class='flag'>One main source</span>", "WHO book, single dose before clean, urological and bowel surgery; the United States label uses 1 g. No dose study in scrotal injury was found"],
["Bite antibiotic for children", "<span class='flag'>One source</span>", "WHO book"],
["Exact time limit for saving a ruptured testis", "<span class='flag'>Not available</span>", "Series compare early with late surgery; none gives a safe number of hours"],
["Bhutan figures", "<span class='flag'>Not available</span>", "None found"]], "qc")}
` }
]
});
