/* Calculators for batch N-109 (14 Dec 2026): patelladx, childfx, clavfx, animalattack, nearhang.
   Sources as named on each page: Merck patellar dislocations (almost always lateral; X-ray even if reduced; osteochondral fracture;
   refer if osteochondral injury or recurrence); Merck pediatric physeal fractures and overview of fractures (Salter–Harris; X-ray may be
   normal in types I and V; tenderness over growth plate → splint and re-examine; buckle fractures not casted); Merck clavicle fractures
   (middle third ~80%; sling; figure-of-eight not better; skin tenting → orthopaedics), AC joint sprains, proximal humeral fractures
   (~80% sling only; early mobilisation); Merck human and mammal bites (debride, irrigate, closure rules, hand bites, admission criteria)
   + Indian J Plast Surg 2015 bear-maul series; emDocs near-hanging review (24-h observation, CT brain and C-spine, CTA, pulmonary oedema). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    patelladx(el, U) {
      el.innerHTML = `<h4>Patellar dislocation: reduce, image, refer? (Merck)</h4>
<div class="row">${sel("state", "Patella now", [["out", "Still displaced laterally (knee bent)"], ["in", "Already back in place"]])}${sel("prev", "Previous episodes", [["0", "First"], ["1", "Recurrent (≥ 2)"]])}</div>
<div class="checks">${chk("haem", "Large tense swelling (haemarthrosis)")}${chk("lock", "Knee locks or catches after reduction")}${chk("xfx", "X-ray: bony fragment (osteochondral fracture)")}${chk("cantsl", "Cannot straight-leg raise after reduction")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (v("state") === "out") L.push("<b>Reduce now</b>: analgesia (± inhaled/IV), flex the hip, slowly extend the knee while pushing the patella medially — usually slips back easily (Merck).");
        L.push("X-ray (AP, lateral, skyline) after reduction — even if it reduced spontaneously — to exclude osteochondral fracture (Merck).");
        if (g("xfx") || g("lock") || g("haem")) L.push("<b>Orthopaedic referral</b>: osteochondral fragment / loose body likely (locking, haemarthrosis) — may need arthroscopy (Merck; haemarthrosis expert).");
        if (g("cantsl")) L.push("Cannot straight-leg raise — exclude quadriceps/patellar tendon rupture (expert).");
        if (v("prev") === "1") L.push("Recurrent dislocation — orthopaedic referral for stabilisation (Merck).");
        L.push("Knee immobiliser/splint in extension for comfort for a short period, weight-bear as tolerated, then quadriceps (VMO) strengthening physiotherapy (Merck; duration expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    childfx(el, U) {
      el.innerHTML = `<h4>Child limb injury: fracture type and safeguarding flags (Merck)</h4>
<div class="row">${num("age", "Age (years)", "e.g. 2")}${sel("xr", "X-ray finding", [["none", "Normal / not done"], ["buckle", "Buckle (torus) — bulge of cortex only"], ["green", "Greenstick — one cortex broken, bent"], ["phys", "Through growth plate (Salter–Harris)"], ["complete", "Complete / displaced fracture"], ["spiral", "Spiral tibia in a toddler (no clear injury)"]])}</div>
<div class="checks">${chk("plate", "Tender and swollen over a growth plate")}${chk("noamb", "Walking child refuses to walk / bear weight")}${chk("story", "History absent, changing, or does not fit the injury")}${chk("young", "Fracture in a non-mobile infant")}${chk("multi", "Bruises in odd places, or other fractures of different ages")}${chk("nv", "Cold, pale, numb, or severe pain on passive finger/toe stretch")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = parseFloat(v("age")), x = v("xr");
        if (v("age") !== "" && !(age >= 0 && age <= 18)) { out.innerHTML = ul(["Age must be 0–18."]); return; }
        if (g("nv")) L.push("<b>Neurovascular compromise / compartment syndrome</b> — emergency orthopaedic referral (Merck).");
        if (g("story") || g("young") || g("multi")) L.push("<b>Safeguarding concern</b> — consider non-accidental injury: full examination, skeletal survey if < 2 years, follow child-abuse pathway (expert; see child-abuse).");
        if (x === "buckle") L.push("Buckle fracture: stable — removable splint or soft bandage ~3 weeks, no follow-up X-ray needed (Merck: not casted; duration expert).");
        else if (x === "green") L.push("Greenstick fracture: cast; reduce under analgesia if angulation beyond age-acceptable limits — orthopaedic advice (expert).");
        else if (x === "phys") L.push("Physeal (Salter–Harris) fracture: splint/cast; types III–V or displaced need orthopaedics — growth arrest risk; follow up (Merck).");
        else if (x === "complete") L.push("Complete/displaced fracture: analgesia, splint, orthopaedic referral (expert).");
        else if (x === "spiral") L.push("Toddler's fracture (undisplaced spiral distal tibia) in a walking toddler is common and benign — above-knee or walking cast/boot 3–4 weeks; but in a non-walker consider abuse (expert).");
        else if (g("plate")) L.push("X-ray normal but tender over growth plate: treat as Salter–Harris I — splint and re-examine in 5–10 days (Merck).");
        else if (g("noamb")) L.push("Refusing to walk with normal X-ray: think toddler's fracture (repeat X-ray 7–10 days), septic arthritis/osteomyelitis if fever (expert; see bonejoint-child).");
        if (age > 0 && age < 1 && x !== "none") L.push("Any fracture under 1 year needs a safeguarding assessment (expert).");
        L.push("Analgesia: ibuprofen + paracetamol by weight (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    clavfx(el, U) {
      el.innerHTML = `<h4>Clavicle, AC joint and proximal humerus injury (Merck)</h4>
<div class="row">${sel("site", "Injury", [["mid", "Middle-third clavicle fracture"], ["lat", "Lateral-end clavicle fracture"], ["acj", "AC joint sprain/dislocation"], ["prox", "Proximal humerus fracture"]])}${num("age", "Age (years)", "e.g. 30")}</div>
<div class="checks">${chk("tent", "Skin tented / threatened, or open")}${chk("nv", "Pulse/sensation abnormal in arm")}${chk("disp", "Displaced > 2 cm, shortened, or step clearly above clavicle")}${chk("breath", "Breathless (high-energy, possible pneumothorax)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], s = v("site");
        const age = parseFloat(v("age"));
        if (v("age") !== "" && !(age >= 0 && age <= 110)) { out.innerHTML = ul(["Age must be 0–110."]); return; }
        if (g("tent")) L.push("<b>Skin tented or open</b> — immediate orthopaedic consultation (Merck).");
        if (g("nv")) L.push("Neurovascular deficit — urgent assessment (subclavian/axillary vessels, brachial plexus) (Merck).");
        if (g("breath")) L.push("Breathless — chest X-ray for pneumothorax (expert).");
        if (s === "mid") L.push("Middle-third (~80% of clavicle fractures): <b>simple sling</b> for comfort 2–4 weeks; figure-of-eight bandage is not better (Merck; duration expert)." + (g("disp") && age >= 16 ? " Displaced/shortened in an active adult: discuss surgical fixation with orthopaedics (expert)." : ""));
        if (s === "lat") L.push("Lateral-end fracture: sling; displaced ones may need surgery — orthopaedic review (Merck; expert).");
        if (s === "acj") L.push(g("disp") ? "Marked AC displacement: sling and orthopaedic review — some severe sprains need surgery (Merck)." : "AC sprain: sling for comfort and early range-of-motion exercises (Merck).");
        if (s === "prox") L.push("Proximal humerus: ~80% need only a sling; start early pendulum exercises to avoid stiffness; check axillary nerve; displaced multi-part fractures → orthopaedics (Merck)." + (age >= 60 ? " Older adult: fragility fracture — assess osteoporosis and falls (expert)." : ""));
        if (age > 0 && age < 12 && s === "mid") L.push("Children heal fast and remodel — sling 2–3 weeks; a bony lump is normal (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    animalattack(el, U) {
      el.innerHTML = `<h4>Wild animal attack (bear, leopard, boar, yak): first hours (Merck; bear-maul series)</h4>
<div class="row">${sel("anim", "Animal", [["bear", "Bear"], ["cat", "Leopard/tiger/wild cat"], ["boar", "Wild boar / yak / bull (gore)"], ["dog", "Wild dog / jackal / fox"]])}</div>
<div class="checks">${chk("shock", "Heavy bleeding, low BP or fast pulse")}${chk("face", "Face, scalp or eye wounds")}${chk("pen", "Penetrating wound of chest, abdomen or neck")}${chk("hand", "Hand wounds or wounds over joints/tendons")}${chk("dirty", "Wound > 6 h old, crushed or heavily contaminated")}${chk("vacc", "Fully vaccinated against rabies before")}${chk("tet", "Tetanus vaccine in last 5 years")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], a = v("anim");
        if (g("shock")) L.push("<b>Haemorrhage</b>: direct pressure/tourniquet, IV fluids/blood, primary survey (ATLS) before wound care (bear-maul series; expert).");
        if (g("pen") || a === "boar") L.push("Gore/penetrating injury: assume deep injury (chest, abdomen, perineum) — eFAST, surgical exploration (expert).");
        L.push("Irrigate copiously, debride dead tissue — take care on face and hand (Merck).");
        if (g("face")) L.push("Face/scalp: early primary repair after thorough debridement gives the best result — refer to surgery/maxillofacial; check the eye (bear-maul series).");
        if (g("hand") || g("dirty")) L.push("Hand, crushed or late wounds: leave open/delayed closure; splint hand in position of function (Merck).");
        else if (!g("face")) L.push("Clean, recent, low-damage wounds may be closed; others delayed primary closure (Merck).");
        L.push("Antibiotics: co-amoxiclav (penicillin allergy: doxycycline + metronidazole) — mauling wounds are heavily contaminated; IV ceftriaxone + metronidazole if severe (bear-maul series; regimen expert).");
        L.push(g("vacc") ? "Rabies: previously vaccinated — 2 booster doses (days 0 and 3), no RIG (expert; see rabies-adult)." : "<b>Rabies</b>: category III — wash wound, rabies vaccine + rabies immunoglobulin into and around the wounds (bear-maul series; expert; see rabies-adult).");
        L.push(g("tet") ? "Tetanus: up to date (< 5 years) — no booster needed (expert)." : "Tetanus: Td booster; tetanus immunoglobulin if not fully immunised (expert).");
        L.push("Report to the forest/livestock authority; offer psychological follow-up (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    nearhang(el, U) {
      el.innerHTML = `<h4>Near-hanging / strangulation survivor (emDocs review)</h4>
<div class="row">${num("gcs", "GCS (3–15)", "e.g. 14")}</div>
<div class="checks">${chk("arrest", "Cardiac arrest / pulseless at scene")}${chk("strid", "Stridor, hoarse/muffled voice, or laryngeal tenderness")}${chk("hyp", "SpO₂ < 94% or crackles / frothy sputum")}${chk("drop", "Fall from a height (drop) or neck pain/neurological deficit")}${chk("petech", "Petechiae on face/eyes (Tardieu), neck ligature mark")}${chk("sz", "Seizure")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const gcs = parseFloat(v("gcs"));
        if (v("gcs") !== "" && !(gcs >= 3 && gcs <= 15)) { out.innerHTML = ul(["GCS must be 3–15."]); return; }
        L.push("Cervical collar / spinal precautions until the spine is cleared (emDocs; CT preferred).");
        if (g("strid") || (gcs > 0 && gcs <= 8)) L.push("<b>Airway at risk</b> — early intubation by the most skilled person; may deteriorate with little warning; prepare for surgical airway (emDocs).");
        if (g("hyp")) L.push("Pulmonary oedema (post-obstructive or neurogenic) / aspiration — oxygen, CPAP/PEEP, careful fluids (emDocs).");
        if (g("arrest")) L.push("Post-arrest: poor-prognosis sign — post-resuscitation care, targeted temperature management where available (emDocs).");
        if (gcs > 0 && gcs < 15) L.push("Altered consciousness: treat as raised ICP (head up 30°, avoid hypotension/hypoxia) — CT brain (emDocs). Initial GCS alone does not predict outcome (emDocs).");
        if (g("sz")) L.push("Seizures — diazepam/benzodiazepine; look for hypoxic brain injury (emDocs).");
        L.push("Imaging: CT brain + CT cervical spine; CT angiography of neck vessels (carotid dissection); chest X-ray (emDocs).");
        L.push("<b>Admit for at least 24 h observation</b> even if looks well — delayed airway oedema and pulmonary complications (emDocs).");
        L.push("Suicide risk assessment and psychiatric review before discharge; remove means; safety plan (see suicide-self-harm). If assault/strangulation by partner — safeguarding and forensic documentation (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
