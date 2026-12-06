/* New-disease batch N-69 calculators (6 Dec 2026, session f75a768b). File: js/calcs-n69.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  bruxplan(el, U) {
    const F = [["night", "Grinding noise at night (partner/parent)"], ["day", "Clenching while awake"], ["jaw", "Morning jaw ache or headache"], ["tmd", "Jaw clicking, locking or limited opening"], ["wear", "Worn, chipped or sensitive teeth / broken crowns"], ["loose", "Loose teeth"], ["str", "Stress or anxiety"], ["alc", "Alcohol most evenings"], ["slp", "Snoring, witnessed apnoeas or poor sleep"], ["meth", "Methamphetamine/stimulant use"], ["ear", "Ear pain — ear not yet examined"]];
    el.innerHTML = `<h4>Bruxism plan builder (Merck 2026, MedlinePlus, Bhutan STG)</h4><div class="checks">${F.map(([k, t]) => chk(k, t)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      if (c("ear")) L.push("Examine the ear first — otitis can mimic bruxism pain.");
      const type = c("night") && c("day") ? "sleep + awake" : c("night") ? "sleep" : c("day") ? "awake" : "";
      if (type) L.push("<b>Type:</b> " + type + " bruxism.");
      if (c("night") || c("wear") || c("loose")) L.push("<b>Night guard:</b> custom splint from a dentist" + (c("day") ? "; daytime use too if severe" : "") + ". OTC mouldable guard only after dental check and only if wear is the sole problem.");
      if (c("day")) L.push("Daytime: keep teeth apart, relax jaw and face regularly; habit-reversal; posture.");
      if (c("jaw") || c("tmd")) L.push("Muscle/joint pain: ice or damp heat, massage, stretching physiotherapy, soft diet, no gum" + (c("tmd") ? "; STG TMD: amitriptyline 25 mg at night × 1 month (2–4 months maintenance if helpful); refer if no response" : "") + ".");
      const D = [];
      if (c("str")) D.push("stress management/relaxation; screen for anxiety and depression");
      if (c("alc")) D.push("reduce alcohol");
      if (c("slp")) D.push("assess for sleep apnoea / sleep disorder");
      if (c("meth")) D.push("stimulant use — counselling; high caries and wear risk");
      if (D.length) L.push("<b>Drivers:</b> " + D.join("; ") + ".");
      if (c("wear") || c("loose")) L.push("Dental review: restore worn/broken teeth after the guard; check periodontal support.");
      L.push("Benzodiazepine only as a short bridge until the guard is ready. Botulinum toxin is a specialist option.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  tonguedx(el, U) {
    const LAC = [["avul", "Avulsion or partial amputation"], ["bleed", "Bleeding persists despite pressure"], ["shape", "Bisecting, gaping, U-shaped or large flap"], ["split", "Tip of tongue split"], ["cont", "Contaminated wound (outside source) or immunocompromised/poor diabetes control"], ["airway", "Major facial trauma, heavy bleeding or swelling threatening airway"]];
    el.innerHTML = `<h4>Tongue finding and laceration helper (Merck 2026)</h4><div class="row"><label>Main finding<select data-k="f"><option value="">— choose —</option><option value="geo">Migrating red smooth patches with white border</option><option value="fis">Deep grooves</option><option value="hair">Brown/black furry dorsum</option><option value="pale">Pale smooth tongue</option><option value="mag">Magenta tongue</option><option value="str">Strawberry tongue with fever</option><option value="rhomb">Red rhomboid patch mid-dorsum</option><option value="whw">White patch that wipes off</option><option value="whn">White patch that does NOT wipe off</option><option value="lat">White vertical ridges on side of tongue</option><option value="red">Red velvety patch</option><option value="burn">Burning/soreness, tongue looks normal</option><option value="rais">Tongue pushed up, floor of mouth swollen</option><option value="lac">Laceration / bite</option></select></label><label>Laceration length (cm)<input type="number" data-k="len" min="0" max="10" step="0.5"></label><label>Age (years)<input type="number" data-k="age" min="0" max="110" step="1"></label></div><div class="checks">${LAC.map(([k, t]) => chk(k, t)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const f = g("f").value, len = parseFloat(g("len").value), age = parseFloat(g("age").value);
      const M = { geo: "Geographic tongue — benign; reassure; low-dose topical steroid if sore.", fis: "Fissured tongue — benign; clean grooves; think Down syndrome or Melkersson-Rosenthal (facial palsy, lip swelling).", hair: "Hairy tongue — brush/scrape; stop peroxide mouthwash; reduce smoking; often after antibiotics or fever. (Bismuth also blackens.)", pale: "Atrophic glossitis — FBC, ferritin, B12; treat deficiency.", mag: "Suggests B12 deficiency — check B12 and FBC.", str: "Scarlet fever, Kawasaki or MIS-C (child) — urgent assessment.", rhomb: "Median rhomboid glossitis — erythematous candidiasis; antifungal.", whw: "Candida — nystatin 100,000 IU/mL 6-hourly 7–14 days (STG).", whn: "Leukoplakia or lichen planus — <b>refer for biopsy</b>; stop tobacco/betel.", lat: "Oral hairy leukoplakia (EBV) — <b>HIV test</b>.", red: "Erythroplakia — <b>biopsy</b> (may be squamous cell carcinoma).", burn: "Irritant (SLS toothpaste, acidic food, dry-mouth drug), sharp tooth, candida, deficiency, coeliac; then burning mouth syndrome by exclusion. Warm salt-water rinses.", rais: "<b>Ludwig angina — airway emergency</b>: admit, IV antibiotics, CT, senior airway help." };
      if (f && f !== "lac") L.push(M[f]);
      if (f === "lac" || LAC.some(([k]) => c(k)) || !isNaN(len)) {
        if (c("airway")) L.push("<b>Airway and haemorrhage control first</b>; extensive bleeding → operating room under anaesthesia.");
        const big = !isNaN(len) && len > 2;
        const need = c("avul") || c("bleed") || c("shape") || c("split") || big;
        L.push(need ? "<b>Repair indicated</b> (" + [c("avul") && "avulsion", c("bleed") && "persistent bleeding", c("shape") && "configuration", c("split") && "split tip", big && "> 2 cm"].filter(Boolean).join(", ") + "): lidocaine 1–2% with epinephrine or nerve block; irrigate < 100 mL saline; excise devitalised tissue; 3-0/4-0 absorbable sutures" + (!isNaN(age) && age < 12 ? "; child — procedural sedation usually needed" : "") + "." : "No repair needed — heals by secondary intention; smooth sharp teeth; tooth guard helps.");
        L.push("Soft diet, rinse after meals; review at ~48 h. " + (c("cont") ? "<b>Antibiotic indicated</b> (contaminated/immunocompromised): penicillin, amoxicillin or azithromycin." : "Antibiotics usually not needed."));
      }
      if (!L.length) L.push("Choose the main finding.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  lipdx(el, U) {
    const F = [["air", "Tongue/throat swelling, hoarse voice, stridor or drooling"], ["itch", "Itch or hives"], ["ace", "On ACE inhibitor (e.g. enalapril) or calcium channel blocker"], ["fam", "Recurrent swelling, family history, no hives"], ["ves", "Tingling then vesicle cluster"], ["tar", "Target lesions or new drug with skin/eye involvement"], ["hard", "Painless ulcer with hard edges"], ["long", "Ulcer or lump > 2 weeks"], ["den", "Dentures or very worn teeth"], ["pale", "Pale, tired, poor diet"], ["sun", "Outdoor worker / heavy sun exposure, scaly lower lip"], ["kaw", "Child with fever ≥ 5 days, red cracked lips, strawberry tongue"], ["tob", "Tobacco, betel or alcohol use"]];
    el.innerHTML = `<h4>Lip problem helper (Merck 2026, Bhutan STG)</h4><div class="row"><label>Main problem<select data-k="p"><option value="sw">Swelling</option><option value="ul">Ulcer / sore</option><option value="ang">Cracks at mouth corners</option><option value="dry">Dry, scaly or chapped lips</option></select></label></div><div class="checks">${F.map(([k, t]) => chk(k, t)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [], p = g("p").value;
      if (c("air")) L.push("<b>AIRWAY EMERGENCY:</b> call for help; if allergic features → IM adrenaline (anaphylaxis protocol); prepare for difficult airway.");
      if (c("kaw")) L.push("<b>Possible Kawasaki disease</b> — urgent paediatric assessment.");
      if (p === "sw") {
        if (c("ace")) L.push("Drug angioedema likely: <b>stop the ACE inhibitor/CCB permanently</b>; antihistamines may not work (non-histamine).");
        if (c("fam")) L.push("Consider hereditary angioedema — C4/C1-inhibitor testing; specialist plan.");
        if (c("itch")) L.push("Allergic: avoid trigger; antihistamine (cetirizine) or glucocorticoid ointment.");
        if (!c("ace") && !c("fam") && !c("itch")) L.push("Chronic/unclear: thyroid function (hypothyroidism), acromegaly features, Crohn disease, cheilitis granulomatosa, hidden allergen (lipstick, nickel).");
      }
      if (p === "ul") {
        if (c("ves")) L.push("Herpes labialis — early antiviral (aciclovir).");
        if (c("tar")) L.push("Erythema multiforme / SJS — stop new drugs; urgent review if eyes or skin involved.");
        if (c("hard")) L.push("Hard-edged painless ulcer: <b>syphilis serology</b>; biopsy if negative (SCC).");
        if (c("long") || (c("tob") && c("long"))) L.push("<b>> 2 weeks: refer for biopsy</b> (STG oral cancer).");
        if (!c("ves") && !c("tar") && !c("hard") && !c("long")) L.push("Consider trauma (sharp tooth, appliance), labial aphthae, drug ulcer; review in 2 weeks.");
      }
      if (p === "ang") {
        L.push("Angular cheilitis: " + (c("den") ? "<b>fix the denture/tooth height</b> (reline or replace) to remove the wet fold; " : "") + "clotrimazole or miconazole cream (candida) or mupirocin (S. aureus)" + (c("pale") ? "; check FBC, ferritin, B12 and replace iron/B vitamins" : "") + ".");
      }
      if (p === "dry") {
        if (c("sun")) L.push("<b>Actinic cheilitis</b> (premalignant): biopsy if red/ulcerated or thickened; treat as actinic keratosis; wide-brim hat and lip sunscreen.");
        else L.push("Eczematous (chapped) cheilitis: stop irritant lip products/toothpaste; emollient; consider contact allergy.");
      }
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  ogrowth(el, U) {
    const F = [["wipe", "White material wipes off"], ["white", "White patch that does not wipe off"], ["red", "Red or mixed red-white patch"], ["ulc", "Ulcer"], ["fast", "Rapid growth, friable, bleeds, or uneven/non-homogeneous"], ["hard", "Hard/indurated base"], ["tob", "Tobacco (smoked/chewed), betel/doma or heavy alcohol"], ["neck", "Neck lump"], ["wt", "Weight loss, dysphagia or persistent sore throat"], ["irr", "At a bite line, sharp tooth or denture edge"], ["blue", "Bluish translucent soft swelling (lip or floor of mouth)"], ["bone", "Hard bony midline palate or inner lower jaw"], ["loose", "Loose tooth without gum disease"]];
    el.innerHTML = `<h4>Mouth lump biopsy decision (Merck 2026, Bhutan STG)</h4><div class="row"><label>Duration (days)<input type="number" data-k="d" min="0" max="3650" step="1"></label><label>Age (years)<input type="number" data-k="age" min="0" max="110" step="1"></label></div><div class="checks">${F.map(([k, t]) => chk(k, t)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const d = parseFloat(g("d").value);
      const red = c("red") || c("fast") || c("hard") || c("neck") || c("wt") || c("loose");
      const long = !isNaN(d) && d > 14;
      if (red) L.push("<b>Refer for biopsy now</b> — " + [c("red") && "red/mixed patch (erythroplakia is ominous)", c("fast") && "rapid/friable/non-homogeneous", c("hard") && "induration", c("neck") && "neck node", c("wt") && "weight loss/dysphagia/sore throat", c("loose") && "unexplained loose tooth"].filter(Boolean).join("; ") + ".");
      else if (c("white") && !c("wipe")) L.push("White non-wipeable patch: leukoplakia/lichen planus — " + (long || isNaN(d) ? "<b>biopsy</b>" : "review at 2 weeks; biopsy if persisting") + ".");
      else if (c("ulc") && (long || isNaN(d))) L.push("<b>Ulcer > 2 weeks or unknown duration — biopsy</b> (STG oral cancer).");
      if (c("wipe") && !c("white")) L.push("Wipes off: candida likely — KOH smear; nystatin; review.");
      if (c("irr") && !red) L.push("Irritation lesion: smooth tooth/adjust denture; review in 2 weeks; excise fibroma if persists" + (long ? " — <b>already > 2 weeks: biopsy</b>" : "") + ".");
      if (c("blue") && !red) L.push("Mucocele/ranula: most mucoceles resolve in 1–2 weeks; excise if persistent or large (ranula).");
      if (c("bone") && !red) L.push("Torus: benign — leave unless traumatised or denture planned.");
      if (c("tob")) L.push("High-risk habits: counsel to quit; regular oral screening; self-examination.");
      if (isNaN(d) && !red) L.push("Unknown duration: Merck advises biopsy — cancer cannot be excluded by inspection.");
      if (!L.length) L.push("Tick the features present.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  postexplan(el, U) {
    const F = [["bleed", "Bleeding from socket"], ["press", "Already bit on gauze 1 h (2–3 times) and still bleeding"], ["acoag", "On anticoagulant or antiplatelet"], ["pain", "Severe pain starting day 2–3"], ["empty", "Empty socket / bare bone / bad taste"], ["fever", "Fever"], ["swell", "Swelling still increasing after day 3"], ["floor", "Floor-of-mouth swelling, drooling, difficulty breathing or swallowing"], ["arb", "Bisphosphonate, denosumab or similar drug"], ["bone", "Exposed bone not healing for weeks"]];
    el.innerHTML = `<h4>Post-extraction problem helper (Merck 2026, Bhutan STG 17.3)</h4><div class="row"><label>Days since extraction<input type="number" data-k="d" min="0" max="365" step="1"></label></div><div class="checks">${F.map(([k, t]) => chk(k, t)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const d = parseFloat(g("d").value);
      if (c("floor")) L.push("<b>Emergency</b>: possible spreading deep neck infection (Ludwig angina) — secure airway, IV antibiotics, urgent surgical referral.");
      if (c("bleed")) {
        if (c("press")) L.push("<b>Persistent bleeding</b>: local anaesthetic with adrenaline, curette clot, saline irrigation, suture, pack haemostatic agent; check medicines" + (c("acoag") ? " — INR if on warfarin; discuss with prescriber, do not stop routinely" : "") + "; refer if still bleeding.");
        else L.push("Bleeding: clear loose clot, folded gauze or moist tea bag, <b>bite firmly 1 hour without checking</b>; repeat 2–3 times. No spitting/rinsing, head raised, no smoking/alcohol 24 h.");
      }
      const ds = c("pain") && c("empty") && !c("fever");
      if (ds || (c("empty") && !isNaN(d) && d >= 2 && d <= 7 && !c("fever"))) L.push("<b>Dry socket likely</b>: saline irrigation, medicated dressing (eugenol/anaesthetic) changed every 1–3 days, ibuprofen 400 mg 8-hourly (adult), review in 24 h.");
      else if (c("pain") && !c("empty")) L.push("Pain without empty socket: examine for infection or retained fragment; analgesia; dentist review.");
      if (c("fever") || c("swell")) L.push("Infection likely: antibiotics (amoxicillin per STG), drain if pus, dentist review" + (!isNaN(d) && d > 30 ? "; >1 month — radiograph/CT for osteomyelitis" : "") + ".");
      if (c("bone")) L.push(c("arb") ? "<b>Osteonecrosis of the jaw</b> suspected: oral surgeon — palliation, limited debridement, antibiotics, antimicrobial rinses." : "Non-healing exposed bone: radiograph; consider osteomyelitis; oral surgeon.");
      if (c("arb") && !c("bone")) L.push("Antiresorptive drug: watch for non-healing socket (osteonecrosis risk).");
      if (!isNaN(d) && d <= 1 && !c("bleed")) L.push("Day 0–1: ice 25 min every 1–2 h; swelling is expected.");
      if (!L.length) L.push("Tick the features present.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
