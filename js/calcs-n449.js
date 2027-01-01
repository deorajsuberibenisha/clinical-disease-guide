/* N-449 calculators: siodcalc, cantucalc, myhrecalc, fhscalc, nbsyncalc */
(function () {
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const build = (el, U, title, nums, checks, fn) => {
    el.innerHTML = `<h4>${title}</h4>${nums.length ? `<div class="row">${nums.map(a => num(...a)).join("")}</div>` : ""}<div class="checks">${checks.map(a => chk(...a)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const out = U.$(".out", el), v = k => { const i = U.$(`[data-k=${k}]`, el); return i ? parseFloat(i.value) : NaN; }, g = k => U.$(`[data-k=${k}]`, el).checked;
    const go = () => { const r = fn(v, g); out.innerHTML = ul(r === null ? ["Check values."] : r); };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  };
  const n = x => !isNaN(x);
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {
    siodcalc(el, U) {
      build(el, U, "Schimke immuno-osseous dysplasia", [["htz", "Height Z score", "e.g. -3.5"], ["age", "Age (years)", "e.g. 8"]], [["trunk", "Short trunk with lumbar lordosis and protruding abdomen"], ["protein", "Proteinuria or nephrotic syndrome"], ["steroid", "Not responding to steroids"], ["lymph", "Lymphopenia or recurrent infection"], ["xray", "Spine radiograph done"], ["stroke", "Stroke or transient ischaemic attack"]], (v, g) => {
        const h = v("htz"), a = v("age"), L = [];
        if (!n(h) || h < -10 || h > 10 || !n(a) || a < 0 || a > 120) return null;
        if (h < -2) L.push("Height Z " + h + " at " + a + " years: disproportionate short stature with a short trunk is the skeletal half of this diagnosis.");
        if (g("trunk")) L.push("Short trunk with lumbar lordosis and a protruding abdomen, with a broad low nasal bridge, fine hair and hyperpigmented trunk macules, is the physical gestalt.");
        if (g("protein") && g("steroid")) L.push("STEROID-RESISTANT NEPHROTIC SYNDROME in a short child: this is the combination that makes the diagnosis. The histology is focal segmental glomerulosclerosis.");
        else if (g("protein")) L.push("Proteinuria in a short child: check the response to steroids and look at the skeleton before escalating.");
        if (g("steroid")) L.push("DO NOT ESCALATE IMMUNOSUPPRESSION. The nephropathy does not respond, and the child already has T-cell deficiency, so more immunosuppression causes serious infection without benefit. Change the plan to renal replacement planning and infection prevention.");
        if (g("lymph")) L.push("Lymphopenia or recurrent infection: the deficiency is predominantly of T cells and brings opportunistic infection.");
        L.push(g("xray") ? "Spine radiograph done: look for ovoid vertebral bodies with anterior beaking, and small laterally displaced capital femoral epiphyses on the pelvis." : "REQUEST SPINE AND PELVIS RADIOGRAPHS: ovoid vertebrae with anterior beaking and small laterally displaced capital femoral epiphyses are the signature.");
        if (g("stroke")) L.push("Stroke or transient ischaemic attack: cerebral ischaemic events are recognised and underappreciated, and may precede the kidney disease.");
        L.push("Confirm with SMARCAL1 sequencing. Those with no functional protein have more severe disease.");
        L.push("Most reach end-stage kidney disease in the first or second decade. Transplantation helps the kidney but corrects neither the immune deficiency nor the vascular disease — say so honestly. Watch for pulmonary hypertension and cardiac dysfunction, and use genotoxic agents with particular caution.");
        return L;
      });
    },
    cantucalc(el, U) {
      build(el, U, "Cantu syndrome", [["age", "Age (years)", "e.g. 2"]], [["hair", "Generalised hypertrichosis from birth with low frontal hairline"], ["coarse", "Coarse face with gum hypertrophy and macrocephaly"], ["echo", "Echocardiogram done"], ["cardiomeg", "Cardiomegaly or large patent ductus arteriosus"], ["ph", "Pulmonary hypertension"], ["oedema", "Lymphoedema or joint hypermobility"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 120) return null;
        if (g("hair") && g("coarse")) L.push("Generalised hypertrichosis from birth with a coarse face, gum hypertrophy and macrocephaly: this gestalt is usually mistaken for a storage disorder or congenital hypothyroidism. Check urine glycosaminoglycans and thyroid function to exclude those, then test ABCC9 and KCNJ8.");
        else if (g("hair")) L.push("Hypertrichosis present from birth: take a drug history too, since minoxidil opens the same channels and produces a strikingly similar picture.");
        L.push(g("echo") ? "Echocardiogram done." : "ARRANGE AN ECHOCARDIOGRAM: look for cardiomegaly with left ventricular hypertrophy, a large patent ductus arteriosus, pericardial effusion, aortic and arterial dilatation, and pulmonary hypertension.");
        if (g("cardiomeg")) L.push("Cardiomegaly or a large patent ductus arteriosus: the heart is enlarged because vascular smooth muscle is abnormally relaxed, NOT because of primary heart muscle disease. That changes how it is monitored and what the family is told. A large duct often needs closure in infancy.");
        if (g("ph")) L.push("Pulmonary hypertension: treat medically and follow closely.");
        if (g("oedema")) L.push("Lymphoedema and joint hypermobility are part of the syndrome; manage conservatively with orthopaedic review for scoliosis.");
        L.push("Intelligence is usually normal — say so plainly to the family.");
        L.push("Targeted treatment: a sulfonylurea blocks the overactive channel and reversed the abnormalities in mice, and one neonate was treated at up to 0.15 mg/kg/day with mild transient hypoglycaemia and no cardiovascular dysfunction. Human evidence is a single case and some variants are insensitive, so this is a specialist decision.");
        if (a < 1) L.push("Under 1 year: the duct and pulmonary hypertension dominate management.");
        return L;
      });
    },
    myhrecalc(el, U) {
      build(el, U, "Myhre syndrome", [["age", "Age (years)", "e.g. 16"]], [["stiff", "Progressive joint stiffness with thick skin"], ["surgery", "Surgery or intubation being planned"], ["breath", "New or worsening breathlessness"], ["airway", "Tracheal stenosis"], ["gh", "Growth hormone being considered"], ["echo", "Echocardiogram and lung function done"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 120) return null;
        if (g("stiff")) L.push("Progressive limitation of joint mobility with thickened skin, in a short thickset person with deafness and usually mild intellectual disability, is the phenotype. Radiographs show broad ribs, a thickened calvarium, large vertebrae and hypoplastic iliac wings.");
        if (g("surgery")) L.push("SURGERY OR INTUBATION PLANNED: limiting tissue trauma is the single most important preventive measure here. Fibrosis follows surgery and trauma, and can also occur spontaneously. Use non-invasive alternatives where possible, keep any necessary procedure as small as possible, and warn the anaesthetic and surgical team. Elective tracheal surgery, intubation and tracheal resection are specifically to be avoided where possible.");
        if (g("gh")) L.push("GROWTH HORMONE IS LISTED AMONG THE THINGS TO AVOID in this syndrome, despite the short stature. Do not prescribe it.");
        if (g("breath")) L.push("NEW OR WORSENING BREATHLESSNESS: arrange cardiology and respiratory assessment EARLY, not late. Restrictive cardiomyopathy, constrictive pericarditis, pericardial effusion and restrictive lung disease are the lethal complications.");
        if (g("airway")) L.push("Tracheal stenosis: long-term tracheostomy may be required for complete or recurrent stenosis. Weigh dilatation carefully, since intervention itself provokes fibrosis.");
        L.push(g("echo") ? "Echocardiogram and lung function done: continue routine cardiopulmonary surveillance." : "ARRANGE ECHOCARDIOGRAPHY AND LUNG FUNCTION: routine cardiopulmonary surveillance is recommended.");
        L.push("Treat systemic and pulmonary hypertension medically. Advise against smoking.");
        L.push("Confirm with SMAD4 sequencing; gain-of-function variants cluster at Ile500, in contrast to the loss-of-function SMAD4 variants causing juvenile polyposis.");
        L.push("If the family asks about transplantation: two reported individuals with restrictive cardiomyopathy did not survive postoperative complications after heart and heart-lung transplantation. Be honest.");
        return L;
      });
    },
    fhscalc(el, U) {
      build(el, U, "Floating-Harbor syndrome", [["htz", "Height Z score", "e.g. -2.5"], ["age", "Age (years)", "e.g. 5"], ["bonedelay", "Bone age delay (years)", "e.g. 2"]], [["motor", "Normal motor milestones"], ["speech", "Severe expressive speech delay"], ["face", "Triangular face with bulbous prominent nose"], ["aac", "Alternative communication in use"], ["ears", "Recurrent middle ear disease"], ["gh", "On growth hormone"]], (v, g) => {
        const h = v("htz"), a = v("age"), d = v("bonedelay"), L = [];
        if (!n(h) || h < -10 || h > 10 || !n(a) || a < 0 || a > 120 || !n(d) || d < 0 || d > 12) return null;
        L.push("Height Z " + h + " at " + a + " years with a bone age " + d + " years behind. Bone age is typically markedly delayed early and usually normalises between 6 and 12 years.");
        if (g("speech") && g("motor")) L.push("SEVERE EXPRESSIVE SPEECH DELAY WITH NORMAL MOTOR MILESTONES is the pattern that should prompt this diagnosis. Expressive language is the most consistently and severely affected area, while receptive language and nonverbal ability are relatively preserved, with a low hoarse nasal voice and articulation difficulty.");
        if (g("speech")) L.push("Assess receptive language SEPARATELY. These children understand far more than they can say, and are repeatedly misjudged as globally intellectually disabled and placed below their capacity.");
        L.push(g("aac") ? "Alternative communication in use: continue and expand it, with special education and, later, vocational training." : "INTRODUCE ALTERNATIVE COMMUNICATION such as sign language now rather than waiting for speech.");
        if (g("face")) L.push("Triangular face with deep-set eyes, long lashes, a bulbous prominent nose with a low-hanging columella, a short philtrum, a thin upper lip and a wide mouth; the gestalt becomes clearer with age, so serial photographs help.");
        if (g("ears")) L.push("Recurrent middle ear disease: treat promptly, since conductive hearing loss further harms speech. Arrange audiology.");
        L.push(g("gh") ? "On growth hormone: monitor bone age and watch for signs of early puberty. Benefit is modest and inconsistent." : "Evaluate for growth hormone deficiency at baseline and repeat if growth velocity falls. Monitor growth closely, especially in the first year of life.");
        L.push("Also check coeliac serology, renal ultrasound and dental review, and address anxiety and obsessive features with structure and early intervention.");
        L.push("Confirm with SRCAP sequencing.");
        return L;
      });
    },
    nbsyncalc(el, U) {
      build(el, U, "Nicolaides-Baraitser syndrome", [["age", "Age (years)", "e.g. 7"], ["asm", "Number of antiseizure drugs", "e.g. 2"]], [["hair", "Sparse fine slow-growing scalp hair"], ["joints", "Prominent knobbly interphalangeal joints"], ["nails", "Fifth fingernail hypoplasia"], ["speech", "Absent or very limited speech"], ["behav", "New irritability or self-injury"], ["plan", "Written seizure rescue plan in place"]], (v, g) => {
        const a = v("age"), d = v("asm"), L = [];
        if (!n(a) || a < 0 || a > 120 || !n(d) || d < 0 || d > 12) return null;
        if (g("hair") && g("joints")) L.push("Sparse fine scalp hair with prominent knobbly interphalangeal joints is the nearly unique combination: hair is present in about 97% and prominent joints in about 85% of reported individuals. The joints look swollen because SUBCUTANEOUS FAT IS REDUCED and the skeleton shows through, with veins visible over the scalp and body. This is NOT arthritis.");
        else if (g("joints")) L.push("Prominent interphalangeal joints from reduced subcutaneous fat, not arthritis: do not refer as juvenile arthritis.");
        if (g("nails")) L.push("Fifth fingernail hypoplasia points more towards Coffin-Siris syndrome; the digital findings are what best separate the two, and Coffin-Siris syndrome is milder on average.");
        if (g("speech")) L.push("Absent or very limited speech with intellectual disability, typically severe, is usual. Provide alternative communication and speech therapy.");
        if (d >= 2) L.push("Already on " + d + " antiseizure drugs: the epilepsy here is early, multiform and often drug-resistant, frequently needing several drugs and rarely fully controlled. Epileptologist review; counsel the family realistically rather than promising seizure freedom.");
        else L.push("Epilepsy affects most and often begins in infancy, with multiple seizure types. Manage under a neurologist or epileptologist with at least yearly review.");
        L.push(g("plan") ? "Rescue plan in place: good. Status epilepticus is a leading cause of acute deterioration." : "WRITE A SEIZURE RESCUE PLAN for home and school.");
        if (g("behav")) L.push("NEW IRRITABILITY OR SELF-INJURY: search for pain, constipation, dental disease or seizures FIRST. These are usually the driver, not behaviour itself.");
        L.push("Confirm with SMARCA2 sequencing or a BAF-complex panel. There are no consensus diagnostic criteria.");
        L.push("Also arrange occupational and physical therapy, routine management of refractive errors and hearing loss, examination for undescended testes, and echocardiography for congenital heart defects.");
        return L;
      });
    }
  });
})();
