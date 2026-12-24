/* Calculators for batch N-133 (16 Dec 2026): hunterss, etohtox, ironcalc, gifbody, rectfb.
   Sources as named on each page: Merck Serotonin syndrome (May 2025 — commonest cause SSRI + tramadol; onset usually within 6–24 h of a change;
   mental, autonomic and neuromuscular hyperactivity, lower-limb clonus; Hunter criteria (spontaneous clonus; tremor + hyperreflexia; inducible/
   ocular clonus + agitation or diaphoresis; hypertonia + temperature > 38 °C plus ocular/inducible clonus) ~85% sensitive, > 95% specific;
   versus NMS — rapid onset, hyperreflexia; stop serotonergic drugs; benzodiazepines; cooling; ICU, paralysis for severe hyperthermia;
   short-acting agents for autonomic instability; cyproheptadine orally/NG, low-quality evidence; resolves 24–72 h). Merck Alcohol toxicity and
   withdrawal (BAC stages 20–50, 50–100, 100–200, 200–500, > 500 mg/dL; tolerance; respiratory depression, hypotension, hypoglycaemia; do not
   attribute obtundation after trauma to alcohol; lateral position, airway; IV fluids and prompt thiamine; disposition by clinical response).
   Merck Iron poisoning (Apr 2025 — elemental iron: sulfate 20%, gluconate 12%, fumarate 33%; ≤ 20 mg/kg non-toxic, 20–60 mild–moderate,
   > 60 severe; 5 stages; no symptoms by 6 h → serious toxicity unlikely; X-ray, serum iron/bicarbonate/pH at 3–4 h; iron > 350 mcg/dL;
   whole-bowel irrigation PEG 1–2 L/h adults, 25–40 mL/kg/h children if tablets on X-ray; charcoal does not bind iron; deferoxamine IV up to
   15 mg/kg/h for severe — acidosis, shock, severe GI, iron > 500 mcg/dL; IV hydration). Merck Oesophageal and gastric/intestinal foreign
   bodies (Apr 2025 — emergent endoscopy for sharp objects, disk batteries, complete obstruction; observe up to 24 h otherwise; remove if not
   passed in 24 h; > 80% of objects reaching stomach pass; remove sharp objects, batteries with injury or > 48 h in stomach, objects > 2.5 cm
   diameter or > 6 cm long, objects in stomach > 3–4 weeks, magnets within reach; multiple magnets dangerous; X-rays every 48–72 h then
   weekly; drug packets — no endoscopic removal). Merck Rectal foreign bodies (Apr 2025 — sudden excruciating pain on defecation = penetrating
   object; blood → laceration/perforation; X-ray and upright film for free air before digital exam if stable; CT for radiolucent; local
   anaesthetic, anal dilation, grasp; no blind attempts; endoscopy first-line; surgery if unstable/perforated). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    hunterss(el, U) {
      el.innerHTML = `<h4>Serotonin syndrome: Hunter criteria</h4>
<div class="row">${num("t", "Temperature (°C)", "e.g. 38.6")}${num("h", "Hours since new drug/dose change", "e.g. 6")}</div>
<div class="checks">${chk("drug", "Took a serotonergic drug (SSRI, tramadol, amitriptyline, ondansetron, linezolid, MDMA...)")}${chk("sclon", "Spontaneous clonus")}${chk("iclon", "Inducible (ankle) or ocular clonus")}${chk("trem", "Tremor")}${chk("hyper", "Hyperreflexia")}${chk("agit", "Agitation")}${chk("diaph", "Sweating")}${chk("hton", "Hypertonia / rigidity")}${chk("antipsy", "On antipsychotic; slow onset over days; reflexes reduced")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], t = v("t"), h = v("h");
        if (!isNaN(t) && !(t >= 33 && t <= 45)) { out.innerHTML = ul(["Check temperature."]); return; }
        const met = g("drug") && (g("sclon") || (g("trem") && g("hyper")) || (g("iclon") && (g("agit") || g("diaph"))) || (g("hton") && t > 38 && g("iclon")));
        if (!g("drug")) L.push("Hunter criteria need exposure to a serotonergic drug — ask about tramadol, SSRIs, amitriptyline, cough syrups (dextromethorphan), ondansetron, linezolid (Merck).");
        L.push(met ? "<b>Hunter criteria met — serotonin syndrome</b> (~85% sensitive, > 95% specific) (Merck)." : g("drug") ? "Hunter criteria not met — consider other causes (infection, withdrawal, anticholinergic or sympathomimetic toxicity) (Merck)." : "");
        if (g("antipsy")) L.push("Slow onset, reduced reflexes and antipsychotic use favour <b>NMS</b>; rapid onset (< 24 h) and hyperreflexia favour serotonin syndrome (Merck; see antipsychotic-overdose).");
        if (met) {
          const sev = t >= 41 || g("hton");
          L.push("<b>Stop all serotonergic drugs</b>; benzodiazepine for agitation/tremor (diazepam/lorazepam) (Merck).");
          L.push(sev ? "<b>Severe</b> (hyperthermia/rigidity): ICU, active cooling, sedation and paralysis with intubation; antipyretics do not help (muscle heat) (Merck; antipyretic expert)." : "Moderate: admit, monitor; most resolve in 24–72 h (Merck).");
          L.push("Persisting symptoms: cyproheptadine 12 mg orally/NG then 2 mg every 2 h (low-quality evidence) — not on the Bhutan NEML; chlorpromazine sometimes used if no hypotension (Merck: cyproheptadine; doses/alternative expert).");
          if (!isNaN(h) && h > 24) L.push(`${h} h after the change — onset is usually within 24 h; long-acting drugs (fluoxetine) can cause later/longer toxicity (Merck).`);
        }
        out.innerHTML = ul(L.filter(Boolean));
      };
      wire(el, go);
    },

    etohtox(el, U) {
      el.innerHTML = `<h4>Acute alcohol intoxication: is it safe to observe?</h4>
<div class="row">${num("gcs", "GCS", "e.g. 11")}${num("rr", "Respiratory rate", "e.g. 12")}${num("sbp", "Systolic BP", "e.g. 100")}${num("glu", "Glucose (mmol/L)", "e.g. 4.5")}${num("t", "Temperature (°C)", "e.g. 35.5")}</div>
<div class="checks">${chk("head", "Head injury / fall / found down")}${chk("vom", "Vomiting while drowsy")}${chk("child", "Child / adolescent")}${chk("chronic", "Heavy daily drinker / malnourished")}${chk("acid", "Deep breathing, visual blurring, or 'local spirit' from unknown source")}${chk("seiz", "Seizure / shaking 6–24 h after last drink")}${chk("drugs", "Other drugs (sedatives, opioids)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], gcs = v("gcs"), rr = v("rr"), sbp = v("sbp"), glu = v("glu"), t = v("t");
        if (!isNaN(gcs) && !(gcs >= 3 && gcs <= 15)) { out.innerHTML = ul(["Check GCS (3–15)."]); return; }
        if (gcs <= 8 || rr < 10) L.push("<b>Airway at risk / respiratory depression</b> — recovery position, suction, oxygen; intubate for apnoea or inadequate breathing (Merck).");
        else L.push("Lateral (recovery) position, observe airway; never leave alone while drowsy (Merck).");
        if (glu < 4 || isNaN(glu)) L.push(`${isNaN(glu) ? "Check glucose now" : `<b>Glucose ${glu} — hypoglycaemia</b>`}: alcohol causes hypoglycaemia (Merck) — IV dextrose; <b>give thiamine</b> (100–500 mg IV) before or with glucose in at-risk drinkers (Merck: thiamine promptly; dose expert).`);
        else if (g("chronic")) L.push("Give thiamine promptly to heavy drinkers (Merck).");
        if (sbp < 90) L.push("Hypotension: IV fluids (Merck).");
        if (t < 35) L.push("Hypothermia — warm (see hypothermia-frostbite) (expert).");
        if (g("head") || (gcs <= 12 && !isNaN(gcs))) L.push("<b>Do not blame alcohol for reduced consciousness after trauma</b> — CT head if GCS low, focal signs, or not improving (Merck).");
        if (g("acid")) L.push("<b>Toxic alcohol (methanol)?</b> — blood gas, osmolar gap; methanol plan in poisoning-adult (expert).");
        if (g("drugs")) L.push("Co-ingestion: naloxone trial for opioids; check paracetamol level if overdose (expert).");
        if (g("seiz")) L.push("Seizures after stopping drinking = <b>withdrawal</b> — diazepam; see alcohol-adult (Merck).");
        if (g("child")) L.push("Children/adolescents: hypoglycaemia risk is higher; safeguarding and brief intervention (expert).");
        L.push("Discharge when walking safely, talking clearly and with a responsible adult — based on clinical state, not a blood level (Merck). Offer brief alcohol intervention (see alcohol-adult).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    ironcalc(el, U) {
      el.innerHTML = `<h4>Iron tablet poisoning (elemental iron)</h4>
<div class="row">${num("wt", "Weight (kg)", "e.g. 12")}${sel("salt", "Preparation", [["sulf", "Ferrous sulfate (20% iron) — e.g. 200 mg tab = 65 mg iron"], ["fum", "Ferrous fumarate (33%)"], ["gluc", "Ferrous gluconate (12%)"], ["ifa", "IFA tablet (60 mg elemental iron)"], ["elem", "I know elemental iron per tablet"]])}${num("mg", "Tablet strength (mg of salt, or elemental if chosen)", "e.g. 200")}${num("n", "Number of tablets (max possible)", "e.g. 10")}${num("h", "Hours since ingestion", "e.g. 2")}</div>
<div class="checks">${chk("vom", "Vomiting, diarrhoea, abdominal pain")}${chk("blood", "Haematemesis / bloody stools")}${chk("shock", "Drowsy, pale, fast breathing, low BP")}${chk("xray", "Tablets seen on abdominal X-ray")}${chk("acid", "Metabolic acidosis")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], wt = v("wt"), mg = v("mg"), n = v("n"), h = v("h"), salt = U.$("[data-k=salt]", el).value;
        if (isNaN(wt)) { out.innerHTML = ul(["Enter weight."]); return; }
        if (!(wt >= 2 && wt <= 150)) { out.innerHTML = ul(["Check weight (2–150 kg)."]); return; }
        const frac = { sulf: 0.2, fum: 0.33, gluc: 0.12, elem: 1 }[salt];
        const per = salt === "ifa" ? 60 : mg > 0 ? mg * frac : NaN;
        if (n > 0 && per > 0) {
          const dose = per * n / wt;
          L.push(`Elemental iron ≈ <b>${Math.round(per * n)} mg = ${Math.round(dose)} mg/kg</b> → ${dose <= 20 ? "≤ 20 mg/kg: <b>not toxic</b> — observe at home/clinic if asymptomatic" : dose <= 60 ? "20–60 mg/kg: <b>mild to moderate toxicity</b> — observe in hospital ≥ 6 h" : "> 60 mg/kg: <b>severe toxicity possible</b> — admit"} (Merck).`);
        } else L.push("Enter tablet strength and number to calculate elemental iron (sulfate 20%, fumarate 33%, gluconate 12%) (Merck).");
        if (!isNaN(h) && h >= 6 && !g("vom") && !g("shock")) L.push("No symptoms by 6 h — serious toxicity unlikely (Merck).");
        L.push("Abdominal X-ray (tablets); serum iron, bicarbonate, pH/anion gap at 3–4 h; repeat serially (Merck). Charcoal does not bind iron (Merck).");
        if (g("xray")) L.push(`Tablets on X-ray: <b>whole-bowel irrigation</b> with PEG ${wt >= 40 ? "1–2 L/h" : `25–40 mL/kg/h (${Math.round(wt * 25)}–${Math.round(wt * 40)} mL/h)`} until X-ray clear (Merck).`);
        if (g("shock") || g("acid") || g("blood")) L.push(`<b>Severe toxicity</b> (shock, acidosis, severe GI, iron > 500 mcg/dL): IV desferrioxamine up to 15 mg/kg/h${` = ${Math.round(wt * 15)} mg/h`} with IV fluids (both lower BP) (Merck).`);
        L.push("Latent phase (6–48 h) may look like recovery — do not discharge a symptomatic child early; watch for liver failure at 2–5 days (Merck). Check siblings (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    gifbody(el, U) {
      el.innerHTML = `<h4>Swallowed object: emergency, endoscopy or wait?</h4>
<div class="row">${sel("obj", "Object", [["coin", "Coin / smooth blunt object"], ["batt", "Button/disk battery"], ["mag1", "One magnet"], ["mag2", "Two or more magnets (or magnet + metal)"], ["sharp", "Sharp: pin, needle, bone, toothpick, razor"], ["long", "Long object (> 6 cm, e.g. pen, spoon)"], ["food", "Food bolus (meat)"], ["pack", "Drug packets"]])}${sel("loc", "Location on X-ray", [["unk", "Not yet known"], ["oes", "Oesophagus"], ["stom", "Stomach"], ["bowel", "Beyond stomach"]])}${num("h", "Hours since swallowed", "e.g. 3")}${num("diam", "Diameter (cm)", "e.g. 2")}</div>
<div class="checks">${chk("drool", "Drooling / cannot swallow saliva")}${chk("resp", "Stridor, wheeze, cough (airway?)")}${chk("abd", "Abdominal pain, vomiting, distension, fever")}${chk("child", "Child")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], o = v("obj"), loc = v("loc"), h = parseFloat(v("h")), d = parseFloat(v("diam"));
        if (g("resp")) L.push("<b>Respiratory signs suggest airway foreign body</b> — not oesophageal (Merck): see ent-foreignbody, bronchoscopy.");
        if (loc === "unk") L.push("Neck, chest and abdominal X-ray (AP + lateral) to locate radio-opaque objects; metal detector helpful in children; CT if X-ray negative (Merck).");
        if (o === "batt") L.push(loc === "oes" || loc === "unk" ? "<b>Battery in oesophagus — emergency endoscopic removal within hours</b> (burns, perforation, fistula) (Merck); honey/sucralfate en route for children > 1 y within 12 h (expert)." : `Battery in stomach: remove if symptoms or still in stomach after 48 h${h >= 48 ? " — <b>now</b>" : ""} (Merck).`);
        if (o === "sharp") L.push("<b>Sharp object — retrieve endoscopically</b> from oesophagus or stomach (emergent in oesophagus) (Merck).");
        if (o === "mag2") L.push("<b>Multiple magnets — dangerous</b> (bowel walls attract → fistula, perforation): remove all within endoscopic reach; surgical review if beyond (Merck).");
        if (o === "mag1") L.push("Single magnet: usually passes, but remove if within endoscopic reach; ensure no other metal swallowed (Merck).");
        if (o === "pack") L.push("<b>Drug packets</b>: no endoscopic removal (rupture risk); observe, WBI/surgery; watch for overdose (Merck).");
        if (o === "food") L.push(g("drool") ? "Complete food bolus obstruction (drooling) — <b>emergent endoscopy</b> (Merck); glucagon not reliably effective (Merck)." : "Partial food impaction: observe up to 24 h for passage; endoscopy if not passed in 24 h (Merck); look for stricture/eosinophilic oesophagitis afterwards (Merck).");
        if (o === "coin" || o === "long") {
          if (loc === "oes") L.push(`Blunt object in oesophagus: ${g("drool") ? "<b>emergent endoscopy</b> (complete obstruction)" : "may observe up to 24 h; remove if not passed"} (Merck).`);
          if (loc === "stom" || loc === "bowel") L.push(o === "long" || d > 2.5 ? "Object > 2.5 cm wide or > 6 cm long rarely passes the stomach — endoscopic removal (Merck)." : "Most objects in the stomach (> 80%) pass — normal diet, check stools; X-ray every 48–72 h then weekly; remove if still in stomach after 3–4 weeks (Merck).");
        }
        if (g("abd")) L.push("<b>Pain, vomiting, distension, fever</b> — obstruction or perforation: surgical review, erect CXR/CT (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    rectfb(el, U) {
      el.innerHTML = `<h4>Rectal foreign body</h4>
<div class="row">${sel("obj", "Object", [["blunt", "Blunt object (bottle, vegetable, toy)"], ["sharp", "Sharp (glass, bone, toothpick)"], ["pack", "Drug packets"], ["unk", "Unknown"]])}</div>
<div class="checks">${chk("stable", "Haemodynamically stable")}${chk("perit", "Abdominal pain, guarding, fever")}${chk("blood", "Frank rectal bleeding")}${chk("palp", "Palpable on digital exam (after X-ray)")}${chk("high", "Not palpable / high in rectum")}${chk("fail", "Failed gentle removal attempt")}${chk("assault", "Possible assault / not consensual")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], o = v("obj");
        if (g("perit") || !g("stable")) L.push("<b>Peritonitis or instability → perforation likely</b>: resuscitate, antibiotics, urgent surgery (Merck).");
        L.push("X-ray abdomen + upright film (free air) <b>before</b> digital examination if stable — protects the examiner from sharp objects; CT for radiolucent objects (Merck).");
        if (g("blood")) L.push("Frank blood suggests laceration or perforation (Merck) — proctoscopy/CT.");
        if (o === "pack") L.push("Drug packets: avoid rupture — surgical/specialist removal; watch for overdose (expert; see gastric FB guidance).");
        if (g("palp") && g("stable") && !g("perit")) L.push("Palpable: local anaesthetic, dilate anus with retractor, grasp and remove; anoscope/proctoscope helps; regional/general anaesthesia rarely needed (Merck).");
        if (g("high")) L.push("Not palpable: <b>no blind grasping</b>; wait for peristalsis to bring it down, or endoscopic removal (first-line before surgery if stable) (Merck).");
        if (g("fail")) L.push("Failed removal: theatre — examination under anaesthesia, laparotomy if needed (Merck).");
        L.push("After removal: sigmoidoscopy to check for mucosal injury; observe for delayed perforation (expert).");
        if (g("assault")) L.push("Possible assault: document injuries, consent, medico-legal report, psychological support (expert; see assault-medicolegal).");
        L.push("Non-judgemental, private care improves honest history (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
