/* Calculators for batch N-102 (14 Dec 2026): handinj, wristfx, facefx, bpdcheck, spondyplan.
   Sources as named on each page: Merck hand disorders (infectious flexor tenosynovitis, felon, infected bite wounds) and injuries
   (mallet finger, fingertip fractures, finger dislocations, metacarpal neck fractures); Merck distal radius + scaphoid fractures and
   NICE NG38; Merck mandible/midface + nasal fractures and Bhutan STG 15.9.6 / 17.9.1; Merck borderline personality disorder (DSM-5-TR
   criteria) and NICE CG78; Merck osteomyelitis (IDSA 2015 cited), Diagnostics 2026 TB vs pyogenic spondylodiscitis (PMC13409248),
   Bhutan STG 13.5. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    handinj(el, U) {
      el.innerHTML = `<h4>Hand injury or infection: what is it and what to do (Merck)</h4>
<div class="row">${sel("ty", "Problem", [["fts", "Swollen painful finger (? flexor sheath infection)"], ["bite", "Bite or knuckle wound from a punch"], ["felon", "Tense, throbbing fingertip pulp"], ["meta", "Knuckle fracture after punching (metacarpal neck)"], ["mallet", "Fingertip droops, cannot straighten the end joint"], ["pip", "Dislocated middle finger joint (PIP)"], ["tip", "Crushed fingertip / blood under the nail"]])}</div>
<div class="row">${num("ang", "Metacarpal angulation on X-ray (°)", "e.g. 40")}${sel("mc", "Which metacarpal", [["5", "5th (little finger)"], ["4", "4th (ring)"], ["23", "2nd or 3rd"]])}${num("frag", "Mallet: fragment size (% of joint surface)", "e.g. 20")}${num("hrs", "Hours since injury", "e.g. 18")}</div>
<div class="checks">${chk("k1", "Finger held slightly bent")}${chk("k2", "Whole finger swollen like a sausage")}${chk("k3", "Tender along the palm side of the finger")}${chk("k4", "Severe pain on passively straightening the finger")}${chk("rot", "Finger rotates/crosses over when making a fist")}${chk("cat", "Cat or human bite / clenched-fist wound")}${chk("inf", "Already red, swollen, pus or fever")}${chk("hae", "Subungual haematoma > 50% or painful")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const ty = v("ty"), ang = parseFloat(v("ang")), frag = parseFloat(v("frag")), hrs = parseFloat(v("hrs"));
        if ((v("ang") !== "" && !(ang >= 0 && ang <= 90)) || (v("frag") !== "" && !(frag >= 0 && frag <= 100)) || (v("hrs") !== "" && !(hrs >= 0 && hrs <= 2000))) { out.innerHTML = ul(["Check values: angulation 0–90°, fragment 0–100%, hours 0–2000."]); return; }
        if (ty === "fts") {
          const k = ["k1", "k2", "k3", "k4"].filter(g).length;
          L.push(`Kanavel signs: <b>${k}/4</b> (flexed posture, fusiform swelling, sheath tenderness, pain on passive extension) (Merck).`);
          if (k >= 3 || g("k4")) L.push("<b>Probable infectious flexor tenosynovitis — surgical emergency</b>: elevate, splint, IV antibiotics (cefazolin/cloxacillin; MRSA risk → add/replace with co-trimoxazole, clindamycin or doxycycline), X-ray for foreign body, <b>same-day surgical drainage</b> (sheath irrigation) (Merck).");
          else if (k >= 1) L.push("Some Kanavel signs — possible early tenosynovitis: IV antibiotics, splint and elevate, surgical review within hours; if not clearly better in 12–24 h → drainage (timing: expert).");
          else L.push("No Kanavel signs — look for other causes (cellulitis, felon, paronychia, gout, herpetic whitlow).");
        } else if (ty === "bite") {
          L.push("<b>Bite wound of the hand</b> — small punctures over the knuckle from a punch or a cat bite can enter the joint or tendon sheath (Merck).");
          L.push("X-ray (tooth fragment, fracture); explore the wound through full range of movement; irrigate; <b>leave open</b> — do not suture (Merck).");
          if (g("inf") || hrs > 24) L.push("<b>Infected / late (> 24 h)</b>: surgical debridement, IV antibiotics (co-amoxiclav or ampicillin-sulbactam type cover), splint in the functional position and elevate; admit (Merck; IV route: expert).");
          else L.push("Not infected: prophylactic co-amoxiclav 625 mg three times daily for 3–5 days (Merck: prophylaxis at half the treatment course; duration expert); penicillin allergy → clindamycin (or doxycycline + metronidazole: expert).");
          L.push("Tetanus status; rabies post-exposure prophylaxis for dog/cat/monkey bites (see rabies-adult); HIV/hepatitis B risk after human bites.");
        } else if (ty === "felon") {
          L.push("<b>Felon</b> (pulp-space abscess) — prompt incision and drainage through a midlateral incision dividing the septa, plus oral antibiotics: a cephalosporin (cefalexin) or cloxacillin; MRSA risk → co-trimoxazole, clindamycin or doxycycline (Merck).");
          L.push("If the whole finger is swollen and tender along the sheath, think flexor tenosynovitis instead (Merck).");
        } else if (ty === "meta") {
          if (g("cat") || g("inf")) L.push("<b>Wound over the knuckle after a punch = fight bite</b> until proven otherwise — antibiotics and wound exploration (Merck).");
          if (g("rot")) L.push("<b>Rotational deformity</b> — needs reduction whatever the angle (Merck); refer to orthopaedics.");
          if (ang >= 0) {
            const lim = v("mc") === "5" ? 45 : v("mc") === "4" ? 35 : 10;
            if (v("mc") === "23") L.push(`2nd/3rd metacarpal with ${ang}° angulation — these tolerate little angulation: <b>reduce</b> (Merck says reduction is needed for angulated 2nd/3rd fractures; ~10° limit is expert).`);
            else if (ang < lim) L.push(`${v("mc")}th metacarpal neck, ${ang}° angulation (< ${lim}°) — <b>no reduction needed</b>: ulnar gutter splint for a few weeks (Merck).`);
            else L.push(`${v("mc")}th metacarpal neck, ${ang}° angulation (≥ ${lim}°) — <b>closed reduction</b> under haematoma or ulnar nerve block, then ulnar gutter splint; fracture clinic within 1 week (Merck; follow-up timing expert).`);
          } else L.push("Enter the angulation on the lateral X-ray: 5th accepts < 45°, 4th < 35° without reduction (Merck).");
        } else if (ty === "mallet") {
          L.push("<b>Mallet finger</b> — dorsal/stack splint holding the DIP joint straight <b>continuously for 6–8 weeks</b>; the joint must never bend, even when cleaning (Merck).");
          if (frag >= 33) L.push(`Bony fragment ${frag}% of the joint (≥ one-third) or joint subluxation → <b>refer for possible surgical fixation</b> (Merck).`);
          else L.push("X-ray to check for a bony fragment; refer if ≥ one-third of the joint or the joint is subluxed (Merck).");
        } else if (ty === "pip") {
          L.push("<b>PIP dislocation</b> — X-ray (AP, true lateral, oblique), digital block, reduce: dorsal → traction + volar pressure; then test lateral stability (Merck).");
          L.push("Dorsal: buddy-strap/splint briefly with early movement (expert). Lateral: splint in 35° flexion. Volar: splint in extension 1–2 weeks and refer — central slip may be torn (boutonnière risk) (Merck).");
          L.push("Cannot reduce, volar plate fragment or unstable → refer for open reduction (Merck).");
        } else {
          L.push("<b>Fingertip (tuft) fracture</b> — protective splint ~2 weeks (Merck).");
          L.push(g("hae") ? "Painful/large subungual haematoma: <b>trephine</b> the nail (cautery or 18-G needle, stop when resistance gives) (Merck)." : "Small painless subungual haematoma: no drainage needed.");
          L.push("A tuft fracture with a nail-bed tear is an open fracture — clean and consider antibiotics (expert).");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    wristfx(el, U) {
      el.innerHTML = `<h4>Wrist injury after a fall: distal radius and scaphoid (Merck; NICE NG38)</h4>
<div class="row">${num("age", "Age (years)", "e.g. 68")}${sel("xr", "X-ray finding", [["none", "Normal X-ray"], ["sc_nd", "Scaphoid fracture, not displaced"], ["sc_d", "Scaphoid fracture, displaced"], ["dr_ex", "Distal radius, dorsally displaced, extra-articular (Colles)"], ["dr_ia", "Distal radius, into the joint (intra-articular)"], ["smith", "Distal radius, volar displaced (Smith)"], ["torus", "Child: buckle (torus) fracture only"], ["dr_nd", "Distal radius, undisplaced"]])}</div>
<div class="checks">${chk("snuff", "Tender in the anatomical snuffbox / pain on thumb axial compression")}${chk("med", "Numb index finger tip or weak thumb opposition (median nerve)")}${chk("open", "Open wound over the fracture")}${chk("short", "Marked shortening/impaction or reduction failed")}${chk("vasc", "Cold, pale hand or poor capillary refill")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = parseFloat(v("age")), xr = v("xr"), child = age > 0 && age < 16;
        if (v("age") !== "" && !(age >= 0 && age <= 110)) { out.innerHTML = ul(["Age must be 0–110 years."]); return; }
        if (g("vasc")) L.push("<b>Vascular compromise</b> — reduce the deformity at once (realign gently), then urgent orthopaedics.");
        if (g("open")) L.push("<b>Open fracture</b> — IV antibiotics (e.g. cefazolin), tetanus, cover wound, urgent orthopaedic debridement (Merck; Bhutan STG).");
        if (g("med")) L.push("Median nerve symptoms — reduce promptly and recheck; worsening after reduction → urgent orthopaedic review (acute carpal tunnel) (Merck; urgency expert).");
        if (xr === "none") {
          if (g("snuff")) L.push("<b>Clinically suspected scaphoid fracture with normal X-ray</b> (only ~70% visible at first) — <b>thumb spica splint</b> and MRI if available (NICE NG38), otherwise re-examine and repeat X-ray at 1 week (Merck).");
          else L.push("No bony tenderness in the snuffbox and normal X-ray — likely sprain: support and early movement; return if pain persists beyond 1–2 weeks (expert).");
        } else if (xr === "sc_nd") L.push("<b>Undisplaced scaphoid fracture</b> — thumb spica cast for up to 6–8 weeks; fracture clinic; risk of avascular necrosis/non-union, especially proximal pole (Merck).");
        else if (xr === "sc_d") L.push("<b>Displaced scaphoid fracture</b> — refer for open reduction and internal fixation (Merck).");
        else if (xr === "torus") L.push("<b>Torus (buckle) fracture</b> — removable splint, <b>no rigid cast</b>; discharge after first assessment, no routine follow-up (NICE NG38).");
        else if (xr === "dr_nd") L.push("<b>Undisplaced distal radius fracture</b> — volar/below-elbow splint or cast ~4–6 weeks; fracture clinic within 1 week (Merck; duration expert).");
        else {
          if (xr === "dr_ex") L.push(`<b>Dorsally displaced (Colles) fracture</b> — closed reduction with a haematoma block or Bier's block (not nitrous oxide alone), immobilise in 15–30° extension in a volar or sugar-tong splint; manipulation + cast is reasonable in adults (Merck; NICE NG38).`);
          if (xr === "smith") L.push("<b>Smith (volar) fracture</b> — usually unstable; reduce and refer to orthopaedics, often needs fixation (Merck; fixation expert).");
          if (xr === "dr_ia" || g("short")) L.push("<b>Intra-articular, markedly impacted or failed reduction</b> — refer for fixation: K-wires if the joint surface can be closed-reduced, otherwise ORIF; surgery within 72 h for intra-articular and within 7 days for extra-articular fractures (NICE NG38; Merck).");
          if (child && xr !== "dr_ia") L.push("Child: after manipulation, below-elbow cast or K-wires if completely displaced (NICE NG38).");
          if (age >= 65) L.push("Older adult: most do well with cast treatment; assess for osteoporosis — a wrist fracture is a fragility fracture (see osteoporosis-adult) (osteoporosis link: expert).");
          L.push("Orthopaedic follow-up within 1 week with repeat X-ray (re-displacement) (Merck).");
        }
        L.push("Elevate; move fingers, elbow and shoulder daily to prevent stiffness (Merck). Check for CRPS if pain is out of proportion.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    facefx(el, U) {
      el.innerHTML = `<h4>Facial trauma: likely fractures and urgency (Merck; Bhutan STG)</h4>
<div class="checks">${chk("air", "Airway threatened (bleeding into airway, floating maxilla, cannot clear secretions)")}${chk("gcs", "Head injury / reduced consciousness / neck pain")}${chk("occ", "Bite feels wrong (malocclusion) or step in the teeth")}${chk("trism", "Cannot open mouth fully (trismus) / jaw deviates on opening")}${chk("lip", "Numb lower lip/chin")}${chk("mid", "Maxilla moves when pulling upper teeth")}${chk("cheek", "Flat cheek, step at orbital rim, numb cheek/upper lip")}${chk("dip", "Double vision or restricted upward gaze")}${chk("vis", "Reduced vision, eye pain, bulging tense eye")}${chk("nose", "Nose bent/swollen, nosebleed")}${chk("sept", "Purple bulge on the nasal septum (septal haematoma)")}${chk("csf", "Clear fluid from the nose")}${chk("socket", "Fracture through a tooth socket / gum laceration")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("air")) L.push("<b>Airway first</b> — sit up and forward if spine allows, suction, pull the tongue/mandible forward; early intubation by the most skilled person; surgical airway if needed (Merck).");
        if (g("gcs")) L.push("Head and cervical spine injury are common with facial fractures — immobilise the neck, assess GCS, CT head and C-spine (Merck; see headinjury-adult, spinal-injury-adult).");
        if (g("vis")) L.push("<b>Sight-threatening: possible retrobulbar haemorrhage or globe injury</b> — immediate ophthalmology; lateral canthotomy if orbital compartment syndrome (expert; see eye-injury).");
        if (g("occ") || g("trism") || g("lip")) L.push("<b>Mandible fracture likely</b> (malocclusion, step, trismus, numb lip; condylar fracture → jaw deviates to the injured side) — OPG/panoramic X-ray or CT; analgesia, control bleeding, suture soft tissue; <b>refer to oral-maxillofacial surgeon</b> (Merck; Bhutan STG 17.9.1).");
        if (g("mid")) L.push("<b>Midface (Le Fort) fracture</b> — CT face; airway watch; maxillofacial referral (Merck).");
        if (g("cheek")) L.push("<b>Zygomatic/orbital rim fracture</b> — CT face; eye examination (acuity, pupils, movements, pressure) (Merck).");
        if (g("dip")) L.push("<b>Orbital floor (blow-out) fracture</b> — CT orbits; no nose blowing; nasal decongestant 3 days; amoxicillin if sinusitis history, diabetes or immunocompromise; refer — urgent if muscle entrapment (vomiting, bradycardia, especially children) (Bhutan STG 15.9.6; entrapment urgency expert).");
        if (g("sept")) L.push("<b>Septal haematoma — incise and drain now</b> to prevent cartilage necrosis/saddle nose (Merck).");
        if (g("nose") && !g("sept")) L.push("<b>Nasal fracture</b> — clinical diagnosis, X-ray not needed; ice, analgesia; if deformed or blocked, reduce at 3–5 days (within 2 weeks) after swelling settles (Merck).");
        if (g("csf")) L.push("<b>Possible CSF leak (cribriform plate)</b> — CT, test fluid for beta-2-transferrin if available (glucose strips are unreliable); neurosurgery; no nose blowing (Merck).");
        if (g("socket")) L.push("Fracture through a tooth socket is an <b>open fracture</b> — antibiotic covering oral flora (e.g. amoxicillin/ampicillin; clindamycin if allergic) (Merck).");
        if (!L.length) L.push("Tick the findings. Examine systematically: airway, C-spine, eyes, nose (septum), bite, jaw opening, sensation (V2, V3), facial symmetry (Merck).");
        L.push("Tetanus status for open wounds; record injuries carefully if assault (see assault-medicolegal).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    bpdcheck(el, U) {
      el.innerHTML = `<h4>Borderline personality disorder: DSM-5-TR criteria count and crisis plan (Merck; NICE CG78)</h4>
<div class="checks">${chk("c1", "Desperate efforts to avoid real or imagined abandonment")}${chk("c2", "Unstable, intense relationships swinging between idealising and devaluing")}${chk("c3", "Unstable self-image or sense of self")}${chk("c4", "Impulsivity in ≥ 2 self-damaging areas (spending, sex, substances, reckless driving, binge eating)")}${chk("c5", "Recurrent suicidal behaviour, gestures, threats or self-harm")}${chk("c6", "Rapid mood changes lasting hours (rarely > a few days)")}${chk("c7", "Chronic feelings of emptiness")}${chk("c8", "Intense, inappropriate anger or difficulty controlling anger")}${chk("c9", "Stress-related paranoid ideas or severe dissociation")}</div>
<div class="checks">${chk("long", "Pattern since adolescence/early adulthood, across many situations")}${chk("crisis", "In crisis now (recent self-harm, suicidal plan, overdose)")}${chk("subst", "Intoxicated or psychotic now")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const n = ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9"].filter(g).length;
        if (g("crisis")) L.push("<b>Crisis first</b>: assess suicide risk and medical needs (treat any overdose — see poisoning pages); stay calm and non-judgemental; use the person's crisis plan; validate distress; focus on the current problem and coping steps (NICE CG78).");
        if (g("subst")) L.push("Intoxication or psychosis changes the assessment — manage that first and re-assess when sober/clear (expert).");
        L.push(`${n} of 9 DSM-5-TR features ticked — ${n >= 5 ? (g("long") ? "<b>meets the criteria count for borderline personality disorder</b> (≥ 5, long-standing and pervasive) (Merck)" : "≥ 5 features, but confirm they are long-standing and pervasive, not only during an episode of another illness (Merck)") : "below the 5 needed for borderline personality disorder (Merck)"}.`);
        if (n >= 5) {
          L.push("Rule out/treat co-existing depression, bipolar disorder (sustained mood episodes, not hours), PTSD, substance use and eating disorders — they are common (Merck).");
          L.push("<b>Main treatment is psychotherapy</b> (DBT, mentalisation-based treatment, schema therapy, STEPPS or structured clinical management) (Merck; NICE). Agree a written crisis plan (NICE).");
          L.push("<b>No medicines for BPD itself</b> or for self-harm, mood swings or transient psychotic symptoms (NICE CG78). In a crisis a short course (≤ 1 week) of a low-risk sedating drug (e.g. sedative antihistamine) may be used — small supplies, no benzodiazepines in quantity (NICE; supply size expert).");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    spondyplan(el, U) {
      el.innerHTML = `<h4>Suspected spondylodiscitis: TB or pyogenic, and next steps (Merck/IDSA; Diagnostics 2026)</h4>
<div class="row">${num("wk", "Back pain duration (weeks)", "e.g. 10")}${num("crp", "CRP (mg/L)", "e.g. 40")}${sel("site", "Level on imaging", [["u", "Not imaged yet"], ["l", "Lumbar"], ["t", "Thoracic / multilevel / skip lesions"], ["c", "Cervical"]])}</div>
<div class="checks">${chk("fev", "Fever")}${chk("neuro", "Leg weakness, numbness, bladder/bowel change")}${chk("tb", "TB contact, past TB, weight loss/night sweats, HIV")}${chk("bact", "Recent bacteraemia, skin/urine infection, IV drug use, dialysis, recent spinal procedure")}${chk("endo", "Heart murmur or S. aureus/streptococcal bacteraemia")}${chk("bru", "Unpasteurised milk / livestock contact (brucellosis)")}${chk("abs", "Paraspinal or psoas abscess / gibbus deformity")}${chk("abx", "Antibiotics already started")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const wk = parseFloat(v("wk")), crp = parseFloat(v("crp"));
        if ((v("wk") !== "" && !(wk >= 0 && wk <= 520)) || (v("crp") !== "" && !(crp >= 0 && crp <= 600))) { out.innerHTML = ul(["Check values: duration 0–520 weeks, CRP 0–600 mg/L."]); return; }
        if (g("neuro")) L.push("<b>Neurological deficit — emergency</b>: urgent MRI whole spine and spinal surgery referral (epidural abscess/cord compression); start empirical antibiotics after blood cultures without waiting for biopsy (Merck; see cord-compression-adult).");
        let tb = 0, py = 0;
        if (g("tb")) tb += 2; if (wk >= 6) tb += 1; if (v("site") === "t") tb += 1; if (g("abs")) tb += 1; if (crp >= 0 && crp < 50) tb += 1;
        if (g("bact")) py += 2; if (g("endo")) py += 2; if (g("fev")) py += 1; if (wk >= 0 && wk < 3) py += 1; if (crp >= 100) py += 1;
        L.push(tb > py ? `Features lean towards <b>tuberculous spondylodiscitis (Pott disease)</b> — long course, constitutional symptoms, thoracic/skip lesions, abscess, milder inflammation (Diagnostics 2026). See potts-adult.` : py > tb ? `Features lean towards <b>pyogenic spondylodiscitis</b> (S. aureus in ≥ 50%) — bacteraemia source, acute course, high CRP (Merck; Diagnostics 2026).` : "Features do not separate TB from pyogenic infection — tissue diagnosis is essential (Diagnostics 2026).");
        if (g("bru")) L.push("Brucella exposure — send Brucella serology and blood cultures (lab warned) (see brucellosis) (expert).");
        L.push("Tests: 2 sets of blood cultures, FBC, ESR/CRP, MRI spine (X-ray changes take 2–4 weeks) (Merck).");
        L.push(`${g("neuro") ? "Do not delay antibiotics; send surgical/drainage tissue at operation" : "Stable and neurologically intact: <b>hold antibiotics</b> until blood cultures and an image-guided biopsy are taken (Merck)"}. Send tissue for bacterial culture, AFB smear/culture, <b>Xpert MTB/RIF Ultra</b> and histology at the first biopsy (Diagnostics 2026).${g("abx") ? " Antibiotics already given lower the culture yield — still biopsy." : ""}`);
        if (g("endo")) L.push("S. aureus or streptococcal bacteraemia / murmur — echocardiogram for endocarditis (Diagnostics 2026; see endocarditis-adult).");
        L.push("Pyogenic: IV antibiotics guided by culture (Bhutan STG starts ceftriaxone 1 g IV 12-hourly; add cloxacillin/vancomycin per local MRSA risk — expert) for about 6 weeks total (IDSA via Merck: 4–6 weeks). TB: standard 2HRZE + extended HR (total often 9–12 months) — see potts-adult (duration expert).");
        L.push("Surgery for neurological deficit, instability/deformity, large abscess or failure of medical treatment (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
