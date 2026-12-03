/* Child abuse and neglect — recognition and first response. NEW disease (batch N-8, 4 Dec 2026).
   Sources read directly: The Child Care and Protection Act of Bhutan 2011 (ADB-hosted English PDF, read in browser: s.59 child in
   difficult circumstances incl. abused or exploited; s.60 any person who believes a child is in difficult circumstances shall inform
   the police or a child welfare officer; s.61 police inform the child welfare officer; s.67 parents informed within 24 h; s.221–224
   offences; s.237 confidentiality); Bhutan STG 2024 (mental health section: violence/abuse/neglect as risk factors; helpline 1098
   for women and child protection issues; PEMA helpline); Bhutan national HIV guideline 2024 (PEP: TDF+3TC+DTG for 28 days, first dose
   as soon as possible and within 72 h); NICE CG89 Child maltreatment: when to suspect (updated Dec 2025, recommendations 1.1–1.5 read
   in browser); WHO 2017 Responding to children and adolescents who have been sexually abused (WHO publication page and news summary:
   HIV PEP within 72 h, emergency contraception within 120 h, STI presumptive treatment, hepatitis B/HPV vaccination); Bhutan NEML 2025
   (levonorgestrel 1.5 mg; ceftriaxone; azithromycin; metronidazole). */
registerPage({
id: "child-abuse",
title: "Child Abuse & Neglect: Recognise and Respond",
subtitle: "Physical abuse, sexual abuse, emotional abuse and neglect are more common than we think and often present as an ordinary injury or illness. Know the warning signs, look at the whole child, document carefully, treat injuries, keep the child safe and inform the police or a child welfare officer as Bhutan's law requires",
age: "Children & adolescents (under 18)", specs: ["paeds", "emerg", "psych", "ph", "obg"],
keywords: ["child abuse", "child maltreatment", "non-accidental injury", "NAI", "physical abuse", "sexual abuse", "child sexual abuse", "emotional abuse", "neglect", "abusive head trauma", "shaken baby", "bruising in non-mobile infant", "fabricated or induced illness", "child protection", "safeguarding", "Child Care and Protection Act 2011", "child welfare officer", "1098 helpline", "NCWC", "PEP after sexual assault", "emergency contraception"],
related: ["headinjury-child", "trauma-child", "burns-child", "fracture-adult", "sti-adult", "hiv-child", "ptsd-adult", "depression-adult", "contraception-adult", "sam-child", "devdelay-child"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Most abused children are brought by a caregiver for something else — a bruise, a burn, a fracture, poor growth, a behaviour change. The clue is usually an <b>explanation that does not fit</b> the injury or the child's age and development. Your duty is to notice, treat, protect, record and report — not to investigate or prove who did it.</p>
<div class="glance">
<div><h4>Suspect</h4><p><b>Any bruise in a baby who is not yet mobile</b>; patterned marks (hand, belt, stick, bite); burns with clear edges; fractures with no good story; delay in seeking care; changing stories (NICE).</p></div>
<div><h4>Sexual abuse</h4><p>Genital injury, STI or pregnancy in a young child, sexualised behaviour, disclosure — <b>believe and listen</b>.</p></div>
<div><h4>Neglect</h4><p>Faltering growth, untreated illness, missed vaccines, poor hygiene, unsupervised injuries.</p></div>
<div><h4>Treat</h4><p>Injuries first; HIV PEP within 72 h, emergency contraception within 120 h, STI prophylaxis after sexual abuse (WHO).</p></div>
<div><h4>Report</h4><p>Bhutan law: <b>any person</b> who believes a child is abused <b>shall inform the police or a child welfare officer</b> (CCPA 2011 s.60). Helpline <b>1098</b>.</p></div>
<div><h4>Protect</h4><p>Admit if the child is not safe to go home; involve the senior doctor and social worker.</p></div>
</div>
${box("bt", "Bhutan note", `<p><b>Child Care and Protection Act of Bhutan 2011</b>: a child who is abused or exploited, or whose carer is unfit, is a "child in difficult circumstances" (s.59); <b>any person</b> of that opinion <b>shall inform the police or a child welfare officer</b> (s.60); the police then inform the child welfare officer (s.61), and records are confidential (s.237). Bhutan STG 2024 gives <b>1098</b> as the number to report or seek services for women and child protection. The National Commission for Women and Children (NCWC) coordinates child protection; hospital social workers and protection focal persons can help. Sexual abuse care follows the Bhutan HIV guideline for PEP (TDF + 3TC + DTG for 28 days) and NEML levonorgestrel 1.5 mg for emergency contraception. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Types of maltreatment", html: `
${tbl(["Type", "What it is", "Typical signs"], [
["<b>Physical abuse</b>", "Hitting, shaking, burning, biting, throwing, poisoning", "Unexplained or patterned bruises, burns, fractures, head injury in infants"],
["<b>Sexual abuse</b>", "Any sexual activity with a child, including exploitation and images", "Disclosure, anogenital injury or bleeding, STI, pregnancy, sexualised behaviour"],
["<b>Emotional abuse</b>", "Persistent rejection, threats, humiliation, witnessing domestic violence", "Anxiety, withdrawal, self-harm, developmental or behavioural problems"],
["<b>Neglect</b>", "Failure to provide food, care, supervision, health care, education", "Faltering growth, untreated illness, missed vaccines, repeated accidents"],
["<b>Fabricated or induced illness</b>", "A carer invents or causes illness", "Symptoms seen only by the carer; tests that do not fit; recovery when separated"]])}
<p>The Bhutan STG lists violence, abuse, neglect and adverse childhood experiences as risk factors for mental illness.${r(2)}</p>
` },

{ id: "patho", title: "Why it happens and why it matters", html: `
${F.chart("Risk and harm", [F.s("Risks: carer stress, alcohol, mental illness, domestic violence, poverty, isolation, child disability, previous abuse"), F.a, F.e("Maltreatment — often repeated and escalating"), F.a, F.e("Injury, brain damage, death (especially infants with head injury)"), F.a, F.e("Long-term: depression, PTSD, substance use, self-harm, poor school and health"), F.a, F.ok("Early recognition and protection break the cycle")])}
<p>A minor 'sentinel' injury in a baby (a small bruise or mouth injury) often comes before serious abuse — recognising it can save a life (NICE).${r(3)}</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Bhutan (CCPA 2011 / STG)", "NICE CG89", "WHO 2017", "This guide"], [
["Who reports", "Any person shall inform police or child welfare officer", "Discuss with a named safeguarding professional; refer to children's social care", "Follow national law; child's safety first", "Inform the police or child welfare officer; tell your senior and social worker"],
["Threshold", "Opinion that a child is abused or exploited", "'Consider' (keep in mind, seek more information) vs 'Suspect' (serious concern — refer)", "—", "NICE terms help decide; when in doubt, discuss and report"],
["HIV PEP", "TDF+3TC+DTG 28 days, within 72 h (HIV guideline)", "—", "Within 72 h, 28 days (strong)", "Bhutan regimen"],
["Emergency contraception", "Levonorgestrel 1.5 mg on NEML", "—", "Within 120 h after penile–vaginal rape (strong)", "Levonorgestrel 1.5 mg as soon as possible"]])}
<p>CCPA 2011;${r(1)} NICE CG89;${r(3)} WHO 2017;${r(4)} Bhutan HIV guideline.${r(5)}</p>
` },

{ id: "presentation", title: "When to suspect (NICE CG89)", html: `
${tbl(["Finding", "Suspect maltreatment if…"], [
["<b>Bruises</b>", "In a child who is not independently mobile; multiple or clustered; same shape; on ears, face, neck, buttocks, trunk, genitals; shaped like a hand, ligature, stick, grip or teeth"],
["<b>Bites</b>", "Human bite mark unlikely from a young child"],
["<b>Burns and scalds</b>", "On soles, palms, buttocks, back; clear edges (immersion, 'glove and stocking'); cigarette-sized round burns; explanation unsuitable"],
["<b>Fractures</b>", "No predisposing bone disease and absent or unsuitable explanation; fractures of different ages; rib fractures in infants"],
["<b>Head injury</b>", "Intracranial injury under 3 years without major accidental trauma, especially with retinal haemorrhages, rib or long-bone fractures, or multiple subdural haemorrhages"],
["<b>Eye</b>", "Retinal haemorrhages without major trauma or a medical cause"],
["<b>Abdomen/chest, spine</b>", "Visceral or spinal injury without major accidental trauma"],
["<b>Sexual</b>", "Anogenital injury; gonorrhoea, chlamydia, syphilis, herpes, hepatitis C, HIV or trichomonas under 13 (unless from birth or clear non-sexual route); pregnancy in a young adolescent"],
["<b>Neglect</b>", "Persistent failure to provide food, hygiene, clothing, medical care or supervision; faltering growth corrected in hospital"],
["<b>History</b>", "Delay in seeking care, changing or inconsistent stories, explanation not fitting development, repeated injuries, carer's unusual reaction"]])}
<p>From NICE CG89 recommendations 1.1–1.5.${r(3)}</p>
<h3>The typical patient</h3>
<p>A 4-month-old girl is brought to the emergency room in Phuentsholing because she is "not feeding". The mother says she rolled off the bed yesterday. There are three small bruises on the left cheek and ear and a torn frenulum; she cannot yet roll. <b>Suspected physical abuse — bruising in a non-mobile infant</b>: she is admitted, the senior doctor and social worker are told, a careful record and body map are made, head CT shows a thin subdural haemorrhage, a skeletal survey shows two healing rib fractures, the eyes are examined, clotting and platelets are normal, and the police and child welfare officer are informed under the Child Care and Protection Act. Her siblings are checked too.</p>
` },

{ id: "ddx", title: "Medical mimics — exclude, but do not delay protection", html: `
${tbl(["Mimic", "How to tell"], [
["Bleeding disorders (haemophilia, ITP, vitamin K deficiency)", "Platelets, PT/APTT; bleeding elsewhere; family history"],
["Osteogenesis imperfecta, rickets", "Blue sclerae, family history, bone X-ray features, calcium/phosphate/ALP"],
["Mongolian (congenital dermal) spots", "Present from birth, blue-grey, do not change over days, sacral or buttock"],
["Accidental injury", "Mobile child, bony prominences (forehead, shins), consistent story"],
["Folk practices (cupping, coining, moxibustion)", "Explained openly; still advise on harm"],
["Skin infection or eczema", "Impetigo can look like cigarette burns — clinical course"],
["Lichen sclerosus, threadworms, irritant dermatitis", "Anogenital redness without injury"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["Full blood count, platelets, PT, APTT", "Any child with unexplained bruising or bleeding"],
["Skeletal survey", "Suspected physical abuse under 2 years (repeat views at 11–14 days)"],
["CT head", "Suspected abuse under 1 year, or any child with neurological signs"],
["Eye examination (fundoscopy by an ophthalmologist)", "Head injury in an infant"],
["Liver enzymes, amylase, urine dipstick", "Possible abdominal injury"],
["Calcium, phosphate, ALP, vitamin D", "Fractures"],
["STI tests, HIV, hepatitis B, syphilis, pregnancy test", "Sexual abuse"],
["Growth chart, developmental assessment", "Neglect"],
["Photographs (with consent) and a body map", "All — part of the record"]])}
` },

{ id: "staging", title: "Concern level and first-response tool", html: `
<p>Tick what you found. The tool separates "consider" from "suspect" (NICE wording) and lists the actions, Bhutan reporting step and medical treatment after sexual abuse.</p>
<div class="calc" data-calc="abusecheck"></div>
` },

{ id: "manage", title: "What to do", html: `
<h3>1. Safety and treatment first</h3>
<ul><li>ABC, treat injuries and pain. Admit if the child is unsafe or needs investigation — "for observation" is enough explanation to the family at first.</li></ul>
<h3>2. Listen and record</h3>
<ul><li>If the child discloses: listen calmly, believe, do not ask leading questions, do not promise secrecy; write down the child's exact words.</li><li>Record who brought the child, the history in the carer's words, times, a full examination with a body map and measurements, and photographs with consent. Sign and date.</li></ul>
<h3>3. Tell and report</h3>
<ul><li>Discuss with the senior doctor and the hospital social worker or protection focal person.</li><li><b>Inform the police or a child welfare officer</b> (CCPA 2011 s.60); helpline 1098 for advice. Keep records confidential (s.237).</li><li>Check the safety of siblings and other children in the home.</li></ul>
<h3>4. After sexual abuse (WHO 2017 / Bhutan HIV guideline)</h3>
<ul><li>Examine with a trained clinician and a chaperone, ideally once; do not repeat examinations unnecessarily.</li><li><b>HIV PEP</b> within 72 h: TDF + 3TC + DTG for 28 days (weight-appropriate formulations for children; see HIV pages).</li><li><b>Emergency contraception</b> within 120 h for girls after penile–vaginal rape: levonorgestrel 1.5 mg once (NEML).</li><li><b>STI prophylaxis</b> where testing is not feasible: e.g. ceftriaxone + azithromycin + metronidazole (adolescent doses as STI page).</li><li><b>Hepatitis B vaccination</b> (and HPV vaccine as per national programme); tetanus if wounds.</li><li>First-line psychological support; mental-health follow-up for PTSD and depression.</li></ul>
<h3>5. Neglect</h3>
<ul><li>Treat the medical problem; involve social services and the health assistant; plan follow-up visits; support the family (poverty, alcohol, mental illness) while keeping the child safe.</li></ul>
` },

{ id: "drugs", title: "Medicines after sexual abuse", html: `
${tbl(["Medicine (NEML)", "Dose", "Notes"], [
[dr("tld", "TDF + 3TC + DTG (TLD)"), "Adult/adolescent 30 kg+: 1 tablet daily for 28 days", "Start within 72 h (Bhutan HIV guideline); child doses by weight — HIV in children page"],
["Levonorgestrel 1.5 mg", "1.5 mg once, as soon as possible (within 120 h)", "After penile–vaginal rape (WHO)"],
[dr("ceftriaxone"), "Adolescent 500 mg–1 g IM once (per STI page)", "Gonorrhoea prophylaxis"],
[dr("azithromycin"), "Adolescent 1 g orally once", "Chlamydia prophylaxis"],
[dr("metronidazole"), "Adolescent 2 g orally once (or 500 mg twice daily 7 days)", "Trichomonas prophylaxis"],
[dr("hepb_vaccine", "Hepatitis B vaccine"), "Course as per national schedule", "If not fully vaccinated"]])}
<p>PEP regimen: Bhutan HIV guideline 2024;${r(5)} indications and timing: WHO 2017;${r(4)} STI doses: see the STI page (WHO 2024 / Bhutan STG).</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "What changes"], [
["<b>Infants</b>", "Any bruise in a non-mobile baby is abuse until proven otherwise; head injury is the main cause of death"],
["<b>Children with disability</b>", "Higher risk; communication barriers — involve someone they trust"],
["<b>Adolescents</b>", "Consider exploitation, trafficking, dating violence, online abuse; respect confidentiality but explain its limits"],
["<b>Pregnant adolescents</b>", "Consider sexual abuse, especially young girls or power imbalance (NICE)"],
["<b>Children in institutions (monasteries, boarding schools)</b>", "Same duty to report; abuse of trust"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Family wants to take the child home before the work-up", "Explain the medical need; involve the senior and police/child welfare officer if the child is at risk"],
["Child asks you to keep a secret", "Say kindly that you cannot, because you must keep them safe; explain who you will tell"],
["Carer becomes angry", "Stay calm, ensure staff safety, call security/police if needed"],
["Unsure whether it is abuse", "Discuss with a senior; record 'consider' findings and review; when in doubt, report"],
["Suspected abuser is a staff member or teacher", "Same duty to report; inform the head of the institution and police"]])}
` },

{ id: "complications", title: "Complications", html: `
<ul><li>Death and disability, especially after abusive head trauma.</li><li>Repeat abuse if missed (and abuse of siblings).</li><li>Pregnancy, HIV and other STIs after sexual abuse.</li><li>PTSD, depression, self-harm, substance use, behavioural and learning problems.</li></ul>
` },

{ id: "followup", title: "Follow-up", html: `
<ul><li>Joint plan with child welfare officer, social worker and family where safe.</li><li>Repeat skeletal survey at 11–14 days if done.</li><li>After sexual abuse: HIV and syphilis tests at 6 weeks and 3 months; PEP adherence; pregnancy test.</li><li>Mental-health follow-up; school and community support.</li></ul>
` },

{ id: "images", title: "Images", html: `
<p>No clinical images of abused children are used, to protect their dignity. The image below shows a common mimic that must not be mistaken for bruising.</p>
${fig({ title: "Congenital dermal melanocytosis (Mongolian spot)", src: "images/mongolian-spot.jpg", mod: "Clinical photograph", ctx: "Infant", loc: "Lower back and buttocks", find: "Flat blue-grey patch, present from birth, unchanged over days", interp: "Normal birthmark, very common in Asian babies — record it at the first newborn check so it is not mistaken for abuse", by: "abby lu", page: "https://commons.wikimedia.org/wiki/File:Mongolianspotphoto.jpg", lic: "CC BY 2.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Concern about a child", [F.s("Treat injuries; keep the child safe"), F.a, F.d("Suspect (serious concern) or consider (alerting feature)?"), F.a, F.b([["Consider", F.s("Look for more information, discuss with a senior, record, review")], ["Suspect", F.e("Admit if unsafe; full record; senior + social worker")]]), F.a, F.e("Inform police or child welfare officer (CCPA s.60); 1098"), F.a, F.d("Sexual abuse?"), F.a, F.b([["Yes", F.e("PEP within 72 h; EC within 120 h; STI prophylaxis; hep B vaccine; psychological support")], ["No", F.ok("Investigations as indicated; follow-up plan")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Accepting 'fell off the bed' for a non-mobile infant's bruises", "Child returned to danger", "Bruising in a non-mobile baby = suspect abuse"],
["Repeated interviews and examinations", "Re-traumatises the child", "One skilled interview and examination"],
["Not recording exact words", "Weak protection and legal case", "Write the child's own words"],
["Waiting to be 'sure' before reporting", "Delay", "Report on reasonable concern — the law asks for opinion, not proof"],
["Forgetting PEP and emergency contraception", "HIV and pregnancy", "Time-limited: 72 h and 120 h"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What makes a bruise in an infant suspicious?", "Any bruise in a baby who is not independently mobile, or bruises on non-bony areas, clusters or patterned marks (NICE).")}
${qa("Intern/MO", "What does Bhutan law require when you think a child is abused?", "Any person shall inform the police or a child welfare officer (Child Care and Protection Act 2011, s.60); helpline 1098.")}
${qa("Intern/MO", "Time limits for HIV PEP and emergency contraception after rape?", "PEP within 72 hours (28 days of TDF+3TC+DTG); emergency contraception within 120 hours (levonorgestrel 1.5 mg).")}
${qa("Specialist", "Which investigations for suspected physical abuse in a 6-month-old?", "FBC, platelets, clotting; skeletal survey (repeat at 11–14 days); CT head; ophthalmology for retinal haemorrhages; liver enzymes, amylase, urine.")}
${qa("Specialist", "What is the difference between 'consider' and 'suspect' in NICE CG89?", "Consider: maltreatment is one possible explanation — seek more information and review. Suspect: serious level of concern — refer to child protection services.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Royal Government of Bhutan. The Child Care and Protection Act of Bhutan, 2011 (sections 59–61, 67, 221–224, 237). <a href="https://lpr.adb.org/resource/child-care-and-protection-act-bhutan-2011" target="_blank" rel="noopener">lpr.adb.org</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — mental health section (risk factors; helpline 1098).</li>
<li id="ref-3">National Institute for Health and Care Excellence. Child maltreatment: when to suspect maltreatment in under 18s. Clinical guideline CG89 (2009, updated December 2025). <a href="https://www.nice.org.uk/guidance/cg89" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-4">World Health Organization. Responding to children and adolescents who have been sexually abused: WHO clinical guidelines. Geneva: WHO; 2017. ISBN 9789241550147. <a href="https://www.who.int/publications/i/item/9789241550147" target="_blank" rel="noopener">who.int</a></li>
<li id="ref-5">Ministry of Health, Bhutan. National guideline for HIV care and treatment 2024 — post-exposure prophylaxis.</li>
<li id="ref-6">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan CCPA 2011", "<span class='pass'>Read directly</span>", "Full Act (ADB copy) — reporting duty s.60"],
["Bhutan STG 2024 / HIV guideline 2024", "<span class='pass'>Read directly</span>", "Helpline 1098; PEP regimen and timing"],
["NICE CG89", "<span class='pass'>Read directly</span>", "Recommendations 1.1–1.5 (browser)"],
["WHO 2017", "<span class='unv'>Not read</span>", "Publication page and summary only; full PDF not read. PEP/EC timing agrees with Bhutan HIV guideline and NEML"],
["Skeletal survey repeat interval, investigation set", "<span class='unv'>Not read</span>", "Standard child-protection practice; not in the NICE recommendations read"],
["Images", "<span class='pass'>Checked</span>", "No abuse photographs (dignity); one licensed mimic image (Mongolian spot)"],
["Calculator", "<span class='pass'>Tested</span>", "abusecheck"]], "qc")}` }
]
});
