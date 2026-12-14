/* Intimate partner violence (domestic violence) — NEW (batch N-103, 14 Dec 2026).
   Related: assault-medicolegal, child-abuse, depression-adult, ptsd-adult, alcohol-adult, substance-use-adult, antenatal-care,
   contraception-adult, anxiety-adult.
   Sources read: Bhutan STG 2024 — no IPV section (searched 'violence': only aggression in psychiatry). Merck Manual Professional,
   Intimate partner violence (definitions, physical/sexual/psychological/economic abuse, coercive control, health effects incl. chronic
   disease, injuries — head, neck/strangulation, thorax, defensive forearm fractures; children exposed; routine enquiry phrasing; ask
   alone; document carefully incl. photographs; risk greatest when leaving; protection orders; STI/pregnancy prevention after sexual
   violence). NICE PH50 Domestic violence and abuse (trained staff ask in antenatal, postnatal, sexual health, mental health, substance
   services; professional confidential interpreters; referral pathways; confidentiality limits; child protection; safety planning).
   WHO LIVES first-line support (Listen, Inquire, Validate, Enhance safety, Support) — described from WHO 2014 handbook, not re-read
   (marked). Marked: Bhutan law/services (Domestic Violence Prevention Act 2013, NCWC, RENEW, police Women and Child Protection Unit),
   strangulation imaging, risk thresholds (expert/local). No image used. */
registerPage({
id: "intimate-partner-violence",
title: "Intimate partner violence (domestic violence)",
subtitle: "Physical, sexual, emotional or economic abuse and controlling behaviour by a current or former partner. It is common, mostly affects women, and shows up in clinics as injuries, chronic pain, depression, self-harm, alcohol problems, pregnancy complications and repeated visits. Health workers are often the first people a victim tells.",
age: "Adolescents and adults (all genders)", specs: ["emerg", "obg", "psych", "medicine"],
keywords: ["intimate partner violence", "IPV", "domestic violence", "domestic abuse", "wife beating", "spousal abuse", "gender-based violence", "GBV", "coercive control", "strangulation", "violence in pregnancy", "safety plan", "LIVES", "Domestic Violence Prevention Act", "RENEW", "NCWC", "battered woman"],
related: ["assault-medicolegal", "child-abuse", "depression-adult", "ptsd-adult", "alcohol-adult", "substance-use-adult", "antenatal-care", "contraception-adult", "anxiety-adult"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Ask about violence <b>in private</b>, routinely in antenatal, mental health, alcohol and injury care (NICE PH50; Merck).${r(1)}${r(2)} Respond with first-line support — <b>listen, ask about needs, validate, enhance safety, support/refer</b> (WHO LIVES).${r(3)} Strangulation, weapons, threats to kill, escalating violence, pregnancy and <b>recent separation</b> mark high risk of homicide (Merck).${r(1)} Document carefully.</p>
<div class="glance">
<div><h4>Common</h4><p>Under-reported; most victims are women.</p></div>
<div><h4>Ask</h4><p>Alone, non-judgemental.</p></div>
<div><h4>Danger</h4><p>Strangulation, weapon, leaving.</p></div>
<div><h4>Respond</h4><p>LIVES; safety plan.</p></div>
<div><h4>Children</h4><p>Often also abused — protect.</p></div>
<div><h4>Record</h4><p>Body map; their own words.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 has no section on intimate partner violence ${r(4)}. Bhutan's Domestic Violence Prevention Act 2013 defines physical, sexual, emotional and economic violence and allows protection orders; the National Commission for Women and Children (NCWC), RENEW (Respect, Educate, Nurture and Empower Women) and the Royal Bhutan Police Women and Child Protection Units provide shelter, counselling and legal help ${LB.loc()}. Alcohol is involved in many cases ${LB.loc()}. One-Stop Crisis Centres operate at JDWNRH and regional hospitals ${LB.loc()}. Ask with a professional, not a family member, interpreting — communities are small.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Forms of abuse", html: `
${tbl(["Form", "Examples (Merck)"], [
["Physical", "Hitting, kicking, burning, strangling, weapon use"],
["Sexual", "Forced sex, coercion, refusing contraception or condoms"],
["Psychological / emotional", "Threats, humiliation, isolation from family and friends, stalking"],
["Economic", "Taking earnings, preventing work, controlling all money"],
["Coercive control", "A pattern of domination across all of these"]])}
<p>Men and people in same-sex relationships are also affected; violence in adolescent dating relationships is common ${LB.exp()}.</p>
` },

{ id: "patho", title: "Why it happens and its effects", html: `
${F.chart("Cycle and consequences (Merck; expert)", [F.e("Power and control; social acceptance of violence; alcohol; poverty; witnessing violence in childhood"), F.a, F.e("Repeated abuse, often escalating"), F.a, F.b([["Body", F.e("Injuries, chronic pain, STIs, unintended pregnancy, chronic disease")], ["Mind", F.e("Depression, PTSD, self-harm, substance use")], ["Children", F.e("Abuse, behaviour problems, future violence")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck / US", "NICE PH50", "This guide"], [
["Screening", "Routine screening of women of reproductive age", "Routine enquiry in specific services (antenatal, mental health, sexual health, substance use)", "Ask in antenatal, injury, mental health and alcohol visits; ask whenever signs suggest it"],
["Mandatory reporting", "Varies by state", "Share without consent only for serious risk/child protection", "Children: refer; adults: with consent unless life in danger " + LB.loc()],
["Couple counselling", "Not recommended while abuse continues", "—", "Avoid " + LB.exp()]])}
` },

{ id: "presentation", title: "Clinical clues", html: `
<ul>
<li>Injuries inconsistent with the story, delayed presentation, injuries of different ages; head, face, neck (strangulation marks, petechiae, voice change), breasts, abdomen; defensive forearm and finger fractures (Merck) ${r(1)}.</li>
<li>Repeated visits for headache, abdominal or pelvic pain, insomnia, palpitations, 'nerves'.</li>
<li>Depression, anxiety, self-harm, alcohol or tranquiliser use.</li>
<li>Pregnancy: late booking, missed visits, abdominal trauma, miscarriage, preterm birth (Merck).</li>
<li>Partner who answers for the patient, will not leave the room, or controls money and phone.</li>
</ul>
` },

{ id: "ddx", title: "What else to consider", html: `
${tbl(["Situation", "Point"], [
["Accidental injury", "Mechanism fits, no pattern, no fear"],
["Elder or child abuse", "Different safeguarding pathways (see child-abuse)"],
["Self-inflicted injury", "May coexist with IPV"],
["Bleeding disorder (bruising)", "Spontaneous bruises, bleeding history " + LB.exp()]])}
` },

{ id: "invest", title: "Assessment", html: `
<ul>
<li>Ask directly in private: "Has your partner ever hit, kicked, choked or hurt you?", "Are you afraid of your partner?", "Has anyone forced you to have sex?" ${r(1)}.</li>
<li>Injuries: full examination, body map, measurement; X-ray for suspected fractures; neck imaging after strangulation with symptoms ${LB.exp()}.</li>
<li>Pregnancy test; STI and HIV tests after sexual violence.</li>
<li>Mental state and suicide risk.</li>
<li>Children's safety.</li>
</ul>
` },

{ id: "staging", title: "Danger and safety tool", html: `
<p>Tick what the person tells you: the tool flags high danger and lists the actions (Merck; NICE PH50; WHO LIVES). The grouping of 'high-risk features' is expert practice ${LB.exp()}; use clinical judgement and the person's own sense of danger.</p>
<div class="calc" data-calc="ipvsafe"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>First-line support — LIVES (WHO)</h4>
<ul>
<li><b>Listen</b> closely with empathy; <b>Inquire</b> about needs and concerns; <b>Validate</b> ("it is not your fault"); <b>Enhance safety</b> (safety plan); <b>Support</b> — connect to services ${r(3)}.</li>
</ul>
<h4>Clinical care</h4>
<ul>
<li>Treat injuries; tetanus; analgesia.</li>
<li>Sexual violence within 5 days: ${dr("levonorgestrel_ec", "emergency contraception")}, HIV PEP within 72 h, STI treatment, ${dr("hepb_vaccine")}; forensic exam with consent (see assault-medicolegal) (Merck).</li>
<li>Mental health: treat depression (${dr("fluoxetine")}), PTSD; avoid benzodiazepines; assess suicide risk.</li>
<li>Alcohol use in victim or partner: brief intervention, referral (see alcohol-adult).</li>
</ul>
<h4>Safety and referral (NICE PH50; Merck)</h4>
<ul>
<li>Safety plan: safe place, emergency contacts, packed bag (documents, money, medicines), code word.</li>
<li>Refer with consent to specialist support (NCWC, RENEW, police WCPU, One-Stop Crisis Centre) ${LB.loc()}.</li>
<li>Children exposed → child protection referral.</li>
<li>Respect the person's decisions; leaving is a process, and the most dangerous time (Merck).</li>
<li>Document: dates, the person's words in quotes, injuries with body map/photographs (consent), keep records away from the partner.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use"], [
[dr("levonorgestrel_ec", "Levonorgestrel 1.5 mg"), "Emergency contraception within 72 h (up to 120 h less effective)"],
["HIV PEP (tenofovir-based)", "Within 72 h of sexual exposure — per national HIV guideline"],
[dr("hepb_vaccine"), "Hepatitis B after sexual assault if not immune"],
[dr("ceftriaxone") + " + " + dr("azithromycin") + " + " + dr("metronidazole"), "STI prophylaxis after sexual assault " + LB.exp()],
[dr("fluoxetine"), "Depression"],
[dr("paracetamol") + ", " + dr("ibuprofen"), "Pain"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy", "Violence may begin or worsen; ask at every antenatal visit (NICE)"],
["Adolescents", "Dating violence, sexual coercion; child protection rules apply " + LB.exp()],
["Men", "Also victims; may find it harder to disclose"],
["Older adults", "Elder abuse by partners or children"],
["Disability, migrants, rural women", "Greater dependence and isolation"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Woman with bruised forearms says she fell; husband stays in room", "Find a reason to see her alone (e.g. weighing, urine sample); ask directly"],
["Discloses abuse but refuses help", "Respect choice; give safety information and numbers; offer follow-up"],
["Strangled last night, now hoarse", "High danger; neck assessment; shelter today; police with consent"],
["Pregnant, partner drunk and violent", "Safety plan, antenatal follow-up, alcohol services for partner"],
["Children witness violence", "Child protection referral; explain to the mother"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Homicide, serious injury", "Merck"],
["Depression, PTSD, suicide", "Merck"],
["Chronic disease and chronic pain", "Merck"],
["Pregnancy loss, preterm birth", "Merck"],
["Child abuse and harm to children", "Merck; NICE"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Offer an early follow-up visit with a safe way of contacting (agree what is safe) ${LB.exp()}.</li><li>Review safety, injuries, mental health and children at each contact.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected intimate partner violence", [F.s("See alone; ask directly"), F.a, F.d("Discloses?"), F.a, F.b([["Yes", F.e("LIVES; treat injuries; danger check; safety plan; refer with consent")], ["No", F.e("Respect; give information; ask again later")]]), F.a, F.e("Children at risk → child protection; document")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Asking with the partner present", "Danger, no disclosure", "Always see alone"],
["Using family as interpreters", "Breaches confidentiality", "Professional interpreter (NICE)"],
["Telling her to leave now", "Leaving raises danger; may not be possible", "Safety plan; respect pace"],
["Couple counselling", "Can increase risk", "Individual support"],
["Poor documentation", "Weakens legal protection", "Body map, quotes, dates"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What does LIVES stand for?", "Listen, Inquire, Validate, Enhance safety, Support (WHO).")}
${qa("Student", "When is risk of serious harm greatest?", "When the victim leaves or decides to leave (Merck).")}
${qa("Intern/MO", "Name three high-risk features.", "Strangulation, weapon threats/threats to kill, escalating violence (also pregnancy, separation).")}
${qa("Intern/MO", "Care after sexual assault within 72 h?", "Emergency contraception, HIV PEP, STI prophylaxis, hepatitis B vaccine, forensic exam with consent (Merck).")}
${qa("Specialist", "Typical defensive injuries?", "Fractures of fingers, hand and forearm (ulna) (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Intimate partner violence. <a href="https://www.merckmanuals.com/professional/special-subjects/intimate-partner-violence-and-sexual-assault/intimate-partner-violence" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">NICE PH50. Domestic violence and abuse: multi-agency working. <a href="https://www.nice.org.uk/guidance/ph50/chapter/Recommendations" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-3">World Health Organization. Health care for women subjected to intimate partner violence or sexual violence: a clinical handbook (LIVES). 2014.</li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no IPV section); Domestic Violence Prevention Act of Bhutan 2013.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG", "<span class='pass'>Searched</span>", "No section"],
["Merck IPV, NICE PH50", "<span class='pass'>Read directly</span>", "Asking, risk, documentation, referral"],
["WHO LIVES", "<span class='warn'>From prior knowledge</span>", "Handbook not re-read this session"],
["Bhutan services and law, risk grouping, strangulation imaging", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "ipvsafe"]], "qc")}` }
]
});
