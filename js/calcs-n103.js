/* Calculators for batch N-103 (14 Dec 2026): ipvsafe, bitewound, leechplan, smokeinh, uvkplan.
   Sources as named on each page: Merck intimate partner violence, NICE PH50, WHO LIVES approach; Merck human and mammal bites;
   leech case series (Case Rep Otolaryngol 2026; Int J Surg Case Rep 2026); Merck smoke inhalation and burns, Bhutan STG burns;
   Merck superficial punctate keratitis (ultraviolet keratitis). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    ipvsafe(el, U) {
      el.innerHTML = `<h4>Intimate partner violence: immediate danger check and next steps (Merck; NICE PH50; WHO LIVES)</h4>
<p style="margin:0 0 6px">Ask only when the person is alone (no partner, no family member, no child over 2 years) and use a professional, not a relative, to interpret.</p>
<div class="checks">${chk("str", "Has ever been strangled/choked by the partner")}${chk("wpn", "Partner has a weapon or has threatened with one")}${chk("kill", "Partner has threatened to kill her/him or the children")}${chk("esc", "Violence getting more frequent or severe")}${chk("leave", "Has recently left or is planning to leave")}${chk("preg", "Pregnant or recently delivered")}${chk("jeal", "Extreme jealousy / controls all movement and money")}${chk("alc", "Partner drinks heavily or uses drugs")}${chk("kids", "Children are being harmed or witness the violence")}${chk("sui", "Victim has thoughts of suicide or self-harm")}${chk("sex", "Sexual assault in the last 5 days")}${chk("home", "Afraid to go home today")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const hi = ["str", "wpn", "kill", "esc", "leave", "preg"].filter(g).length, any = ["str", "wpn", "kill", "esc", "leave", "preg", "jeal", "alc", "kids", "sui", "sex", "home"].filter(g).length;
        if (!any) { out.innerHTML = ul(["Tick what the person tells you. Listen first, believe them, do not judge, and do not pressure them to leave (WHO LIVES)."]); return; }
        if (hi >= 3 || g("home") || g("str") && g("kill")) L.push(`<b>High danger (${hi} high-risk features)</b> — strangulation, weapons, death threats, escalation and separation predict serious harm and homicide; risk is greatest when leaving (Merck). Do not send home without a safety plan; offer safe shelter today and police/protection-order help with consent ${"(risk thresholds: expert)"}.`);
        else L.push(`${hi} high-risk feature(s) — make a safety plan together and offer referral to specialist support (NICE PH50; Merck).`);
        if (g("str")) L.push("Non-fatal strangulation: examine the neck, voice and swallowing; petechiae; consider CT angiography if neck pain, voice change, dysphagia or neurological signs (expert).");
        if (g("sex")) L.push("Sexual assault within 5 days: emergency contraception, HIV PEP (within 72 h), STI prophylaxis, hepatitis B vaccine, forensic examination with consent (see assault-medicolegal) (Merck).");
        if (g("sui")) L.push("Suicide risk — assess and treat (see depression-adult); IPV is a major cause of depression and self-harm in women (Merck; expert).");
        if (g("kids")) L.push("Children at risk — child protection referral is required; explain this to the person (NICE PH50).");
        if (g("preg")) L.push("Pregnancy — violence often starts or worsens; injuries to the abdomen, placental abruption and preterm birth; see antenatal-care (Merck).");
        L.push("Safety plan: a safe place to go, emergency numbers, a packed bag (ID, money, medicines, children's documents), a code word with a trusted person (expert/WHO LIVES).");
        L.push("Document injuries objectively with body maps (and photographs with consent), quote the person's words, store notes so the partner cannot see them (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    bitewound(el, U) {
      el.innerHTML = `<h4>Animal or human bite: wound, antibiotics, rabies and tetanus (Merck)</h4>
<div class="row">${sel("an", "Biting animal", [["dog", "Dog"], ["cat", "Cat"], ["mon", "Monkey"], ["hum", "Human / fight bite"], ["rod", "Rat, squirrel, rabbit"]])}${sel("site", "Site", [["limb", "Arm / leg / trunk"], ["hand", "Hand or foot"], ["face", "Face / scalp"], ["gen", "Genitals / over a joint"]])}${num("hrs", "Hours since bite", "e.g. 6")}</div>
<div class="row">${sel("cat", "Wound type", [["1", "Touching/feeding, licks on intact skin"], ["2", "Nibbling of skin, minor scratch without bleeding"], ["3", "Bite or scratch that broke skin / lick on broken skin or mucosa"]])}</div>
<div class="checks">${chk("inf", "Wound already infected (redness, pus, fever)")}${chk("deep", "Deep / puncture / crush / tendon or bone involved")}${chk("imm", "Diabetes, asplenia, cirrhosis or immunosuppression")}${chk("tet", "Tetanus vaccination not up to date")}${chk("vac", "Already completed rabies vaccination previously")}${chk("obs", "Dog/cat available and healthy after 10 days of observation")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const an = v("an"), site = v("site"), hrs = parseFloat(v("hrs")), cat = v("cat");
        if (v("hrs") !== "" && !(hrs >= 0 && hrs <= 2000)) { out.innerHTML = ul(["Hours must be 0–2000."]); return; }
        L.push("Wash with soap and running water for 15 minutes at once, then irrigate with saline and debride dead tissue — the most effective way to prevent infection and rabies (Merck; WHO via rabies-adult).");
        const open = an === "hum" || site === "hand" || site === "gen" || g("deep") || g("inf") || hrs > 12;
        L.push(open ? "<b>Leave open</b> (human bite, puncture, hand/foot/genital, deep, inflamed or late) — delayed primary closure later gives similar results (Merck; 12-h cut-off expert)." : site === "face" ? "Face: clean thoroughly and close primarily — good results, especially in children; plastic surgery for large wounds (Merck)." : "Fresh, clean, minimal damage: may close after thorough cleaning (Merck).");
        if (g("inf")) L.push(`<b>Infected</b>: ${an === "hum" || g("deep") || g("imm") ? "admit, IV ampicillin-sulbactam type cover (ceftriaxone + metronidazole if unavailable — expert), debride, splint, elevate" : "co-amoxiclav for 5–7 days, elevate; review in 24–48 h"} (Merck).`);
        else if (an === "cat" || an === "mon" || an === "hum" || site === "hand" || g("deep") || g("imm")) L.push("<b>Prophylactic co-amoxiclav for 3 days</b> (hand, cat, monkey, human, deep or high-risk host) (Merck). Penicillin allergy: doxycycline + metronidazole or co-trimoxazole + metronidazole (expert).");
        else L.push(an === "rod" ? "Rodent bites rarely get infected — no routine antibiotic (Merck)." : "Low-risk dog bite away from the hand, well cleaned: antibiotics not routinely needed (Merck).");
        if (an !== "hum" && an !== "rod") {
          if (cat === "1") L.push("Rabies: category I exposure — no PEP needed (WHO).");
          else L.push(`<b>Rabies PEP</b> (category ${cat === "2" ? "II: vaccine" : "III: vaccine + rabies immunoglobulin into and around the wound"})${g("vac") ? " — previously vaccinated: 2 booster doses (days 0 and 3), no immunoglobulin" : ""}; start today, do not wait for the animal's outcome${g("obs") ? "; may stop vaccine if the dog/cat stays healthy for 10 days" : ""} (WHO; see rabies-adult). Monkey bites: always treat as rabies risk; also consider herpes B (macaques) (expert).`);
        } else if (an === "rod") L.push("Rodent bites: rabies PEP not usually needed (WHO); watch for rat-bite fever (expert).");
        if (an === "hum") L.push("Human bite: test and consider HIV, hepatitis B (vaccine/HBIG) and hepatitis C risk (expert).");
        L.push(g("tet") ? "Tetanus: give Td vaccine; add tetanus immunoglobulin if never vaccinated and wound is dirty (Merck)." : "Tetanus: confirm status; booster if > 5 years for a dirty wound.");
        if (site === "hand") L.push("Hand: splint in position of function, elevate, X-ray for fracture/tooth; review in 24 h (Merck; see hand-injuries).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    leechplan(el, U) {
      el.innerHTML = `<h4>Leech bite or internal leech: what to do (case series 2025–26; expert)</h4>
<div class="row">${sel("site", "Where is the leech?", [["skin", "Attached to skin (trekking, fields)"], ["gone", "Fell off — wound still bleeding"], ["nose", "Nose / nasopharynx (nosebleeds after drinking stream water)"], ["throat", "Throat / larynx (cough, blood, hoarse voice)"], ["vag", "Vagina / urethra / rectum"], ["eye", "Eye / conjunctiva"]])}${num("hb", "Haemoglobin if known (g/dL)", "e.g. 9")}</div>
<div class="checks">${chk("air", "Stridor, choking or breathing difficulty")}${chk("shock", "Pale, fast pulse, low BP")}${chk("child", "Child")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], site = v("site"), hb = parseFloat(v("hb"));
        if (v("hb") !== "" && !(hb >= 1 && hb <= 25)) { out.innerHTML = ul(["Haemoglobin must be 1–25 g/dL."]); return; }
        if (g("air")) L.push("<b>Airway emergency</b> — call ENT/anaesthesia; do not try blind removal in the throat; secure the airway first (case reports).");
        if (g("shock") || hb < 7) L.push("<b>Severe blood loss</b> — IV access, cross-match, transfuse; remove the leech urgently (case reports describe shock and heart failure in children).");
        if (site === "skin") L.push("Skin: slide a fingernail or card under the oral sucker at the thin end, then the rear sucker, and flick off. Salt, vinegar, alcohol or a flame make it detach but may make it regurgitate — acceptable if it will not come off (expert).");
        if (site === "gone" || site === "skin") L.push("Bleeding continues for hours because of hirudin: firm pressure 10–15 min, clean, simple dressing; antihistamine for itch; antiseptic — infection (Aeromonas) is uncommon (expert).");
        if (site === "nose" || site === "throat") L.push("<b>Internal leech</b>: suspect with nosebleeds, blood-stained saliva, hoarse voice or cough days–weeks after drinking stream/spring water. Examine with endoscope; spray 10% lidocaine (or saline/hypertonic saline) so it releases, then remove whole with forceps; avoid tearing it (Case Rep Otolaryngol 2026; Int J Surg Case Rep 2026).");
        if (site === "vag") L.push("Genital leech: speculum/endoscopic examination and removal; check Hb; in children consider and exclude sexual abuse (case reports).");
        if (site === "eye") L.push("Eye: topical anaesthetic drops make it release; remove with forceps; ophthalmology review (expert).");
        if (g("child")) L.push("Children drinking from streams are most affected — check Hb, iron (expert).");
        L.push("Prevention: boil or filter drinking water; do not drink straight from streams; leech socks, tucked trousers, salt or tobacco on boots while trekking in the monsoon (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    smokeinh(el, U) {
      el.innerHTML = `<h4>Smoke inhalation after a house fire: airway, CO and cyanide (Merck; Bhutan STG)</h4>
<div class="row">${num("cohb", "Carboxyhaemoglobin (%) if available", "e.g. 18")}${num("lact", "Lactate (mmol/L) if available", "e.g. 6")}${num("spo2", "SpO₂ on air (%) — falsely normal in CO", "e.g. 94")}</div>
<div class="checks">${chk("enc", "Trapped in an enclosed space / prolonged exposure")}${chk("soot", "Soot in mouth/nose, singed nasal hair, facial burns")}${chk("hoarse", "Hoarse voice, stridor or drooling")}${chk("resp", "Breathless, wheeze, cough with soot")}${chk("gcs", "Confused, drowsy or unconscious")}${chk("burn", "Major skin burns (> 20% adult, > 10% child)")}${chk("preg", "Pregnant")}${chk("cv", "Hypotension, arrhythmia or chest pain")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const co = parseFloat(v("cohb")), la = parseFloat(v("lact")), sp = parseFloat(v("spo2"));
        if ((v("cohb") !== "" && !(co >= 0 && co <= 80)) || (v("lact") !== "" && !(la >= 0 && la <= 30)) || (v("spo2") !== "" && !(sp >= 40 && sp <= 100))) { out.innerHTML = ul(["Check values: COHb 0–80%, lactate 0–30, SpO₂ 40–100%."]); return; }
        L.push("<b>100% oxygen by non-rebreather mask now</b> for everyone exposed — treats carbon monoxide (Merck). Pulse oximetry reads normal in CO poisoning.");
        if (g("hoarse") || g("gcs") && g("soot") || g("burn") && g("soot")) L.push("<b>Early intubation</b> (largest tube possible, most experienced operator) — upper airway swelling worsens over hours, especially with fluid resuscitation (Merck; Bhutan STG lists inhalation injury for referral).");
        else if (g("soot") || g("enc")) L.push("Possible airway injury — look at the posterior pharynx for swelling; observe closely for 24 h; low threshold for intubation and laryngoscopy (Merck).");
        if (g("resp")) L.push("Lower airway injury: oxygen, nebulised salbutamol, chest X-ray, blood gas; worsening may appear after 24 h (Merck).");
        if (co >= 25 || g("preg") && co >= 15 || (g("gcs") || g("cv")) && co >= 10) L.push("Severe CO poisoning — hyperbaric oxygen if available (not in Bhutan: continue 100% oxygen for at least 6 h) (Merck; local availability).");
        else if (co >= 0) L.push(`COHb ${co}% — continue high-flow oxygen until < 3–5% and symptoms gone (see carbon-monoxide) (expert).`);
        if (la >= 8 || (g("gcs") || g("cv")) && (la >= 0 ? la >= 4 : true)) L.push("<b>Suspect cyanide</b> (plastics/foam burnt; coma, shock, high lactate, more drowsy than COHb explains) — hydroxocobalamin 5 g IV if available (Merck; lactate cut-offs expert).");
        if (g("burn")) L.push("Major burns: start fluid resuscitation and burns care (see burns-adult/burns-child); refer to burns unit (Bhutan STG).");
        L.push("Admit anyone with symptoms, soot in the airway, abnormal COHb or enclosed-space exposure for at least 24 h observation (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    uvkplan(el, U) {
      el.innerHTML = `<h4>Painful red eyes after snow, sun or welding: ultraviolet keratitis (Merck)</h4>
<div class="row">${sel("src", "Exposure", [["snow", "Snow/glacier, high altitude, no sunglasses"], ["weld", "Welding arc / grinding"], ["lamp", "Sun lamp / UV disinfection lamp"], ["none", "No UV exposure"]])}${num("hrs", "Hours since exposure", "e.g. 10")}</div>
<div class="checks">${chk("pain", "Severe pain, gritty feeling, watering, can't open eyes")}${chk("both", "Both eyes")}${chk("vis", "Vision still reduced after anaesthetic drops")}${chk("fb", "Possible metal foreign body (grinding/hammering)")}${chk("chem", "Chemical splash")}${chk("cl", "Contact lens wearer")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const src = v("src"), hrs = parseFloat(v("hrs"));
        if (v("hrs") !== "" && !(hrs >= 0 && hrs <= 500)) { out.innerHTML = ul(["Hours must be 0–500."]); return; }
        if (g("chem")) { out.innerHTML = ul(["<b>Chemical injury — irrigate immediately</b> with at least 1–2 L saline/water until pH neutral, then urgent eye review (see eye-injury)."]); return; }
        if (src === "none") L.push("No UV exposure — look for other causes of red painful eye: abrasion, foreign body, keratitis, acute glaucoma, uveitis (see redeye-adult).");
        else L.push(`${src === "weld" ? "Welding-arc" : src === "snow" ? "Snow" : "UV-lamp"} exposure${hrs >= 0 ? ` ${hrs} h ago` : ""} — symptoms typically start 8–12 h after exposure and settle in 24–48 h; fluorescein shows fine punctate staining, usually both eyes (Merck).`);
        if (g("fb") || src === "weld" && g("fb")) L.push("Grinding/hammering: evert the lids and look for a metal foreign body or rust ring; X-ray orbit if high-velocity injury (expert; see eye-injury).");
        if (g("vis")) L.push("<b>Vision not recovering</b> — not simple UV keratitis; refer to ophthalmology the same day (expert).");
        if (g("cl")) L.push("Contact lens wearer: remove lenses; cover Pseudomonas with chloramphenicol/fluoroquinolone drops; recheck daily — risk of corneal ulcer (expert).");
        if (src !== "none") {
          L.push("Treatment: antibiotic eye ointment (chloramphenicol or tetracycline) 3 times daily, cycloplegic drop for spasm pain, cold compress, oral analgesia (paracetamol, ibuprofen) (Merck).");
          L.push("<b>Do not give anaesthetic drops to take home</b> — repeated use damages the cornea (expert). Patching is not needed (expert).");
          L.push("Recheck in 24 h (Merck). Prevention: UV-blocking sunglasses or goggles with side shields on snow and at altitude; welding masks (Merck: UV rises 4–6% per 1,000 ft and snow reflects 85% of UVB).");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
