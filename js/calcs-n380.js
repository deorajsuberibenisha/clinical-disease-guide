/* N-380 calculators: pdicalc, hvicalc, btaicalc, tbicalc, pnicalc. Sources on each page (WSES-AAST pancreas/duodenum, seat-belt sign cohort, SVS BTAI, airway injury reviews, no-zone neck). */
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
    pdicalc(el, U) {
      build(el, U, "Pancreatic/duodenal injury plan", [["sbp", "Systolic BP (mmHg)", "e.g. 110"], ["amy", "Amylase or lipase (× upper limit; 0 if not done)", "e.g. 3"], ["hrs", "Hours since injury", "e.g. 6"]], [["perit", "Peritonitis"], ["duct", "Main duct injury on MRCP/ERCP/CT"], ["distal", "Injury to left of superior mesenteric vessels (body/tail)"], ["haem", "Duodenal wall haematoma"], ["perf", "Duodenal perforation (retroperitoneal air/contrast leak)"], ["child", "Child with handlebar injury"]], (v, g) => {
        const s = v("sbp"), a = v("amy"), h = v("hrs"), L = [];
        if (!n(s) || s < 30 || s > 260 || !n(a) || a < 0 || a > 200 || !n(h) || h < 0 || h > 720) return null;
        if (s < 90 || g("perit")) { L.push("Unstable or peritonitis: laparotomy (damage control if needed)."); return L; }
        if (g("perf")) L.push("Duodenal perforation: operative repair ± pyloric exclusion/drainage; antibiotics.");
        if (g("duct")) L.push(g("distal") ? "Distal duct injury: distal pancreatectomy ± splenectomy." : "Proximal/head duct injury: HPB surgery — drainage, endoscopic stent or resection by extent.");
        else if (g("haem")) L.push("Duodenal haematoma: NG decompression, nutrition (PN if prolonged), expect resolution in 2–3 weeks; surgery if not resolving.");
        if (!g("duct") && !g("perf") && !g("haem")) {
          if (a > 1 || g("child")) L.push("Raised enzymes or high-risk mechanism: admit, serial examination and enzymes; repeat CT at 12–24 h" + (h < 12 ? " (early CT may miss injury)." : ".") + " MRCP for duct.");
          else L.push("No features of significant injury: observation per mechanism.");
        }
        if (g("child") && g("haem")) L.push("Young child with duodenal haematoma: consider non-accidental injury.");
        L.push("Watch for fistula, pseudocyst, abscess (fever, pain, rising enzymes).");
        return L;
      });
    },
    hvicalc(el, U) {
      build(el, U, "Blunt bowel injury risk", [["sbp", "Systolic BP (mmHg)", "e.g. 120"], ["hrs", "Hours of observation so far", "e.g. 6"]], [["belt", "Abdominal seat-belt sign"], ["fluid", "CT free fluid without solid organ injury"], ["wall", "Bowel wall thickening/enhancement or mesenteric stranding"], ["air", "Free air or contrast leak"], ["perit", "Peritonitis or worsening tenderness"], ["chance", "Lumbar Chance fracture"], ["unrel", "Unreliable exam (intubated, intoxicated, head injury)"], ["noct", "No CT done"]], (v, g) => {
        const s = v("sbp"), h = v("hrs"), L = [];
        if (!n(s) || s < 30 || s > 260 || !n(h) || h < 0 || h > 240) return null;
        if (g("air") || g("perit") || (s < 90 && g("fluid"))) { L.push("Operate: laparotomy/laparoscopy (free air, peritonitis or unstable with fluid)."); L.push("Antibiotics covering gut flora."); return L; }
        if (g("noct")) L.push("CT with IV contrast if available; otherwise admit for serial exam and transfer.");
        const risk = [g("fluid"), g("wall"), g("chance"), g("belt")].filter(Boolean).length;
        if (g("fluid") || g("wall")) L.push("CT findings concerning for bowel/mesenteric injury: admit, serial exam by same clinician; low threshold for diagnostic laparoscopy" + (g("unrel") ? " — exam unreliable, so laparoscopy or repeat CT." : "."));
        else if (g("belt") && !g("noct")) L.push("Seat-belt sign with negative high-quality CT: low risk — short observation and discharge with return advice if well.");
        else if (!g("noct")) L.push("No CT features: routine care.");
        if (g("chance")) L.push("Chance fracture: high association with bowel injury; spinal immobilisation and spine team.");
        if (risk >= 2 && h >= 12) L.push(h + " h of observation: reassess — repeat CT if any change.");
        return L;
      });
    },
    btaicalc(el, U) {
      build(el, U, "Blunt aortic injury plan", [["grade", "SVS grade (1–4)", "e.g. 3"], ["sbp", "Systolic BP (mmHg)", "e.g. 140"], ["hr", "Heart rate (/min)", "e.g. 110"]], [["bleed", "Active bleeding elsewhere"], ["tbi", "Severe traumatic brain injury"], ["unst", "Unstable from aortic injury"], ["other", "Other injuries need surgery first"]], (v, g) => {
        const gr = v("grade"), s = v("sbp"), h = v("hr"), L = [];
        if (!n(gr) || gr < 1 || gr > 4 || Math.round(gr) !== gr || !n(s) || s < 30 || s > 260 || !n(h) || h < 20 || h > 250) return null;
        if (gr === 4 || g("unst")) L.push("Grade 4/unstable: emergency repair (TEVAR preferred) with resuscitation.");
        else if (gr === 3) L.push("Grade 3 (pseudoaneurysm): TEVAR — if stable, may be delayed beyond 24 h to treat other injuries" + (g("other") ? " (treat other injuries first)." : "."));
        else L.push("Grade " + gr + ": medical management with blood pressure control; repeat CTA (new SVS: TEVAR not routinely needed for grade 2).");
        if (gr < 4 && !g("unst")) {
          if (g("bleed")) L.push("Active bleeding: control haemorrhage before anti-impulse therapy; avoid hypotension-worsening drugs.");
          else {
            const t = g("tbi") ? "SBP high enough for cerebral perfusion (avoid < 110)" : "SBP ≈ 100–120";
            L.push("Anti-impulse: beta-blocker (esmolol/labetalol) to HR < 100 and " + t + "." + (h >= 100 || s > 120 ? " Currently HR " + h + ", SBP " + s + ": titrate." : ""));
          }
        }
        L.push("Analgesia; CT surveillance after repair or medical management.");
        return L;
      });
    },
    tbicalc(el, U) {
      build(el, U, "Airway injury check", [["spo2", "SpO₂ (%)", "e.g. 90"], ["drains", "Chest drains in place", "e.g. 1"]], [["leak", "Continuous large air leak"], ["noexp", "Lung not re-expanding"], ["emph", "Extensive/progressive surgical emphysema"], ["pmed", "Pneumomediastinum"], ["haemop", "Haemoptysis or stridor"], ["intub", "Recent difficult intubation/tracheostomy"], ["fallen", "Fallen lung sign on imaging"]], (v, g) => {
        const s = v("spo2"), d = v("drains"), L = [];
        if (!n(s) || s < 40 || s > 100 || !n(d) || d < 0 || d > 6) return null;
        const sc = [g("leak"), g("noexp"), g("emph"), g("pmed"), g("haemop"), g("fallen")].filter(Boolean).length;
        if (sc === 0) { L.push("No features of tracheobronchial injury."); return L; }
        L.push(sc >= 2 || g("fallen") ? "Tracheobronchial injury likely: urgent bronchoscopy and thoracic surgery." : "Possible airway injury: CT chest/neck; bronchoscopy if suspicion persists.");
        if (s < 92 || g("haemop")) L.push("Airway at risk: expert fibreoptic intubation with tube beyond tear; consider lung isolation; surgical airway ready.");
        if (g("leak") && g("noexp")) L.push(d < 2 ? "Persistent leak with collapsed lung: add a second drain; low airway pressures." : "Leak despite " + d + " drains: operative repair likely needed.");
        if (g("intub")) L.push("Post-intubation tear: posterior membranous tears — small stable ones may be managed conservatively.");
        L.push("Also exclude oesophageal injury.");
        return L;
      });
    },
    pnicalc(el, U) {
      build(el, U, "Penetrating neck injury pathway", [["sbp", "Systolic BP (mmHg)", "e.g. 120"], ["gcs", "GCS", "e.g. 15"]], [["plat", "Platysma breached (or uncertain)"], ["bleed", "Active haemorrhage"], ["haem", "Expanding/pulsatile haematoma"], ["air", "Air bubbling, stridor or extensive emphysema"], ["voice", "Hoarseness, dysphagia or haemoptysis"], ["deficit", "Focal neurological deficit or pulse deficit"], ["bruit", "Bruit/thrill"]], (v, g) => {
        const s = v("sbp"), c = v("gcs"), L = [];
        if (!n(s) || s < 30 || s > 260 || !n(c) || c < 3 || c > 15) return null;
        if (g("haem") || g("air") || c <= 8) L.push("Airway threatened: early intubation by most experienced operator; surgical airway ready.");
        if (g("bleed")) L.push("Bleeding: direct pressure or Foley balloon tamponade; keep flat (air embolism).");
        const hard = s < 90 || g("bleed") || g("haem") || g("air") || g("bruit") || g("deficit");
        if (hard) L.push("Hard signs/instability: immediate operative exploration (CTA only if stable enough and endovascular option considered).");
        else if (g("plat") || g("voice")) L.push("Stable, platysma breached: CT angiography neck" + (g("voice") ? "; contrast swallow/endoscopy and laryngoscopy for aerodigestive injury." : "."));
        else L.push("Platysma intact: superficial wound — clean, close, tetanus.");
        L.push("Do not probe wound or pass blind NG tube; antibiotics and tetanus.");
        return L;
      });
    }
  });
})();
