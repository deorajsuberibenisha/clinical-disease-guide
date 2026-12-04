/* New-disease batch N-12 calculators (4 Dec 2026). File: js/calcs-n12.js
   drgrade: ADA Standards of Care 2026 §12 (recs 12.3–12.9), EyeWiki DR staging (4-2-1 rule), Merck 2026. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const r1 = v => Math.round(v * 10) / 10;
  const list = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  drgrade(el, U) {
    el.innerHTML = `<h4>Diabetic retinopathy: grade, urgency, next screen (ADA 2026 / international scale)</h4><div class="row">${sel("type", "Diabetes", [["t2", "Type 2"], ["t1", "Type 1"]])}<label>Years since diagnosis<input type="number" step="any" data-k="yrs" placeholder="e.g. 6"></label></div><p style="margin:8px 0 2px"><b>Findings (worse eye)</b></p><div class="checks">${chk("ma", "Microaneurysms")}${chk("hm", "Dot-and-blot haemorrhages, cotton-wool spots or hard exudates")}${chk("q4", "Haemorrhages/microaneurysms in all 4 quadrants")}${chk("vb", "Venous beading in 2 or more quadrants")}${chk("irma", "IRMA in 1 or more quadrant")}${chk("nv", "New vessels (disc or elsewhere)")}${chk("vh", "Vitreous or preretinal haemorrhage")}${chk("dme", "Thickening or hard exudates near the macular centre")}${chk("sud", "Sudden vision loss, curtain, or painful red eye")}${chk("preg", "Pregnant or planning pregnancy")}${chk("noview", "Fundus not seen (cataract, small pupil)")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el);
      const type = g("type").value, yrs = U.num(g("yrs"));
      if (c("sud")) { out.innerHTML = "<p style='margin:0'><b>Same-day ophthalmology referral</b>: possible vitreous haemorrhage, retinal detachment or neovascular glaucoma. Check visual acuity and intraocular pressure if possible.</p>"; return; }
      if (c("noview")) { out.innerHTML = "<p style='margin:0'><b>Cannot grade</b>: refer to the eye clinic for a dilated slit-lamp or photographic examination (and cataract assessment).</p>"; return; }
      let stage, urg, next;
      if (c("nv") || c("vh")) { stage = "Proliferative diabetic retinopathy" + (c("vh") ? " (high-risk: haemorrhage)" : ""); urg = "<b>Prompt referral</b> (within days–2 weeks) for panretinal laser or anti-VEGF (ADA 12.9–12.11)."; }
      else if (c("q4") || c("vb") || c("irma")) { stage = "Severe NPDR (4-2-1 rule)"; urg = "<b>Prompt referral</b> to ophthalmology (ADA 12.9)."; }
      else if (c("hm")) { stage = "Moderate NPDR"; urg = "<b>Refer</b> to ophthalmology (ADA 12.9: moderate or worse)."; }
      else if (c("ma")) { stage = "Mild NPDR"; urg = "No referral needed if no macular oedema; examine at least yearly (ADA 12.5)."; next = 12; }
      else { stage = "No apparent retinopathy"; urg = "Re-screen in 12 months (ADA allows 1–2 years if repeatedly normal and glucose at goal)."; next = 12; }
      const L = [`Stage: <b>${stage}</b>${c("dme") ? " <b>with macular oedema</b>" : ""}.`];
      if (c("dme") && next) { L.push("<b>Macular oedema: prompt referral</b> (any level, ADA 12.9); anti-VEGF is first line if centre-involving with reduced vision."); }
      else L.push(urg);
      if (c("dme") && !next && !/Macular/.test(urg)) L.push("Macular oedema present — mention it in the referral (anti-VEGF first line, ADA 12.12).");
      if (c("preg")) L.push("Pregnancy: examine before pregnancy and in the first trimester; may need every trimester and for 1 year after birth (ADA 12.8).");
      if (type === "t1" && yrs > 0 && yrs < 5 && !c("ma") && !c("hm")) L.push(`Type 1 for ${r1(yrs)} years: ADA starts routine screening 5 years after onset (adults).`);
      L.push("All: glucose, blood pressure and lipid goals; statin; keep aspirin if indicated; check the eyes when intensifying glucose treatment quickly.");
      out.innerHTML = list(L);
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
