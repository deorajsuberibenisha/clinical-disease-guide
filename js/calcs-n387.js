/* N-387 calculators: gpcalc, tscalc, mwcalc, ugcalc, vagcalc. Sources on each page (AGA/BSG gastric polyps, MSD tropical sprue, StatPearls MWT + Glasgow-Blatchford, umbilical granuloma RCTs, GPPPD reviews). */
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
    gpcalc(el, U) {
      build(el, U, "Gastric polyp plan", [["size", "Largest polyp (mm)", "e.g. 8"], ["num", "Number of polyps", "e.g. 1"], ["age", "Age (years)", "e.g. 55"]], [["fgp", "Fundic gland polyp on histology"], ["hyp", "Hyperplastic polyp"], ["aden", "Adenoma"], ["dysp", "Dysplasia present"], ["ppi", "Long-term PPI"], ["hp", "H. pylori positive"], ["atro", "Atrophy/intestinal metaplasia in background"]], (v, g) => {
        const s = v("size"), k = v("num"), a = v("age"), L = [];
        if (!n(s) || s <= 0 || s > 100 || !n(k) || k < 1 || k > 500 || Math.round(k) !== k || !n(a) || a < 1 || a > 110) return null;
        if (!g("fgp") && !g("hyp") && !g("aden")) L.push("Histology needed: resect solitary/larger polyps (or biopsy), plus biopsies of antrum and body.");
        if (g("aden") || g("dysp")) L.push("Adenoma/dysplasia: complete endoscopic resection; surveillance endoscopy at 1 year.");
        if (g("hyp")) L.push(s >= 10 ? "Hyperplastic ≥ 10 mm: resect (risk of dysplasia)." : "Small hyperplastic: biopsy/resect; often regress after H. pylori eradication.");
        if (g("hp") || g("hyp") || g("aden")) L.push(g("hp") ? "H. pylori positive: eradicate, confirm cure." : "Test for H. pylori and treat if positive.");
        if (g("fgp") && !g("dysp")) {
          L.push("Fundic gland polyps without dysplasia: no surveillance" + (g("ppi") ? "; continue PPI if indicated" + (k > 20 || s > 10 ? " (consider reducing — > 20 or > 1 cm)." : ".") : "."));
          if (a < 40 && k >= 20) L.push("Many FGPs at young age: colonoscopy to exclude FAP.");
        }
        if (g("atro")) L.push("Atrophy/metaplasia: surveillance per extent (often 3-yearly); check B12/gastrin if autoimmune.");
        return L;
      });
    },
    tscalc(el, U) {
      build(el, U, "Tropical sprue check", [["wk", "Weeks of diarrhoea", "e.g. 10"], ["mcv", "MCV (fL)", "e.g. 104"], ["months", "Months spent in tropics", "e.g. 12"]], [["coel", "Coeliac serology negative"], ["stool", "Stool tests negative (incl. Giardia)"], ["biopsy", "Biopsy shows villous blunting"], ["preg", "Pregnant or child < 8 years"], ["fol", "Low folate"], ["b12", "Low B12"]], (v, g) => {
        const w = v("wk"), m = v("mcv"), mo = v("months"), L = [];
        if (!n(w) || w < 0 || w > 520 || !n(m) || m < 50 || m > 140 || !n(mo) || mo < 0 || mo > 1200) return null;
        if (w < 4) { L.push("Diarrhoea < 4 weeks: treat as acute/persistent infective diarrhoea first."); return L; }
        if (!g("stool")) L.push("Stool microscopy ×3 and Giardia antigen first; treat parasites.");
        if (!g("coel")) L.push("Check tTG-IgA to exclude coeliac disease.");
        const lik = (mo >= 1 ? 1 : 0) + (m > 100 ? 1 : 0) + (g("fol") ? 1 : 0) + (g("biopsy") ? 2 : 0) + (g("coel") && g("stool") ? 1 : 0);
        L.push(lik >= 4 ? "Tropical sprue likely." : lik >= 2 ? "Possible tropical sprue — duodenal biopsy." : "Less likely — consider other causes of chronic diarrhoea.");
        if (lik >= 3) L.push(g("preg") ? "Pregnancy/child: co-trimoxazole plus folic acid (avoid tetracyclines)." : "Doxycycline 100 mg twice daily (or tetracycline) 3–6 months plus folic acid 5 mg daily.");
        if (g("b12")) L.push("Low B12: hydroxocobalamin injections.");
        L.push("Review at 4 weeks — no response means reconsider diagnosis.");
        return L;
      });
    },
    mwcalc(el, U) {
      build(el, U, "Glasgow-Blatchford score", [["urea", "Urea (mmol/L)", "e.g. 7"], ["hb", "Haemoglobin (g/L)", "e.g. 128"], ["sbp", "Systolic BP (mmHg)", "e.g. 118"], ["hr", "Heart rate (/min)", "e.g. 92"]], [["male", "Male"], ["mel", "Melaena"], ["sync", "Syncope"], ["liver", "Liver disease"], ["hf", "Cardiac failure"], ["chest", "Chest pain or subcutaneous emphysema"]], (v, g) => {
        const u = v("urea"), h = v("hb"), s = v("sbp"), r = v("hr"), L = [];
        if (!n(u) || u < 0 || u > 100 || !n(h) || h < 20 || h > 220 || !n(s) || s < 30 || s > 260 || !n(r) || r < 20 || r > 250) return null;
        let p = u >= 25 ? 6 : u >= 10 ? 4 : u >= 8 ? 3 : u >= 6.5 ? 2 : 0;
        if (g("male")) p += h < 100 ? 6 : h < 120 ? 3 : h < 130 ? 1 : 0; else p += h < 100 ? 6 : h < 120 ? 1 : 0;
        p += s < 90 ? 3 : s < 100 ? 2 : s < 110 ? 1 : 0;
        if (r >= 100) p += 1; if (g("mel")) p += 1; if (g("sync")) p += 2; if (g("liver")) p += 2; if (g("hf")) p += 2;
        L.push("Glasgow-Blatchford score " + p + ".");
        if (g("chest")) L.push("Chest pain/surgical emphysema: exclude Boerhaave — CT chest with contrast, surgical review.");
        L.push(p <= 1 ? "Very low risk: outpatient management with PPI and early review may be appropriate." : p >= 7 ? "High risk: resuscitate, admit, endoscopy within 24 h (sooner if unstable); clips/bands for active bleeding." : "Admit; PPI, antiemetic; endoscopy within 24 h.");
        if (h < 70) L.push("Hb " + h + " g/L: transfuse (threshold 70; 80 with cardiac disease).");
        if (g("liver")) L.push("Liver disease: treat as possible variceal bleed (terlipressin, antibiotics) until endoscopy.");
        return L;
      });
    },
    ugcalc(el, U) {
      build(el, U, "Umbilical lump assessment", [["age", "Age (weeks)", "e.g. 3"], ["courses", "Salt/silver nitrate courses already tried", "e.g. 0"]], [["moist", "Soft moist pink lump"], ["firm", "Firm bright red lump"], ["urine", "Clear fluid increasing with crying (urine)"], ["faeces", "Faecal or mucus discharge"], ["red", "Redness spreading onto abdominal skin"], ["fever", "Fever, poor feeding or lethargy"]], (v, g) => {
        const a = v("age"), c = v("courses"), L = [];
        if (!n(a) || a < 0 || a > 104 || !n(c) || c < 0 || c > 20) return null;
        if (g("red") || g("fever")) { L.push("Possible omphalitis/sepsis: urgent assessment, IV antibiotics."); return L; }
        if (g("urine")) L.push("Possible patent urachus: ultrasound, paediatric surgery.");
        if (g("faeces")) L.push("Possible vitello-intestinal duct remnant: ultrasound/fistulogram, paediatric surgery.");
        if (g("firm")) L.push("Firm bright red lesion: umbilical polyp — does not respond to salt; refer for excision.");
        if (g("moist") && !g("urine") && !g("faeces") && !g("firm")) L.push(c >= 2 ? "Persistent after " + c + " courses: silver nitrate or surgical review (ligation/excision)." : "Umbilical granuloma: table salt twice daily for 3 days (cover 10–30 min, then clean); review in 1 week.");
        if (!L.length) L.push("Keep cord area clean and dry; review if discharge or lump.");
        return L;
      });
    },
    vagcalc(el, U) {
      build(el, U, "Vaginismus plan", [["age", "Age (years)", "e.g. 26"], ["yrs", "Years with symptoms", "e.g. 2"]], [["primary", "Never able to have penetration (primary)"], ["inf", "Itch, discharge or vulval skin changes"], ["meno", "Postmenopausal dryness"], ["trauma", "History of sexual trauma or violence"], ["anx", "High anxiety or fear"], ["fert", "Wanting pregnancy"], ["vest", "Vestibule pain on light touch"]], (v, g) => {
        const a = v("age"), y = v("yrs"), L = [];
        if (!n(a) || a < 12 || a > 100 || !n(y) || y < 0 || y > 80) return null;
        L.push((g("primary") ? "Primary" : "Secondary") + " vaginismus pattern: explain the fear–tension–pain cycle; examination only with consent and patient control.");
        if (g("inf")) L.push("Swab and treat infection or skin condition (candidiasis, lichen sclerosus).");
        if (g("meno")) L.push("Atrophy: vaginal oestrogen and lubricants.");
        if (g("vest")) L.push("Vestibular pain: likely coexisting vulvodynia — topical lidocaine, neuropathic approach.");
        L.push("Pelvic floor physiotherapy with biofeedback; graded dilators at home; sensate focus with partner.");
        if (g("anx") || g("trauma")) L.push("CBT/sex therapy" + (g("trauma") ? ", trauma-informed care, screen for current violence." : "."));
        if (g("fert")) L.push("Fertility: address vaginismus; home insemination/IUI as interim options.");
        return L;
      });
    }
  });
})();
