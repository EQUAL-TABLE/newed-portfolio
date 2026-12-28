// AI 초안 번역 — 사람 검수 전 상태입니다. 검수 완료 전까지 en 라우트는 noindex 로 비노출됩니다.
// PrivacyPolicy 법률 조항 본문(en)은 src/components/PrivacyPolicy.jsx 에 작성되어 있습니다(AI 초안, 실제 법률 검수 전).
export const en = {
  brandName: 'NEWED',
  brandNameShort: 'NEWED',
  contactEmail: 'newed@equaltable.net',

  nav: {
    home: 'NEWED',
    brand: 'BRAND',
    product: 'PRODUCTS',
    event: 'INSTAGRAM',
    langSwitcherLabel: 'Select language',
  },

  footer: {
    copyright: '©NEWED. ALL RIGHTS RESERVED.',
    brandLink: 'About the Brand',
    bizInfoToggle: 'Company Info',
    instagramLink: 'Instagram',
    privacyLink: 'Privacy Policy',
    bizInfoLines: [
      'Company: EQUALTABLE Inc. | CEO: Junseok Moon',
      'Address: B1209, 40-36 Sinnaeyeok-ro 3-gil, Jungnang-gu, Seoul, Republic of Korea',
      'Phone: +82-70-7954-3783 | Korean Business Registration No.: 564-87-02196',
    ],
    contactPrefix: 'For partnership inquiries, please contact us at',
    contactSuffix: '.',
  },

  privacyPolicy: {
    title: 'Privacy Policy',
    closeLabel: 'Close',
    modalAriaLabel: 'Privacy Policy',
  },

  icons: {
    best: 'BEST',
    kakaoGift: 'Gift via KakaoTalk',
    instagram: 'Instagram',
  },

  hero: {
    srH1: 'NEWED — Vividly Delicious Specialty Drip Bag Coffee for Every Joyful Moment',
    srP: 'Twice the joy in every moment — a sip that makes someone you love a little happier today. Skip the predictable gift and give a vivid pleasure they\'ll enjoy the moment they receive it. It\'s the most delicious way to share how you feel, and one they\'ll remember longer than words.',
    arrowPrev: 'Prev',
    arrowNext: 'Next',
    slides: [
      { id: 'slide-5', headline: 'DAILY <br /> COLLECTION', caption: 'Share your gratitude with the Daily Collection' },
      { id: 'slide-2', headline: 'FIRST SIP <br />THAT FEELING', caption: 'A vivid pleasure that blooms with every sip' },
      { id: 'slide-3', headline: 'JUST TASTE', caption: 'Double the joy of every happy moment' },
      { id: 'slide-4', headline: 'DECAF EDITION', caption: 'Decaf without compromise' },
    ],
  },

  home: {
    mainImageAlt: 'NEWED',
  },

  banner: {
    slideAltPrefix: 'Promotional banner',
    dotAriaLabelSuffix: ': go to this banner',
  },

  productsPage: {
    h1: 'NEWED Drip Bag Coffee, 3-Edition Set — skip the predictable present and give a unique gift that feels good the moment it\'s received.',
    p: 'The crowd-pleasing Deep Edition makes a birthday gift anyone will enjoy, the refreshingly fruity Bright Edition is a light everyday pick-me-up, and the no-compromise Decaf Edition is an easy housewarming gift for under ₩20,000.',
    sectionTitle: 'A range of coffees to recharge your joy',
    purchaseNotice: 'Available for purchase only via KakaoTalk Gift.',
  },

  instagram: {
    sectionTitle: 'A fresh start with NEWED',
    thumbnailAlt: 'NEWED official Instagram post',
  },

  productDetail: {
    moreTitle: 'Explore More',
    buyButton: 'Buy Now',
    backToTopLabel: 'Back to Top',
    buyBubblePrefix: 'Available exclusively on',
    buyBubbleHighlight: 'KakaoTalk Gift',
    buyBubbleSuffix: '',
    detailImageAltSuffix: 'detail image',
    detailsToggle: 'See full product details',
    compositionTitle: 'What\'s Inside',
    labelingTitle: 'Food Labeling Information',
    extraction: {
      title: 'CHECK POINT',
      lead: 'Why NEWED is a drip bag unlike any other',
      calorieTitle: 'Vivid pleasure, no calorie guilt',
      calorieDesc: 'No added sugar or artificial sweeteners — just the bean\'s own flavor, fully maximized.',
      varietyTitle: 'Enjoy the variety',
      vividTitle: 'Taste it vividly',
      footnote:
        '*What is the Pour Activation method? It\'s a roasting technique that designs the roast point where aroma becomes most soluble, and times the roast so the aroma settles at its peak.',
    },
    // 영문 라벨에서도 한국 식품 표시사항은 관례상 등록된 한글 주소/표기를 그대로 두는 경우가 많아, 
    // 주소 등 고유명사는 번역하지 않고 원문 그대로 둡니다(검토 필요 항목 참고).
    labelFields: {
      productName: 'Product Name',
      foodType: 'Food Type',
      ingredients: 'Ingredients',
      netWeight: 'Net Weight',
      expiry: 'Best Before',
      packaging: 'Packaging Material',
      returnPlace: 'Return/Exchange',
      reportNo: 'Product Report No.',
      manufacturer: 'Manufacturer',
      distributor: 'Distributor',
      cs: 'Customer Service',
      storage: 'Storage & Caution',
    },
  },

  products: {
    deep: {
      badge: 'Sweet & Nutty, loved by everyone',
      name: 'NEWED Drip Bag Deep Edition',
      nameHead: 'NEWED Drip Bag',
      nameAccent: 'Deep Edition',
      nameTail: ' ',
      price: '14,000KRW', // TODO: Amazon 판매채널 확정 시 USD 가격으로 교체
      description:
        'A lineup you can pick without hesitation,<br /> built around the Sweet & Nutty flavors everyone loves 🍫<br /><br />🍊 Orange Chocolat — a modern reinterpretation of a proven pairing<br />🍪 Creamy Nut — a familiar flavor you won\'t be able to resist',
      srOnlyDesc:
        'Discover a drip bag unlike any other — Orange Chocolat with beloved orange and chocolate notes, and Creamy Nut with its familiar yet irresistibly addictive buttery cookie aroma.',
      details: {
        varietyDesc: 'Each box holds 2 flavors, so you can enjoy a variety in one gift.',
        vividDesc:
          'Made from specialty-grade coffee beans finished with our Pour Activation method for the most vivid aroma.',
        composition: [
          { name: 'Orange Chocolat', desc: 'A bright citrus note drifting over the mood of deep dark chocolate' },
          { name: 'Creamy Nut', desc: 'A creamy softness hiding behind macadamia, melting in your mouth' },
        ],
        // 검토 필요: 품목보고번호·제조원/유통전문판매원 지번주소는 OCR 추출값 — 실제 패키지와 대조 필요
        labeling: {
          foodType: 'Coffee',
          netWeight: '40g (10g x 4ea)',
          expiry: 'See date printed separately on package',
          packaging: 'Outer box (paper), inner pack (PE), filter (PE+PET), clip (PP)',
          returnPlace: 'Place of purchase',
          reportNo: '201803724661964',
          manufacturer: 'NUZEE Korea Co., Ltd. — 114 Sorigae-gil, Tanhyeon-myeon, Paju-si, Gyeonggi-do, 10858, Republic of Korea',
          distributor: 'EQAULTABLE Co., Ltd. — 7-ho, 6 Jong-ro, Jongno-gu, Seoul, 03187, Republic of Korea',
          cs: '+82-70-7954-3783',
          storage:
            'Store in a cool, dry place. Trace coffee sediment is harmless if consumed. This product is eligible for exchange or compensation under the Fair Trade Commission\'s consumer dispute resolution standards.',
          items: [
            {
              name: 'NEWED Drip Bag Deep Edition',
              ingredients:
                'Coffee 97.9% (Brazil), flavoring 2.1% (dark chocolate, macadamia, vanilla, orange flavors)',
            },
          ],
        },
      },
    },
    bright: {
      badge: 'Fruity, bursting with fresh fruit aromas',
      name: 'NEWED Drip Bag Bright Edition',
      nameHead: 'NEWED Drip Bag',
      nameAccent: 'Bright Edition',
      nameTail: ' ',
      price: '14,000KRW', // TODO: Amazon 판매채널 확정 시 USD 가격으로 교체
      description:
        'A Fruity & Rich lineup that brings out the full aroma of fresh fruit 🍋‍🟩<br /><br />🍨 Lychee Sorbet — an instant burst of refreshment<br />🍑 Peach Melba — a premium dessert with a story to tell',
      srOnlyDesc:
        'Discover a drip bag unlike any other — Lychee Sorbet with its crisp, refreshing lychee aroma, and Peach Melba with its romantic notes of peach and raspberry.',
      details: {
        varietyDesc: 'Each box holds 2 flavors, so you can enjoy a variety in one gift.',
        vividDesc:
          'Made from specialty-grade coffee beans finished with our Pour Activation method for the most vivid aroma.',
        composition: [
          { name: 'Lychee Sorbet', desc: 'The freshness of lychee and shine muscat, popping vividly on your tongue' },
          { name: 'Peach Melba', desc: 'A pink story of peach and raspberry, soaked in a chilled dessert moment' },
        ],
        labeling: {
          foodType: 'Coffee',
          netWeight: '40g (10g x 4ea)',
          expiry: 'See date printed separately on package',
          packaging: 'Outer box (paper), inner pack (PE), filter (PE+PET), clip (PP)',
          returnPlace: 'Place of purchase',
          reportNo: '201803724661965',
          manufacturer: 'NUZEE Korea Co., Ltd. — 114 Sorigae-gil, Tanhyeon-myeon, Paju-si, Gyeonggi-do, 10858, Republic of Korea',
          distributor: 'EQAULTABLE Co., Ltd. — 7-ho, 6 Jong-ro, Jongno-gu, Seoul, 03187, Republic of Korea',
          cs: '+82-70-7954-3783',
          storage:
            'Store in a cool, dry place. Trace coffee sediment is harmless if consumed. This product is eligible for exchange or compensation under the Fair Trade Commission\'s consumer dispute resolution standards.',
          items: [
            {
              name: 'NEWED Drip Bag Bright Edition',
              ingredients:
                'Coffee 98.3% (Brazil), flavoring 1.7% (lychee, peach, raspberry, shine muscat, orange, vanilla flavors)',
            },
          ],
        },
      },
    },
    decaf: {
      badge: 'A new kind of decaf, without compromise',
      name: 'NEWED Drip Bag Decaf Edition',
      nameHead: 'NEWED Drip Bag',
      nameAccent: 'Decaf Edition',
      nameTail: ' ',
      price: '14,000KRW', // TODO: Amazon 판매채널 확정 시 USD 가격으로 교체
      description:
        'A Chocolate & Tea lineup that redefines decaf 🌿<br /><br />🍫 Pistachio Ganache — the smoothest cup to end a busy day<br />🍵 Apricot Atelier — something special that goes beyond refreshing',
      srOnlyDesc:
        'Discover a drip bag unlike any other — Pistachio Ganache with its silky pistachio and chocolate aroma, and Apricot Atelier with its crisp apricot and black tea notes.',
      details: {
        varietyDesc: 'Each box holds 2 flavors, so you can enjoy a variety in one gift.',
        vividDesc: 'Made from decaf coffee beans finished with our Pour Activation method for the most vivid aroma.',
        composition: [
          { name: 'Pistachio Ganache', desc: 'Melting ganache chocolate and nutty pistachio, filling your mouth' },
          { name: 'Apricot Atelier', desc: 'A gentle black tea aroma and the brightness of apricot, swaying pleasantly' },
        ],
        labeling: {
          foodType: 'Coffee',
          netWeight: '40g (10g x 4ea)',
          expiry: 'See date printed separately on package',
          packaging: 'Outer box (paper), inner pack (PE), filter (PE+PET), clip (PP)',
          returnPlace: 'Place of purchase',
          reportNo: '201803724661989',
          manufacturer: 'NUZEE Korea Co., Ltd. — 114 Sorigae-gil, Tanhyeon-myeon, Paju-si, Gyeonggi-do, 10858, Republic of Korea',
          distributor: 'EQAULTABLE Co., Ltd. — 7-ho, 6 Jong-ro, Jongno-gu, Seoul, 03187, Republic of Korea',
          cs: '+82-70-7954-3783',
          storage:
            'Store in a cool, dry place. Trace coffee sediment is harmless if consumed. This product is eligible for exchange or compensation under the Fair Trade Commission\'s consumer dispute resolution standards.',
          items: [
            {
              name: 'NEWED Drip Bag Decaf Edition',
              ingredients:
                'Coffee 98.2% (Colombia), flavoring 1.8% (pistachio, apricot, black tea, brown sugar, dark chocolate, vanilla flavors)',
            },
          ],
        },
      },
    },
    daily: {
      badge: 'Six flavors in one Collection',
      name: 'NEWED Drip Bag Daily Collection',
      nameHead: 'NEWED Drip Bag',
      nameAccent: 'Daily Collection',
      nameTail: ' ',
      price: '36,000KRW', // TODO: Amazon 판매채널 확정 시 USD 가격으로 교체
      description:
        'Six different flavors in one collection 💕<br /><br />A gift that\'s as exciting to give as it is to receive —<br />share the thanks you haven\'t had a chance to express this year 🎁',
      srOnlyDesc:
        'A collection of 6 flavors in one set — a gift that\'s as exciting to give as it is to receive. Share the thanks you haven\'t had a chance to express this year.',
      details: {
        varietyDesc: 'Each box holds all 6 flavors, so you can enjoy every variety in one gift.',
        vividDesc:
          'Made from specialty-grade coffee beans finished with our Pour Activation method for the most vivid aroma.',
        composition: [
          { name: 'Orange Chocolat', desc: 'A bright citrus note drifting over the mood of deep dark chocolate' },
          { name: 'Creamy Nut', desc: 'A creamy softness hiding behind macadamia, melting in your mouth' },
          { name: 'Lychee Sorbet', desc: 'The freshness of lychee and shine muscat, popping vividly on your tongue' },
          { name: 'Peach Melba', desc: 'A pink story of peach and raspberry, soaked in a chilled dessert moment' },
          { name: 'Pistachio Ganache', desc: 'Melting ganache chocolate and nutty pistachio, filling your mouth' },
          { name: 'Apricot Atelier', desc: 'A gentle black tea aroma and the brightness of apricot, swaying pleasantly' },
        ],
        labeling: {
          foodType: 'Coffee',
          expiry: 'See date printed separately on package',
          packaging: 'Outer box (paper), inner pack (PE), filter (PE+PET), clip (PP)',
          returnPlace: 'Place of purchase',
          manufacturer: 'NUZEE Korea Co., Ltd. — 114 Sorigae-gil, Tanhyeon-myeon, Paju-si, Gyeonggi-do, 10858, Republic of Korea',
          distributor: 'EQAULTABLE Co., Ltd. — 7-ho, 6 Jong-ro, Jongno-gu, Seoul, 03187, Republic of Korea',
          cs: '+82-70-7954-3783',
          storage:
            'Store in a cool, dry place. Trace coffee sediment is harmless if consumed. This product is eligible for exchange or compensation under the Fair Trade Commission\'s consumer dispute resolution standards.',
          items: [
            { name: 'NEWED Drip Bag Orange Chocolat', netWeight: '20g (10g x 2ea)', ingredients: 'Coffee 97.8% (Brazil), flavoring 2.2% (dark chocolate, orange, vanilla flavors)', reportNo: '201803724661963' },
            { name: 'NEWED Drip Bag Creamy Nut', netWeight: '20g (10g x 2ea)', ingredients: 'Coffee 98% (Brazil), flavoring 2% (macadamia, vanilla, dark chocolate flavors)', reportNo: '201803724661962' },
            { name: 'NEWED Drip Bag Peach Melba', netWeight: '20g (10g x 2ea)', ingredients: 'Coffee 98.3% (Brazil), flavoring 1.7% (peach, raspberry, vanilla flavors)', reportNo: '201803724661961' },
            { name: 'NEWED Drip Bag Lychee Sorbet', netWeight: '20g (10g x 2ea)', ingredients: 'Coffee 98.3% (Brazil), flavoring 1.7% (lychee, shine muscat, orange flavors)', reportNo: '201803724661960' },
            { name: 'NEWED Drip Bag Pistachio Ganache', netWeight: '20g (10g x 2ea)', ingredients: 'Coffee 98.2% (Colombia), flavoring 1.8% (pistachio, brown sugar, dark chocolate flavors)', reportNo: '201803724661987' },
            { name: 'NEWED Drip Bag Apricot Atelier', netWeight: '20g (10g x 2ea)', ingredients: 'Coffee 98.2% (Colombia), flavoring 1.8% (apricot, black tea, vanilla flavors)', reportNo: '201803724661988' },
          ],
        },
      },
    },
  },

  brand: {
    srH1: 'A vivid pleasure you can feel, a taste that makes you say “Delicious!” from the first sip, a moment to enjoy on instinct',
    heroAlt: 'Brand hero image',
    img2Alt: 'Brand image 2',
    img3Alt: 'Brand image 3',
    sections: [
      {
        headline: 'VIVID PLEASURE',
        caption: 'A vivid pleasure you can feel',
        desc: [
          'Marseille — the city where coffee first arrived in France.',
          'We found our inspiration in the vivid sensations first awakened by the coffee houses of Marseille,',
          'and in the free-spirited intuition of its people,',
          'who embraced that novelty with open arms.',
          'We reinterpret the romance of that era for today, bringing vivid pleasure to every cup.',
        ],
      },
      {
        headline: 'NO OVERTHINKING, JUST TASTE',
        caption: 'A taste that makes you say "delicious" the moment it hits',
        desc: [
          "Origin, altitude, tasting notes — you don't need any of that.",
          'If one sip makes you think "this is it," that\'s enough.',
          'NEWED trusts that first instinct. No complicated words — just a vivid pleasure that blooms in your mouth.',
          'The moment one cup makes you happy, that\'s NEWED.',
        ],
      },
      {
        headline: 'FIRST SIP, THAT FEELING',
        caption: 'Go with your instinct and enjoy the moment',
        desc: [
          "You don't need to overthink it.",
          'The aroma that reaches your nose, the flavor that fills your mouth —',
          "that feeling is all you need. NEWED never doubts your instinct.",
          'Right now, just go with your gut and enjoy.',
        ],
      },
    ],
  },

  returnPolicy: {
    srH1: 'NEWED Returns & Refund Policy',
    refundTitle: 'Refund Policy',
    rules: [
      'Exchanges and returns are not accepted in the following cases: personal taste preference (aroma or flavor), ordering errors, or change of mind.',
      'The package has been opened or damaged, or the product has been used or has lost value.',
      'The return is restricted under consumer protection laws governing the right of withdrawal.',
    ],
    issuePrefix: 'If there is an issue with your order, please contact us within 7 days at',
    issueSuffix: ' with photos clearly showing the reason for exchange or return.',
    channelNote:
      'Each sales channel (such as KakaoTalk Gift) may also provide its own detailed return and exchange information. Please also check the return and exchange policy of the specific channel where you made your purchase.',
    contactLine1: 'Shipping / Exchange / Return inquiries: newed@equaltable.net',
    contactLine2: '(Weekdays 10:00–18:00 KST, excluding weekends and public holidays)',
    faqTitle: 'FAQ',
  },

  faq: [
    {
      question: 'How much does shipping cost?',
      answer: 'Shipping is free nationwide within Korea. However, delivery is not available to Jeju Island or other remote island areas.',
    },
    {
      question: 'How long does delivery take?',
      answer: 'Please allow 1–3 days for processing and 1–5 days for delivery after the order ships.',
    },
    {
      question: 'Can I exchange or return an item simply because I changed my mind?',
      answer:
        'Exchanges and returns are not accepted due to personal taste preference (aroma or flavor), ordering errors, or change of mind. This also applies if the package has been opened, the packaging is damaged, or the product has been used and has lost value.',
    },
    {
      question: 'What should I do if there is a problem with my order?',
      answer:
        'If there is a defect, please contact us at newed@equaltable.net within 7 days of receipt, along with photos clearly showing the reason for the exchange or return.',
    },
    {
      question: 'Where can I ask about shipping, exchanges, or returns?',
      answer: 'Please contact us at newed@equaltable.net (Weekdays 10:00–18:00 KST, excluding weekends and public holidays).',
    },
  ],

  notFound: {
    title: 'Page not found',
    description: 'The page you requested does not exist or may have been moved.',
    backHome: 'Back to Home',
  },

  seo: {
    home: {
      title: 'NEWED | Vividly Delicious Specialty Drip Bag Coffee for Every Joyful Moment',
      description:
        'NEWED — vividly delicious coffee for every joyful moment. A one-of-a-kind coffee that refreshes you from the very first sip.',
      image: '/OGimage.png',
    },
    brand: {
      title: 'NEWED | About the Brand | Vividly Delicious Specialty Drip Bag Coffee',
      description:
        'Marseille — the city where coffee first arrived in France. NEWED was inspired by the vivid sensations first awakened by its coffee houses, and by the free-spirited intuition of the people who embraced that novelty with open arms. We reinterpret the romance of that era for today, bringing vivid pleasure to every cup.',
    },
    productsPage: {
      title: 'NEWED | Our Products | Vividly Delicious Specialty Drip Bag Coffee Editions',
      description:
        'Intuitive flavors and aromas everyone will love — the sweet & nutty Deep Edition, the refreshingly fruity Bright Edition, and the Decaf Edition for when you want to cut back on caffeine.',
    },
    returnPolicy: {
      title: 'NEWED | Returns & Refund Policy',
      description: 'NEWED returns, refunds, and exchange information. Inquiries: newed@equaltable.net.',
    },
    products: {
      deep: {
        title: 'NEWED | Deep Edition | The Sweet & Nutty Drip Bag Coffee Everyone Loves',
        description:
          'Two drip bag coffees with a sweet, nutty flavor — Orange Chocolat and Creamy Nut. An easy, affordable coffee gift, the NEWED Deep Edition.',
        image: '/og-deep.png',
      },
      bright: {
        title: 'NEWED | Bright Edition | Fruity & Rich Drip Bag Coffee with the Full Aroma of Fresh Fruit',
        description:
          'Two drip bag coffees with a fresh, fruity flavor — Lychee Sorbet and Peach Melba. A light, affordable coffee gift, the NEWED Bright Edition.',
        image: '/og-bright.png',
      },
      decaf: {
        title: 'NEWED | Decaf Edition | Chocolate & Tea Drip Bag Coffee, Decaf Without Compromise',
        description:
          'Two decaf drip bag coffees with a chocolate, tea flavor — Pistachio Ganache and Apricot Atelier. An affordable coffee gift, the NEWED Decaf Edition.',
        image: '/og-decaf.png',
      },
      daily: {
        title: 'NEWED | Daily Collection | 6-Flavor Drip Bag Coffee Set',
        description:
          'A collection of 6 flavors in one set — a gift that\'s as exciting to give as it is to receive. Share the thanks you haven\'t had a chance to express this year.',
        image: '/og-daily.png',
      },
    },
  },

  jsonld: {
    orgName: 'NEWED',
    alternateName: ['뉴드', 'NEWED'],
    legalName: 'EQUALTABLE Inc.',
  },
}