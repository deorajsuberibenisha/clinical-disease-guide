/* Appendix mass: phlegmon and abscess, adults and children. Batch 474, 2 Jan 2027. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "appendix-mass",
title: "Appendix Mass (Phlegmon and Abscess)",
subtitle: "A tender lump low on the right after days of appendicitis: scan, antibiotics, drain, then plan",
age: "All ages", specs: ["surg", "emerg", "paeds", "medicine", "id"],
keywords: ["appendix mass", "appendiceal mass", "appendicular lump", "appendicular mass", "appendix abscess", "appendiceal abscess", "appendicular abscess", "appendiceal phlegmon", "late appendicitis", "right iliac fossa mass", "RIF lump", "interval appendectomy", "interval appendicectomy", "percutaneous drainage", "complicated appendicitis", "perforated appendix"],
related: ["appendicitis-adult","appendicitis-child","abdominal-mass-adult","appendiceal-neoplasms","abdominal-tuberculosis","crohns-adult","colorectal-cancer-adult","psoas-abscess","tubo-ovarian-abscess","amoebiasis","sepsis-adult","sepsis-child"],
updated: "2 Jan 2027", review: "Jan 2028", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">When appendicitis is a few days old, bowel and fat can wrap around the appendix and form a tender lump. It may be solid swollen tissue (phlegmon) or hold pus (abscess). If the patient is stable and the belly is soft elsewhere, the usual first treatment is antibiotics, with a drain for a larger abscess. Two things must not be missed: the patient who needs an operation now, and the tumour hiding behind the lump in an older adult.</p>
<div class="glance">
<div><h4>Think of it</h4><p>Pain low on the right for more than 3 days, fever, and a tender lump.</p></div>
<div><h4>Operate now</h4><p>Pain and guarding all over the belly, or shock. This is not an appendix mass to watch.${r(3, 14)}</p></div>
<div><h4>Scan everyone</h4><p>CT with contrast into a vein is best for an abscess. Ultrasound first in children and pregnancy.${r(3, 4)}</p></div>
<div><h4>Solid lump</h4><p>Antibiotics into a vein. No drain.${r(4)}</p></div>
<div><h4>Abscess</h4><p>Antibiotics. Consider a drain at 3–5 cm. Drain above 5 cm.${r(4)}</p></div>
<div><h4>How long</h4><p>About 7 days if not drained. About 5 days if drained and well.${r(23)}</p></div>
<div><h4>Will it work?</h4><p>Failure was 7% in older pooled studies and about 25% in newer hospital data.${r(3, 5)}</p></div>
<div><h4>Age 35 and over</h4><p>Plan to remove the appendix at 6–12 weeks, and look at the colon.${r(2, 4)}</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Standard Treatment Guidelines 2024 cover appendicitis: nothing by mouth, fluid by vein, ampicillin with metronidazole, pain relief, and referral. They have no separate section on an appendix mass.${r(25)} The National Antibiotic Guideline 2018 does give a treatment for complicated appendicitis.${r(24)} Ampicillin, gentamicin and the small 250 mg ceftriaxone vial are listed at every level, so the first dose can be given before transfer.${r(26)} CT, drainage under scan and colonoscopy need referral to a hospital that has them. Local practice may differ.</p>`)}
` },

{ id: "overview", title: "What it is, who gets it, and why it matters", html: `
${tbl(["Word", "Meaning"], [
["Phlegmon", "Solid lump of inflamed appendix, bowel and fat. No pocket of pus"],
["Abscess", "A walled-off pocket of pus beside a burst appendix"],
["Appendix mass", "Everyday name for either one. A scan is needed to tell them apart"],
["Interval appendicectomy", "Taking out the appendix weeks later, after the infection has settled"]])}
<p>A lump or abscess is found in about 4% of people with appendicitis in one large pooled review.${r(5)} Other reviews give 2–10%.${r(6, 11)} It is more likely when care is late, so it matters where people live far from a hospital.</p>
<h3>Why it matters</h3>
<ul>
<li>An operation in the first days can be hard. In the older pooled review, immediate surgery had about three times the odds of complications compared with antibiotics first.${r(5)}</li>
<li>It can come back: in most reports, 10–24% of adults who keep the appendix.${r(3, 4, 12)}</li>
<li>In older adults the lump can be a tumour. In one study of 370 people operated on for an appendix abscess, 14.3% had one.${r(9)}</li></ul>
` },

{ id: "patho", title: "Pathophysiology and natural history", html: `
<p>The blocked appendix swells, loses its blood supply and leaks. If the leak is slow, the omentum (fatty apron) and nearby bowel stick to it and seal it off. This is why the patient may look fairly well, with pain in one place only. If the seal fails, pus spreads through the belly.</p>
${F.chart("From appendicitis to a mass", [
F.s("Blocked, swollen appendix"), F.a,
F.s("Wall dies or leaks after days"), F.a,
F.d("Do bowel and fat seal the leak?"), F.a,
F.b([["No", F.e("Pus spreads: generalised peritonitis, operate")], ["Yes", F.s("A tender lump forms")]]), F.a,
F.b([["No pus pocket", F.s("Phlegmon")], ["Pus pocket", F.s("Abscess")]]), F.a,
F.b([["Settles", F.ok("Lump shrinks over days to weeks")], ["Fails", F.e("Fever, bigger abscess, blocked bowel or sepsis")]])])}
<h3>After it settles</h3>
<p>The appendix may scar and never cause trouble again, or it may flare. In children, most returns happen within 3–6 months.${r(17)} In adults the Swedish guideline gives 10–15% in the first year.${r(4)}</p>
` },

{ id: "conflicts", title: "Where guidelines disagree", html: `
${tbl(["Question", "What the sources say", "What to do here"], [
["Operate at once or treat with antibiotics first?", "World emergency surgery guideline 2025: early keyhole surgery is suggested under 35 years and in children <i>where there is expertise</i>; otherwise antibiotics first. From 35 it suggests against early surgery" + r(1, 2) + ". Sweden 2025: antibiotics, and a drain for an abscess" + r(4) + ". Italy 2025 and American endoscopic surgeons 2024 lean to surgery in chosen patients" + r(14, 15), "Antibiotics first is the safe default where an experienced keyhole team is not at hand. Early surgery is a choice for a trained team, not a duty"],
["Does the trial evidence settle it?", "No. Cochrane 2024: 8 trials, 828 people, certainty very low. In 7 of them \"early\" meant surgery <b>after the lump had settled</b>, in the same hospital stay. Only one trial, in 40 children, operated at once" + r(6), "Do not quote it as proof for operating at once. Tell the patient that the question is open"],
["Remove the appendix later in every adult?", "2020 guideline: not as routine under 40; advises it with colon check from 40" + r(3) + ". 2025 guideline: recommended from <b>35</b> at 6–12 weeks" + r(1, 2) + ". Sweden: not routine at any age; colon check over 40" + r(4), "From 35: plan removal. Under 35: only for return of pain, an odd scan, or the patient's wish"],
["Why did the age line move from 40 to 35?", "The 2025 study of 370 abscess patients found 14.3% with tumours, and only one of them was under 35" + r(9), "Our page on " + P("appendicitis-adult", "appendicitis in adults") + " uses the same line: 35 for the later operation after an abscess. The newer line is safer"],
["Children: remove later?", "2025: suggested against as routine" + r(2) + ". American paediatric surgeons 2026: no single way is favoured; decide with the family" + r(17), "Share the decision. " + P("appendicitis-child", "Appendicitis in children") + " describes both ways"],
["How large before a drain?", "Sweden: maybe at 3–5 cm, always above 5 cm" + r(4) + ". Italy 2025: above 3–4 cm, in chosen high-risk patients" + r(14), "Below 3 cm: antibiotics. 3–5 cm: drain if not improving or unwell. Above 5 cm: drain"],
["Ceftriaxone dose", "Bhutan 2018: 1 g every 12 hours" + r(24) + ". WHO: 2 g once a day" + r(23), "The day's total is the same, 2 g. Once a day is easier"],
["Gentamicin for a child", "WHO: 7.5 mg/kg" + r(23) + ". Bhutan formulary: 7 mg/kg" + r(27), "Use 7 mg/kg once a day"]])}
` },

{ id: "presentation", title: "Clinical presentation", html: `
<h3>The story</h3>
<ul>
<li>Pain that began near the navel, moved low to the right, and is now several days old.</li>
<li>Fever, poor appetite, sometimes loose stools or pain on passing urine when pus lies on the bowel or bladder.</li>
<li>Pain may ease for a day when the appendix bursts, then return.</li></ul>
<h3>Examination</h3>
<ul>
<li>A tender, firm, ill-defined lump in the right lower belly. It is easy to miss when the muscles are tight. Feel again after pain relief.</li>
<li>Put a hand over the <b>whole</b> belly. It should be soft away from the lump.</li>
<li>Pain on straightening the right hip suggests pus on the psoas muscle. See ${P("psoas-abscess", "psoas abscess")}.</li>
<li>A pelvic abscess may be felt only through the rectum.</li>
<li>Look for another cause: weight loss, old diarrhoea, sores near the anus, neck nodes, cough, pale skin.</li></ul>
${tbl(["Age group", "What is different"], [
["Young children", "The story is vague and the appendix has often burst by the time they come. Look for fever, vomiting, a swollen belly and a child who will not walk"],
["Older adults", "Less pain and fever. A tumour of the caecum or appendix may be the real cause"],
["Pregnancy", "The womb pushes the appendix up, so pain can be higher"],
["Weak immunity", "Signs are few. Scan early"]])}
<p>Bedside teaching, not measured figures.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Cause", "Clues for it", "How to check"], [
[P("colorectal-cancer-adult", "Cancer of the caecum"), "Over 40, weight loss, low iron, hard lump with little fever", "CT, then colonoscopy"],
[P("appendiceal-neoplasms", "Tumour or mucus cyst of the appendix"), "Large, round, thin-walled swelling. <b>Mucus instead of pus</b> through the needle" + r(4), "CT. Stop needling and refer to a surgeon. It must not be burst"],
[P("abdominal-tuberculosis", "TB of the gut"), "Weeks of fever and night sweats, weight loss, TB contact. Ring-shaped ulcers and a wide-open ileocaecal valve at colonoscopy" + r(21), "Chest X-ray, colonoscopy with biopsy, TB test on tissue"],
[P("crohns-adult", "Crohn disease"), "Long diarrhoea, blood in the stool, sores near the anus. Long ulcers and small aphthous ulcers" + r(21), "Colonoscopy with biopsy. Rule out TB before steroids"],
[P("amoebiasis", "Amoebic lump of the caecum"), "Recent dysentery, lives where amoebae are common", "Stool test, serology, tissue"],
[P("tubo-ovarian-abscess", "Tubo-ovarian abscess"), "Woman with vaginal discharge, pain on moving the cervix", "Pregnancy test, pelvic scan"],
[P("ovarian-torsion", "Twisted ovary"), "Sudden severe pain, vomiting, pelvic lump", "Urgent ultrasound"],
[P("ectopic-preg", "Ectopic pregnancy"), "Missed period, fainting, bleeding", "Pregnancy test in every woman of child-bearing age"],
[P("psoas-abscess", "Psoas abscess"), "Hip held bent, back pain", "CT; spine images"],
[P("intuss-child", "Intussusception"), "Young child, pain in waves, red jelly stool, sausage-like lump", "Ultrasound"],
["Kidney lump or lymph nodes", "Moves with breathing; nodes elsewhere", "Ultrasound or CT"]])}
${box("red", "TB and Crohn disease can look the same", `<p>Both cause a lump low on the right. Steroids for wrongly labelled Crohn disease can let TB spread. Take tissue first. TB of the appendix alone is rare and is usually found only under the microscope, so send every removed appendix to the laboratory.${r(22)}</p>`)}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why", "Where and when"], [
["Full blood count, kidney tests, glucose, CRP if available", "How ill; safe doses; baseline to follow", "District hospital, at once"],
["Urine test and pregnancy test", "Other causes; changes the choice of scan and drug", "All levels"],
["Blood cultures and lactate", "If there are signs of sepsis", "Before the first antibiotic if this causes no delay"],
["Ultrasound", "First scan in children and pregnancy. Can show pus. A normal scan does not rule it out", "District hospital with a trained person"],
["CT with contrast in a vein", "Best for an abscess, its size and a path for the drain. Contrast by mouth adds nothing and costs about 2 hours" + r(4), "Referral hospital. Ask for a scan in everyone with more than 3 days of symptoms" + r(4)],
["MRI", "In pregnancy if ultrasound is not clear" + r(3, 4), "Where available"],
["Pus from the needle or drain", "Culture. Add a TB test if the story is long", "At drainage"],
["Chest X-ray", "TB, and other causes of pain", "District hospital"],
["Colonoscopy", "Caecal cancer, TB, Crohn disease", "6–8 weeks after recovery" + r(4)]])}
${box("amber", "Do not do a colonoscopy in the hot phase", `<p>Wait until the infection has settled. The Swedish guideline uses 6–8 weeks.${r(4)}</p>`)}
<p>CT may point to the kind of tumour. Thick caecal wall: colonoscopy. Swelling only at the tip of the appendix: colonoscopy will not see it, so CT of the colon and surgery are more useful.${r(4)}</p>
` },

{ id: "staging", title: "Severity and when to refer", html: `
${tbl(["Group", "Findings", "Place and speed"], [
["Red", "Pain and guarding all over the belly, shock, confusion, free gas in the belly, blocked bowel", "Resuscitate and operate. Call the surgeon now"],
["Amber", "Stable, lump, and any of: abscess 3 cm or more, pregnancy, weak immunity, young child, older adult, diabetes", "Admit to a hospital with a surgeon and CT, same day"],
["Green", "Stable, belly soft away from the lump, solid lump or abscess under 3 cm on a scan", "Admit to a hospital with a surgeon. There is no home treatment at the start"]])}
<p>A practical summary, not a tested score.</p>
<div class="calc" data-calc="appmasscalc"></div>
<h3>By level in Bhutan</h3>
${tbl(["Level", "What to do"], [
["PHC and 10-bedded hospital", "Recognise it. Nothing by mouth, drip, pain relief, first antibiotic dose, and transfer the same day. Do not keep the patient on tablets"],
["District hospital", "Blood tests, ultrasound, pregnancy test, antibiotics. Discuss with a surgeon at once. Most need transfer for CT"],
["Regional or national hospital", "CT, drainage, operation when needed, biopsy, colonoscopy and follow-up"]])}
` },

{ id: "manage", title: "Management", html: `
${F.chart("Lump low on the right after days of pain", [
F.s("Airway, breathing, circulation. Drip, pain relief, antibiotics, pregnancy test"), F.a,
F.d("Guarding all over, shock or free gas?"), F.a,
F.b([["Yes", F.e("Operate now, after quick resuscitation")], ["No", F.s("Scan: CT, or ultrasound in a child or pregnancy")]]), F.a,
F.d("Pregnant?"), F.a,
F.b([["Yes", F.e("Surgeon and obstetrician now: operation is usually advised")], ["No", F.d("Abscess 3 cm or more?")]]), F.a,
F.b([["No", F.s("Antibiotics alone")], ["3–5 cm", F.s("Antibiotics. Drain if unwell or not improving")], ["Over 5 cm", F.s("Antibiotics and drain")]]), F.a,
F.d("Better in 24–48 hours?"), F.a,
F.b([["Yes", F.ok("Finish 5–7 days, then plan follow-up")], ["No", F.e("Scan again. Drain or operate")]])])}
${tbl(["Time", "Step"], [
["First hour", "Check for peritonitis and shock. Drip. " + dr("ringer_lactate") + " if dry (not in the same line as ceftriaxone). Pain relief. Blood tests. First antibiotic dose. Nothing by mouth until the plan is clear"],
["Same day", "Scan. Call the surgeon. Mark the edge of the lump on the skin with a pen"],
["Day 1–2", "Pulse, temperature and belly every 4 hours, then less often when better. Allow drinks and food once pain falls and there is no vomiting. Drain if needed"],
["Day 2–3", "Blood count or CRP again. Change to tablets when fever is gone and the patient eats"],
["Day 5–7", "Stop antibiotics if well. Write the follow-up plan before going home"],
["Weeks 6–12", "Review, colon check and planned operation by age"]])}
<p>The checking times are practical advice. Trials did not test them.</p>
<h3>Drainage</h3>
<ul>
<li>A radiologist or surgeon puts a tube through the skin under ultrasound or CT. About 1 in 5 people with a lump or abscess needed this in pooled studies.${r(5)}</li>
<li>In a trial of 50 adults with an abscess of 3 cm or more, an operation was avoided in 16 of 25 with a drain and only 2 of 25 with antibiotics alone.${r(13)}</li>
<li>Send the pus for culture. If mucus comes out, stop and think of a tumour.${r(4)}</li></ul>
<h3>Signs that the treatment is failing</h3>
${box("red", "Call the surgeon the same hour", `<ul><li>Pain or guarding spreads beyond the lump.</li><li>Fever or fast pulse is not falling after 24–48 hours of the right antibiotics.</li><li>The lump grows, or the belly swells and vomiting starts.</li><li>Low blood pressure, confusion, or little urine.</li></ul><p>The 24–48 hour limit is practical advice, not a trial result.</p>`)}
<h3>Early operation: what the studies show</h3>
${tbl(["Study", "Who", "Result"], [
["Cochrane 2024" + r(6), "8 trials, 828 people, among them India, Nepal and Pakistan", "Mostly surgery once the lump had settled, not at once. No clear difference in overall complications. Fewer later abscesses and about 2 days shorter stay. Certainty very low"],
["Finland 2015" + r(7), "60 adults with an abscess, expert keyhole surgeons", "Early surgery: return to hospital 3% against 27%. But 10% needed bowel removed and in 13% part of the appendix was left"],
["Pooled review 2007" + r(5), "Mostly older, non-randomised studies", "Early surgery had more complications (odds ratio 3.3)"],
["Children, pooled 2020" + r(18), "1,022 treated without and 333 with early surgery", "Fewer complications without early surgery, but very uncertain"],
["Children with burst appendix, USA 2011" + r(30), "131 children", "Early surgery: 13.8 days away from normal life, against 19.4"]])}
<p>If the surgeon finds a large lump by surprise and there is no free pus, the Swedish advice is to stop and treat with antibiotics.${r(4)}</p>
<h3>Operation later: who needs it?</h3>
${tbl(["Patient", "Plan"], [
["35 years or over", "Plan removal at 6–12 weeks" + r(1, 2) + ". Colon check as well, above all from 40" + r(3, 4)],
["Under 35, no symptoms", "No routine operation. About 6–8 operations would be needed to prevent one return" + r(4, 12)],
["Pain returns, or the scan is odd at any age", "Remove it"],
["Child", "Watching is safe for most. In a trial of 106 children, 12% of those watched had it again within a year, and 6% of those operated on had a serious complication" + r(16)],
["Hard stone in the appendix (appendicolith)", "May raise the chance of return" + r(17) + ". Discuss removal"]])}
` },

{ id: "drugs", title: "Medicines and doses", html: `
<h3>Adults: choose one line</h3>
${tbl(["Choice", "Dose", "Limits and how to give"], [
["Bhutan first choice for complicated appendicitis" + r(24), dr("ampicillin") + " 1 g IV every 6 hours + " + dr("metronidazole") + " 7.5 mg/kg IV every 8 hours (60 kg: 450 mg) + " + dr("gentamicin") + " 5 mg/kg IV once a day (60 kg: 300 mg)", "Ampicillin 4 g a day. Metronidazole 500 mg a dose, 1.5 g a day. Gentamicin: one dose a day, short course, lean weight if obese, avoid in kidney disease and pregnancy"],
["Ceftriaxone choice" + r(23, 24), dr("ceftriaxone") + " 2 g IV once a day (or 1 g every 12 hours) + " + dr("metronidazole") + " 500 mg IV or by mouth every 8 hours", "Ceftriaxone 2 g a day here; the label's ceiling is 4 g" + r(28)],
["One-drug choice" + r(23), dr("coamoxiclav") + " 1 g + 200 mg IV every 8 hours", "3 g of the amoxicillin part a day. Over 3–4 minutes, or a drip over 30–40 minutes" + r(32)],
["Very ill" + r(23), dr("piptazo") + " 4 g + 500 mg IV every 6 hours. " + dr("meropenem") + " 1 g IV every 8 hours only if resistant germs are likely", "16 g + 2 g a day, each dose over 30 minutes. Meropenem 3 g a day, each dose over 15–30 minutes" + r(28) + ". Neither was found in the Bhutan list"],
["Tablets when better" + r(23), dr("ciprofloxacin") + " 500 mg every 12 hours + " + dr("metronidazole") + " every 8 hours (500 mg; the Bhutan tablet is 400 mg" + r(27) + "). Or " + dr("coamoxiclav") + " 875 mg + 125 mg every 8 hours", "Ciprofloxacin 1 g a day by mouth. Not in pregnancy without advice. Co-amoxiclav tablets are not in the Bhutan list"],
["Penicillin allergy" + r(23), "Ciprofloxacin + metronidazole as above. IV ciprofloxacin 400 mg every 12 hours" + r(27), "Run each 400 mg over 60 minutes"]])}
<h3>Children</h3>
${tbl(["Medicine", "Dose", "Ceiling", "Example: 20 kg"], [
[dr("ceftriaxone"), "80 mg/kg IV once a day" + r(23), "2 g a day" + r(28), "1,600 mg once a day"],
[dr("metronidazole"), "7.5 mg/kg IV every 8 hours" + r(23), "500 mg a dose" + r(27) + ", 1.5 g a day", "150 mg = 30 mL of 5 mg/mL"],
[dr("ampicillin"), "50 mg/kg IV every 8 hours" + r(23), "2 g a dose, the adult severe-infection dose" + r(27) + ", so 6 g a day", "1 g every 8 hours"],
[dr("gentamicin"), "7 mg/kg IV once a day, 7 days at most" + r(27), "No fixed ceiling found. Use lean weight. Above 40 kg ask a pharmacist", "140 mg = 3.5 mL of 40 mg/mL"],
[dr("coamoxiclav") + " (from 3 months)", "25–50 mg/kg of amoxicillin IV every 8 hours" + r(23, 27), "1 g of amoxicillin a dose, 3 g a day. Drip over 30–40 minutes" + r(32), "500 mg–1 g every 8 hours"],
[dr("ciprofloxacin") + " by mouth (penicillin allergy, or step down)", "15 mg/kg every 12 hours" + r(23), "500 mg a dose, 1 g a day", "300 mg every 12 hours"],
["Metronidazole by mouth" + r(23), "By weight, every 8 hours: 3–under 6 kg 30 mg; 6–under 10 kg 50 mg; 10–under 15 kg 100 mg; 15–under 20 kg 150 mg; 20–under 30 kg 200 mg; 30 kg and over 500 mg", "1.5 g a day. Bhutan's formulary stops at 400 mg a dose by mouth" + r(27), "200 mg every 8 hours"]])}
<p>Use ceftriaxone + metronidazole, or ampicillin + gentamicin + metronidazole, or co-amoxiclav alone. Do not add them all together.</p>
${box("red", "Speed matters", `<ul>
<li><b>Ceftriaxone 2 g</b>: in a drip over about 30 minutes. Doses of 50 mg/kg or more must go as a drip.${r(27, 28)} Never mix it with Ringer's lactate or calcium. Flush the line. Do not give it to a newborn who gets calcium by vein.${r(28)}</li>
<li><b>Metronidazole</b>: comes ready at 5 mg/mL. The label says over 1 hour; the Bhutan formulary says 500 mg over 20 minutes. Never push it. Most in 24 hours: 4 g.${r(27, 28)}</li>
<li><b>Gentamicin once-a-day dose</b>: dilute in 50–200 mL and run over 30 minutes to 2 hours.${r(28)} Use a smaller volume in a small child.</li>
<li><b>Ampicillin</b>: give 1–2 g slowly over at least 10–15 minutes. Faster can cause fits.${r(28)}</li>
<li><b>Ciprofloxacin</b>: 2 mg/mL, over 60 minutes.${r(27)}</li></ul>`)}
<h3>Length</h3>
<ul>
<li>Not drained: 7 days in all (WHO, antibiotics alone).${r(23)} Bhutan gives 5–7 days.${r(24)}</li>
<li>Drained and well: 5 days in all.${r(23)} The 2020 world guideline says 3–5 days after good control of the source.${r(3)}</li>
<li>Child: change to medicine by mouth after 48 hours if better; under 7 days in all.${r(3)}</li></ul>
<h3>Pain and sickness</h3>
${tbl(["Medicine", "Adult", "Child"], [
[dr("paracetamol"), "50 kg or more: 1 g every 6 hours, 4 g a day at most. Under 50 kg: 15 mg/kg, 60 mg/kg a day at most. IV over 15 minutes" + r(27, 28), "10–15 mg/kg every 6 hours" + r(23) + ", 60 mg/kg a day at most, never above the adult dose (20 kg: 300 mg a dose, 1,200 mg a day). IV over 15 minutes" + r(28)],
[dr("morphine"), "2.5–5 mg IV at 1–2 mg a minute, then by effect. Formulary: 5 mg every 4 hours, less if old or frail" + r(27) + ". No fixed daily ceiling: stop if drowsy or breathing is slow", "6 months–12 years: 0.1 mg/kg IV over at least 5 minutes, every 4 hours if needed. 12–18 years: 5 mg" + r(27) + ". Never more than 5 mg a dose. 20 kg: 2 mg"]])}
<p><b>Sources differ on morphine.</b> The Bhutan formulary lists "acute abdomen" as a reason not to give it.${r(27)} A Cochrane review found that pain relief does not hide the diagnosis.${r(33)} Examine first, tell the surgeon, then give small doses. Fast morphine can stop breathing and stiffen the chest.${r(28)} Count breaths after each dose.</p>
<h3>Supply in Bhutan (2025 list)</h3>
${tbl(["Medicine", "Listed for"], [
["Ampicillin 500 mg, gentamicin 40 mg/mL, ceftriaxone <b>250 mg</b>, metronidazole 400 mg tablets, Ringer's lactate, paracetamol tablets and syrup", "All levels, PHC included" + r(26)],
["Metronidazole for the vein, co-amoxiclav injection, ciprofloxacin injection and 500 mg tablets, morphine, paracetamol injection", "District hospital and above" + r(26)],
["Ceftriaxone 1 g, cefotaxime 1 g", "National and regional hospitals only" + r(26)],
["Piperacillin–tazobactam, meropenem, co-amoxiclav tablets", "Not found in the list" + r(26)]])}
<p>With 250 mg vials, a 2 g dose of ceftriaxone takes 8 vials.</p>
` },

{ id: "populations", title: "Special populations", html: `
${tbl(["Group", "What changes"], [
["Child", "Ultrasound first. Needs a hospital with a children's surgeon and anaesthetist. Antibiotics first is the default; early keyhole surgery is for expert teams" + r(1, 2) + ". After recovery the pooled return rate was about 10%, with single studies from 2% to 34%" + r(31) + ". Tumours are very rare and were all neuroendocrine" + r(17)],
["Pregnancy", "Do not plan antibiotics alone. In United States records, 2,646 of 3,600 women treated without surgery went on to fail, and failure raised the odds of early birth or loss" + r(19) + ". European guideline: operate for complicated appendicitis; keyhole up to 20 weeks, keyhole or open after" + r(20) + ". Tilt her to the left. Use ceftriaxone and avoid gentamicin. The Bhutan formulary lists the first 3 months as a reason not to give metronidazole" + r(27) + ", so decide with the obstetrician"],
["35 and over", "Assume a tumour is possible until shown otherwise. Removal at 6–12 weeks, colon check, and every specimen to the laboratory"],
["Kidney disease", "Avoid gentamicin. Ceftriaxone and metronidazole are easier. Ask about the ciprofloxacin dose"],
["Diabetes or weak immunity", "Fewer signs. Scan early and repeat early"],
["Lives far away", "This can favour an earlier operation at a skilled centre. Record a phone number"]])}
` },

{ id: "scenarios", title: "Scenarios and a worked case", html: `
<h3>Worked case: a farmer with a week of pain and a tender lump</h3>
<p>A 46-year-old man, 58 kg, walked down from his village. He has had pain low on the right for 7 days and fever for 4. Temperature 38.4 °C, pulse 98, blood pressure 118/74. There is an 8 cm tender lump low on the right. The rest of the belly is soft.</p>
<ul>
<li><b>Does he need an operation tonight?</b> No. He is stable and the pain is in one place.</li>
<li><b>First dose at the district hospital?</b> Ampicillin 1 g, metronidazole 7.5 × 58 = 435 mg (87 mL of 5 mg/mL) as a drip, and gentamicin 5 × 58 = 290 mg (7.25 mL of 40 mg/mL) diluted and given over at least 30 minutes, if his kidney test is normal.</li>
<li><b>Scan:</b> CT at the referral hospital shows a 6 cm abscess beside the appendix.</li>
<li><b>Next?</b> A drain, because it is over 5 cm. Pus goes for culture and a TB test.</li>
<li><b>Day 2:</b> fever gone, he eats. Change to tablets. Stop on day 5 from the drain, as he is well.</li>
<li><b>Is he finished?</b> No. He is over 35. Colonoscopy at 6–8 weeks and appendix removal at 6–12 weeks.</li>
<li><b>Result:</b> the colonoscopy is clear. The appendix holds a small mucus-making tumour, taken out whole. Without the follow-up visit it would have been missed.</li></ul>
<h3>Short scenarios</h3>
${tbl(["Story", "Thinking", "Action"], [
["Girl, 7 years, 20 kg, 5 days of pain, 2.5 cm pocket, playing in bed", "Small abscess, stable", "Ceftriaxone 1,600 mg once a day + metronidazole 150 mg every 8 hours. Scan again if fever lasts"],
["Man, 28, solid lump, fever settled by day 2", "Phlegmon getting better", "7 days in all. No routine operation. Tell him what return feels like"],
["Woman, 24 weeks pregnant, abscess", "High risk for both", "Surgeon and obstetrician together. Operate, do not wait"],
["Woman, 31, lump, 3 months of fever and weight loss", "Too long for appendicitis", "Chest X-ray, CT, colonoscopy with biopsy for TB and Crohn disease"],
["Man, 62, day 3 of antibiotics, more swelling and vomiting", "Failure or blocked bowel", "Scan now. Drain or operate"]])}
` },

{ id: "complications", title: "Complications and prognosis", html: `
${tbl(["Problem", "How often", "Action"], [
["First treatment fails", "7.2% pooled" + r(5) + "; about 25% in later hospital data" + r(3), "Drain or operate"],
["Comes back", "Adults: 7% to 24% in different reviews" + r(3, 5, 12) + ". Children about 10%" + r(31), "Treat again, then remove"],
["Problems after planned later surgery", "About 10%" + r(8, 12) + ". In the 2025 study 4.8%, against 31.3% after emergency surgery for an abscess" + r(9), "Discuss before choosing"],
["Bowel removed or appendix left behind at early surgery", "10% and 13%" + r(7), "Expert surgeon only"],
["Tumour", "See the next table", "Colon check, removal"],
["Bowel leak to the skin, blocked bowel, sepsis", "No reliable figure found", "Surgical care"]])}
<h3>How often is a tumour hidden?</h3>
${tbl(["Study", "Rate"], [
["Pooled review 2007, all ages" + r(5), "1.2% cancer"],
["Pooled after interval surgery 2021" + r(10), "11%"],
["Finnish trial, ages 18–60, stopped early" + r(8), "12 of 60 (20%), all over 40 at the interim check"],
["2025 study of 370 with an abscess" + r(9), "14.3%; only one person under 35"],
["Uncomplicated appendicitis, same study" + r(9), "1.5%"]])}
<p>Older studies left most appendices in place, so tumours were not seen.</p>
` },

{ id: "followup", title: "Follow-up and counselling", html: `
<h3>Before going home</h3>
<ul>
<li>No fever for a day, eating, pain controlled by tablets, lump smaller, drain out or a clear plan for it.</li>
<li>Written date for review in 1–2 weeks. This is practical advice.</li></ul>
<h3>Dates to set</h3>
${tbl(["Time", "Who", "What"], [
["1–2 weeks", "Everyone", "Pain, fever, weight, lump"],
["6–8 weeks", "Over 40, or any age with weight loss, bleeding or low iron", "Colonoscopy, or CT of the colon" + r(4)],
["6–12 weeks", "35 and over, and others by choice", "Planned removal" + r(1, 2)],
["If colonoscopy or surgery is not available", "35 and over", "Structured follow-up, teach the danger signs, and refer. African experts gave the same advice for places with few resources" + r(2)]])}
<h3>What to tell the patient</h3>
<ul>
<li>"Your appendix burst and your body walled it off. Medicine is the safest first step."</li>
<li>"It can come back. Most returns are in the first months. Come at once for pain low on the right, fever or vomiting."</li>
<li>"You are over 35. We need to check for a growth. Feeling well does not mean you can miss the next visit."</li>
<li>Finish the tablets.</li></ul>
` },

{ id: "images", title: "Images", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Clinical flowcharts", html: `
${F.chart("After the infection has settled", [
F.s("Well at 6 weeks"), F.a,
F.d("Age 35 or over?"), F.a,
F.b([["Yes", F.s("Colon check, then remove the appendix at 6–12 weeks")], ["No", F.d("Pain again, odd scan, weight loss, or low iron?")]]), F.a,
F.b([["Yes", F.s("Investigate and remove")], ["No", F.ok("No routine operation. Explain return signs")]])])}
${F.chart("Lump that does not fit", [
F.s("Long story, weight loss, or no fever"), F.a,
F.d("Cough, sweats or TB contact?"), F.a,
F.b([["Yes", F.s("Chest X-ray and TB tests")], ["No", F.s("CT, then colonoscopy")]]), F.a,
F.s("Take tissue before TB treatment or steroids if the patient is stable"), F.a,
F.b([["TB", F.s("TB treatment")], ["Crohn disease", F.s("Specialist")], ["Cancer", F.e("Surgeon")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
<ul>
<li>Feel the belly again after morphine. The lump is easier to find.</li>
<li>Do not watch and wait unless the rest of the belly is soft.</li>
</ul>
${tbl(["Mistake", "Why it harms", "Do this"], [
["Calling spreading pain \"just the mass\"", "Peritonitis is missed", "Examine the whole belly every few hours"],
["Tablets and home from a PHC", "Abscess grows, sepsis", "First dose and transfer"],
["No colon check in a 50-year-old", "Missed cancer", "Book it before discharge"],
["Ceftriaxone in the same line as Ringer's lactate", "Crystals with calcium", "Flush, or use another line"],
["Steroids before TB is ruled out", "TB spreads", "Tissue first"],
["Appendix not sent to the laboratory", "Tumour or TB missed", "Send every one"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is the difference between a phlegmon and an abscess?", "A phlegmon is a solid inflamed lump. An abscess holds a pocket of pus. A scan tells them apart.")}
${qa("Intern/MO", "Which findings mean operate now?", "Guarding all over the belly, shock, or free gas.")}
${qa("Intern/MO", "Give Bhutan's first-choice antibiotics for a 60 kg adult.", "Ampicillin 1 g every 6 hours, metronidazole 450 mg every 8 hours, gentamicin 300 mg once a day, for 5–7 days. Check the kidneys first.")}
${qa("Intern/MO", "What ceftriaxone and metronidazole doses does a 30 kg child need?", "Ceftriaxone 80 × 30 = 2,400 mg, so the 2 g ceiling applies, once a day over 30 minutes. Metronidazole 225 mg every 8 hours.")}
${qa("Specialist", "When do you drain?", "Consider it at 3–5 cm, above all if the patient is not improving. Drain above 5 cm.")}
${qa("Specialist", "What did the Finnish trial of early keyhole surgery find?", "Fewer returns to hospital (3% against 27%), but bowel removal in 10% and part of the appendix left in 13%, in expert hands.")}
${qa("Specialist", "Why did the age for planned removal fall to 35?", "In 370 people with an abscess, 14.3% had a tumour and only one was under 35. The 2025 world guideline therefore advises removal from 35.")}
${qa("Viva", "A needle into the lump brings out mucus. What now?", "Think of a mucus-making tumour of the appendix. Stop, do not burst it, get CT and a surgical opinion.")}
${qa("Viva", "A 30-year-old with a lump and 3 months of sweats: what must you not do?", "Do not start steroids for supposed Crohn disease. Look for TB with a chest X-ray, colonoscopy and tissue.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Podda M, et al. Diagnosis and treatment of acute appendicitis: 2025 edition of the WSES Jerusalem guidelines. JAMA Surg 2026;161:283–295. <a href="https://doi.org/10.1001/jamasurg.2025.6218" target="_blank" rel="noopener">doi</a></li>
<li id="ref-2">Giuffrida M, et al. African Delphi consensus on the WSES Jerusalem guidelines for appendicitis. J Clin Med 2026;15:9432. <a href="https://doi.org/10.3390/jcm15239432" target="_blank" rel="noopener">doi</a></li>
<li id="ref-3">Di Saverio S, et al. Diagnosis and treatment of acute appendicitis: 2020 update of the WSES Jerusalem guidelines. World J Emerg Surg 2020;15:27. <a href="https://doi.org/10.1186/s13017-020-00306-3" target="_blank" rel="noopener">doi</a></li>
<li id="ref-4">Salö M, et al. Swedish national guidelines for acute appendicitis. BJS Open 2025;9:zrae165. <a href="https://doi.org/10.1093/bjsopen/zrae165" target="_blank" rel="noopener">doi</a></li>
<li id="ref-5">Andersson RE, Petzold MG. Nonsurgical treatment of appendiceal abscess or phlegmon: a systematic review and meta-analysis. Ann Surg 2007;246:741–8. <a href="https://doi.org/10.1097/sla.0b013e31811f3f9f" target="_blank" rel="noopener">doi</a></li>
<li id="ref-6">Zhou S, et al. Early versus delayed appendicectomy for appendiceal phlegmon or abscess. Cochrane Database Syst Rev 2024: CD011670. <a href="https://doi.org/10.1002/14651858.CD011670.pub3" target="_blank" rel="noopener">doi</a></li>
<li id="ref-7">Mentula P, et al. Laparoscopic surgery or conservative treatment for appendiceal abscess in adults? A randomized controlled trial. Ann Surg 2015;262:237–242. <a href="https://doi.org/10.1097/sla.0000000000001200" target="_blank" rel="noopener">doi</a></li>
<li id="ref-8">Mällinen J, et al. Risk of appendiceal neoplasm in periappendicular abscess: a randomized clinical trial (Peri-APPAC). JAMA Surg 2019;154:200–207. <a href="https://doi.org/10.1001/jamasurg.2018.4373" target="_blank" rel="noopener">doi</a></li>
<li id="ref-9">Salminen R, et al. Appendiceal tumor prevalence in patients with periappendicular abscess. JAMA Surg 2025;160:526–534. <a href="https://doi.org/10.1001/jamasurg.2025.0312" target="_blank" rel="noopener">doi</a></li>
<li id="ref-10">Peltrini R, et al. Risk of appendiceal neoplasm after interval appendectomy: systematic review and meta-analysis. Surgeon 2021;19:e549. <a href="https://doi.org/10.1016/j.surge.2021.01.010" target="_blank" rel="noopener">doi</a></li>
<li id="ref-11">Teixeira FJR, et al. Acute appendicitis, inflammatory appendiceal mass and the risk of a hidden malignant tumor. World J Emerg Surg 2017;12:12. <a href="https://doi.org/10.1186/s13017-017-0122-9" target="_blank" rel="noopener">doi</a></li>
<li id="ref-12">Darwazeh G, et al. A systematic review of perforated appendicitis and phlegmon: interval appendectomy or wait-and-see? Am Surg 2016;82:11–15. <a href="https://doi.org/10.1177/000313481608200107" target="_blank" rel="noopener">doi</a></li>
<li id="ref-13">Zerem E, et al. Percutaneous drainage with antibiotics versus antibiotics alone for appendiceal abscess. Surg Endosc 2007;21:461–6. <a href="https://doi.org/10.1007/s00464-006-9005-y" target="_blank" rel="noopener">doi</a></li>
<li id="ref-14">Cirocchi R, et al. Therapeutic decision-making in appendiceal abscess: 2025 Italian consensus conference. Surgery 2026;198:110470. <a href="https://doi.org/10.1016/j.surg.2026.110470" target="_blank" rel="noopener">doi</a></li>
<li id="ref-15">Kumar SS, et al. SAGES guideline for the diagnosis and treatment of appendicitis. Surg Endosc 2024;38:2974–94. <a href="https://doi.org/10.1007/s00464-024-10813-y" target="_blank" rel="noopener">doi</a></li>
<li id="ref-16">Hall NJ, et al. Active observation versus interval appendicectomy after successful non-operative treatment of an appendix mass in children (CHINA). Lancet Gastroenterol Hepatol 2017;2:253–260. <a href="https://doi.org/10.1016/s2468-1253(16)30243-6" target="_blank" rel="noopener">doi</a></li>
<li id="ref-17">Sulkowski JP, et al. Interval appendectomy practices for complicated appendicitis in children: a systematic review from the APSA committee. Pediatr Surg Int 2026;42:205. <a href="https://doi.org/10.1007/s00383-026-06445-z" target="_blank" rel="noopener">doi</a></li>
<li id="ref-18">van Amstel P, et al. Management of appendiceal mass and abscess in children. Surg Endosc 2020;34:5234–49. <a href="https://doi.org/10.1007/s00464-020-07822-y" target="_blank" rel="noopener">doi</a></li>
<li id="ref-19">Ashbrook M, et al. Management of complicated appendicitis during pregnancy in the US. JAMA Netw Open 2022;5:e227555. <a href="https://doi.org/10.1001/jamanetworkopen.2022.7555" target="_blank" rel="noopener">doi</a></li>
<li id="ref-20">Adamina M, et al. EAES rapid guideline: appendicitis in pregnancy. Surg Endosc 2022;36:8699–8712. <a href="https://doi.org/10.1007/s00464-022-09625-9" target="_blank" rel="noopener">doi</a></li>
<li id="ref-21">Kedia S, et al. Differentiating Crohn's disease from intestinal tuberculosis. World J Gastroenterol 2019;25:418–432. <a href="https://doi.org/10.3748/wjg.v25.i4.418" target="_blank" rel="noopener">doi</a></li>
<li id="ref-22">Singh MK, et al. Tuberculosis of the appendix. Postgrad Med J 1987;63:855.</li>
<li id="ref-23">World Health Organization. The WHO AWaRe antibiotic book. Geneva, 2022: intra-abdominal infections, appendicitis, adults and children; pain and fever doses.</li>
<li id="ref-24">Ministry of Health, Bhutan. National Antibiotic Guideline 2018: intra-abdominal infections, complicated appendicitis.</li>
<li id="ref-25">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024: section on acute appendicitis.</li>
<li id="ref-26">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
<li id="ref-27">Ministry of Health, Bhutan. National Essential Medicines Formulary 2022: antibacterials, paracetamol, morphine.</li>
<li id="ref-28">US Food and Drug Administration. Prescribing information for ceftriaxone, metronidazole, gentamicin, ampicillin, piperacillin–tazobactam, meropenem, morphine and acetaminophen injection (read Jan 2027).</li>
<li id="ref-29">Kumar S, Jain S. Treatment of appendiceal mass: prospective, randomized clinical trial. Indian J Gastroenterol 2004;23:165–7.</li>
<li id="ref-30">Blakely ML, et al. Early vs interval appendectomy for children with perforated appendicitis. Arch Surg 2011;146:660–5. <a href="https://doi.org/10.1001/archsurg.2011.6" target="_blank" rel="noopener">doi</a></li>
<li id="ref-31">Zhang S, et al. Non-operative management of appendiceal abscess in children: a systematic review. Ann Med 2025;57:2566875. <a href="https://doi.org/10.1080/07853890.2025.2566875" target="_blank" rel="noopener">doi</a></li>
<li id="ref-32">Health Products Regulatory Authority, Ireland. Product information: co-amoxiclav 1000 mg/200 mg powder for injection. <a href="https://assets.hpra.ie/products/Human/24804/Licence_PA2220-002-002_15012025105233.pdf" target="_blank" rel="noopener">link</a></li>
<li id="ref-33">Manterola C, et al. Analgesia in patients with acute abdominal pain. Cochrane Database Syst Rev 2011: CD005660. <a href="https://doi.org/10.1002/14651858.CD005660.pub3" target="_blank" rel="noopener">doi</a></li>
</ol>
<p>Reference 29 is the Indian trial: of 60 patients, those treated without any operation had the shortest stay, and 2 of 20 had a return over about 33 months.${r(29)}</p>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Item", "Status", "Note"], [
["Needed parts read in the full text", "<span class='pass'>Yes</span>", "2, 3, 4, 11, 19, 23–28, 32"],
["Read as an abstract or summary only", "<span class='flag'>Abstract</span>", "1, 5–10, 12–18, 20–22, 29–31, 33. The 2025 world guideline wording was read through paper 2"],
["Adult doses", "<span class='pass'>Checked</span>", "Bhutan antibiotic guideline against the WHO book. The differences are shown"],
["Child doses", "<span class='pass'>Checked</span>", "WHO book against the Bhutan formulary or a label. Ciprofloxacin and metronidazole by mouth rest mainly on the WHO book"],
["No trial behind it", "<span class='flag'>Gap</span>", "The 24–48 hour limit for failure, the colour groups, and review at 1–2 weeks"],
["Morphine", "<span class='flag'>Sources differ</span>", "The Bhutan formulary warns against it in an acute abdomen; trials do not support that fear. The rate of 1–2 mg a minute is from its heart attack dose"],
["Bhutan figures", "<span class='flag'>Not available</span>", "No local rate of appendix mass found"],
["Calculator", "<span class='pass'>Tested</span>", "appmasscalc"]], "qc")}
` }
]
});
})();
