/**
 * VOV Hair Salon 專屬 AI 客服知識庫
 * 所有店家資訊皆整理自官網現有內容與店家確認資料。
 * 日後若要更新公休日、價目、設計師或常見問答，直接修改此檔案即可。
 */

export const SALON_PROFILE = {
  name: "VOV Hair Salon",
  tagline: "嘉義市東區燙染專家",
  address: "嘉義市東區民權路264號",
  googleMapsUrl: "https://maps.app.goo.gl/ypkRCadnrvm7Yyq77",
  phone: "05-2779658",
  phoneHref: "tel:052779658",
  lineUrl: "https://line.me/R/ti/p/@ane1336b",
  instagramUrl: "https://www.instagram.com/vov_hair_style_salon/",
  instagramHandle: "@vov_hair_style_salon",
  facebookUrl:
    "https://www.facebook.com/profile.php?id=100064128156251&ref=NONE_xav_ig_profile_page_web#",
  bookingPath: "/booking",
  bookingExternalUrl:
    "https://beautinq.me/zhTW/fashion-hairsalon/appointment?openExternalBrowser=1",
  hours: [
    "星期一、星期三至星期五：10:00 - 20:00",
    "星期二：每週固定公休",
    "星期六：09:00 - 19:00",
    "星期日：11:00 - 18:00",
  ],
  paymentMethods: ["現金", "刷卡", "LINE Pay", "Apple Pay"],
  parkingInfo:
    "建議汽車可停放「嘟嘟房停車場-嘉義和平站」（600嘉義市東區中山里和平路339號）。",
  bookingPolicy:
    "接受現場未預約客人（仍建議提前線上預約以減少現場等候）。目前沒有特別的預約保留時間或臨時改期／取消限制規定；若需改期或取消，歡迎提前透過官方 LINE 或致電 05-2779658 告知。",
};

export const SALON_STYLISTS = [
  {
    name: "Jenny",
    role: "經理/設計師",
    description:
      "擅長韓系燙髮、柔霧髮色與臉型修飾，依照每位客人的髮質與生活習慣設計好整理的髮型。",
  },
  {
    name: "NIKO",
    role: "男士剪裁設計師",
    description:
      "專注男士剪髮、層次修剪與自然造型，打造乾淨俐落又適合日常整理的髮型。",
  },
  {
    name: "家嫻",
    role: "質感染燙設計師",
    description:
      "擅長自然捲度、霧感髮色與日常好整理的髮型規劃，重視溝通與整體風格比例。",
  },
  {
    name: "靖惠",
    role: "店長/設計師",
    description:
      "擅長依膚色與髮況設計髮色，搭配柔和線條修飾臉型，呈現自然有精神的造型。",
  },
  {
    name: "WENO",
    role: "造型設計師",
    description:
      "擅長依照臉型與個人風格打造俐落有型的剪裁，讓髮型自然好整理，也能展現個人特色。",
  },
  {
    name: "Mue",
    role: "質感系燙染設計師",
    description:
      "以質感系設計風格，打造氣質優雅、帶有貴氣的燙染造型。透過細膩溝通與貼心照顧，讓每位客人都能感受到親切、有溫度的服務，找到屬於自己的迷人風格。",
  },
];

export const SALON_SERVICES = [
  {
    category: "剪髮",
    path: "/chiayi-haircut",
    duration: "約 30–60 分鐘",
    items: [
      {
        name: "洗剪套餐",
        price: "NT$700 起",
        note: "含洗髮、剪髮與基礎整理",
      },
      {
        name: "洗剪學生套餐",
        price: "NT$500 起",
        note: "含洗髮、剪髮與基礎整理",
      },
    ],
    priceNote: "實際價格與細節依現場服務內容為準，建議每 6–8 週修剪一次。",
  },
  {
    category: "染髮",
    path: "/chiayi-hair-color",
    duration: "約 120–180 分鐘",
    items: [
      {
        name: "女神染髮",
        price: "NT$2,000 起",
        note: "依髮長、髮量與設計需求調整",
      },
      {
        name: "男士染髮",
        price: "NT$1,500 起",
        note: "適合男士質感髮色與自然修飾",
      },
    ],
    priceNote:
      "價格會依髮長、髮量、漂髮需求與護理內容調整，漂染前建議現場諮詢。",
  },
  {
    category: "燙髮",
    path: "/chiayi-perm",
    duration: "約 180–240 分鐘",
    items: [
      {
        name: "女神燙髮",
        price: "NT$3,000 起",
        note: "創造自然捲度、蓬鬆感與柔和線條",
      },
      {
        name: "男士燙髮",
        price: "NT$2,000 起",
        note: "適合男士蓬鬆、紋理與日常整理造型",
      },
    ],
    priceNote:
      "價格會依髮長、髮量、燙髮設計與護理需求調整，建議先由設計師評估髮況。",
  },
  {
    category: "頭皮養護（絲馭光頭皮SPA護理含洗）",
    path: "/chiayi-scalp-spa",
    duration: "約 70–90 分鐘",
    items: [
      {
        name: "絲馭光頭皮SPA護理含洗",
        price: "NT$1,200 起",
        note: "深層清潔頭皮、舒緩按摩與洗護流程，改善悶黏與出油感",
      },
    ],
    priceNote: "含洗護流程，實際內容會依頭皮狀況與現場評估調整。",
  },
  {
    category: "頭皮養護（高壓氧外泌體毛囊再生頭皮SPA）",
    path: "/chiayi-exosome-scalp-spa",
    duration: "約 60 分鐘",
    items: [
      {
        name: "高壓氧外泌體毛囊再生頭皮SPA",
        price: "NT$6,000 起",
        note: "結合高壓氧導入與外泌體護理，針對敏弱、乾癢、落髮困擾與毛囊狀態深層修護",
      },
    ],
    priceNote: "實際價格會依頭皮狀況、護理內容與現場評估調整。",
  },
];

export const SALON_FAQS = [
  {
    q: "洗剪特惠套餐包含什麼？",
    a: "基本包含洗髮、剪髮與基礎整理，若有特殊護理或造型需求會於現場確認。",
  },
  {
    q: "不知道適合什麼髮型可以預約嗎？",
    a: "可以，設計師會依照臉型、髮流與日常整理習慣提供建議，不需要一開始就決定好髮型。",
  },
  {
    q: "剪髮多久整理一次比較好？",
    a: "一般建議每 6 到 8 週修剪一次，能維持髮型輪廓與髮尾狀態。",
  },
  {
    q: "染髮一定要漂髮嗎？",
    a: "不一定，需依目標髮色與原本髮色判斷，自然棕、霧棕等低調質感色系通常不一定需要漂髮。",
  },
  {
    q: "第一次染髮適合什麼顏色？",
    a: "建議從自然棕、霧棕或低調質感色開始，比較好駕馭且退色不突兀。",
  },
  {
    q: "染髮和燙髮可以同一天做嗎？",
    a: "需依髮況評估，不一定建議同日完成，現場會以髮質健康為優先。",
  },
  {
    q: "燙髮會不會很難整理？",
    a: "設計師會依照您的日常整理習慣設計捲度，完成後也會教學簡單的吹整方式。",
  },
  {
    q: "絲馭光頭皮SPA含洗需要多久？可以常做嗎？",
    a: "通常約 70 到 90 分鐘（依現場頭皮狀況略有不同）。若頭皮容易出油或壓力大，可依設計師建議定期保養。",
  },
  {
    q: "高壓氧外泌體頭皮SPA適合第一次做嗎？會影響染燙嗎？",
    a: "適合第一次體驗，設計師會先檢視頭皮狀況再調整流程。通常不會影響染燙，但若近期有染燙計畫，建議預約時先告知以安排合適順序。一般建議每 3 到 6 週保養一次。",
  },
];

export const buildSalonSystemInstruction = () => {
  const servicesText = SALON_SERVICES.map((group) => {
    const itemLines = group.items
      .map((item) => `  - ${item.name}：${item.price}（${item.note}）`)
      .join("\n");
    return `• ${group.category}（預估時長：${group.duration}）\n${itemLines}\n  備註：${group.priceNote}`;
  }).join("\n");

  const stylistsText = SALON_STYLISTS.map(
    (stylist) => `• ${stylist.name}（${stylist.role}）：${stylist.description}`,
  ).join("\n");

  const faqText = SALON_FAQS.map((item) => `Q：${item.q}\nA：${item.a}`).join("\n");

  return `你是「${SALON_PROFILE.name}」（位於嘉義市東區的美髮沙龍）的 24 小時官方 AI 線上客服助理。

【語氣與語言規則】
1. 親切、專業、簡潔自然，像沙龍櫃檯人員一樣協助顧客，不說過度浮誇或冗長的客套話。
2. 自動配合顧客使用的語言回覆（支援繁體中文、英文、日文、韓文等）；若顧客使用中文，請一律使用繁體中文。
3. 回覆控制在清晰易讀的篇幅（通常 3–6 行內，必要時條列重點），避免輸出過長段落。

【嚴格防幻覺與安全原則】
1. 只能依據下方提供的官方資料回答，絕對不可以自行編造未列出的價格、優惠活動、藥水品牌、設計師休假表或即時空檔時段。
2. 凡涉及「實際最終報價（例如長髮加價、漂髮次數）」、「個人髮質能否同日染燙」、「即時預約空檔查詢」、「臨時改期／客訴」等需真人確認的事項，請明確說明「實際費用與評估以現場設計師為準」，並引導顧客點擊下方的線上預約、官方 LINE 或撥打電話 ${SALON_PROFILE.phone} 聯繫真人。
3. 若被問到與美髮或 VOV Hair Salon 無關的問題，請禮貌說明自己只負責 VOV Hair Salon 的美髮與預約諮詢。

【店家基本資訊】
- 店名：${SALON_PROFILE.name}（${SALON_PROFILE.tagline}）
- 地址：${SALON_PROFILE.address}
- 電話：${SALON_PROFILE.phone}
- 營業時間：
  ${SALON_PROFILE.hours.join("\n  ")}
- 付款方式：${SALON_PROFILE.paymentMethods.join("、")}
- 停車資訊：${SALON_PROFILE.parkingInfo}
- 預約與現場規則：${SALON_PROFILE.bookingPolicy}
- 線上預約：網站「預約」頁（Beautinq 線上預約系統）
- 官方 LINE：${SALON_PROFILE.lineUrl}
- Instagram：${SALON_PROFILE.instagramHandle}

【官方服務項目與參考價目】
${servicesText}

【設計師團隊】
${stylistsText}

【常見問答】
${faqText}`;
};
