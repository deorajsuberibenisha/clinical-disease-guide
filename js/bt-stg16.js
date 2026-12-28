/* Bhutan Standard Treatment Guidelines, 5th edition 2024, chapter 16 (Skin), pages 360 to 413. Our own summary; PDF page = printed + 23 */
(function () {
const topics = [
{ id: "exam", pg: "360", pdf: 383, t: "History and words for skin lesions",
  one: ["Ask: how long, itch or pain, who else itches, work, **every cream already used**. Then name the lesion, its surface and its pattern: that is half the diagnosis."],
  b: [
    ["s", "Ask", ["Start, course, itch, pain, burning, came back? Contact, job", "Creams, medicines bought without prescription, home remedies"]],
    ["tb", "Words", ["Group", "Meaning"], [
      ["First lesions", "**Macule** flat, **papule** small raised, **plaque** broad raised, **nodule** deep, **vesicle** small blister, **bulla** large blister, **pustule** pus, **wheal** swelling that goes within a day; darker or paler skin"],
      ["What came later", "Scale, scratch marks, oozing, erosion, crack, ulcer, crust, colour, thin skin, thick skin with deep lines (**lichenification**)"],
      ["Pattern", "Ring (annular), grouped, along one nerve (dermatomal), one segment, snake-like (serpiginous)"]]]],
  cmp: [
    ["Danger signs", "Under drug reactions", "**Fever, skin pain, blisters, mouth or eyes, purple spots that do not fade, face swollen**: same day", "Skin that hurts more than it looks: necrotising fasciitis or SJS", "adds", ["badsjs"]],
    ["Darker skin", "Not mentioned", "Redness looks brown, grey or violet: feel warmth, swelling, compare with the other side", "", "adds", []]] },
{ id: "tinea", pg: "360–363", pdf: 383, t: "Ringworm (tinea, dermatophytosis)",
  one: ["Itchy **ring with an active, scaly edge and a clear centre**. One patch: cream. **Large, scalp, nails or steroid used before: tablets.** No steroid creams."],
  b: [
    ["tb", "Where and name", ["Place", "Name"], [["Groin", "Tinea cruris"], ["Body", "Tinea corporis"], ["Face", "Tinea faciei"], ["Hands (often only one)", "Tinea manuum: scales"], ["Feet", "Tinea pedis: scales"], ["Nails", "Tinea unguium: thick, yellow"], ["Scalp, children", "**Tinea capitis: patches without hair, with scales**; boggy lump = kerion"]]],
    ["s", "Test", ["Scraping or nail clipping in **KOH**: threads and spores. Liver test before tablets"]],
    ["dose", "Griseofulvin", [["Adults", [["Feet", "750–1000 mg a day, 4 weeks"], ["Body or groin: large, after steroid, cream failed", "750–1000 mg a day, 4 weeks"], ["Nails", "750 mg a day: fingers 3 months, toes 6 months"]]], ["Children, scalp", [["Dose", "20–25 mg/kg a day, 6–8 weeks"]]]]],
    ["s", "Cream and itch", ["One place, nothing used before: **miconazole 2% twice a day** until clear, on the patch **and the skin around**, then **1 week more**", "Cetirizine 10 mg once a day, 7–10 days"]],
    ["red", "Griseofulvin", ["**Not in pregnancy**"]],
    ["s", "Tell the patient", ["Wash and change clothes daily; own towel, comb, slippers, razor", "**No mixed creams with steroid and antifungal from the shop**: the ring disappears, the fungus spreads. Not better: skin specialist"]]],
  cmp: [
    ["Tablet for body and nails", "Griseofulvin", "**Terbinafine 250 mg a day**: body 2–4 weeks, finger nails 6, toe nails 12 weeks", "Shorter and heals more nails", "diff", ["badnail"]],
    ["Scalp of a child", "Griseofulvin 20–25 mg/kg", "Texas Children’s: the same dose, 2 months. Ireland: 10 mg/kg. Terbinafine by weight is the alternative", "Griseofulvin is better against Microsporum (from cats)", "same", ["tchtinea", "hsetinea"]],
    ["Scalp: cream alone", "Tablets", "Tablets always; ketoconazole or selenium shampoo in addition; look at brothers and sisters", "Kerion is not an abscess: do not cut", "adds", ["hsetinea"]],
    ["Griseofulvin and children", "Not in pregnancy", "Also **no pregnancy for 1 month after, and men should not father a child for 6 months**; weakens the pill", "", "adds", ["badnail"]]],
  rel: [["onychomycosis", "Nail fungus"]] },
{ id: "yeast", pg: "364–367", pdf: 387, t: "Yeasts: pityriasis versicolor and candida",
  one: ["Pale or brown patches on the upper body, **do not itch, fine scales on rubbing** = versicolor. Wet, sore folds with small spots beside = **candida: check the sugar**."],
  b: [
    ["tb", "Compare", ["", "Pityriasis versicolor", "Candida"], [
      ["Cause", "Pityrosporum, a normal skin yeast; not catching; worse in hot, wet months", "Candida albicans; fat, lying, **diabetes**, pregnancy, antibiotics, wet skin"],
      ["Signs", "Pale or fawn patches on the trunk, fine wrinkles and scales", "**Mouth**: white, wipes off, red below. **Folds**: red, soft, satellite spots; white between the toes. **Vagina**: itch, white curds; glans red. **Nail fold**: swollen, cuticle lost, in wet work"],
      ["KOH", "Threads and spores", "Smear, pustule or swab"],
      ["Treatment", "Miconazole 2% twice a day, 6–8 weeks; selenium sulphide or ketoconazole shampoo on the body, selenium overnight. Large: **fluconazole 150 mg a day, 7 days**", "Mouth: nystatin. Elsewhere miconazole 2% twice a day. Vagina: **clotrimazole 200 mg pessary, 3 nights**. Complicated: tablets"],
      ["Tell", "Comes back often", "False teeth out at night, clean in antiseptic; folds apart and dry; hands warm and dry"]]]],
  cmp: [
    ["Fluconazole for versicolor", "150 mg a day for 7 days (1050 mg)", "**300 mg once a week, 2 weeks** (600 mg)", "Pale colour stays for months after the yeast is dead: no second course", "diff", ["efdmal"]],
    ["Ketoconazole tablets", "Not advised", "**Forbidden for skin fungus**: liver", "Only shampoo", "same", ["efdmal"]],
    ["Candida in the mouth without a reason", "Look for the cause", "**HIV test**, sugar, steroid spray; pain on swallowing: gullet", "", "adds", []]],
  rel: [["vulvovaginal-candidiasis", "Vaginal candida"], ["oral-candidiasis", "Candida in the mouth"], ["paronychia", "Nail fold"]] },
{ id: "bact", pg: "367–372", pdf: 390, t: "Impetigo, ecthyma, boils",
  one: ["**Honey-yellow crusts** in a child: impetigo, ointment. Many or deep: cloxacillin. **A soft boil must be opened**; antibiotic only in the listed cases."],
  b: [
    ["tb", "Compare", ["", "Impetigo", "Ecthyma", "Folliculitis, boil, carbuncle"], [
      ["Germ", "Staphylococcus; streptococcus without blisters", "Streptococcus pyogenes in bites, scratches", "Staphylococcus aureus"],
      ["Signs", "Thin blisters, then yellow crusts, **face**, many, child well", "**Crust over an ulcer**, lower leg; leaves scars", "Follicle: small pustule. **Boil**: hard, painful, later soft. **Carbuncle**: many boils together, several holes"],
      ["Treatment", "Neomycin, mupirocin or fusidic acid twice a day. Large: cloxacillin, erythromycin or cephalexin", "Cloxacillin or cephalexin by mouth, clean with saline, one of the ointments", "**Warm compress; soft or large: open and drain**; pain relief"]]],
    ["s", "Boils: antibiotic when", ["Nose, ear canal, face, hands, genitals", "Many places, or cellulitis, inflamed vein, fever around it", "Local care fails; other diseases, weak immunity", "**Cloxacillin, doxycycline or co-trimoxazole**"]],
    ["s", "Boils again and again", ["Mupirocin twice a day for 5 days in nose, armpits, perineum. Do not shave the legs"]],
    ["s", "Everyone", ["Daily bath, treat bites, do not scratch"]]],
  cmp: [
    ["Few spots of impetigo, child well", "Antibiotic ointment", "NICE: **hydrogen peroxide 1% cream** first, then fusidic acid", "Saves antibiotics", "diff", ["ng153"]],
    ["Ointment or tablets", "Tablets for large disease", "**Not both together**; 5 days", "Neomycin causes allergy, as the book itself warns under eczema", "diff", ["ng153"]],
    ["After streptococcus", "Not mentioned", "**Kidney**: dark urine, swollen face 2 to 3 weeks later; heart", "", "adds", ["whoskinkid"]],
    ["Boil on nose or upper lip", "Antibiotic", "Never squeeze: **clot in the head** (cavernous sinus)", "", "adds", []]],
  rel: [["folliculitis", "Folliculitis"], ["skin-abscess-adult", "Skin abscess"]] },
{ id: "cell", pg: "372–374", pdf: 395, t: "Cellulitis and erysipelas",
  one: ["Red, warm, swollen, painful, **one leg**. Mark the edge. **Pain far worse than it looks, blisters, purple, very ill: necrotising fasciitis, surgeon now.**"],
  b: [
    ["tb", "Compare", ["Cellulitis", "Erysipelas"], [["Deeper, **edge unclear**, mostly leg", "Upper skin, **sharp raised edge**, mostly face; blisters"], ["Mouth: **cloxacillin or cephalexin**. Severe: ceftriaxone or cloxacillin IV", "Mouth: penicillin V, amoxicillin or cephalexin. Severe: ceftriaxone IV"]]],
    ["s", "Why", ["Streptococcus, staphylococcus; entry through a wound or **between the toes (tinea)**"]],
    ["s", "Tests", ["Blood count, CRP, sugar, kidney, liver; blood culture when ill"]],
    ["s", "Do", ["**Leg up**, antibiotic **5 to 6 days**, longer if slow; paracetamol, wound care; look again"]]],
  cmp: [
    ["Antibiotic and time", "5–6 days", "NICE: flucloxacillin 500 mg 4 times a day, 5–7 days; IV looked at again **after 48 hours**", "Redness lasts longer than the infection: longer treatment is no better", "same", ["ng141"]],
    ["Necrotising fasciitis", "Not mentioned", "Clinical diagnosis, **operation within hours**, meropenem or piperacillin-tazobactam + clindamycin", "Do not wait for a picture", "adds", ["aware22"]],
    ["Both legs red", "Not mentioned", "**Mostly not cellulitis**: bad veins, heart", "", "adds", ["ng141"]],
    ["Coming back", "Not mentioned", "Treat the toes, swelling, weight; after 2 attacks a year penicillin V for prevention", "", "adds", ["ng141"]]],
  rel: [["stasis-dermatitis", "Red leg from veins"]] },
{ id: "leprosy", pg: "374–376", pdf: 397, t: "Leprosy",
  one: ["**Pale or red patch that does not feel** = leprosy until excluded. Thick nerve, weak hand or foot. Three medicines: 6 months (few) or 12 months (many)."],
  b: [
    ["tb", "Two kinds", ["", "Paucibacillary", "Multibacillary"], [["Patches", "1–5", "**More than 5**"], ["Nerve, smear", "Smear negative", "Nerve ill or **smear positive**"], ["Immunity", "Strong", "Weak"], ["Treatment", "**6 months**", "**12 months**"]]],
    ["s", "Signs", ["Pale or red patch, plaque, shiny nodule; **less feeling** for heat, touch, pain; pins and needles, painful nerves", "Weak hands, feet, lids; deformity, ulcers"]],
    ["do", "Examine", ["Touch: cotton or edge of paper; pain: pin. Compare with normal skin.", "Feel the **ulnar nerve** (elbow) and the **peroneal nerve** (outer knee).", "Strength: small hand muscles, wrist, foot."]],
    ["s", "Tests", ["Refer. Smear from ear lobe, forehead and 2 active patches; blood count, liver, kidney, **G6PD**"]],
    ["s", "Medicine", ["Blister pack: **rifampicin once a month, dapsone and clofazimine daily**"]],
    ["red", "Leprosy reaction: go on with the medicine, refer", ["Fever, joint pain, **old patches swell**, new ones; sudden nerve pain or palsy"]],
    ["s", "Also", ["Comes 5 to 20 years after contact, by droplets", "Take every dose; examine the household; care for hands, feet, eyes"]]],
  cmp: [
    ["Medicines", "Three for both kinds", "WHO 2018: the same, 6 and 12 months", "", "same", ["wholep18"]],
    ["Household", "Examine", "**One dose of rifampicin** for contacts over 2 years, after leprosy and TB are excluded", "57% less leprosy in the first 2 years", "adds", ["wholep18"]],
    ["Reaction", "Refer", "**Prednisolone at once, for weeks**: a nerve lost for 6 months stays lost", "Test the nerves every month", "adds", ["wholep18"]],
    ["Dapsone", "G6PD if available", "Watch for anaemia, and for fever with rash in weeks 4 to 8: stop", "Red urine from rifampicin and dark skin from clofazimine are harmless", "adds", []]],
  rel: [["leprosy", "Leprosy"], ["leprosy-reactions", "Leprosy reactions"]] },
{ id: "skintb", pg: "376–378", pdf: 399, t: "Tuberculosis of the skin",
  one: ["**Plaque, wart or hole that does not heal for months.** Biopsy at a higher centre, then TB medicines. Look for TB in the lungs too."],
  b: [
    ["tb", "Forms", ["Form", "Looks like"], [["TB chancre", "Ulcer after an injury"], ["Warty TB", "Like a wart"], ["Lupus vulgaris", "**Red-brown plaque that heals with a scar** and grows on"], ["Scrofuloderma", "From a **node or bone**: lump, ulcer, hole, scars"], ["Erythema nodosum", "Painful red lumps on the shins: a reaction, often seen with TB"]]],
    ["s", "Do", ["Biopsy: refer. TB medicines as for TB outside the lung without complications"]]],
  cmp: [["Proof", "Biopsy", "Also **culture and Xpert** of the sample, chest X-ray, HIV test", "Few germs: a negative test does not exclude it", "adds", ["whotb"]]],
  rel: [["erythema-nodosum", "Erythema nodosum"]] },
{ id: "virus", pg: "378–381, 384–385", pdf: 401, t: "Rash with virus: exanthem, chickenpox, hand-foot-mouth",
  one: ["Chickenpox: **all stages side by side**, trunk first. Child: no aciclovir. **Adult, pregnant, weak immunity: aciclovir.** Never aspirin or ibuprofen."],
  b: [
    ["tb", "Compare", ["", "Unclear viral rash", "Chickenpox", "Hand, foot and mouth"], [
      ["Cause", "Adenovirus, rhinovirus, parainfluenza and others", "Varicella zoster virus, 10–23 days after contact", "Coxsackie A16, A6, **enterovirus 71**"],
      ["Signs", "Fever, aches, tired, cough or stomach; red spots all over. Adult: rather a **drug rash**", "Fever, then itchy papules, blisters “dew drop on a rose petal”, pustules, crusts; also the mouth", "Fever, sore throat 1–2 days; **grey oval blisters on palms and soles**, sores in the mouth; sometimes knees, buttocks"],
      ["Treatment", "Nothing special; gone in 1 week", "See below", "Paracetamol, rest, food and drink for small ones; gone in about 10 days; **nails may fall off later** and grow again"]]],
    ["dose", "Chickenpox", [["Child under 12", [["Give", "Antihistamine, calamine 2–3 times a day, paracetamol; aciclovir only when at risk"]]], ["Adult", [["Aciclovir", "800 mg 5 times a day, 7 days"]]], ["Pregnant", [["Give", "Aciclovir by mouth, refer to the gynaecologist"]]], ["Weak immunity", [["Give", "**Aciclovir IV**, refer"]]]]],
    ["s", "At home", ["Bath daily, short nails, 7 days no school"]]],
  cmp: [
    ["Back to school", "7 days", "When **all blisters are crusts** (mostly day 5 to 7)", "Catching from 2 days before the rash", "same", ["ukgreen"]],
    ["Start of aciclovir", "No time given", "Best **within 24 hours** of the rash", "", "adds", ["ukgreen"]],
    ["Pregnant or newborn after contact", "Not mentioned", "Immune? If not: aciclovir from day 7 or immunoglobulin. **Mother ill from 5 days before to 2 days after birth: baby in danger**", "", "adds", ["ukgreen"]],
    ["Hand, foot and mouth: danger", "Harmless", "**Jerks, sleepy, vomiting, unsteady, fast heart: enterovirus 71**, hospital", "Bhutan has its own guideline: see the HFMD chapter", "adds", []]],
  flag: ["Page 380 gives herpes zoster the same number (16.1.3.2) as chickenpox."],
  rel: [["chickenpox-child", "Chickenpox"], ["varicella-adult", "Chickenpox, adults"], ["hfmd-child", "Hand, foot and mouth"]] },
{ id: "herpes", pg: "380–383", pdf: 403, t: "Shingles and herpes simplex",
  one: ["**Pain first, then grouped blisters on one side only** = shingles: aciclovir as early as possible. **Forehead or tip of the nose: eye doctor today.**"],
  b: [
    ["tb", "Compare", ["", "Shingles (herpes zoster)", "Herpes simplex"], [
      ["Cause", "Old chickenpox virus wakes up", "Virus 1 and 2; saliva, sexual contact"],
      ["Signs", "Burning along **one nerve segment, never over the middle**; blisters; chest or forehead", "First time: child with **sore mouth, fever, nodes**; finger; genitals with painful ulcers. Again: **same place**, lip, face, genitals, with a cold or stress"],
      ["Test", "By eye", "In doubt: Tzanck smear, giant cells"],
      ["Aciclovir", "**800 mg 5 times a day, 10–14 days**, all patients, start within 5 days", "First: **400 mg 3 times a day, 10 days**. Genital again: 400 mg 3 times a day, 5 days. Lip again: ointment 4–5 times a day"],
      ["Also", "Dry, no ointments; treat the pain that stays", "Cool compress, pain relief; wash hands, do not touch"]]]],
  cmp: [
    ["Shingles: how long", "10–14 days", "**7 days** (up to 10)", "Weak immunity: until 2 days after all is crusted", "diff", ["hsezos"]],
    ["Shingles: start", "Within 5 days", "Within **3 days**; later when new blisters still come, or at high risk; the eye: always", "", "same", ["hsezos"]],
    ["Shingles: who else", "All get tablets", "Several segments, under 50 without a reason: **HIV test**", "", "adds", ["hsezos"]],
    ["Nerve pain afterwards", "“Treat”", "Amitriptyline 10–25 mg at night, gabapentin, lidocaine patch", "Vaccine from 50 years", "adds", ["hsezos"]],
    ["Eczema and many punched-out sores", "Not mentioned", "**Eczema herpeticum: aciclovir today**, look at the eyes", "", "adds", ["cg57"]]],
  rel: [["herpes-zoster-ophthalmicus", "Shingles of the eye"], ["genital-herpes", "Genital herpes"]] },
{ id: "wart", pg: "385–388", pdf: 408, t: "Molluscum and warts",
  one: ["Shiny pearl **with a dimple** = molluscum, goes alone in 6–9 months. Rough = wart. **Genital warts: test for other infections, cervix check.**"],
  b: [
    ["tb", "Compare", ["", "Molluscum", "Warts"], [
      ["Cause", "Pox virus; children by touch, adults also by sex", "HPV 1, 2, 4 common; 3 flat; **6, 11, 16, 18 genital**"],
      ["Signs", "Shiny pink or white, dimple, cheesy inside, many", "Hands, feet; flat on the face; **sole: hurts**; genital like cauliflower"],
      ["Treatment", "Wait; or press out gently", "In children often gone alone; see below"]]],
    ["s", "Warts: ways", ["**Salicylic acid 20% daily, about 12 weeks**; liquid nitrogen (JDWNRH, hurts)", "Flat on the face: tretinoin 0.025% at night 12 weeks with sunscreen; electrocautery", "Genital: podophyllin **once a week by staff**, Vaseline around; imiquimod 2–3 times a week, wash off after 6 hours"]],
    ["red", "Podophyllin", ["**Not in pregnancy**"]]],
  cmp: [
    ["Molluscum, adult, face, many", "Not mentioned", "**HIV test**; with fever: cryptococcus or histoplasma looks the same", "", "adds", []],
    ["Tretinoin", "Sunscreen", "Also **not in pregnancy**", "", "adds", []],
    ["Genital warts in a child", "Not mentioned", "Think of **abuse**, ask gently, senior doctor", "Can also come from birth or hands", "adds", []],
    ["Genital: podophyllin", "Once a week by staff", "Podophyllotoxin at home, imiquimod or freezing are preferred", "", "diff", ["whosti21"]]],
  rel: [["anogenital-warts", "Genital warts"]] },
{ id: "scabies", pg: "388–390", pdf: 411, t: "Scabies",
  one: ["**Itch at night, others at home itch too**, papules between the fingers and on the genitals. **Permethrin twice, 1 week apart, everybody on the same day.**"],
  b: [
    ["s", "Where", ["Finger webs, behind the ears, waist and navel, ankles, feet, genitals, nipples; **burrows**", "Babies and old people: also the face; babies: blisters on hands and feet"]],
    ["do", "Do", ["**Permethrin 5%** on the whole body: webs, genitals, under the nails; leave overnight, wash off.", "**Again after 1 week.** Pregnancy, breastfeeding, babies over 2 months: safe.", "or Sulphur ointment 10% (babies 6%) daily for 3 days, again after 1 week.", "**All in the house at the same time**, also without itch.", "Wash clothes, sheets, towels. Antihistamine 1 to 2 weeks."]],
    ["s", "Tell", ["Itch goes on for about 2 weeks: not a failure"]]],
  cmp: [
    ["Tablet", "Not mentioned", "**Ivermectin 200 micrograms/kg, again after 7–14 days**", "Not in pregnancy or under 15 kg. For villages, prisons, monasteries, crusts", "adds", ["whoscab"]],
    ["Thick crusts, few itch (old, weak immunity)", "Not mentioned", "**Crusted scabies**: thousands of mites, isolate, permethrin and ivermectin many times", "", "adds", ["whoscab"]],
    ["Pus on top", "Not mentioned", "Treat the infection too; watch **urine and pressure** (kidney)", "", "adds", ["whoscab"]]],
  rel: [["scabies-adult", "Scabies"]] },
{ id: "eczema", pg: "390–395", pdf: 413, t: "Eczema (dermatitis)",
  one: ["Itch. **Wet: dry it (soaks, cream). Dry: grease it (ointment).** Moisturiser every day, steroid cream only for the attack, 2 weeks, then look again."],
  b: [
    ["tb", "Kinds", ["Kind", "Signs"], [["Atopic", "Baby: **face**; later **folds of elbow and knee**"], ["Coin-shaped (nummular)", "Round plaques on the limbs, months"], ["Blisters on the hands", "Itchy blisters on palms and soles, some weeks"], ["Irritant contact", "Soap, alkali, cutting oil"], ["Allergic contact", "**Hair dye, nickel, cement**, creams, plants; patch test in JDWNRH"], ["Veins (stasis)", "Lower leg, swelling, varicose veins, brown: ultrasound"], ["Lichen simplex, prurigo", "Thick from scratching: neck, legs, genitals"]]],
    ["tb", "Acute or chronic", ["Acute, wet", "Chronic, dry"], [["Red, swollen, blisters, oozing, often infected", "Dark, thick, cracked"], ["Rest. **Potassium permanganate soaks, light pink**, 3 times a day (or saline), not in the eyes; wet wraps", "**Ointment, moisturiser**, steroid under a cover at night for 1 week"], ["Antibiotic when infected; severe: prednisolone 10 mg 3 times a day, 5–7 days", "Mostly no soaks, antibiotics or tablets"]]],
    ["dose", "Steroid cream, twice a day", [["Hydrocortisone 1%", [["Where", "Face, folds, small babies (face and body)"]]], ["Triamcinolone 0.1%", [["Where", "Body; older children"]]], ["How long", [["Time", "2 weeks, then review; severe: after 1 week"]]]]],
    ["s", "Child", ["Cetirizine by age. Yellow crust: mupirocin with the steroid", "Bath before bed, pat dry, **moisturiser at once, then medicine**; 2–3 times a day; hardly any soap", "Cotton, no wool; no heat, cold, dust, pets. Mostly better with age"]],
    ["s", "Everyone", ["Short nails. **Neomycin can make it worse.** Look again every 2–4 weeks; no long steroid"]]],
  cmp: [
    ["Moisturiser", "2–3 times a day", "**250–500 g a week** for a child, also on good days", "The most important medicine", "adds", ["cg57"]],
    ["Fear of steroid", "Only in the attack", "How much: **fingertip units** (2 hand areas = 1 fingertip = 0.5 g). Too little is the usual fault", "Often back: 2 days a week on the old places", "adds", ["cg57"]],
    ["Antihistamine", "For all", "Little help for eczema itself; a short time for sleep", "", "diff", ["cg57"]],
    ["Prednisolone", "Severe, 5–7 days", "Rarely; it comes back stronger", "Often needed: specialist", "diff", ["cg57"]]],
  rel: [["eczema", "Eczema"], ["contact-dermatitis", "Contact eczema"], ["nummular-dermatitis", "Coin-shaped eczema"], ["hand-foot-dermatitis", "Eczema of hands and feet"]] },
{ id: "seb", pg: "395–398", pdf: 418, t: "Seborrhoeic and napkin dermatitis",
  one: ["Greasy scales on **scalp, eyebrows, beside the nose** = seborrhoeic. Napkin: **red, but the folds are free** = irritation; folds red with small spots = candida."],
  b: [
    ["tb", "Compare", ["", "Baby", "Adult", "Napkin"], [
      ["Signs", "First 3 months: greasy scales on the crown", "40–60 years; dandruff, eyebrows, behind the ears, chest, folds; comes back", "Wet, sore, shining red; thighs, genitals, buttocks; **folds free**"],
      ["Why", "Fat and Malassezia yeast", "The same", "Urine, stool, plastic pants, long wet napkin, yeast"],
      ["Treatment", "Oil massage, mild shampoo daily; miconazole 2%; hydrocortisone 1% at first; **do not scratch scales off**", "Face, folds: miconazole 2% + hydrocortisone 1%. Body: triamcinolone 0.1% or fluticasone 0.05% + miconazole; cetirizine", "**Change often, also at night; air; wash; zinc cream.** Miconazole some days; very red: hydrocortisone 1% some days"]]]],
  cmp: [
    ["Adult: scalp", "Creams", "**Ketoconazole 2% shampoo** twice a week for 4 weeks, then every 1–2 weeks", "", "adds", ["efdmal"]],
    ["Adult: sudden and strong", "Not mentioned", "**HIV test**; Parkinson", "", "adds", []],
    ["Napkin area does not heal", "Not mentioned", "Zinc lack (mouth, hands too), psoriasis, Langerhans cells", "", "adds", []]],
  rel: [["seb-napkin-dermatitis", "Seborrhoeic and napkin dermatitis"], ["nappy-rash", "Nappy rash"]] },
{ id: "pso", pg: "398–402", pdf: 421, t: "Psoriasis and pityriasis rosea",
  one: ["**Sharp red plaque, silver scales**; look at scalp and nails. Over 10% of the skin, joints, face, hands: refer. **Never prednisolone tablets: it can explode.** Rosea: first one patch, then a fir tree; test for syphilis."],
  b: [
    ["tb", "Compare", ["", "Psoriasis", "Pityriasis rosea"], [
      ["Signs", "Plaques with thick silver scales, scalp, **pits in the nails**, joints", "**First patch**, days later oval patches with a collar of scales along the skin lines"],
      ["Who", "Genes; injury, infection, medicines, smoking, alcohol, stress", "Young people; herpes virus 6 and 7, medicines"],
      ["Tests", "Blood tests, hepatitis, HIV, syphilis; X-ray of the hands", "**RPR, TPHA**"],
      ["Course", "For life, comes and goes", "Gone in 6–8 weeks; cetirizine, triamcinolone 0.1%; stays: refer"]]],
    ["s", "Kinds of psoriasis", ["Plaque (common); drops after a **streptococcal sore throat** (guttate), children; folds, without scales", "**Whole skin red, or pustules everywhere: emergency**"]],
    ["s", "Treatment", ["Face, folds: hydrocortisone 1%; body: triamcinolone 0.1%, twice a day", "Coal tar 5% with salicylic acid 6% at night on plaques and scalp, not on face or folds; wash off, moisturise, steroid; stains clothes", "Moisturiser at least twice a day. **Treat pressure, sugar, fat**"]],
    ["ref", "Refer for tablets", ["**Over 10% of the skin**, face or hands, joints, creams fail"]]],
  cmp: [
    ["First cream", "Steroid; coal tar", "**Strong steroid + calcipotriol** (vitamin D) once a day, up to 4 weeks", "Then a break of 4 weeks from the strong steroid", "diff", ["cg153"]],
    ["Tablets", "By the specialist", "**Methotrexate once a WEEK**, ciclosporin, light, biologics", "No pregnancy; TB, hepatitis, liver before", "adds", ["cg153"]],
    ["What makes it worse", "Medicines", "**Beta-blocker, lithium, chloroquine; stopping oral steroid**", "", "adds", ["cg153"]]],
  rel: [["psoriasis", "Psoriasis"], ["psoriatic-arthritis", "Psoriasis of the joints"], ["pityriasis-rosea", "Pityriasis rosea"]] },
{ id: "urti", pg: "402–404, 407–408", pdf: 425, t: "Urticaria and insect bites",
  one: ["A wheal **moves and is gone within 24 hours**. Tongue, voice, breath, faint: **adrenaline IM**. Otherwise cetirizine every day, not only when it itches."],
  b: [
    ["tb", "Compare", ["", "Urticaria", "Insect bite reaction (papular urticaria)"], [
      ["Signs", "Itchy wheals, 30 minutes to 24 hours; swelling of lips, tongue (slower)", "Children, summer; papules **in groups or lines** on limbs, waist; blisters, sores"],
      ["Why", "**Under 6 weeks acute, over 6 weeks chronic**; without a cause, or cold, heat, sun, pressure, water, contact", "Strong reaction to bites"],
      ["Course", "Chronic: months", "Each 5–7 days, in crops; gone by 6–7 years"],
      ["Treatment", "Look for the cause. **Cetirizine 10 mg daily, then twice a day**; very strong: prednisolone 10 mg 3 times a day, 5–7 days; calamine", "Cetirizine by age, calamine, triamcinolone 0.1% on the spots; no pets, less dust, other place"]]],
    ["s", "Tests", ["Acute: none. Chronic: blood count, ESR, CRP", "Ask: infection, teeth, Helicobacter, food, medicines"]]],
  cmp: [
    ["Not enough", "Twice a day, then refer", "**Up to 4 times the dose** (cetirizine 40 mg a day), then omalizumab, ciclosporin", "Look again every 2 to 4 weeks; less in kidney disease", "adds", ["eurourt"]],
    ["Life in danger", "Not mentioned", "**Adrenaline 0.5 mg IM in the thigh**; antihistamine does not save", "", "adds", ["whoetat16"]],
    ["Swelling without wheals", "Not mentioned", "**ACE inhibitor**: stop for ever; hereditary form: no use of adrenaline or steroid", "", "adds", ["eurourt"]],
    ["Wheal stays over 24 hours, hurts, leaves a mark", "Not mentioned", "Vasculitis: biopsy", "", "adds", ["eurourt"]]],
  rel: [["urticaria", "Urticaria"], ["chronic-inducible-urticaria", "Urticaria with a trigger"], ["papular-urticaria", "Insect bite reaction"]] },
{ id: "acne", pg: "404–407", pdf: 427, t: "Acne and rosacea",
  one: ["**Blackheads = acne. None, but red cheeks and small vessels = rosacea.** Treat acne early, before scars. **No steroid cream on the face.**"],
  b: [
    ["tb", "Compare", ["", "Acne", "Rosacea"], [
      ["Who", "From 12–14 years; hormones, fat, bacteria; creams, food, medicines, job", "Adults, fair skin; sun, alcohol, hot and spicy food, Demodex mite"],
      ["Signs", "**Blackheads and whiteheads**, papules, pustules; severe: nodules, cysts, scars; face, back, chest", "Middle of the face: flushes, then stays red, small vessels, papules; **eyes**; thick nose late"],
      ["Mild", "**Benzoyl peroxide 2.5 or 5%** and/or clindamycin gel (to buy)", "Metronidazole 1% cream twice a day, 6 months; sunscreen, mild cleanser"],
      ["More", "Refer. Doxycycline 100 mg a day, 4–6 months, with the gel", "Doxycycline 100 mg a day, 4–6 months; refer"]]],
    ["s", "Skin care, acne", ["Wash twice a day, mild or salicylic acid 2%; gel or lotion, no fat; sunscreen; for years"]]],
  cmp: [
    ["Clindamycin gel alone", "Possible", "**Never alone**: always with benzoyl peroxide", "Otherwise resistance", "diff", ["ng198"]],
    ["Doxycycline: how long", "4–6 months", "Look again after **12 weeks**, over 6 months only as an exception", "", "diff", ["ng198"]],
    ["Doxycycline: who not", "Not mentioned", "**Pregnancy, breastfeeding, under 12**; sun, gullet (drink, sit up)", "", "adds", ["ng198"]],
    ["Scars, cysts, sadness", "Refer", "**Isotretinoin** by the specialist: pregnancy test and safe contraception, mood", "Ask about the mind", "adds", ["ng198"]],
    ["Acne, no periods, hair", "Hormones named", "Polycystic ovaries", "", "adds", []]],
  rel: [["acne-rosacea", "Acne and rosacea"], ["perioral-dermatitis", "Rash around the mouth"]] },
{ id: "drug", pg: "408–411", pdf: 431, t: "Drug rash, Stevens-Johnson syndrome, TEN",
  one: ["**Skin hurts, blisters, sore eyes and mouth, new medicine within 8 weeks: STOP it, hospital now.** Never give it again, for life."],
  b: [
    ["red", "Rash becomes dangerous with", ["**Fever, nodes, swollen face, target spots, blisters**"]],
    ["tb", "Compare", ["", "Fixed drug eruption", "SJS / TEN"], [
      ["Signs", "**Same place each time**, dusky plaque, blister, brown mark; also mouth, genitals", "Fever, stinging eyes, pain on swallowing 1–3 days **before**; trunk, then face; dusky targets, sheets come off; mouth, eyes, genitals; **pain, not itch**"],
      ["Time", "First 1–2 weeks, later within 24 hours", "Within 8 weeks"],
      ["Medicines", "Sulfonamide, NSAID, paracetamol, barbiturate, carbamazepine, tetracycline", "**SATAN**: Sulfa and sulfasalazine, Allopurinol, Tetracycline and thioacetazone, Anti-seizure medicines, NSAID and nevirapine"],
      ["Do", "Stop; cetirizine, triamcinolone 0.1%; severe: short steroid", "**Stop all, refer at once**"]]],
    ["tb", "How much skin comes off", ["Under 10%", "10–30%", "Over 30%"], [["SJS", "Overlap", "**TEN**"]]],
    ["do", "Until the transfer", ["Eyes: saline, eye doctor.", "Mouthwash; mupirocin around the mouth; genitals clean, ointment.", "**Touch gently**, Vaseline gauze.", "Strong pain relief."]]],
  cmp: [
    ["Place and fluid", "Refer", "**Burns or intensive care**, warm room, fluid by urine 0.5–1 mL/kg an hour, tube feeding", "Less fluid than in burns", "adds", ["badsjs"]],
    ["Danger of death", "Not mentioned", "**SCORTEN** on day 1 and 3", "", "adds", ["badsjs"]],
    ["Antibiotic for prevention", "Ointment only", "No, only with infection", "", "same", ["badsjs"]],
    ["Fever, face swollen, eosinophils, liver after 2–8 weeks", "Danger signs listed", "**DRESS**: stop, liver, kidney; steroid by the specialist", "", "adds", ["badsjs"]],
    ["Before carbamazepine in Asians", "Not mentioned", "Test **HLA-B*15:02** when possible; allopurinol: HLA-B*58:01, start low", "", "adds", ["badsjs"]]],
  rel: [["drug-eruptions", "Drug rash"], ["pr-papular-fde", "Fixed drug eruption"], ["adverse-drug-reactions", "Side effects of medicines"]] },
{ id: "viti", pg: "412–413", pdf: 435, t: "Vitiligo",
  one: ["**Milk-white, sharp, no scales, feels normally.** Pale and numb = leprosy. Treat early; give time and support."],
  b: [
    ["s", "Signs", ["White patches, hair in them can be white; body attacks its own pigment cells", "Comes where skin is hurt or clothes press (belt)"]],
    ["s", "Treatment", ["Face: hydrocortisone 1% twice a day, **better tacrolimus** for long use", "Elsewhere triamcinolone 0.1%. Large: refer", "Better in children and with small patches; long. **Mental support**"]]],
  cmp: [
    ["Look for more", "Not mentioned", "**Thyroid (TSH)**, sugar, B12", "", "adds", ["badviti"]],
    ["Light", "Refer", "Narrow-band UVB; sunscreen on white skin", "", "adds", ["badviti"]]],
  rel: [["vitiligo", "Vitiligo"]] }
];
const { P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/stg.pdf", 23);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "stg16", title: "Skin: STG 2024, chapter 16", pdf: "pdf/bt/stg.pdf", topics,
subtitle: "Fungus, bacteria, leprosy, viruses, scabies, eczema, psoriasis, urticaria, acne, drug rash and vitiligo, compared with international guidance",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026", related: ["eczema", "psoriasis", "scabies-adult", "drug-eruptions", "leprosy"],
sections: [
{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Skin hurts, blisters, mouth, eyes</h4><p>SJS/TEN: stop the medicine, hospital.</p></div>
<div><h4>Leg hurts far more than it looks</h4><p>Necrotising fasciitis: surgeon now.</p></div>
<div><h4>Wheals with bad breathing</h4><p>Adrenaline IM.</p></div>
<div><h4>Patch without feeling</h4><p>Leprosy: refer, smear.</p></div>
<div><h4>Blisters on the forehead, one side</h4><p>Shingles: aciclovir and eye doctor.</p></div>
<div><h4>Everybody at home itches at night</h4><p>Scabies: treat all on one day.</p></div>
<div><h4>Ring with a scaly edge</h4><p>Tinea: KOH, no steroid cream.</p></div>
<div><h4>Yellow crusts, child</h4><p>Impetigo: ointment.</p></div>
</div>
${chart("Rash: danger first", [d("Fever and very ill, skin hurts, blisters, mouth or eyes sore, purple spots, face swollen, bad breathing?"), a, b([
 ["One of these", d("Which?"), b([["Wheals, breath, faint", e("Anaphylaxis: adrenaline")], ["Purple, does not fade", e("Meningococcus: ceftriaxone now")], ["Blisters, sore mouth, new medicine", e("SJS/TEN: stop, refer")], ["Swollen face, nodes, eosinophils", e("DRESS: stop, liver test")], ["Red leg, terrible pain", e("Necrotising fasciitis")]])],
 ["None", d("What do you see?"), b([["Ring, scales", s("KOH: tinea")], ["Scales, silver", s("Psoriasis")], ["Blisters in one line or segment", s("Shingles")], ["Blisters of all ages, fever", s("Chickenpox")], ["Yellow crusts", s("Impetigo")], ["Wheals that move", s("Urticaria")], ["Itch at night, webs", s("Scabies")], ["Pale patch", s("Test the feeling: leprosy? Scales: versicolor. Milk-white: vitiligo")], ["Red, itchy, folds", s("Eczema")]])]])])}` },
top("exam", "", calc("rashsort", "Calculator: sort a rash")),
top("tinea", chart("Ringworm", [s("Scrape the edge, KOH"), a, d("Where and how much?"), a, b([["One patch on the body, no treatment before", s("Miconazole twice a day, 1 week longer than you see it")], ["Large, steroid used, cream failed", e("Stop the steroid. Tablets 4 weeks")], ["Scalp", e("Tablets 6–8 weeks, shampoo, look at the family")], ["Nails", s("Proof first. Tablets 3 or 6 months")]]), a, d("Tablets: pregnant? Liver?"), b([["Pregnant", s("Only cream")], ["Healthy", s("Liver test, start")]])]), calc("tinearx", "Calculator: treatment of tinea")),
top("yeast", "", drugs(["fluconazole", "fluconazole"], ["clotrimazole", "clotrimazole"], ["nystatin", "nystatin"])),
top("bact", "", drugs(["mupirocin", "mupirocin"], ["cloxacillin", "cloxacillin"], ["cefalexin", "cephalexin"], ["erythromycin", "erythromycin"], ["doxycycline", "doxycycline"], ["cotrimoxazole", "co-trimoxazole"])),
top("cell", "", drugs(["cloxacillin", "cloxacillin"], ["cefalexin", "cephalexin"], ["ceftriaxone", "ceftriaxone"], ["amoxicillin", "amoxicillin"])),
top("leprosy", "", drugs(["rifampicin", "rifampicin"], ["clofazimine", "clofazimine"], ["prednisolone", "prednisolone"]) + calc("leprosyclass", "Calculator: kind of leprosy")),
top("skintb", "", calc("skintb", "Tool: TB of the skin")),
top("virus", "", drugs(["aciclovir", "aciclovir"], ["paracetamol", "paracetamol"], ["cetirizine", "cetirizine"]) + calc("vzvadult", "Calculator: chickenpox in adults")),
top("herpes", "", drugs(["aciclovir", "aciclovir"], ["amitriptyline", "amitriptyline"], ["gabapentin", "gabapentin"])),
top("wart", "", calc("wartscalc", "Tool: genital warts")),
top("scabies", "", drugs(["permethrin", "permethrin"], ["ivermectin", "ivermectin"], ["cetirizine", "cetirizine"]) + calc("scabiesplan", "Calculator: plan for scabies")),
top("eczema", chart("Eczema", [d("Many punched-out sores, fever?"), a, b([["Yes", e("Eczema herpeticum: aciclovir, hospital")], ["No", d("Wet or dry?"), b([["Wet", s("Light pink soaks 3 times a day, cream")], ["Dry", s("Ointment, moisturiser")]]), a, s("Steroid twice a day: face hydrocortisone 1%, body triamcinolone 0.1%"), a, d("Yellow crusts?"), b([["Yes", s("Antibiotic")], ["No", s("Go on")]]), a, d("After 2 weeks"), b([["Good", ok("Stop steroid, moisturise every day")], ["Not good", s("Scabies? Tinea? Contact? Cream not used? Refer")]])]])]), drugs(["cetirizine", "cetirizine"], ["mupirocin", "mupirocin"], ["prednisolone", "prednisolone"]) + calc("eczstep", "Calculator: eczema, step by step")),
top("seb", "", calc("nappyplan", "Calculator: nappy rash")),
top("pso", "", drugs(["methotrexate", "methotrexate"])),
top("urti", "", drugs(["cetirizine", "cetirizine"], ["prednisolone", "prednisolone"], ["adrenaline_im", "adrenaline"])),
top("acne", "", drugs(["doxycycline", "doxycycline"], ["metronidazole", "metronidazole"]) + calc("acneplan", "Calculator: acne")),
top("drug", chart("Rash after a medicine", [s("List every medicine of the last 8 weeks with the date"), a, d("Fever, swollen face, nodes, blisters, targets, mouth, eyes?"), a, b([
 ["None", s("Simple rash or wheals: stop the suspect, cetirizine; write it in the record")],
 ["Any", e("Stop all that is not vital"), a, d("Skin comes off?"), b([["Yes, or sore mouth and eyes", e("SJS/TEN: gentle, eyes, fluid, pain relief, SCORTEN, burns unit")], ["No, liver or eosinophils high", e("DRESS: hospital")], ["Small pustules, fever, first days", s("AGEP: stop, heals in 2 weeks")]])]]), a, e("Card for life: never again this medicine, nor its relatives")]), calc("scorten", "Calculator: SCORTEN") + calc("drugrashcalc", "Tool: drug rash")),
top("viti"),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>Several sources were read as summaries or not at all for this page; the list of references says which.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Papule or plaque, vesicle or bulla?", "Papule and vesicle: small. Plaque and bulla: large (the usual limit is 1 cm).")}
${qa("Student", "Pale patch: which three, and how to tell them apart?", "Leprosy: no feeling. Versicolor: scales on rubbing. Vitiligo: milk-white, normal feeling.")}
${qa("Student", "Napkin rash: irritation or candida?", "Folds free: irritation. Folds red with satellite spots: candida.")}
${qa("Student", "SJS or TEN?", "Under 10% of the skin SJS, over 30% TEN, between: overlap.")}
${qa("Student", "Why does a wheal not count as urticaria after 2 days in the same place?", "A wheal goes within 24 hours. Longer: think of vasculitis.")}
${qa("Intern", "Ring on the thigh got better with a shop cream, then spread without an edge?", "Steroid in the cream: masked tinea. Stop it, KOH, tablets.")}
${qa("Intern", "Scabies, treated 5 days ago, still itches?", "Normal for about 2 weeks. Ask: whole body, second time, whole family?")}
${qa("Intern", "Both lower legs red for months, no fever. Antibiotic?", "Mostly veins, not cellulitis. Leg up, compression when the arteries are good.")}
${qa("Intern", "Boil: antibiotic or knife?", "Soft: open it. Antibiotic for face, hands, fever, cellulitis, weak immunity.")}
${qa("Intern", "Chickenpox with fever: ibuprofen?", "No, paracetamol. Ibuprofen is linked with severe skin infection, aspirin with Reye syndrome.")}
${qa("Doctor", "Psoriasis gets worse; prednisolone tablets?", "No. After stopping it can turn into pustules over the whole body.")}
${qa("Doctor", "On leprosy medicine, patches swell, hand drops since 3 days. Stop?", "Do not stop. Reaction: prednisolone now, refer.")}
${qa("Doctor", "Pityriasis rosea with spots on the palms?", "Test for syphilis.")}
${qa("Case", "Man of 34, carbamazepine for 3 weeks, fever, sore eyes and mouth, dusky painful spots.", O(["SJS. Stop carbamazepine now.", "How much skin comes off? SCORTEN.", "Eyes with saline, eye doctor today.", "Warm, gentle, Vaseline gauze, morphine, fluid by urine.", "Refer to burns or intensive care.", "Never again carbamazepine, phenytoin, phenobarbital."]))}
${qa("Case", "Family of 6, itching at night for 4 weeks; the baby of 5 months has pustules on the soles.", O(["Scabies; the baby’s is infected.", "All 6 on the same evening: permethrin 5%, neck down; baby and old people also head, not eyes or mouth.", "Again after 1 week.", "Baby: antibiotic by weight.", "Hot wash, or closed in a bag for 3 days or more.", "Urine for blood when pus was long."]))}
${qa("Case", "Woman of 58, diabetes, red foot since yesterday, 39 °C, pulse 126, crying with pain, a purple blister.", O(["Necrotising fasciitis until excluded.", "Do not wait for a picture; call the surgeon.", "Blood culture, then meropenem (or piperacillin-tazobactam) and clindamycin.", "Fluid, sugar, lactate.", "Cut away dead tissue, look again after 24 hours."]))}
${qa("Case", "Farmer of 41, red-pale patch on the arm for 2 years, does not itch, burned it without noticing.", O(["Leprosy.", "Test touch and pin, count the patches.", "Feel the ulnar and peroneal nerve, test the hand.", "Smear, G6PD, blood count; refer.", "Medicines 6 or 12 months.", "Examine the household; one dose of rifampicin."]))}
${qa("Case", "Woman of 71, burning over the left eye for 2 days, now blisters there and on the nose tip.", O(["Shingles of the first trigeminal branch, eye in danger.", "Aciclovir 800 mg 5 times a day now, by kidney function.", "Eye doctor today.", "Pain relief; amitriptyline 10 mg at night with care.", "Keep away from pregnant women and newborns until crusted."]))}` },
refs("stg16", ["badnail", "tchtinea", "hsetinea", "efdmal", "ng153", "whoskinkid", "ng141", "aware22", "wholep18", "whotb", "ukgreen", "hsezos", "cg57", "whosti21", "whoscab", "cg153", "eurourt", "whoetat16", "ng198", "badsjs", "badviti"])
]});
})();
