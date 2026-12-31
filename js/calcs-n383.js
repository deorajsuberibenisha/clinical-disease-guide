/* N-383 calculators: phasescalc, ccmcalc, tccalc, accalc, cccalc. Sources on each page (PHASES score, Alliance to Cure CCM 2025, tethered cord reviews, arachnoid cyst reviews, colloid cyst reviews). */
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
    phasescalc(el, U) {
      build(el, U, "PHASES rupture risk", [["age", "Age (years)", "e.g. 62"], ["size", "Largest diameter (mm)", "e.g. 6"]], [["jap", "Japanese population"], ["fin", "Finnish population"], ["htn", "Hypertension"], ["sah", "Earlier SAH from another aneurysm"], ["mca", "Site: middle cerebral artery"], ["post", "Site: ACA/PCom/posterior circulation"], ["grow", "Growth on follow-up"], ["irreg", "Irregular shape or daughter sac"], ["cn3", "New third nerve palsy or thunderclap headache"]], (v, g) => {
        const a = v("age"), s = v("size"), L = [];
        if (!n(a) || a < 18 || a > 100 || !n(s) || s <= 0 || s > 60) return null;
        if (g("cn3")) { L.push("Emergency: symptomatic aneurysm — immediate CT/CTA and neurosurgical referral."); return L; }
        let p = 0;
        if (g("fin")) p += 5; else if (g("jap")) p += 3;
        if (g("htn")) p += 1; if (a >= 70) p += 1;
        p += s < 7 ? 0 : s < 10 ? 3 : s < 20 ? 6 : 10;
        if (g("sah")) p += 1;
        p += g("post") ? 4 : g("mca") ? 2 : 0;
        const risk = [0.4, 0.4, 0.4, 0.7, 0.9, 1.3, 1.7, 2.4, 3.2, 4.3, 5.3, 7.2];
        const r = p >= 12 ? 17.8 : risk[p];
        L.push("PHASES score " + p + ": estimated 5-year rupture risk about " + r + "%.");
        if (g("grow") || g("irreg") || s >= 7 || p >= 8) L.push("Higher-risk features — refer to neurovascular team to consider coiling/clipping.");
        else L.push("Lower risk — consider surveillance MRA/CTA at 6–12 months, then 1–2-yearly if stable.");
        L.push("Everyone: stop smoking (and doma with tobacco), control BP, limit alcohol, avoid stimulants.");
        return L;
      });
    },
    ccmcalc(el, U) {
      build(el, U, "Cavernoma management", [["num", "Number of cavernomas on SWI MRI", "e.g. 1"]], [["bled", "Symptomatic haemorrhage"], ["stem", "Brainstem or deep location"], ["seiz", "Seizures"], ["dres", "Seizures despite 2 drugs"], ["fam", "Family history of cavernoma"], ["anti", "Needs antiplatelet/anticoagulant"]], (v, g) => {
        const k = v("num"), L = [];
        if (!n(k) || k < 1 || k > 500 || Math.round(k) !== k) return null;
        if (!g("bled") && !g("seiz")) L.push("Incidental: observe; low bleed risk (~0.1%/year); no routine surgery.");
        if (g("bled")) L.push(g("stem") ? "Brainstem/deep haemorrhage: refer to specialist neurovascular centre; rebleed risk highest in first 2 years." : "Symptomatic bleed, accessible site: neurosurgical opinion about resection.");
        if (g("seiz")) L.push(g("dres") ? "Drug-resistant epilepsy: epilepsy surgery work-up (video-EEG)." : "Seizures: antiseizure drug (levetiracetam or carbamazepine).");
        if (k > 1 || g("fam")) L.push("Multiple lesions/family history: genetic testing (KRIT1, CCM2, PDCD10) and counselling.");
        if (g("anti")) L.push("Antithrombotics are not contraindicated by a cavernoma.");
        return L;
      });
    },
    tccalc(el, U) {
      build(el, U, "Tethered cord check", [["age", "Age (months)", "e.g. 4"]], [["hair", "Hair tuft, lipoma, haemangioma or skin tag over lower spine"], ["dimp", "Dimple > 2.5 cm from anus, > 5 mm or deep"], ["bladder", "New wetting, UTIs or retention"], ["legs", "Leg weakness, pain or gait change"], ["foot", "Foot deformity or asymmetry"], ["scol", "Progressive scoliosis"], ["mmc", "Previous myelomeningocele repair"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 1200) return null;
        const skin = g("hair") || g("dimp"), sym = [g("bladder"), g("legs"), g("foot"), g("scol")].filter(Boolean).length;
        if (!skin && !sym) { L.push("No markers or symptoms: simple low sacral dimple within natal cleft needs no imaging."); return L; }
        if (sym) L.push("Symptomatic — MRI lumbosacral spine and neurosurgical referral; urodynamics and renal ultrasound.");
        else L.push(a < 4 ? "Skin marker, infant < 4 months: spinal ultrasound (MRI if abnormal)." : "Skin marker: MRI lumbosacral spine.");
        if (g("mmc")) L.push("After MMC repair: imaging is always tethered — judge by new clinical deterioration; check shunt and syrinx too.");
        L.push("MRI signs: conus below L2, filum > 2 mm or fatty; untethering if symptomatic.");
        return L;
      });
    },
    accalc(el, U) {
      build(el, U, "Arachnoid cyst decision", [["age", "Age (years)", "e.g. 30"], ["size", "Largest diameter (cm)", "e.g. 3"]], [["icp", "Raised ICP: papilloedema, vomiting"], ["hydro", "Hydrocephalus"], ["focal", "Focal deficit attributable to cyst"], ["grow", "Enlarging on serial imaging"], ["head", "Macrocephaly/skull bulge (child)"], ["bleed", "Subdural or intracystic haemorrhage"], ["ha", "Headache only"]], (v, g) => {
        const a = v("age"), s = v("size"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(s) || s <= 0 || s > 20) return null;
        const red = [g("icp"), g("hydro"), g("focal"), g("grow"), g("head"), g("bleed")].filter(Boolean).length;
        if (red) { L.push("Red flag present: neurosurgical referral (" + (g("bleed") ? "urgent — evacuate haemorrhage" : "consider endoscopic fenestration") + ")."); return L; }
        if (g("ha")) L.push("Headache alone is rarely due to the cyst — manage headache type; reassure.");
        L.push(a < 18 && s >= 5 ? "Child with large cyst: repeat MRI and head circumference monitoring." : "Incidental: reassurance; no routine follow-up.");
        L.push("Advise review for new headache after head injury (subdural risk).");
        return L;
      });
    },
    cccalc(el, U) {
      build(el, U, "Colloid cyst urgency", [["size", "Cyst diameter (mm)", "e.g. 8"], ["age", "Age (years)", "e.g. 35"]], [["hydro", "Ventricular dilatation"], ["ha", "Positional or paroxysmal headache"], ["vom", "Vomiting, drowsiness or confusion"], ["mem", "Memory or gait problems"], ["flair", "Hyperintense on FLAIR"]], (v, g) => {
        const s = v("size"), a = v("age"), L = [];
        if (!n(s) || s <= 0 || s > 60 || !n(a) || a < 0 || a > 110) return null;
        if (g("vom") && g("hydro")) { L.push("EMERGENCY: acute obstructive hydrocephalus — neurosurgery now (EVD then resection); do not wait for MRI."); return L; }
        let risk = 0; if (s >= 7) risk++; if (s >= 10) risk++; if (g("hydro")) risk += 2; if (g("ha")) risk++; if (g("mem")) risk++; if (g("flair")) risk++; if (a < 65) risk++;
        L.push(risk >= 4 ? "High risk — urgent neurosurgical resection (endoscopic or microsurgical)." : risk >= 2 ? "Intermediate risk — neurosurgical opinion; treat if symptomatic or growing." : "Low risk incidental — MRI surveillance and written red-flag advice.");
        L.push("Red flags: sudden severe headache, vomiting, drowsiness → emergency department immediately.");
        return L;
      });
    }
  });
})();
