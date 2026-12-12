export interface EmailData {
  id: number; company: string; contact: string; subject: string; time: string;
  raw: string; intent: string; urgency: string; signal: number; approval: boolean;
  intentProbs: [string, number][];
  objection: { type: string; conf: number; note: string };
  sigText: string;
  history: { deals: number; won: number; spent: string; last: string; note: string };
  base: number | null; unit: string; qty: number | null; qtyLabel: string;
  requestedDisc: number | null; appliedDisc: number; policy: string;
  steps: [string, string][]; draft: string;
  route: { hold: boolean; title: string; text: string };
  quoteItems?: { product: string; sku: string; qty: number; unit: string; unitPrice: number; lineTotal: number }[];
}

export interface DashboardData {
  processedToday: number; autoHandled: number; approvalSent: number;
  avgProcessingTime: number; manualBaseline: number; hoursSaved: number;
  pipeline: { won: number; lost: number; pending: number };
  pipelineTRY: { won: number; lost: number; pending: number };
  intentsToday: { label: string; count: number }[];
  timeline: { time: string; color: string; text: string; meta: string }[];
}

export function fmtTRY(n: number): string {
  return "TL " + Math.round(n).toLocaleString("tr-TR");
}

export function totalWithDisc(e: EmailData) {
  const total = (e.base || 0) * (e.qty || 1);
  const d = total * (e.appliedDisc || 0) / 100;
  return { list: total, disc: d, final: total - d };
}

export const intentLabels: Record<string, string> = {
  quote: "Quotation request", nego: "Negotiation", renew: "Renewal",
  complaint: "Complaint", po: "Purchase order", followup: "Follow-up"
};
export const pillClass: Record<string, string> = {
  quote: "p-quote", nego: "p-nego", renew: "p-renew",
  complaint: "p-complaint", po: "p-po", followup: "p-follow"
};
export const urgencyLabel: Record<string, string> = {
  high: "High", medium: "Medium", low: "Low"
};

export const emails: EmailData[] = [
  {
    "id": 1,
    "company": "Anadolu Celik Yapi A.S.",
    "contact": "Selin Aksoy - Satinalma Muduru",
    "subject": "S355 HEA 200 profil, 48 ton",
    "time": "09:12",
    "raw": "48 ton HEA 200 profil icin teklif. Teslimat 20 Ocak.",
    "intent": "quote",
    "urgency": "high",
    "signal": 8,
    "approval": true,
    "intentProbs": [
      [
        "Quotation request",
        78
      ],
      [
        "Negotiation",
        12
      ],
      [
        "Purchase order",
        6
      ],
      [
        "Follow-up",
        4
      ]
    ],
    "objection": {
      "type": "Timing",
      "conf": 62,
      "note": "Teslimat: 20 Ocak"
    },
    "sigText": "48 ton profil, rakip teklif var.",
    "history": {
      "deals": 14,
      "won": 12,
      "spent": "6.240.000 TL",
      "last": "Ekim 2026",
      "note": "Sorunsuz"
    },
    "base": 38500,
    "unit": "TL/ton",
    "qty": 48,
    "qtyLabel": "48 ton",
    "requestedDisc": null,
    "appliedDisc": 6,
    "policy": "Hacim Iskontosu %6",
    "steps": [
      [
        "Classified",
        "0.8s"
      ],
      [
        "History retrieved",
        "1.1s"
      ],
      [
        "Pricing applied",
        "0.4s"
      ],
      [
        "Draft created",
        "2.1s"
      ]
    ],
    "draft": "Sayin Selin Hanim,\nHEA 200 profil teklifimiz asagidaki gibidir:\n\n1) HEA 200 (S355) — 30 ton x 38.200 TL/ton = 1.146.000 TL\n2) HEA 160 (S355) — 18 ton x 37.800 TL/ton = 680.400 TL\nToplam: 1.826.400 TL (%6 hacim iskontosu uygulanmistir)\n\n20 Ocak teslimata uygunuz. Detayli teklif ektedir.\n\nSaygilarimizla,\nDealFlow AI",
    "route": {
      "hold": true,
      "title": "Held for approval",
      "text": "1.74M TL > 1.5M limit. Onay gerekli."
    },
    "quoteItems": [
      { "product": "HEA 200 Profil (S355JR)", "sku": "HEA-200-S355", "qty": 30, "unit": "ton", "unitPrice": 38200, "lineTotal": 1146000 },
      { "product": "HEA 160 Profil (S355JR)", "sku": "HEA-160-S355", "qty": 18, "unit": "ton", "unitPrice": 37800, "lineTotal": 680400 }
    ]
  },
  {
    "id": 2,
    "company": "Marmara Pompa Sanayi Ltd.",
    "contact": "Emre Tunc - Tesis Muduru",
    "subject": "Fiyat itirazi: 12 adet pompa",
    "time": "10:03",
    "raw": "12 adet pompa icin %11 iskonto talebi.",
    "intent": "nego",
    "urgency": "medium",
    "signal": 7,
    "approval": true,
    "intentProbs": [
      [
        "Negotiation",
        71
      ],
      [
        "Quotation request",
        16
      ],
      [
        "Purchase order",
        8
      ],
      [
        "Complaint",
        5
      ]
    ],
    "objection": {
      "type": "Price",
      "conf": 71,
      "note": "%11 iskonto talebi"
    },
    "sigText": "Fiyat tek engel.",
    "history": {
      "deals": 6,
      "won": 4,
      "spent": "1.120.000 TL",
      "last": "Mart 2026",
      "note": "Gecikmeli odeme"
    },
    "base": 74900,
    "unit": "TL/adet",
    "qty": 12,
    "qtyLabel": "12 adet",
    "requestedDisc": 11,
    "appliedDisc": 8,
    "policy": "Iskonto limiti %8",
    "steps": [
      [
        "Classified as nego",
        "0.7s"
      ],
      [
        "History retrieved",
        "0.9s"
      ],
      [
        "Discount capped",
        "0.4s"
      ]
    ],
    "draft": "Sayin Emre Bey,\nPompa teklifimiz guncellenmistir:\n\n1) NP 65-200 Santrifuj Pompa — 8 adet x 72.400 TL = 579.200 TL\n2) NP 50-160 Santrifuj Pompa — 4 adet x 48.300 TL = 193.200 TL\nToplam: 772.400 TL (%8 iskonto uygulanmistir)\n\n%8 iskonto maksimum limitimizdir, talebiniz olan %11 maalesef karsilanamamistir.\n\nSaygilarimizla,\nDealFlow AI",
    "route": {
      "hold": true,
      "title": "Held for approval",
      "text": "%11 talep > %8 limit."
    },
    "quoteItems": [
      { "product": "NP 65-200 Santrifuj Pompa", "sku": "NP-65-200", "qty": 8, "unit": "adet", "unitPrice": 72400, "lineTotal": 579200 },
      { "product": "NP 50-160 Santrifuj Pompa", "sku": "NP-50-160", "qty": 4, "unit": "adet", "unitPrice": 48300, "lineTotal": 193200 }
    ]
  },
  {
    "id": 3,
    "company": "Ege Ambalaj San. A.S.",
    "contact": "Derya Kaya - GM Yrd.",
    "subject": "Sozlesme yenileme 2027",
    "time": "11:40",
    "raw": "2027 yenileme, 90 gun vade talebi.",
    "intent": "renew",
    "urgency": "low",
    "signal": 9,
    "approval": true,
    "intentProbs": [
      [
        "Renewal",
        84
      ],
      [
        "Negotiation",
        9
      ],
      [
        "Follow-up",
        5
      ],
      [
        "Quotation request",
        2
      ]
    ],
    "objection": {
      "type": "Contractual",
      "conf": 54,
      "note": "90 gun vade"
    },
    "sigText": "2.4M TL yenileme.",
    "history": {
      "deals": 9,
      "won": 9,
      "spent": "9.870.000 TL",
      "last": "2026",
      "note": "Hic gecikme"
    },
    "base": 2410000,
    "unit": "TL/yil",
    "qty": 1,
    "qtyLabel": "Yillik",
    "requestedDisc": 0,
    "appliedDisc": 0,
    "policy": "Vade maks 60 gun",
    "steps": [
      [
        "Classified",
        "0.8s"
      ],
      [
        "History retrieved",
        "1.0s"
      ]
    ],
    "draft": "Sayin Derya Hanim,\n2027 yili sozlesme yenileme teklifimiz:\n\n1) Ambalaj Malzemesi Tedarigi (oluklu mukavva, strec film) — 1.640.000 TL/yil\n2) Lojistik ve Dagitim Hizmeti — 770.000 TL/yil\nToplam: 2.410.000 TL/yil\n\n90 gun vade talebiniz icin finans ekibimizle gorusme yapmaktayiz.\n\nSaygilarimizla,\nDealFlow AI",
    "route": {
      "hold": true,
      "title": "Held",
      "text": "90 gun vade politika disi."
    },
    "quoteItems": [
      { "product": "Ambalaj Malzemesi Tedarigi", "sku": "AMB-2027-MAT", "qty": 1, "unit": "yil", "unitPrice": 1640000, "lineTotal": 1640000 },
      { "product": "Lojistik ve Dagitim Hizmeti", "sku": "AMB-2027-LOJ", "qty": 1, "unit": "yil", "unitPrice": 770000, "lineTotal": 770000 }
    ]
  },
  {
    "id": 4,
    "company": "Kocaeli Plastik Enj.",
    "contact": "Burak Yilmaz - Kalite",
    "subject": "Sikayet: Lot 4471",
    "time": "12:18",
    "raw": "Lot 4471 catlak, 3/20 parca.",
    "intent": "complaint",
    "urgency": "high",
    "signal": 2,
    "approval": true,
    "intentProbs": [
      [
        "Complaint",
        88
      ],
      [
        "Follow-up",
        6
      ],
      [
        "Negotiation",
        4
      ],
      [
        "Quotation request",
        2
      ]
    ],
    "objection": {
      "type": "Technical",
      "conf": 80,
      "note": "3/20 test parts cracked"
    },
    "sigText": "Musteri memnuniyetsiz.",
    "history": {
      "deals": 11,
      "won": 10,
      "spent": "3.310.000 TL",
      "last": "Kasim 2026",
      "note": "Ilk kalite sikayeti"
    },
    "base": 186000,
    "unit": "TL",
    "qty": 1,
    "qtyLabel": "Lot 4471",
    "requestedDisc": null,
    "appliedDisc": 0,
    "policy": "Kalite Iade",
    "steps": [
      [
        "Classified",
        "0.6s"
      ],
      [
        "Lot matched",
        "0.8s"
      ],
      [
        "Quality hold",
        "0.4s"
      ]
    ],
    "draft": "Sayin Burak Bey,\nLot 4471 ile ilgili kalite sikayetiniz icin analiz baslatilmistir.\n\nIlgili lot detayi:\n1) Enjeksiyon Kovan, POM — 12 parca x 8.250 TL\n2. Enjeksiyon Kapak, ABS — 8 parca x 10.125 TL\n\n3/20 parcada catlak tespit edilmistir. Kalite ekibimiz 48 saat icinde detayli rapor hazirlayacaktir.\nDegisim veya iade icin en kisa surede donus yapacagiz.\n\nSaygilarimizla,\nDealFlow AI",
    "route": {
      "hold": true,
      "title": "Held",
      "text": "Kalite muduru onayi."
    },
    "quoteItems": [
      { "product": "Enjeksiyon Kovan, POM", "sku": "KOV-POM-4471", "qty": 12, "unit": "adet", "unitPrice": 8250, "lineTotal": 99000 },
      { "product": "Enjeksiyon Kapak, ABS", "sku": "KAP-ABS-4471", "qty": 8, "unit": "adet", "unitPrice": 10875, "lineTotal": 87000 }
    ]
  },
  {
    "id": 5,
    "company": "Tekno Vida Otomotiv A.S.",
    "contact": "Kerem Sahin - Lojistik",
    "subject": "PO-2026-0931",
    "time": "13:05",
    "raw": "PO-2026-0931, 2400 adet rulman.",
    "intent": "po",
    "urgency": "medium",
    "signal": 10,
    "approval": false,
    "intentProbs": [
      [
        "Purchase order",
        93
      ],
      [
        "Follow-up",
        4
      ],
      [
        "Quotation request",
        2
      ],
      [
        "Negotiation",
        1
      ]
    ],
    "objection": {
      "type": "Timing",
      "conf": 12,
      "note": "Cuma teslim"
    },
    "sigText": "Onayli siparis.",
    "history": {
      "deals": 22,
      "won": 21,
      "spent": "14.700.000 TL",
      "last": "Kasim 2026",
      "note": "En yuksek hacim"
    },
    "base": 212,
    "unit": "TL/adet",
    "qty": 2400,
    "qtyLabel": "2400 adet",
    "requestedDisc": 0,
    "appliedDisc": 0,
    "policy": "Mevcut fiyat",
    "steps": [
      [
        "Classified as PO",
        "0.5s"
      ],
      [
        "PO matched",
        "0.6s"
      ],
      [
        "Auto-confirmed",
        "0.8s"
      ]
    ],
    "draft": "Sayin Kerem Bey,\nPO-2026-0931 numarali siparisiniz onaylanmistir.\n\nSiparis detayi:\n1) 6205 Rulman (SKF) — 1.200 adet x 185 TL = 222.000 TL\n2) 6305 Rulman (SKF) — 1.200 adet x 232 TL = 278.400 TL\nToplam: 500.400 TL (KDV haric)\n\nTeslimat bu Cuma yapilacaktir.\nIrsaliye ve fatura irtibat kisisine iletilecektir.\n\nSaygilarimizla,\nDealFlow AI",
    "route": {
      "hold": false,
      "title": "Auto-sent",
      "text": "Otomatik gonderildi."
    },
    "quoteItems": [
      { "product": "6205 Rulman (SKF)", "sku": "6205-SKF", "qty": 1200, "unit": "adet", "unitPrice": 185, "lineTotal": 222000 },
      { "product": "6305 Rulman (SKF)", "sku": "6305-SKF", "qty": 1200, "unit": "adet", "unitPrice": 232, "lineTotal": 278400 }
    ]
  },
  {
    "id": 6,
    "company": "Bursa Tekstil Makina",
    "contact": "Nilgun Arslan - Satin Alma",
    "subject": "Takip: fuar gorusmesi",
    "time": "14:27",
    "raw": "Subat butcesi icin beklemede.",
    "intent": "followup",
    "urgency": "low",
    "signal": 5,
    "approval": false,
    "intentProbs": [
      [
        "Follow-up",
        74
      ],
      [
        "Quotation request",
        14
      ],
      [
        "Negotiation",
        8
      ],
      [
        "Renewal",
        4
      ]
    ],
    "objection": {
      "type": "Timing",
      "conf": 45,
      "note": "Subat butce"
    },
    "sigText": "Fuar leadi.",
    "history": {
      "deals": 1,
      "won": 0,
      "spent": "0 TL",
      "last": "Fuar 2026",
      "note": "Yeni musteri"
    },
    "base": null,
    "unit": "",
    "qty": null,
    "qtyLabel": "-",
    "requestedDisc": null,
    "appliedDisc": 0,
    "policy": "Takip - Katalog",
    "steps": [
      [
        "Classified",
        "0.6s"
      ],
      [
        "History retrieved",
        "0.5s"
      ],
      [
        "Catalog sent",
        "0.8s"
      ]
    ],
    "draft": "Katalog ve referans listesi ektedir.",
    "route": {
      "hold": false,
      "title": "Auto-sent",
      "text": "Otomatik gonderildi."
    }
  }
];

export const dashboard: DashboardData = {
  "processedToday": 12,
  "autoHandled": 9,
  "approvalSent": 3,
  "avgProcessingTime": 2.4,
  "manualBaseline": 45,
  "hoursSaved": 8.5,
  "pipeline": {
    "won": 5,
    "lost": 2,
    "pending": 4
  },
  "pipelineTRY": {
    "won": 3820000,
    "lost": 940000,
    "pending": 2170000
  },
  "intentsToday": [
    {
      "label": "Quotation",
      "count": 4
    },
    {
      "label": "Negotiation",
      "count": 3
    },
    {
      "label": "Purchase order",
      "count": 2
    },
    {
      "label": "Renewal",
      "count": 1
    },
    {
      "label": "Complaint",
      "count": 1
    },
    {
      "label": "Follow-up",
      "count": 1
    }
  ],
  "timeline": [
    {
      "time": "09:12",
      "color": "g",
      "text": "Anadolu Celik quotation",
      "meta": "AI 2.4 min"
    },
    {
      "time": "09:14",
      "color": "a",
      "text": "Quote held for approval",
      "meta": "1.74M TL"
    },
    {
      "time": "10:03",
      "color": "a",
      "text": "Marmara Pompa negotiation",
      "meta": "11% request"
    },
    {
      "time": "11:40",
      "color": "a",
      "text": "Ege renewal",
      "meta": "90-day terms"
    },
    {
      "time": "12:18",
      "color": "r",
      "text": "Quality complaint",
      "meta": "Lot 4471"
    },
    {
      "time": "13:05",
      "color": "g",
      "text": "PO auto-confirmed",
      "meta": "508.800 TL"
    },
    {
      "time": "14:27",
      "color": "g",
      "text": "Follow-up sent",
      "meta": "Catalog sent"
    }
  ]
};
