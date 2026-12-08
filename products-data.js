/* ==========================================================
   Al-Shifa Veterinary Clinic & Store — product catalogue
   Every entry = ONE uploaded product image.
   Names/details are copied from what is printed on the packaging.
   Nothing here is invented: no dosage, claims or extra products.
   ========================================================== */

window.AS_CATEGORIES = [
  { id: "injections", label: "Injections",              short: "Injections",       cover: "product-19.jpg", blurb: "Veterinary injectable products" },
  { id: "oral",       label: "Oral Medicines & Drenches", short: "Oral Medicines", cover: "product-01.jpg", blurb: "Drenches, oral liquids and suspensions" },
  { id: "feed",       label: "Feed Supplements & Powders", short: "Feed & Supplements", cover: "product-13.jpg", blurb: "Livestock feed supplements and powders" },
  { id: "topical",    label: "Topical, Sprays & Antiseptics", short: "Topical & Sprays", cover: "product-46.jpg", blurb: "Aerosol sprays, antiseptic and topical products" },
  { id: "supplies",   label: "Syringes & Surgical Supplies", short: "Syringes & Supplies", cover: "product-28.jpg", blurb: "Syringes, gloves, cotton, gauze and more" },
  { id: "other",      label: "Other Veterinary Products", short: "Other", cover: "product-29.jpg", blurb: "Additional veterinary products" }
];

/* cats[0] is the primary category (where the item is listed under “All”);
   any other entries make it also appear when that filter is chosen.
   items[] = every product visible on the packaging in that photo. */
window.AS_PRODUCTS = [
  { n: 1,  title: "Punch Drench", cats: ["oral"],
    items: [{ name: "Punch Drench", info: "100 ml · Selmore Pharmaceutical Limited" }] },

  { n: 2,  title: "U.T.S", cats: ["oral"],
    items: [{ name: "U.T.S — Uterine Tonic & Stabilizer", info: "Printed on pack: 100% Natural Product" }] },

  { n: 3,  title: "Colic DS & Multimino-V", cats: ["oral", "injections"],
    items: [
      { name: "Colic DS", info: "120 ml · A.D.F. Herbal · Double Formulation" },
      { name: "Multimino-V Injection", info: "Combination of Amino Acids & Multivitamins · Selmore Pharmaceutical Limited" }
    ] },

  { n: 4,  title: "Fibro Fit.DS", cats: ["oral"],
    items: [{ name: "Fibro Fit.DS", info: "450 ML · Oral Liquid" }] },

  { n: 5,  title: "Zakaria Hazim Mixture", cats: ["oral"],
    items: [{ name: "Zakaria Hazim Mixture", info: "500 ML · Veterinary use only" }] },

  { n: 6,  title: "Zakaria Hazim Mixture (Green Bottle)", cats: ["oral"],
    items: [{ name: "Zakaria Hazim Mixture", info: "Green bottle with blue cap" }] },

  { n: 7,  title: "No-Scour", cats: ["oral"],
    items: [{ name: "No-Scour Oral Suspension", info: "100 ml · Nawan Laboratories (Pvt) Ltd." }] },

  { n: 8,  title: "Scour-X", cats: ["oral"],
    items: [{ name: "Scour-X Oral Suspension", info: "100 ml · Selmore Pharmaceuticals Limited" }] },

  { n: 9,  title: "Milfone C", cats: ["injections"],
    items: [{ name: "Milfone C", info: "450 ml · Injection of Calcium, Magnesium & Phosphorous with Dextrose · I.V / S.C" }] },

  { n: 10, title: "نواستار انجکشن", cats: ["injections"], rtl: true,
    items: [{ name: "نواستار (انجکشن) — نواسن سلفون پلس", info: "250 ml · Star Livestock & Veterinary Lab (Urdu-labelled pack)" }] },

  { n: 11, title: "Nilzan Plus Drench", cats: ["oral"],
    items: [{ name: "Nilzan Plus Drench", info: "1 kg · Levamisole HCl / Oxyclozanide / Cobalt Sulphate · LCI · A.D.F. Herbal" }] },

  { n: 12, title: "Oxytocin Synth. (U.S.P.) — 250 ml Vial", cats: ["injections"],
    items: [{ name: "Oxytocin Synth. (U.S.P.) Injection", info: "250 ml Vial · 10 I.U./ml" }] },

  { n: 13, title: "White Gold", cats: ["feed"],
    items: [{ name: "White Gold — Livestock Feed Supplement", info: "1 kg · Leads Pharma (Pvt) Ltd." }] },

  { n: 14, title: "D.C.P Classic", cats: ["feed"],
    items: [{ name: "D.C.P Classic — Dicalcium Phosphate", info: "1 kg · Vitamin AD3 + Calcium · A.D.F Herbal" }] },

  { n: 15, title: "Oxytocin Injection — Venus", cats: ["injections"],
    items: [{ name: "Oxytocin Injection", info: "50 ml Vial approx. · Venus Pharma" }] },

  { n: 16, title: "Santigo", cats: ["oral"],
    items: [{ name: "Santigo Oral Solution", info: "100 ml · Habib & Haseeb Pharmaceutical (Pvt) Ltd." }] },

  { n: 17, title: "HYDRI Spray", cats: ["topical"],
    items: [{ name: "HYDRI — سپرے", info: "120 ML" }] },

  { n: 18, title: "Vital-3", cats: ["injections"],
    items: [{ name: "Vital-3 Injection", info: "50 ml · Vitamin A, D3 & E · Selmore Pharmaceuticals Limited" }] },

  { n: 19, title: "Pronil", cats: ["injections"],
    items: [{ name: "Pronil Injection", info: "100 ml · Ivermectin 1% w/v · Selmore Pharmaceuticals Limited" }] },

  { n: 20, title: "Imipro", cats: ["injections"],
    items: [{ name: "Imipro Injection", info: "50 ml · Imidocarb Dipropionate 12% · Selmore Pharmaceuticals (Pvt) Ltd." }] },

  { n: 21, title: "تھتر", cats: ["other"], rtl: true,
    items: [{ name: "تھتر", info: "100 ml · Urdu-labelled pack · For veterinary use only" }] },

  { n: 22, title: "آلوی میٹ پاؤڈر", cats: ["feed"], rtl: true,
    items: [{ name: "آلوی میٹ — پاؤڈر", info: "100 gram sachet · Urdu-labelled pack" }] },

  { n: 23, title: "Oxytocin Synth. (U.S.P.) — LCI", cats: ["injections"],
    items: [{ name: "Oxytocin Synth. (U.S.P.) Injection", info: "10 I.U./ml · LCI · Lucky Core Industries Limited" }] },

  { n: 24, title: "Cyanocob 1000", cats: ["injections"],
    items: [{ name: "Cyanocob 1000 Injection", info: "100 ml · Cyanocobalamin (Vitamin B12) · Prix" }] },

  { n: 25, title: "Rawal Tamp", cats: ["oral"],
    items: [{ name: "Rawal Tamp", info: "120 ml · AASS Pharma Labs" }] },

  { n: 26, title: "Tonovit", cats: ["injections"],
    items: [{ name: "Tonovit Injection", info: "50 ml · Toldimfos Sodium (MS) 20% · Vit B12 (USP) 0.005% · Selmore" }] },

  { n: 27, title: "Oxytetracycline Injection & “S” Injection Pack", cats: ["injections"],
    items: [
      { name: "“S” Urdu-labelled injection pack (blue)", info: "Left group · Urdu-labelled pack" },
      { name: "Oxytetracycline Injection (Intramuscular)", info: "50 ml · 50 mg/ml (right group)" }
    ] },

  { n: 28, title: "Zindagi & Venus Disposable Syringes", cats: ["supplies"], fit: "contain",
    items: [
      { name: "ZINDAGI Disposable Syringes — Blister Pack", info: "20ml/cc · Luer Lock · Needle 21G x 1 1/2\" · 50 pcs" },
      { name: "Venus Disposable Syringe 10cc with Luer Lock", info: "10 ml · 21G x 1½\" (0.8mm x 38mm) · Blister Pack · 100 pcs" }
    ] },

  { n: 29, title: "Mag Sulph & Kaolin", cats: ["other"], fit: "contain",
    items: [
      { name: "MAG SULPH (مگ سلف)", info: "Pink boxes" },
      { name: "KAOLIN", info: "Blue boxes" }
    ] },

  { n: 30, title: "Solomin, Etopen (ایٹوپن) & Hepasel", cats: ["injections"],
    items: [
      { name: "Solomin Injection", info: "50 ml · Prednisolone 1% · Chlorpheniramine Maleate 0.4% · Selmore" },
      { name: "ایٹوپن (Etopen)", info: "50 ml · Symans · Urdu-labelled pack" },
      { name: "Hepasel Injection", info: "100 ml & 50 ml · Phenoxy-2 Methyl-2 Propionic Acid 10% · Selmore" }
    ] },

  { n: 31, title: "Hepasel & ہیپاگارڈ", cats: ["injections"],
    items: [
      { name: "Hepasel Injection", info: "100 ml & 50 ml · Phenoxy-2 Methyl-2 Propionic Acid 10% · Selmore" },
      { name: "ہیپاگارڈ انجکشن", info: "50 ml · Urdu-labelled pack" }
    ] },

  { n: 32, title: "Genta-Combisone & Duretic", cats: ["injections"],
    items: [
      { name: "Genta-Combisone Injection", info: "10 ml · Leads Laboratories (Pvt) Ltd." },
      { name: "Duretic Injection", info: "10 ml · Furosemide · mylab" }
    ] },

  { n: 33, title: "Xyloaid, Gloves, Surgical Supplies & Bandages", cats: ["supplies", "injections"],
    items: [
      { name: "Xyloaid (Lidocaine HCl) Injection 2%", info: "10ml x 50 Ampoules · Local Anaesthetic solution for injection" },
      { name: "CARE + Examination Gloves", info: "Powdered · 100 Gloves (By Weight) · Sterile · Finger Textured · Single Use Only" },
      { name: "MASTER Surgical Suppliers", info: "Boxed surgical supplies" },
      { name: "Sterile bandages / gauze rolls", info: "Sterile packs" }
    ] },

  { n: 34, title: "Duasol-LA, Oxyfen-LA & ایلموکس ایل اے", cats: ["injections"],
    items: [
      { name: "Duasol-LA Injection", info: "50 ml · Dihydrostreptomycin 30% · Florfenicol Meglumine 2% · Selmore" },
      { name: "OXYFEN-LA Injection", info: "50 ml · Oxytetracycline 20% · Ketoprofen 3% · Selmore" },
      { name: "ایلموکس ایل اے", info: "50 ml · Urdu-labelled pack" }
    ] },

  { n: 35, title: "Loxin & Ketoject", cats: ["injections"],
    items: [
      { name: "Loxin Injection", info: "10 ml, 50 ml & 100 ml · Flunixin 5% · Selmore" },
      { name: "Ketoject Injection", info: "10 ml, 20 ml & 50 ml · Ketoprofen 10% · Selmore" }
    ] },

  { n: 36, title: "Penbiotic, Gloves, Cotton & Gauze Sponge", cats: ["supplies", "injections"],
    items: [
      { name: "PENBIOTIC — Strepto Penicillin Injection", info: "5gm · 25 Vials · Nawan Laboratories (Pvt.) Ltd." },
      { name: "LIFE CARE + Latex Examination Gloves", info: "Powdered · 100 Gloves (By Weight) · Non Sterile · Finger Textured · Single Use Only" },
      { name: "Kare Max Cotton — Absorbent", info: "Cotton roll" },
      { name: "Gauze Sponge (گاز اسپنج)", info: "Non Sterile · 10cm x 10cm · 8 Ply / U.S.P. Type IV" }
    ] },

  { n: 37, title: "Ivovectin, Moron & آئیورجن", cats: ["injections"],
    items: [
      { name: "Ivovectin Injection", info: "10 ml & 50 ml · Ivermectin 1% · VET Veterinary Pharmaceutical" },
      { name: "MORON Injection", info: "50 ml · Ivermectin 1% w/v · Symans" },
      { name: "آئیورجن (Ivermectin 5%)", info: "50 ml · Symans · Urdu-labelled pack" }
    ] },

  { n: 38, title: "B-12 & B-Complex", cats: ["injections"],
    items: [
      { name: "B-12 Injection", info: "50 ml Vial approx. · Venus Veterinary" },
      { name: "B-COMPLEX Injection", info: "50 ml Vial approx. · Venus Veterinary" }
    ] },

  { n: 39, title: "Vetafenac Plus, Dexamethasone & Rexavil", cats: ["injections"],
    items: [
      { name: "VETAFENAC PLUS Injection", info: "50 ml Vial · Meloxicam 5 mg/ml · IV/IM" },
      { name: "Dexamethasone Injection", info: "1 vial of 50 ml approx. · Venus Pharma, Karachi" },
      { name: "REXAVIL Injection", info: "50 ml Vial · Pheniramine Maleate · IM/IV · S. G. & Co. Pharma (Pvt) Ltd." }
    ] },

  { n: 40, title: "Cefur-RTU, Excefur, Jexinel, Tribrissan, V-Mox LA & Actibol", cats: ["injections", "oral"],
    items: [
      { name: "CEFUR-RTU (Ceftiofur)", info: "100 g & 100 ml · Vetcare" },
      { name: "Excefur (Ceftiofur)", info: "5 gm" },
      { name: "Jexinel (Ivermectin)", info: "10 ml · Selmore (English & Urdu packs)" },
      { name: "Tribrissan (Tribrissen) — Albendazole Suspension", info: "50 ml · Selmore" },
      { name: "LifeCare Veterinary", info: "Size: 10x2.5ml" },
      { name: "V-Mox LA 15% (Amoxicillin)", info: "50 ml · Long-Acting Therapy · Vetcare" },
      { name: "Actibol Injection", info: "50 ml & 10 x 10 ml · Broad Spectrum Anthelmintic · Selmore" }
    ] },

  { n: 41, title: "Progesteron, Conceptal, Pregtone & Jexinel", cats: ["injections"],
    items: [
      { name: "Pro-gesteron Injection", info: "10 ml" },
      { name: "CONCEPTAL", info: "2.5ml x 5 · Buserelin Acetate 0.0042 mg/ml · Star Laboratories" },
      { name: "PREGTONE Injection", info: "10 x 10ml · Progesterone 2.5% · Selmore" },
      { name: "Jexinel (Ivermectin)", info: "10 ml · Selmore" },
      { name: "LifeCare Veterinary", info: "Size: 10x2.5ml" }
    ] },

  { n: 42, title: "Meg Kill, Pyodine & Glycerin Pure", cats: ["topical"],
    items: [
      { name: "MEG KILL", info: "30 ml · AASS Pharma Lab,s" },
      { name: "PYODINE Solution (P.O.V.)", info: "30 ml · Povidone Iodine Solution 10% w/v · Vet Care" },
      { name: "GLYCERIN PURE (گلیسرین خالص)", info: "Antiseptic & Emollient Lubricant · Packed by DOSA U.A.H. Product Karachi" }
    ] },

  { n: 43, title: "Good Good, Tenro 20%, Tetravet-PS, Prednicort-D & more", cats: ["feed", "injections"],
    items: [
      { name: "GOOD GOOD — Animal Growth Wash", info: "1 kg" },
      { name: "TETRAVET-PS Injection", info: "Tetracycline HCl" },
      { name: "TENRO 20% Injection", info: "10 ml · Oxy Tetracycline 20%" },
      { name: "TONOVIT Injection", info: "10 x 10ml · Selmore" },
      { name: "PREDNICORT-D Injectable Suspension", info: "10 x 10ml Vial · Prednisolone + Dexamethasone" },
      { name: "PROLEX (Ivermectin 1%)", info: "Urdu & English pack" },
      { name: "PRODILAC Powder", info: "10 gm x 20 Sachet · For use in animal feed" },
      { name: "Solomin Injection", info: "10 x 10ml · Prednisolone Phosphate (B.P.) · Selmore" }
    ] },

  { n: 44, title: "Colic DS", cats: ["oral"],
    items: [{ name: "Colic DS", info: "120 ml · A.D.F. Herbal · Double Formulation" }] },

  { n: 45, title: "Aflorin Liv", cats: ["oral"],
    items: [{ name: "Aflorin® Liv — Hepato-Renal function", info: "1 litre bottle · For veterinary use only" }] },

  { n: 46, title: "Teragen Aerosol Spray", cats: ["topical"],
    items: [{ name: "TERAGEN Aerosol Spray", info: "Oxytetracycline – Gentian violet · Star Laboratories (Pvt) Ltd." }] },

  { n: 47, title: "Placento Remover", cats: ["oral"],
    items: [
      { name: "Placento Remover", info: "120 ml · A.D.F. Herbal · For veterinary use only" },
      { name: "پلاسینٹو ریموور", info: "120 ml · Urdu-labelled pack" }
    ] }
].map(function (p) {
  p.id = "p" + String(p.n).padStart(2, "0");
  p.img = "assets/images/products/product-" + String(p.n).padStart(2, "0") + ".jpg";
  return p;
});
