/* Squint (strabismus) and amblyopia — children. NEW page (batch N-12b, 4 Dec 2026, session f75a768b).
   Sources read directly: Merck Manual Professional — Amblyopia (Khazaeni, full review Apr 2026: 2–3% of children, usually before age 2, any child
   under ~8; causes strabismus, refractive error (anisometropia, high bilateral), obstruction of the visual axis (congenital cataract, ptosis);
   often asymptomatic, found on screening; leukocoria with complete cataract; screening from birth with red reflex and at well-child visits; refer if
   cannot do chart testing by 3–4 years; photoscreening; optotypes (tumbling E, Allen, HOTV, LEA); cover and cover–uncover tests; treatment by
   paediatric ophthalmologist: glasses, cataract removal, patching, atropine drops in the better eye (better adherence), treat strabismus after;
   maintenance 1–2 years; earlier = better, improvement possible up to ~14 y (citing AAO Amblyopia PPP 2023)) and Strabismus (≈3% of children;
   untreated about half develop visual loss; tropias vs phorias; torticollis; corneal light reflex, alternate cover, cover–uncover, prisms;
   treat amblyopia first, then align; glasses for accommodative esotropia; exercises only for convergence insufficiency; surgery if needed);
   NICE NG12 §1.12.2 (absent red reflex → retinoblastoma referral; new squint with loss of red reflex). Sixth-nerve palsy/raised ICP red flags
   are standard — marked. Covers remaining-list item 'Squint and amblyopia'. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "squint-amblyopia",
title: "Squint (Strabismus) & Amblyopia — Children",
subtitle: "A turning eye or a weak 'lazy' eye in a young child must be found and treated before about age 8: check the red reflex and corneal light reflex, cover-test, measure each eye's vision, and refer — a white pupil or new squint can mean retinoblastoma or raised pressure",
age: "Child", specs: ["eye", "paeds"],
keywords: ["squint", "strabismus", "amblyopia", "lazy eye", "esotropia", "exotropia", "cover test", "corneal light reflex", "Hirschberg", "red reflex", "leukocoria", "retinoblastoma", "patching", "occlusion therapy", "atropine penalisation", "accommodative esotropia", "vision screening child"],
related: ["redeye-child", "uveitis", "cataract", "rop-child", "devdelay-child", "headache-child", "down-child", "brain-tumour-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Amblyopia (lazy eye) affects 2–3% of children and squint about 3%. The brain switches off a blurred or misaligned eye; if not treated before the visual system matures (about age 8), the loss can be permanent ${r(1)}.</p>
<div class="glance">
<div><h4>Screen</h4><p>Red reflex from birth; light reflex and cover test at every check; chart acuity by 3–4 years ${r(1)}.</p></div>
<div><h4>Red flags</h4><p>White or absent red reflex (cataract, <b>retinoblastoma</b>), sudden squint, headache/vomiting (6th nerve palsy) ${r(2)} ${LB.exp("ICP RED FLAG — STANDARD")}.</p></div>
<div><h4>Treat</h4><p>Glasses, clear the visual axis, then patch or atropine the better eye; align the eyes afterwards ${r(1)}.</p></div>
<div><h4>Timing</h4><p>Earlier is better; improvement possible up to about 14 years ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Paediatric ophthalmology and refraction are at JDWNRH and regional referral hospitals ${LB.loc()}. Atropine 1% eye ointment is on the NEML ${LB.loc()}. Ask parents about squint in photos and family history ${r(1)}.</p>`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Features"], [
["Esotropia", "Eye turns in; accommodative form linked to long-sightedness " + r(1)],
["Exotropia", "Eye turns out; often intermittent " + r(1)],
["Phoria", "Latent, only on cover — usually no symptoms or eye strain " + r(1)],
["Paralytic (e.g. 6th nerve)", "Sudden, double vision, limited movement — urgent " + LB.exp("STANDARD")],
["Amblyopia — strabismic, refractive (anisometropic/bilateral), deprivation (cataract, ptosis)", r(1)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Amblyopia", [F.s("Misaligned, blurred or blocked image in one eye"), F.a, F.s("Visual cortex suppresses that eye (development to ~8 years)"), F.a, F.e("Permanent loss of acuity and depth perception if untreated")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Merck/AAO", "Local reality", "This guide"], [
["Patching vs atropine", "Both work; atropine better adherence", "Atropine ointment on NEML", "Specialist choice " + r(1) + " " + LB.loc()],
["Photoscreening", "Useful in preverbal children", "Rarely available", "Red reflex + light reflex + cover test " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Parent notices a turning eye, often in photos; head tilt/turn (torticollis) ${r(1)}.</li>
<li>Amblyopia is usually silent — found only by testing each eye separately ${r(1)}.</li>
<li>Older child: poor depth perception, covers one eye ${r(1)}.</li>
<li>White pupil (leukocoria) in photos — cataract or retinoblastoma ${r(1)} ${r(2)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 4-year-old girl from Tsirang has had her left eye turning in for 6 months, worse when looking at books. Red reflexes are normal; cover test shows left esotropia; she cannot read the chart with the left eye. <b>Esotropia with likely amblyopia</b>: refer for refraction (glasses) and patching/atropine; surgery later if needed ${r(1)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Pseudostrabismus (broad nasal bridge)", "Light reflex central in both eyes " + LB.exp("STANDARD")],
["Retinoblastoma", "White/absent red reflex, squint " + r(2)],
["Congenital cataract", "Dull/absent red reflex " + P("cataract", "Cataract")],
["Raised intracranial pressure", "Headache, vomiting, sudden inward turn (6th nerve) " + P("brain-tumour-adult", "Brain tumours") + " " + LB.exp("STANDARD")],
["Uveitis (JIA)", "Quiet eye, poor vision " + P("uveitis", "Uveitis")]
])}
` },

{ id: "invest", title: "Examination", html: `
<ul>
<li>Red reflex in both eyes ${r(1)} ${r(2)}.</li>
<li>Corneal light reflex (Hirschberg) — off-centre in a squinting eye ${r(1)}.</li>
<li>Cover–uncover and alternate cover tests ${r(1)}.</li>
<li>Acuity each eye: tumbling E, Allen pictures, HOTV, LEA symbols, Snellen ${r(1)}.</li>
<li>Eye movements in all directions; fundus; refraction (specialist) ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Squint / amblyopia helper", html: `<div class="calc" data-calc="squintcheck"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Directed by a paediatric ophthalmologist ${r(1)}.</li>
<li>Correct refraction (glasses full-time) or clear the visual axis (cataract surgery, ptosis repair) ${r(1)}.</li>
<li>Then occlusion: patch the better eye, or atropine drops/ointment in the better eye ${r(1)}.</li>
<li>Squint: amblyopia first, then alignment with glasses (accommodative esotropia), exercises (convergence insufficiency only) or surgery ${r(1)}.</li>
<li>Maintain for 1–2 years after improvement stabilises; watch for recurrence ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Drug", "Use", "NEML 2025"], [["Atropine 1% eye ointment", "Penalise the better eye (specialist) " + r(1), "Listed " + LB.loc()]])}` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>Preterm babies:</b> higher squint/refractive risk — ROP follow-up ${P("rop-child", "ROP")} ${LB.exp("STANDARD")}.</li><li><b>Down syndrome, developmental delay, cerebral palsy:</b> more refractive error and squint — regular eye checks ${P("down-child", "Down syndrome")} ${LB.exp("STANDARD")}.</li><li><b>Adults with new squint:</b> double vision; neurological causes ${r(1)}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["White reflex in a family photo", "Urgent ophthalmology — retinoblastoma " + r(2)],
["Child refuses patch", "Atropine in the better eye (better adherence) " + r(1)],
["Parents say 'he will grow out of it'", "Explain permanent loss risk; refer " + r(1)],
["10-year-old newly found amblyopia", "Treat — can still improve up to ~14 " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Permanent visual loss in the amblyopic eye, loss of depth perception, social and educational effects ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Regular ophthalmology review during treatment; school vision checks ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Child with turning eye / poor vision in one eye", [F.d("Red reflex white or absent?"), F.a, F.b([["Yes", F.e("Urgent ophthalmology (retinoblastoma, cataract)")], ["No", F.s("Light reflex, cover test, acuity each eye")]]), F.a, F.s("Refer: glasses → patch/atropine → align")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Waiting for the child to 'grow out of it'", "Permanent amblyopia", "Refer early " + r(1)],
["Testing both eyes together", "Amblyopia missed", "Test each eye"],
["Missing red reflex check", "Retinoblastoma missed", "Check at every infant visit " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Until what age does the visual system mature?", "About 8 years.")}
${qa("Intern/MO", "Two treatments to make a child use the amblyopic eye?", "Patching the better eye or atropine drops in the better eye.")}
${qa("Registrar", "Three causes of amblyopia?", "Strabismus, refractive error, obstruction of the visual axis.")}
${qa("Specialist", "Up to what age may treatment still help?", "Into early adolescence, up to about 14 years.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Edition. Amblyopia (Khazaeni LM, Apr 2026) and Strabismus, citing Cruz OA, et al. Amblyopia Preferred Practice Pattern, Ophthalmology 2023;130(3):P136–78.</li>
<li id="ref-2">National Institute for Health and Care Excellence. Suspected cancer: recognition and referral (NG12), §1.12.2 Retinoblastoma.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck amblyopia + strabismus", "<span class='pass'>Read</span>", "4 Dec 2026"], ["NICE NG12 retinoblastoma", "<span class='pass'>Read</span>", ""], ["6th nerve/ICP red flag", "<span class='unv'>Standard</span>", "Marked"]], "qc")}` }
]
});
})();
