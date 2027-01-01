/* N-458 calculators: bolusacalc, sibocalc, phgcalc, ppcscalc, nbscalc2 */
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
    bolusacalc(el, U) {
      build(el, U, "Oesophageal food bolus", [["hours", "Hours since impaction", "e.g. 4"], ["age", "Age (years)", "e.g. 42"]], [["saliva", "CANNOT swallow own saliva: drooling or spitting"], ["sharp", "Sharp object or battery suspected rather than food"], ["emphysema", "Surgical emphysema, fever or severe pain suggesting perforation"], ["drugs", "Glucagon or a fizzy drink already given"], ["scoped", "Endoscopy already performed"], ["biopsy", "Proximal AND distal oesophageal biopsies taken"]], (v, g) => {
        const h = v("hours"), a = v("age"), L = [];
        if (!n(h) || h < 0 || h > 500 || !n(a) || a < 0 || a > 120) return null;
        if (g("emphysema")) L.push("SURGICAL EMPHYSEMA, FEVER OR SEVERE PAIN: suspect perforation. Arrange chest imaging and involve surgery before any endoscopic attempt.");
        if (g("sharp")) L.push("SHARP OBJECT OR BATTERY suspected: this needs emergency removal, preferably within 2 hours, not the food bolus pathway.");
        if (g("saliva")) L.push("PATIENT CANNOT SWALLOW SALIVA: complete obstruction. ENDOSCOPY NOW — saliva is being aspirated and the mucosa is being pressure-necrosed. Do not wait until morning.");
        else L.push("Patient can swallow saliva: partial obstruction, so there are a few hours of grace. Still arrange endoscopy within hours, not overnight.");
        if (h > 12) L.push("Impacted " + h + " hours: the risk of mucosal necrosis and perforation rises with every hour. Scope urgently.");
        else L.push("Impacted " + h + " hours: aim for endoscopy within about 6 hours, and within 2 where obstruction is complete.");
        if (g("drugs")) L.push("Glucagon or a fizzy drink given: acceptable but weakly effective, and it must NOT postpone the scope. It rarely works in eosinophilic oesophagitis.");
        L.push("Never pass a blind bougie and never give an emetic: both risk perforation.");
        if (g("scoped")) {
          L.push(g("biopsy") ? "Biopsies taken from proximal and distal oesophagus: review the histology and arrange treatment of the cause before discharge." : "BIOPSIES NOT TAKEN: this is the step most often omitted and the reason these patients return. Take proximal and distal biopsies even when the mucosa looks normal.");
        } else L.push("At endoscopy, gently push the bolus into the stomach first; retrieve it if that fails, and take biopsies in the same sitting.");
        if (a < 50) L.push("Age " + a + " years: in adults under 50, particularly men, this is eosinophilic oesophagitis until proved otherwise.");
        else L.push("Age " + a + " years: think peptic or malignant stricture, and plan definitive assessment rather than discharging after disimpaction.");
        return L;
      });
    },
    sibocalc(el, U) {
      build(el, U, "Small intestinal bacterial overgrowth", [["rise", "Breath hydrogen rise above baseline (ppm)", "e.g. 25"], ["mins", "Time of the rise (minutes)", "e.g. 60"], ["b12", "Vitamin B12 (pmol/L)", "e.g. 120"], ["folate", "Serum folate (nmol/L)", "e.g. 30"]], [["cause", "Predisposing cause: blind loop, stricture, adhesions, diverticula or lost ileocaecal valve"], ["motility", "Dysmotility: diabetic autonomic neuropathy, scleroderma, hypothyroidism or pseudo-obstruction"], ["ppi", "Long-term acid suppression"], ["malabs", "Malabsorption: steatorrhoea or weight loss"], ["constip", "Predominant constipation"], ["asympt", "No symptoms"]], (v, g) => {
        const r = v("rise"), m = v("mins"), b = v("b12"), f = v("folate"), L = [];
        if (!n(r) || r < 0 || r > 500 || !n(m) || m < 0 || m > 600 || !n(b) || b < 0 || b > 3000 || !n(f) || f < 0 || f > 200) return null;
        if (g("asympt") && g("ppi")) return ["No symptoms while on long-term acid suppression: breath testing is advised AGAINST here. Do not test and do not treat."];
        const pos = r >= 20 && m <= 90;
        L.push(pos ? "Breath hydrogen rise " + r + " ppm at " + m + " minutes: POSITIVE by the criterion of at least 20 ppm above baseline within 90 minutes. Remember the test is poorly specific and methods vary." : "Breath hydrogen rise " + r + " ppm at " + m + " minutes: below the threshold of 20 ppm within 90 minutes. A negative test does not exclude the condition, and a positive one does not confirm it.");
        if (b < 150 && f > 20) L.push("Vitamin B12 " + b + " pmol/L with folate " + f + " nmol/L: LOW B12 WITH A PARADOXICALLY HIGH FOLATE, because bacteria consume B12 and synthesise folate. This pattern strongly supports genuine overgrowth rather than irritable bowel syndrome.");
        else if (b < 150) L.push("Vitamin B12 " + b + " pmol/L is low: replace it and check folate, since a high folate alongside would support the diagnosis.");
        let cause = 0;
        if (g("cause")) cause++;
        if (g("motility")) cause++;
        if (g("ppi")) cause++;
        L.push(cause ? "Predisposing cause present: FIND AND CORRECT IT — that does more than any antibiotic. Review the need for long-term acid suppression." : "NO PREDISPOSING CAUSE IDENTIFIED. This condition is a consequence of something else, so hold the diagnosis lightly and reconsider irritable bowel syndrome rather than giving repeated antibiotic courses.");
        L.push(g("malabs") ? "Malabsorption present: this is what separates genuine overgrowth from irritable bowel syndrome. Check fat-soluble vitamins, iron and albumin, and replete them." : "No malabsorption: bloating and loose stools alone are shared with irritable bowel syndrome, so the diagnosis is weak without steatorrhoea, weight loss or nutritional deficiency.");
        if (g("constip")) L.push("Predominant constipation: test for METHANE to detect intestinal methanogen overgrowth rather than hydrogen alone.");
        if (pos && (g("malabs") || cause)) L.push("Treat with a 10 to 14 day course: rifaximin 550 mg three times daily is best studied but expensive, while metronidazole or co-trimoxazole are affordable alternatives. Where the cause cannot be corrected, use cyclical antibiotics rotating agents to limit resistance.");
        L.push("Say at the outset that relapse is the norm while the underlying cause persists — that is expected, not treatment failure.");
        return L;
      });
    },
    phgcalc(el, U) {
      build(el, U, "Portal hypertensive gastropathy", [["hb", "Haemoglobin (g/L)", "e.g. 92"], ["ferritin", "Ferritin (micrograms/L)", "e.g. 12"], ["hr", "Heart rate on treatment (beats/minute)", "e.g. 72"]], [["mosaic", "Mosaic, reticular or snakeskin mucosa in fundus and body"], ["antral", "Linear red stripes in the ANTRUM instead"], ["ligation", "Previous variceal band ligation"], ["acute", "Acute haemorrhage now"], ["bb", "Already on a non-selective beta-blocker"], ["oral", "Oral iron tried"]], (v, g) => {
        const hb = v("hb"), fer = v("ferritin"), hr = v("hr"), L = [];
        if (!n(hb) || hb < 0 || hb > 250 || !n(fer) || fer < 0 || fer > 5000 || !n(hr) || hr < 0 || hr > 250) return null;
        if (g("antral") && !g("mosaic")) {
          L.push("ANTRAL LINEAR RED STRIPES: this is gastric antral vascular ectasia, NOT portal hypertensive gastropathy. It is not driven by portal pressure, does not respond to beta-blockers, and is treated endoscopically with argon plasma coagulation.");
          L.push("Stopping a beta-blocker started for this reason is reasonable; arrange endoscopic therapy instead.");
          return L;
        }
        if (g("mosaic")) L.push("Mosaic or snakeskin mucosa in the FUNDUS AND BODY: portal hypertensive gastropathy. This is the commonest missed cause of iron deficiency anaemia in cirrhosis, usually noted in passing while the anaemia is blamed on the varices.");
        else L.push("Look again at the endoscopy report for a mosaic or snakeskin mucosa in the fundus and body — it is frequently mentioned only in passing.");
        if (hb < 110 && fer < 30) L.push("Haemoglobin " + hb + " g/L with ferritin " + fer + " micrograms/L: iron deficiency anaemia from chronic blood loss. This is the usual presentation; acute haemorrhage is less common.");
        else if (hb < 110) L.push("Haemoglobin " + hb + " g/L: check iron studies, since chronic slow loss is the usual mechanism.");
        if (g("acute")) L.push("ACUTE HAEMORRHAGE: give octreotide or terlipressin with blood products. Endoscopic therapy is usually ineffective because the bleeding is DIFFUSE. Consider transjugular intrahepatic portosystemic shunt if it continues.");
        if (g("bb")) L.push(hr > 60 ? "On a beta-blocker with heart rate " + hr + " beats/minute: there is room to titrate further, as for variceal prophylaxis. Propranolol reduced recurrent bleeding in a randomised trial." : "On a beta-blocker with heart rate " + hr + " beats/minute: adequately titrated.");
        else L.push("START a non-selective beta-blocker, propranolol or carvedilol, titrated to heart rate as for variceal prophylaxis.");
        L.push(g("oral") ? "Oral iron tried: switch to intravenous iron, since absorption is poor and tolerance low in this group." : "Give iron replacement, often best intravenously; transfuse when needed.");
        if (g("ligation")) L.push("Previous band ligation: this can WORSEN the gastropathy by diverting flow, so attribute a new or worsening anaemia to it rather than assuming the varices are the problem.");
        L.push("Severity tracks the severity of liver disease. For refractory bleeding consider shunting or transplantation, since anything that lowers portal pressure helps.");
        return L;
      });
    },
    ppcscalc(el, U) {
      build(el, U, "Post-polypectomy coagulation syndrome", [["days", "Days since polypectomy", "e.g. 2"], ["wcc", "White cell count (x10^9/L)", "e.g. 14"], ["crp", "C-reactive protein (mg/L)", "e.g. 80"], ["size", "Polyp size (mm)", "e.g. 25"]], [["ct", "Computed tomography done"], ["air", "FREE intraperitoneal air on imaging"], ["focal", "Focal bowel wall thickening and fat stranding without free air"], ["right", "Right colon or caecal polypectomy"], ["generalised", "Generalised peritonism or deterioration"], ["bleed", "Bleeding per rectum"]], (v, g) => {
        const d = v("days"), w = v("wcc"), c = v("crp"), s = v("size"), L = [];
        if (!n(d) || d < 0 || d > 60 || !n(w) || w < 0 || w > 200 || !n(c) || c < 0 || c > 600 || !n(s) || s < 0 || s > 200) return null;
        if (g("bleed")) L.push("BLEEDING PER RECTUM: consider delayed post-polypectomy haemorrhage, a different complication. Check haemoglobin and involve endoscopy.");
        if (!g("ct")) L.push("GET A COMPUTED TOMOGRAM BEFORE CALLING THE SURGEON. The distinction is simple and decisive: free air means perforation and an operation, while focal wall thickening without free air means this syndrome and conservative care.");
        if (g("air")) {
          L.push("FREE INTRAPERITONEAL AIR: this is colonic PERFORATION, not post-polypectomy coagulation syndrome. Surgical management is needed now.");
          return L;
        }
        if (g("focal")) L.push("Focal bowel wall thickening and fat stranding WITHOUT free air: post-polypectomy coagulation syndrome. The electrocautery current has burned through the muscularis into the serosa without breaching it, which is why the signs mimic perforation exactly.");
        if (d <= 5) L.push("Day " + d + " after polypectomy: within the typical window of several hours to five days.");
        else L.push("Day " + d + " after polypectomy: later than the usual window, so reconsider other causes such as delayed perforation or diverticulitis.");
        if (w > 11 || c > 20) L.push("White cells " + w + " x10^9/L and C-reactive protein " + c + " mg/L: raised, as expected here. These do not distinguish the syndrome from perforation — only the imaging does.");
        let risk = 0;
        if (s > 20) risk++;
        if (g("right")) risk++;
        if (risk) L.push("Risk features present" + (s > 20 ? ", polyp " + s + " mm" : "") + (g("right") ? ", right colon or caecum where the wall is thinnest" : "") + ". Warn such patients about pain and fever at discharge — that prevents an alarming emergency presentation.");
        if (g("generalised")) L.push("GENERALISED PERITONISM OR DETERIORATION: re-image for DELAYED PERFORATION and involve surgery. This is the one thing that must not be missed.");
        else L.push("Manage conservatively: bowel rest, intravenous fluids, analgesia and broad-spectrum antibiotics covering Gram-negative and anaerobic organisms, with SERIAL EXAMINATION. Mild cases may have oral antibiotics and early discharge.");
        L.push("Most patients are home within a few days with no long-term consequence — say so. Note that no national or international guidelines exist for this condition.");
        return L;
      });
    },
    nbscalc2(el, U) {
      build(el, U, "Narcotic bowel syndrome", [["dose", "Daily oral morphine equivalent (mg)", "e.g. 120"], ["months", "Months of opioid use", "e.g. 24"], ["visits", "Emergency attendances in the past year", "e.g. 6"]], [["worse", "Pain worsens or incompletely resolves with escalating doses"], ["crash", "Soar-and-crash pattern after each dose"], ["normal", "Investigations repeatedly normal"], ["alarm", "Alarm features: bleeding, unexplained iron deficiency anaemia or weight loss"], ["neuro", "Neuromodulator already started"], ["psych", "Psychological or behavioural treatment arranged"]], (v, g) => {
        const d = v("dose"), m = v("months"), vis = v("visits"), L = [];
        if (!n(d) || d < 0 || d > 5000 || !n(m) || m < 0 || m > 900 || !n(vis) || vis < 0 || vis > 200) return null;
        if (g("alarm")) { L.push("ALARM FEATURES PRESENT: gastrointestinal bleeding, unexplained iron deficiency anaemia or unintentional weight loss require a full work-up for another cause first. Do not apply this diagnosis yet."); return L; }
        let crit = 0;
        if (g("worse")) crit++;
        if (g("crash")) crit++;
        if (g("normal")) crit++;
        L.push("Supporting features: " + crit + " of 3. At least two are required alongside chronic pain most days treated with high-dose or chronic narcotics and no other explanatory diagnosis.");
        L.push(m >= 6 ? "Opioid use " + m + " months: meets the requirement of at least 6 months since onset with criteria met in the prior 3 months." : "Opioid use " + m + " months: the temporal criterion of at least 6 months is not yet met.");
        if (g("worse") || g("crash")) L.push("THE OPIOID IS CAUSING THE PAIN IT IS BEING GIVEN FOR. Each dose brings brief relief then worse pain while the baseline climbs — this is central sensitisation with up-regulation of pronociceptive pathways, the same process as opioid-induced hyperalgesia elsewhere. Explain this paradox explicitly and obtain the patient's agreement before changing anything.");
        L.push("Daily morphine equivalent " + d + " mg: do NOT escalate. Escalation worsens the pain.");
        if (vis >= 3) L.push(vis + " emergency attendances in a year: put a WRITTEN PLAN in the notes stating that parenteral opioid is not to be given. Emergency attendances are what perpetuate this syndrome, so this is a practical and kind intervention.");
        L.push(g("neuro") ? "Neuromodulator started: good — this must come BEFORE withdrawal." : "START A NEUROMODULATOR FIRST, a tricyclic such as amitriptyline or duloxetine. Never stop the opioid abruptly.");
        L.push(g("psych") ? "Psychological or behavioural treatment arranged: continue it through the taper." : "Arrange behavioural and psychological treatment before tapering; consider supervised detoxification with other providers or programmes.");
        if (g("neuro") && g("psych")) L.push("With non-opioid treatment in place, taper the opioid over weeks. Use clonidine for autonomic withdrawal symptoms, with laxatives and antiemetics as needed, and avoid benzodiazepines.");
        L.push("WARN THE PATIENT THAT THE PAIN WORSENS TRANSIENTLY DURING WITHDRAWAL. They will read that as proof the opioid was needed, so warning them in advance is what prevents the programme collapsing. Most patients improve once opioids are withdrawn.");
        return L;
      });
    }
  });
})();
