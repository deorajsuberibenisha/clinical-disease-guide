/* Calculators for batch N-58 (6 Dec 2026): iemcheck, lsdcheck, eoecheck, cubitalcheck, mortoncheck.
   Every threshold comes from the sources named on the matching page (Merck Manual Professional; MedlinePlus Genetics and
   Encyclopedia; NICE TA708; AAOS OrthoInfo). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const numv = (el, U, k) => { const s = U.$(`[data-k=${k}]`, el).value.trim(); if (s === "") return null; const n = Number(s); return isFinite(n) ? n : NaN; };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    iemcheck(el, U) {
      el.innerHTML = `<h4>Sick baby — could this be an inborn error of metabolism?</h4>
<div class="row">${num("glu", "Blood glucose (mmol/L)", "e.g. 2.0")}${num("na", "Sodium (mmol/L)", "e.g. 138")}${num("cl", "Chloride (mmol/L)", "e.g. 104")}${num("hco3", "Bicarbonate (mmol/L)", "e.g. 12")}
${sel("nh3", "Ammonia", [["nd", "Not done"], ["norm", "Within lab range"], ["high", "Above lab range"]])}
${sel("ket", "Urine ketones", [["nd", "Not done"], ["neg", "Negative"], ["pos", "Positive"]])}</div>
<div class="checks" style="margin-top:8px">${chk("feed", "Lethargy / poor feeding / vomiting after feeds started")}${chk("seiz", "Seizures or reduced consciousness")}${chk("jaund", "Jaundice, big liver, bleeding or E. coli sepsis")}${chk("cat", "Cataract")}${chk("odour", "Sweet 'maple syrup' smell (urine, ear wax)")}${chk("lens", "Older child: lens dislocation, clots, marfanoid build")}${chk("prot", "Episodes after protein meals or illness; protein aversion")}${chk("fam", "Sibling death in infancy / consanguinity")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const v = k => U.$(`[data-k=${k}]`, el).value;
        const glu = numv(el, U, "glu"), na = numv(el, U, "na"), cl = numv(el, U, "cl"), hc = numv(el, U, "hco3");
        if ([glu, na, cl, hc].some(x => Number.isNaN(x) || (x !== null && x < 0))) { out.innerHTML = ul(["Enter valid positive numbers."]); return; }
        const L = [];
        L.push("Infection is commoner than an inborn error — take cultures and treat sepsis in parallel (Merck).");
        if (glu !== null) L.push(`Glucose ${glu} mmol/L${glu < 2.6 ? " — low: give IV dextrose now and keep it up" : ""}.`);
        if (na !== null && cl !== null && hc !== null) {
          const ag = Math.round((na - (cl + hc)) * 10) / 10;
          L.push(`Anion gap = Na − (Cl + HCO₃) = <b>${ag}</b> mmol/L (compare with your lab range). ${hc < 18 ? (ag > 16 ? "Acidosis with a high gap: organic acidaemia or lactic acidosis — send lactate and pyruvate (Merck)." : "Acidosis with a normal gap: renal tubular loss — e.g. galactosaemia, tyrosinaemia (Merck).") : ""}`);
        }
        if (v("nh3") === "high") L.push("<b>Raised ammonia:</b> urea cycle defect, organic acidaemia or fatty acid oxidation defect (Merck). Stop protein, give high-energy IV dextrose, and contact a metabolic centre urgently — dialysis and ammonia scavengers (sodium benzoate, phenylbutyrate) may be needed (Merck).");
        if (v("nh3") === "nd" && (g("seiz") || g("prot"))) L.push("Measure ammonia now (free-flowing sample, on ice, analysed quickly).");
        if (glu !== null && glu < 2.6 && v("ket") === "neg") L.push("Hypoglycaemia without ketones: think fatty acid oxidation defect or hyperinsulinism (Merck).");
        if (g("jaund") || g("cat")) L.push("<b>Galactosaemia pattern</b> (jaundice, liver failure, E. coli sepsis, cataract after milk): stop breast milk and lactose formula immediately — switch to a lactose-free (soy-based) feed while confirming with RBC GALT enzyme or DNA (Merck; MedlinePlus).");
        if (g("odour")) L.push("<b>Maple syrup urine disease</b> pattern: plasma amino acids (leucine, alloisoleucine); protein restriction, high-dose dextrose, dialysis if severe; watch for cerebral oedema and pancreatitis (Merck).");
        if (g("lens")) L.push("<b>Homocystinuria</b> pattern: total plasma homocysteine; trial of high-dose pyridoxine (about half respond), folate 1–5 mg daily, low-methionine diet, betaine (Merck).");
        if (g("prot") && v("nh3") !== "high") L.push("Episodic illness after protein or infection: check ammonia and amino acids during the episode (urea cycle, MSUD intermittent form) (Merck).");
        L.push("Send before treatment if possible: glucose, gases, electrolytes, ammonia, lactate, LFTs, CBC, plasma amino acids, acylcarnitines, urine organic acids and ketones; store extra plasma and urine (Merck).");
        if (g("fam")) L.push("Family history: offer genetic counselling; most inborn errors are autosomal recessive (OTC deficiency is X-linked) (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    lsdcheck(el, U) {
      el.innerHTML = `<h4>Storage disorder pattern finder</h4>
<div class="checks">${chk("spleen", "Big spleen ± liver")}${chk("plt", "Low platelets, bruising, nosebleeds, anaemia")}${chk("bone", "Bone pain crises / fractures")}${chk("burn", "Burning pain in hands and feet")}${chk("angio", "Dark red dot rash (angiokeratoma) lower trunk")}${chk("sweat", "Reduced sweating, heat intolerance")}${chk("kidney", "Proteinuria / kidney failure")}${chk("stroke", "Stroke or heart thickening in a young adult")}${chk("face", "Coarse face, big tongue")}${chk("cornea", "Cloudy corneas")}${chk("joint", "Stiff joints, hernias, short stature")}${chk("regress", "Developmental regression")}${chk("cherry", "Cherry-red macular spot")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const gau = ["spleen", "plt", "bone"].filter(g).length;
        const fab = ["burn", "angio", "sweat", "kidney", "stroke"].filter(g).length;
        const mps = ["face", "cornea", "joint"].filter(g).length + (g("spleen") ? 0.5 : 0);
        const L = [];
        if (!gau && !fab && !mps && !g("regress") && !g("cherry")) { out.innerHTML = ul(["Tick the features present."]); return; }
        if (gau >= 2) L.push(`<b>Gaucher pattern</b> (${gau}/3): leucocyte glucocerebrosidase activity and/or GBA1 DNA. Exclude leukaemia/lymphoma and malaria/kala-azar first in Bhutan (big spleen + low counts). Treatment: IV enzyme replacement (types 1 and 3); miglustat or eliglustat; splenectomy for cytopenias (Merck).`);
        if (fab >= 2) L.push(`<b>Fabry pattern</b> (${fab}/5): α-galactosidase A activity in males; GLA DNA in females (enzyme can be normal). Enzyme replacement (agalsidase) or migalastat; ACE inhibitor/ARB for proteinuria; pain control (Merck; MedlinePlus). X-linked — screen mother and daughters.`);
        if (mps >= 2) L.push(`<b>Mucopolysaccharidosis pattern</b>: urinary glycosaminoglycans (total and fractions), skeletal survey (dysostosis multiplex), then enzyme or DNA testing; echo, audiology, sleep study, cervical spine imaging (Merck). MPS I: laronidase ± stem cell transplant.`);
        if (g("regress") || g("cherry")) L.push("Regression ± cherry-red spot: gangliosidosis (Tay-Sachs, Sandhoff, GM1), Niemann-Pick, metachromatic leukodystrophy, Krabbe — enzyme panel and MRI; mostly supportive care (Merck).");
        if (L.length === 0) L.push("Not enough features for a clear pattern — review with a paediatrician or geneticist; enzyme panels on dried blood spots can screen several disorders.");
        L.push("All are rare; tests are send-out. Offer genetic counselling to the family.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    eoecheck(el, U) {
      el.innerHTML = `<h4>Eosinophilic oesophagitis: diagnosis and treatment choice</h4>
<div class="row">${sel("age", "Patient", [["adult", "Adolescent / adult"], ["child", "Child"]])}${num("eos", "Peak eosinophils per high-power field on biopsy", "e.g. 30")}</div>
<div class="checks" style="margin-top:8px">${chk("bolus", "Food stuck now (cannot swallow saliva)")}${chk("dys", "Dysphagia for solids / past food impaction")}${chk("refl", "Reflux symptoms not settling on acid suppression")}${chk("atopy", "Asthma, eczema or hay fever")}${chk("strict", "Stricture or narrow oesophagus on endoscopy")}${chk("ppi", "Already tried an 8-week PPI course without remission")}${chk("other", "Other cause possible (GERD, Crohn, achalasia, pills, parasites)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const age = U.$("[data-k=age]", el).value;
        const eos = numv(el, U, "eos");
        if (Number.isNaN(eos) || (eos !== null && eos < 0)) { out.innerHTML = ul(["Enter a valid count."]); return; }
        const L = [];
        if (g("bolus")) L.push("<b>Food bolus impaction is an emergency</b> — cannot swallow saliva: urgent endoscopy to remove it; take biopsies at the same or a later endoscopy (Merck: consider EoE in any adult with impaction).");
        if (eos === null) {
          if (g("dys") || g("refl") || g("bolus")) L.push("Suspected EoE: endoscopy with multiple biopsies from proximal/mid and distal oesophagus, processed separately — the oesophagus can look normal (Merck).");
          else L.push("Enter the biopsy count, or tick symptoms.");
        } else if (eos >= 15) {
          L.push(`${eos} eos/hpf (≥ 15) with typical symptoms${g("other") ? " — but exclude the other causes ticked first" : ""}: <b>fits eosinophilic oesophagitis</b> (Merck).`);
        } else {
          L.push(`${eos} eos/hpf (< 15): does not meet the histological threshold — consider GERD or another cause; re-biopsy if suspicion stays high (Merck).`);
        }
        if (eos !== null && eos >= 15) {
          if (age === "child") L.push("Child: dietary elimination is often tried first; PPI if diet fails or is impractical (Merck). Involve a dietitian.");
          if (!g("ppi")) L.push("Option 1: proton pump inhibitor (omeprazole on NEML) for 8 weeks, then repeat endoscopy with biopsies (Merck first line; dose per formulary — not given in sources read).");
          L.push("Option 2: swallowed topical steroid — budesonide 1–2 mg viscous slurry 30 min after breakfast and dinner, or fluticasone inhaler puffed into the mouth and swallowed, for at least 8 weeks (Merck); budesonide orodispersible tablet recommended for induction in adults (NICE TA708). Not on Bhutan NEML in these forms.");
          L.push("Option 3: elimination diet (e.g. 6-food: milk, egg, nuts, wheat, soy, seafood) (NICE TA708; Merck). Allergy skin/IgE tests add little (Merck).");
          if (g("ppi")) L.push("PPI failure: move to swallowed steroid or diet; dupilumab if other medicines fail (Merck).");
          if (g("strict") || g("dys")) L.push("Strictures: careful, progressive balloon or bougie dilation — perforation risk (Merck).");
          if (g("atopy")) L.push("Atopy is common in EoE — control asthma, eczema and rhinitis too.");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    cubitalcheck(el, U) {
      el.innerHTML = `<h4>Ulnar nerve at the elbow (cubital tunnel)</h4>
<div class="row">${sel("dur", "Duration", [["short", "Less than 3 months"], ["long", "3 months or more"]])}</div>
<div class="checks" style="margin-top:8px">${chk("numb", "Numbness/tingling of little and half of ring finger")}${chk("dorsal", "Numb back of hand on the little-finger side")}${chk("tinel", "Tapping behind the inner elbow reproduces tingling")}${chk("weak", "Weak pinch/grip, clumsy fingers")}${chk("waste", "Wasting between thumb and index / claw little and ring fingers")}${chk("neck", "Neck pain, arm pain, or thumb-side symptoms")}${chk("trauma", "Old elbow fracture or dislocation")}${chk("dm", "Diabetes or other neuropathy")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const long = U.$("[data-k=dur]", el).value === "long";
        const L = [];
        if (!g("numb") && !g("weak") && !g("waste")) { out.innerHTML = ul(["Tick the symptoms present."]); return; }
        if (g("dorsal") || g("tinel")) L.push("Level: dorsal ulnar-hand numbness or a positive Tinel at the elbow points to the <b>elbow</b>, not Guyon canal at the wrist (Merck).");
        else L.push("Level unclear: sensory loss on the back of the hand favours the elbow; sparing of it suggests the wrist (Guyon canal) (Merck).");
        if (g("neck")) L.push("Consider C8–T1 radiculopathy or thoracic outlet syndrome (Merck).");
        if (g("dm")) L.push("Check glucose and look for a wider neuropathy; diabetes and lead are listed causes (MedlinePlus).");
        const motor = g("weak") || g("waste");
        if (g("waste")) L.push("<b>Wasting or claw hand = advanced</b>: nerve conduction study / EMG and referral for surgical decompression (Merck).");
        else if (motor || long) L.push("Weakness or symptoms ≥ 3 months: nerve conduction studies (or ultrasound/MRI) and orthopaedic/hand-surgery opinion; decompression if conservative care fails (Merck; MedlinePlus).");
        L.push("Conservative care for all: night splint with the elbow at about 45° extension, elbow pad by day, stop leaning on the elbow and prolonged bending; occupational therapy (Merck; MedlinePlus).");
        if (!motor) L.push("Neuropathic pain if troublesome: gabapentin or pregabalin (MedlinePlus).");
        if (g("trauma")) L.push("Previous elbow fracture: tardy ulnar palsy is possible — surgical review.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    mortoncheck(el, U) {
      el.innerHTML = `<h4>Forefoot nerve pain (Morton / interdigital neuroma)</h4>
<div class="row">${sel("space", "Where", [["3", "Between 3rd and 4th toes"], ["2", "Between 2nd and 3rd toes"], ["other", "Other / several spaces"]])}${num("mo", "Months of symptoms", "e.g. 4")}</div>
<div class="checks" style="margin-top:8px">${chk("pebble", "Feels like a pebble in the shoe; burning to the toes")}${chk("mulder", "Squeezing the forefoot reproduces pain ± click (Mulder sign)")}${chk("shoes", "Narrow or high-heeled shoes")}${chk("inj", "Already had a steroid injection")}${chk("swell", "Visible swelling, redness or pain on top of a metatarsal")}${chk("numbsole", "Numb sole / burning both feet")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const mo = numv(el, U, "mo");
        if (Number.isNaN(mo) || (mo !== null && mo < 0)) { out.innerHTML = ul(["Enter valid months."]); return; }
        const L = [];
        const typical = g("pebble") || g("mulder");
        if (g("swell")) L.push("Dorsal swelling or metatarsal tenderness: X-ray for stress fracture, MTP arthritis or Freiberg disease (AAOS; Merck).");
        if (g("numbsole")) L.push("Both feet / whole sole: think peripheral neuropathy or tarsal tunnel — check glucose and B12.");
        if (!typical) { L.push("Tick the typical features (pebble sensation, Mulder sign) to support a neuroma."); out.innerHTML = ul(L); return; }
        L.push(`Clinical diagnosis of interdigital neuroma${g("space") === "3" || U.$("[data-k=space]", el).value === "3" ? " (third web space — the commonest site)" : ""} (Merck; AAOS). Ultrasound if unsure; MRI rarely needed.`);
        L.push("Step 1: wide toe-box, low-heel, soft-soled shoes; metatarsal pad just behind the metatarsal heads; rest, ice, NSAID such as ibuprofen (Merck; AAOS). Conservative care helps up to about half (AAOS).");
        if ((mo !== null && mo >= 1) || g("shoes")) L.push("Step 2 if still painful: local anaesthetic ± long-acting steroid injection into the web space (45° from dorsal side) — short-term relief in about 50–70% (Merck; AAOS).");
        if ((mo !== null && mo >= 3) || g("inj")) L.push("Step 3 — persisting ≥ 3–6 months despite this: refer to orthopaedics for decompression or neurectomy (80–95% long-term success; permanent toe numbness and stump neuroma are risks) or ablation where available (AAOS; Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
