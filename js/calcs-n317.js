/* N-317 calculators: cipocalc, soscalc, psvdcalc, rpccalc, pldcalc. Sources on each page (ESPGHAN PIPO 2018, EBMT SOS/VOD, VALDIG/Baveno VII PSVD, RPC reviews, EASL cystic liver 2022). */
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
    cipocalc(el, U) {
      build(el, U, "CIPO tool", [["eps", "Obstructive episodes in past year", "e.g. 3"], ["wt", "Weight loss (%)", "e.g. 10"]], [["ct", "CT shows no mechanical obstruction"], ["lap", "Previous negative laparotomy"], ["opioid", "On opioids/anticholinergics"], ["sec", "Scleroderma, diabetes, hypothyroid, paraneoplastic or mitochondrial"], ["oral", "Tolerating oral/enteral feeds"]], (v, g) => {
        const e = v("eps"), w = v("wt"), L = [];
        if (!n(e) || e < 0 || e > 100 || !n(w) || w < 0 || w > 60) return null;
        if (!g("ct")) { L.push("Exclude mechanical obstruction (CT) first."); return L; }
        if (e >= 2 || g("lap")) L.push("Recurrent obstruction without lesion: consistent with CIPO — avoid further laparotomy.");
        if (g("opioid")) L.push("Stop/taper opioids and anticholinergics.");
        if (g("sec")) L.push("Treat secondary cause; specialist workup.");
        else L.push("Screen secondary causes (TFT, glucose, autoantibodies, paraneoplastic).");
        L.push(!g("oral") || w >= 10 ? "Nutrition failure (" + w + "% loss): dietitian; enteral/parenteral nutrition — intestinal failure centre." : "Small frequent low-fibre meals; monitor weight.");
        L.push("Treat SIBO; consider venting gastrostomy/ileostomy.");
        return L;
      });
    },
    soscalc(el, U) {
      build(el, U, "SOS/VOD (EBMT adult) tool", [["day", "Days after HSCT", "e.g. 14"], ["bili", "Bilirubin (mg/dL)", "e.g. 2.5"], ["wt", "Weight gain from baseline (%)", "e.g. 6"]], [["hep", "Painful hepatomegaly"], ["asc", "Ascites"], ["us", "Doppler/US or haemodynamic evidence"], ["renal", "Creatinine doubled / renal failure"], ["other", "Other cause excluded"]], (v, g) => {
        const d = v("day"), b = v("bili"), w = v("wt"), L = [];
        if (!n(d) || d < 0 || d > 400 || !n(b) || b < 0 || b > 60 || !n(w) || w < -30 || w > 50) return null;
        const f = (g("hep") ? 1 : 0) + (g("asc") ? 1 : 0) + (w > 5 ? 1 : 0);
        let dx = false;
        if (d <= 21) dx = b >= 2 && f >= 2;
        else dx = (b >= 2 && f >= 2) || (f >= 2 && g("us"));
        if (!g("other")) L.push("Exclude other causes (GVHD, sepsis, drugs, heart failure).");
        L.push(dx ? (d <= 21 ? "Meets classical EBMT SOS/VOD criteria." : "Meets late-onset EBMT SOS/VOD criteria.") : "EBMT criteria not met (" + f + " of 3 features); monitor daily weight and bilirubin.");
        if (dx) {
          const sev = g("renal") || b >= 8 ? "severe/very severe" : b >= 3 || w >= 5 ? "moderate–severe" : "mild";
          L.push("Approximate severity: " + sev + ".");
          L.push(sev === "mild" ? "Supportive care; close monitoring; consider defibrotide if progressing." : "Start defibrotide; fluid/sodium restriction, diuretics, paracentesis.");
        }
        return L;
      });
    },
    psvdcalc(el, U) {
      build(el, U, "PSVD tool", [["lsm", "Liver stiffness (kPa)", "e.g. 9"]], [["ph", "Varices/variceal bleed or portosystemic collaterals"], ["spleen", "Splenomegaly/thrombocytopenia"], ["biopsy", "Biopsy: no cirrhosis"], ["hist", "Specific histology (NRH, obliterative venopathy)"], ["pvt", "Portal vein thrombosis"], ["drug", "Thiopurine/oxaliplatin/didanosine exposure"]], (v, g) => {
        const s = v("lsm"), L = [];
        if (!n(s) || s < 1 || s > 75) return null;
        if ((g("ph") || g("spleen")) && s < 10) L.push("Portal hypertension with low stiffness (" + s + " kPa): suspect PSVD — biopsy.");
        if (g("biopsy") && (g("ph") || g("hist"))) L.push("Meets VALDIG PSVD criteria (no cirrhosis + specific sign).");
        else if (g("biopsy")) L.push("No cirrhosis; need specific clinical/histological sign for VALDIG diagnosis.");
        L.push("Screening endoscopy required in all PSVD; NSBB/band ligation as in cirrhosis.");
        if (g("pvt")) L.push("PVT: anticoagulate (LMWH → warfarin/DOAC per specialist).");
        if (g("drug")) L.push("Review/stop implicated drug.");
        return L;
      });
    },
    rpccalc(el, U) {
      build(el, U, "RPC tool", [["temp", "Temperature (°C)", "e.g. 38.5"], ["sbp", "Systolic BP (mmHg)", "e.g. 110"]], [["stones", "Intrahepatic stones on imaging"], ["dilated", "Dilated ducts/obstruction"], ["atrophy", "Atrophic stone-filled segment"], ["mass", "Mass/irregular stricture"], ["residual", "Residual stones after treatment"]], (v, g) => {
        const t = v("temp"), s = v("sbp"), L = [];
        if (!n(t) || t < 34 || t > 43 || !n(s) || s < 40 || s > 250) return null;
        if (t >= 38 || s < 90) L.push((s < 90 ? "Septic shock: resuscitate, " : "Acute cholangitis: ") + "blood cultures, IV antibiotics (e.g. ceftriaxone + metronidazole)" + (g("dilated") || s < 90 ? "; urgent biliary drainage (ERCP/PTBD)." : "."));
        if (g("mass")) L.push("Mass/irregular stricture: exclude cholangiocarcinoma (CT/MRI, CA19-9, cytology).");
        if (g("atrophy")) L.push("Atrophic stone-filled segment: hepatectomy.");
        else if (g("stones")) L.push("Map stones (MRCP); endoscopic/percutaneous clearance ± cholangioscopy.");
        if (g("residual")) L.push("Residual stones: higher cholangiocarcinoma risk (~10%) — aim clearance; surveillance.");
        L.push("Stool ova; praziquantel if flukes.");
        return L;
      });
    },
    pldcalc(el, U) {
      build(el, U, "PLD tool", [["cysts", "Number of liver cysts", "e.g. 25"], ["size", "Largest cyst (cm)", "e.g. 6"]], [["sym", "Symptomatic (fullness, pain, satiety)"], ["dom", "One dominant cyst causes symptoms"], ["local", "Cysts confined to a few segments"], ["malnut", "Malnutrition/sarcopenia"], ["fever", "Fever + painful cyst"], ["oest", "On oestrogen"]], (v, g) => {
        const c = v("cysts"), z = v("size"), L = [];
        if (!n(c) || c < 0 || c > 1000 || !n(z) || z < 0 || z > 40) return null;
        L.push(c > 10 ? "Polycystic liver (> 10 cysts): check kidneys (ADPKD), family." : "Few cysts: may be simple cysts.");
        if (g("fever")) L.push("Possible cyst infection: cultures, FDG-PET, prolonged ciprofloxacin, drain if large.");
        if (g("oest")) L.push("Stop oestrogen if possible.");
        if (!g("sym")) { L.push("Asymptomatic: no treatment; review."); return L; }
        if (g("malnut")) L.push("Severe disease with malnutrition: transplant referral.");
        else if (g("dom") && z >= 5) L.push("Dominant cyst " + z + " cm: aspiration sclerotherapy.");
        else if (g("local")) L.push("Localised: fenestration or partial resection.");
        else L.push("Diffuse symptomatic: somatostatin analogue (octreotide/lanreotide).");
        return L;
      });
    }
  });
})();
