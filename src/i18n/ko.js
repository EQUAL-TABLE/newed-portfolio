// 번역 가능한 모든 문구의 단일 소스. ko 가 원본이며, en/ja 는 이 타입을 만족해야 합니다.
// PrivacyPolicy 의 상세 법률 조항 본문은 예외입니다 — 법률 문서라 기계적 번역이 아니라
// 실제 번역 검수가 끝난 뒤(M3) 로케일별로 별도 작성합니다. 지금은 제목/버튼 등 UI 텍스트만 다룹니다.
export const ko = {
  brandName: '뉴드 NEWED',
  brandNameShort: '뉴드',
  contactEmail: 'newed@equaltable.net',

  nav: {
    home: '뉴드',
    brand: '브랜드',
    product: '제품',
    event: '이벤트',
    langSwitcherLabel: '언어 선택',
  },

  footer: {
    copyright: '©NEWED. ALL RIGHTS RESERVED.',
    brandLink: '브랜드소개',
    bizInfoToggle: '사업자정보',
    instagramLink: '인스타그램',
    privacyLink: '개인정보처리방침',
    bizInfoLines: [
      '법인명(상호) : 주식회사 이퀄테이블 ｜ 대표자 : 문준석',
      '주소 : 서울특별시 중랑구 신내역로 3길 40-36 B1209호 (신내동)',
      '전화 : 070-7954-3783 ｜ 사업자등록번호 : 564-87-02196',
    ],
    contactPrefix: '기타 협업 관련 문의는',
    contactSuffix: '로 문의바랍니다.',
  },

  privacyPolicy: {
    title: '개인정보 처리방침',
    closeLabel: '닫기',
    modalAriaLabel: '개인정보 처리방침',
  },

  icons: {
    best: '베스트',
    kakaoGift: '카카오선물하기',
    instagram: '인스타그램',
  },

  hero: {
    srH1: '뉴드 NEWED — 즐거운 순간엔 선명하게 맛있는 스페셜티 드립백 커피',
    srP: '즐거운 순간을 두 배로 더 즐겁게, 사랑하는 사람의 오늘이 조금 더 즐거울 수 있는 한 모금, 뻔한 선물 말고 받는 순간 기분 좋아지는 선명한 즐거움, 말보다 오래 기억될 수 있도록 마음을 전하는 가장 맛있는 방법',
    arrowPrev: '이전 이미지',
    arrowNext: '다음 이미지',
    // id: heroSlides.js 이미지와 매칭. headline = 슬라이드 위 영문 디자인 텍스트, caption = 한글 설명.
    // en/ja 로케일에서는 완전히 새로 작성(디자인용 영문 고정이 아니라 로케일별 카피) — M3에서 교체.
    slides: [
      { id: 'slide-5', headline: 'DAILY <br /> COLLECTION', caption: '데일리 컬렉션으로 고마운 마음을 건네보세요' },
      { id: 'slide-1', headline: '', caption: '' },
      { id: 'slide-2', headline: 'FIRST SIP <br />THAT FEELING', caption: '입 안에 퍼지는 선명한 즐거움' },
      { id: 'slide-3', headline: 'JUST TASTE', caption: '즐거운 순간을 두 배로 더 즐겁게' },
      { id: 'slide-4', headline: 'DECAF EDITION', caption: '한계를 넘어선 디카페인 커피' },
    ],
  },

  home: {
    mainImageAlt: '뉴드',
  },

  // 함수는 Astro 클라이언트 컴포넌트(props 직렬화)로 전달되지 않으므로(JSON 직렬화 시 사라짐)
  // 접두/접미사 문자열로만 구성하고, 조합은 컴포넌트에서 템플릿 리터럴로 합칩니다.
  banner: {
    slideAltPrefix: '프로모션 배너',
    dotAriaLabelSuffix: '번 배너로 이동',
  },

  productsPage: {
    h1: '뉴드 드립백 커피 3종 세트 — 뻔한 선물 말고 받는 순간 기분이 좋아지는 유니크한 선물을 하세요.',
    p: '누구나 좋아하는 호불호 없는 딥 에디션으로 모두가 좋아하는 생일선물 & 싱그러운 과일향의 브라이트 에디션으로 일상의 기분을 전환시키는 가벼운 선물 & 한계를 넘어선 디카페인 에디션으로 1만원대 부담없는 집들이 선물까지',
    sectionTitle: '즐거움을 충전하는 다양한 제품',
  },

  instagram: {
    sectionTitle: '뉴드와 함께하는 새로운 시작',
    thumbnailAlt: '뉴드 공식 인스타그램 게시물',
  },

  productDetail: {
    moreTitle: '제품 더 알아보기',
    buyButton: '바로 구매',
    backToTopLabel: '맨 위로',
    buyBubblePrefix: '오직',
    buyBubbleHighlight: '카카오톡 선물하기',
    buyBubbleSuffix: '에서만',
    detailImageAltSuffix: '상세 이미지',
    // 상세 이미지(설명/식품표시사항)에만 있던 텍스트를 
    // 접근성·SEO 를 위해 텍스트로도 노출하는 아코디언 섹션. 
    // "검토 필요" 표시된 값은 OCR 로 추출한 식품표시사항이라 실제 패키지와
    // 대조 확인이 필요합니다.
    detailsToggle: '제품 상세 정보 더 보기',
    compositionTitle: '구성 안내',
    labelingTitle: '식품 표시사항',
    extraction: {
      title: 'CHECK POINT',
      lead: '뉴드가 세상에 없던 새로운 드립백인 이유',
      calorieTitle: '칼로리 걱정없는 선명한 즐거움',
      calorieDesc: '당류나 인공 감미료 없이 원두가 가진 향미를 극대화했습니다.',
      varietyTitle: '다양하게 즐기는',
      vividTitle: '선명하게 느껴지는',
      footnote:
        '*포어 엑티베이션 공법이란? 향이 수용성이 높아지는 로스팅 포인트를 설계하고 로스팅 최적의 타이밍에 향이 정착하도록 진행하는 방식을 의미합니다.',
    },
    // 식품 표시사항 항목명(라벨) — 각 제품 details.labeling 의 값과 짝을 이룹니다.
    labelFields: {
      productName: '제품명',
      foodType: '식품유형',
      ingredients: '원재료명 및 함량',
      netWeight: '내용량',
      expiry: '소비기한',
      packaging: '포장재질',
      returnPlace: '반품 및 교환처',
      reportNo: '품목보고번호',
      manufacturer: '제조원',
      distributor: '유통전문판매원',
      cs: '소비자상담실',
      storage: '보관방법 및 주의사항',
    },
  },

  // 상품 텍스트(productsCore.js 대체). id 는 products.js 의 이미지 세트와 매칭됩니다.
  // price 는 로케일별 통화/표기로 바꿀 수 있도록 여기 둡니다(지금은 en/ja 도 KRW 동일 표기 —
  // 실제 통화 전환은 src/data/purchaseLinks.js 의 판매채널이 정해지면 함께 결정).
  products: {
    deep: {
      badge: '누구나 사랑하는 Sweet & Nutty',
      name: '뉴드 드립백 딥 에디션',
      // 상세 페이지 제목 색상 분리용 — nameHead(기본색) + nameAccent(강조색) + nameTail(기본색).
      // 문자열 위치 추측이 아니라 로케일별로 직접 지정합니다(en/ja 는 띄어쓰기 규칙이 다름).
      nameHead: '뉴드 드립백',
      nameAccent: '딥 에디션',
      nameTail: ' 커피',
      price: '14,000원',
      description:
        '누구나 사랑하는 Sweet & Nutty의 풍미를 담아<br />고민 없이 선택할 수 있는 라인업 🍫<br /><br />🍊 검증된 조합의 현대적 재해석, 오랑주쇼콜라<br />🍪 아는 맛이 무서운 , 크리미넛',
      srOnlyDesc:
        '누구에게나 사랑받는 오렌지, 초콜릿 향의 오랑주 쇼콜라와 익숙하면서 중독적인 버터 쿠키 향의 크리미넛으로 세상에 없던 새로운 드립백을 만나보세요.',
      details: {
        varietyDesc: '한 박스 안에 2가지 맛이 있어 다양하게 즐길 수 있습니다.',
        vividDesc: '스페셜티 커피 농장의 원두를 포어 엑티베이션 공법으로 완성해 가장 뛰어난 향미를 담았습니다.',
        composition: [
          { name: '오랑주쇼콜라', desc: '짙은 다크초콜릿이 만든 무드 위로 번지는 오렌지의 산뜻한 킥, 2개입' },
          { name: '크리미넛', desc: '마카다미아 뒤에 숨어있는 크리미한 부드러움이 입안에서 사르르, 2개입' },
        ],
        // 검토 필요: 품목보고번호·제조원/유통전문판매원 지번주소는 OCR 추출값 — 실제 패키지와 대조 필요
        labeling: {
          foodType: '커피',
          netWeight: '40g (10g×4ea)',
          expiry: '별도표시일까지',
          packaging: '외포장(종이), 내포장(PE), 여과지(PE+PET), 클립(PP)',
          returnPlace: '구입처',
          reportNo: '201803724661964',
          manufacturer: '뉴지코리아(주) 경기도 파주시 탄현면 소리개길 114',
          distributor: '(주)이퀄테이블 서울특별시 종로구 종로 6, 5층 7호',
          cs: '070-7954-3783',
          storage:
            '건조하고 서늘한 장소에 보관하십시오. 미량의 커피 침전물은 드셔도 인체에 무해합니다. 본 제품은 공정거래위원회 고시 소비자분쟁해결기준에 의거 교환 또는 보상받을 수 있습니다.',
          items: [
            {
              name: '뉴드 드립백 딥 에디션',
              ingredients: '커피 97.9%(브라질), 합성향료 2.1%(다크초콜릿향, 마카다미아향, 바닐라향, 오렌지향)',
            },
          ],
        },
      },
    },
    bright: {
      badge: '싱그러운 과일 향의 Fruity',
      name: '뉴드 드립백 브라이트 에디션',
      nameHead: '뉴드 드립백',
      nameAccent: '브라이트 에디션',
      nameTail: ' 커피',
      price: '14,000원',
      description:
        '싱그러운 과일의 향을 극대화한 Fruity & Rich 라인업 🍋‍🟩<br /><br />🍨 직관적인 청량감, 리치소르베<br />🍑 역사적 서사를 담은 프리미엄 디저트, 피치멜바',
      srOnlyDesc:
        '직관적인 청량함을 느끼는 리치향의 리치소르베와 로맨틱한 분위기의 복숭아, 라즈베리 향의 피치멜바로 세상에 없던 새로운 드립백을 만나보세요.',
      details: {
        varietyDesc: '한 박스 안에 2가지 맛이 있어 다양하게 즐길 수 있습니다.',
        vividDesc: '스페셜티 커피 농장의 원두를 포어 엑티베이션 공법으로 완성해 가장 뛰어난 향미를 담았습니다.',
        composition: [
          { name: '리치소르베', desc: '리치와 샤인머스캣의 싱그러움이 입안에서 생기 있게 톡, 2개입' },
          { name: '피치멜바', desc: '냉안을 가득 채운 복숭아와 라즈베리가 물들인 핑크빛 이야기에 풍덩, 2개입' },
        ],
        labeling: {
          foodType: '커피',
          netWeight: '40g (10g×4ea)',
          expiry: '별도표시일까지',
          packaging: '외포장(종이), 내포장(PE), 여과지(PE+PET), 클립(PP)',
          returnPlace: '구입처',
          reportNo: '201803724661965',
          manufacturer: '뉴지코리아(주) 경기도 파주시 탄현면 소리개길 114',
          distributor: '(주)이퀄테이블 서울특별시 종로구 종로 6, 5층 7호',
          cs: '070-7954-3783',
          storage:
            '건조하고 서늘한 장소에 보관하십시오. 미량의 커피 침전물은 드셔도 인체에 무해합니다. 본 제품은 공정거래위원회 고시 소비자분쟁해결기준에 의거 교환 또는 보상받을 수 있습니다.',
          items: [
            {
              name: '뉴드 드립백 브라이트 에디션',
              ingredients:
                '커피 98.3%(브라질), 합성향료 1.7%(리치향, 복숭아향, 라즈베리향, 사인머스캣향, 오렌지향, 바닐라향)',
            },
          ],
        },
      },
    },
    decaf: {
      badge: '한계를 넘어선 새로운 Decaf',
      name: '뉴드 드립백 디카페인 에디션',
      nameHead: '뉴드 드립백',
      nameAccent: '디카페인 에디션',
      nameTail: ' 커피',
      price: '14,000원',
      description:
        '디카페인의 한계를 넘어선 Chocolate & Tea 라인업 🌿<br /><br />🍫 바쁜 하루 끝 가장 부드러운 한 잔, 피스타치오가나슈<br />🍵 산뜻함 그 이상의 특별함, 애프리콧아뜰리에',
      srOnlyDesc:
        '부드러운 피스타치오, 초콜릿 향의 피스타치오가나슈와 산뜻한 살구, 홍차향의 애프리콧아뜰리에로 세상에 없던 새로운 드립백을 만나보세요.',
      details: {
        varietyDesc: '한 박스 안에 2가지 맛이 있어 다양하게 즐길 수 있습니다.',
        vividDesc: '디카페인 커피 원두를 포어 엑티베이션 공법으로 완성해 가장 뛰어난 향미를 담았습니다.',
        composition: [
          { name: '피스타치오가나슈', desc: '흘러내리는 가나슈 초콜릿의 풍미와 피스타치오의 고소함이 입안 가득, 2개입' },
          { name: '애프리콧아뜰리에', desc: '홍차의 은은한 향기와 살구의 생기가 기분 좋게 살랑, 2개입' },
        ],
        labeling: {
          foodType: '커피',
          netWeight: '40g (10g×4ea)',
          expiry: '별도표시일까지',
          packaging: '외포장(종이), 내포장(PE), 여과지(PE+PET), 클립(PP)',
          returnPlace: '구입처',
          reportNo: '201803724661989',
          manufacturer: '뉴지코리아(주) 경기도 파주시 탄현면 소리개길 114',
          distributor: '(주)이퀄테이블 서울특별시 종로구 종로 6, 5층 7호',
          cs: '070-7954-3783',
          storage:
            '건조하고 서늘한 장소에 보관하십시오. 미량의 커피 침전물은 드셔도 인체에 무해합니다. 본 제품은 공정거래위원회 고시 소비자분쟁해결기준에 의거 교환 또는 보상받을 수 있습니다.',
          items: [
            {
              name: '뉴드 드립백 디카페인 에디션',
              ingredients:
                '커피 98.2%(콜롬비아), 합성향료 1.8%(피스타치오향, 살구향, 홍차향, 흑설탕향, 다크초콜릿향, 바닐라향)',
            },
          ],
        },
      },
    },
    daily: {
      badge: '6가지 맛을 한번에 즐기는 Collection',
      name: '뉴드 드립백 데일리 컬렉션',
      nameHead: '뉴드 드립백',
      nameAccent: '데일리 컬렉션',
      nameTail: ' 커피',
      price: '36,000원',
      description:
        '다양한 6가지 맛을 한번에 즐길 수 있는 컬렉션💕<br /><br />주는 순간의 설렘과 받는 순간의 기쁨이 가득한 선물로<br />한 해 동안 전하지 못했던 고마운 마음을 건네보세요 🎁',
      srOnlyDesc:
        '다양한 6가지 맛을 한번에 즐길 수 있는 컬렉션, 주는 순간의 설렘과 받는 순간의 기쁨이 가득한 선물로, 한 해 동안 전하지 못했던 고마운 마음을 건네보세요',
      details: {
        varietyDesc: '한 박스 안에 6가지 맛이 있어 다양하게 즐길 수 있습니다.',
        vividDesc: '스페셜티 커피 농장의 원두를 포어 엑티베이션 공법으로 완성해 가장 뛰어난 향미를 담았습니다.',
        composition: [
          { name: '오랑주쇼콜라', desc: '짙은 다크초콜릿이 만든 무드 위로 번지는 오렌지의 산뜻한 킥, 2개입' },
          { name: '크리미넛', desc: '마카다미아 뒤에 숨어있는 크리미한 부드러움이 입안에서 사르르, 2개입' },
          { name: '리치소르베', desc: '리치와 샤인머스캣의 싱그러움이 입안에서 생기 있게 톡, 2개입' },
          { name: '피치멜바', desc: '냉안을 가득 채운 복숭아와 라즈베리가 물들인 핑크빛 이야기에 풍덩, 2개입' },
          { name: '피스타치오가나슈', desc: '흘러내리는 가나슈 초콜릿의 풍미와 피스타치오의 고소함이 입안 가득, 2개입' },
          { name: '애프리콧아뜰리에', desc: '홍차의 은은한 향기와 살구의 생기가 기분 좋게 살랑, 2개입' },
        ],
        labeling: {
          foodType: '커피',
          expiry: '별도표시일까지',
          packaging: '외포장(종이), 내포장(PE), 여과지(PE+PET), 클립(PP)',
          returnPlace: '구입처',
          manufacturer: '뉴지코리아(주) 경기도 파주시 탄현면 소리개길 114',
          distributor: '(주)이퀄테이블 서울특별시 종로구 종로 6, 5층 7호',
          cs: '070-7954-3783',
          storage:
            '건조하고 서늘한 장소에 보관하십시오. 미량의 커피 침전물은 드셔도 인체에 무해합니다. 본 제품은 공정거래위원회 고시 소비자분쟁해결기준에 의거 교환 또는 보상받을 수 있습니다.',
          items: [
            { name: '뉴드 드립백 오랑주쇼콜라향', netWeight: '20g (10g×2ea)', ingredients: '커피 97.8%(브라질), 합성향료 2.2%(다크초콜릿향, 오렌지향, 바닐라향)', reportNo: '201803724661963' },
            { name: '뉴드 드립백 크리미넛향', netWeight: '20g (10g×2ea)', ingredients: '커피 98%(브라질), 합성향료 2%(마카다미아향, 바닐라향, 다크초콜릿향)', reportNo: '201803724661962' },
            { name: '뉴드 드립백 피치멜바향', netWeight: '20g (10g×2ea)', ingredients: '커피 98.3%(브라질), 합성향료 1.7%(복숭아향, 라즈베리향, 바닐라향)', reportNo: '201803724661961' },
            { name: '뉴드 드립백 리치소르베향', netWeight: '20g (10g×2ea)', ingredients: '커피 98.3%(브라질), 합성향료 1.7%(리치향, 샤인머스캣향, 오렌지향)', reportNo: '201803724661960' },
            { name: '뉴드 드립백 피스타치오가나슈향', netWeight: '20g (10g×2ea)', ingredients: '커피 98.2%(콜롬비아), 합성향료 1.8%(피스타치오향, 흑설탕향, 다크초콜릿향)', reportNo: '201803724661987' },
            { name: '뉴드 드립백 애프리콧아뜰리에향', netWeight: '20g (10g×2ea)', ingredients: '커피 98.2%(콜롬비아), 합성향료 1.8%(살구향, 홍차향, 바닐라향)', reportNo: '201803724661988' },
          ],
        },
      },
    },
  },

  brand: {
    srH1: "선명하게 느껴지는 즐거움, 마시는 순간 '맛있다'는 감탄사가 나오는 맛, 지금 이 순간, 이끌리는 대로 즐겨",
    heroAlt: '브랜드 대표 이미지',
    img2Alt: '브랜드 이미지2',
    img3Alt: '브랜드 이미지3',
    // headline/caption 모두 로케일별로 완전히 새로 작성합니다(디자인용 영문 고정이 아님).
    sections: [
      {
        headline: 'VIVID PLEASURE',
        caption: '선명하게 느껴지는 즐거움',
        desc: [
          '프랑스에 커피가 처음 닿은 도시, 마르세유',
          '우리는 마르세유 커피하우스가 처음 깨운 선명한 감각과',
          '그 새로움을 있는 그대로 즐기던 마르세유 사람들의',
          '자유로운 직관에서 영감을 받았습니다.',
          '그 시절의 낭만을 현대적으로 재해석해 고객들에게 선명한 즐거움을 선사합니다.',
        ],
      },
      {
        headline: 'NO OVERTHINKING, JUST TASTE',
        caption: "마시는 순간 '맛있다'는 감탄사가 나오는 맛",
        desc: [
          '산지, 고도, 테이스팅 노트... 그런거 몰라도 돼',
          '한 모금 마셨을 때, 이거다 싶으면 충분하잖아',
          '뉴드는 그 첫 감각을 믿어. 복잡한 말 대신, 입안에 퍼지는 선명한 즐거움',
          '한 잔으로 행복해지는 순간, 뉴드',
        ],
      },
      {
        headline: 'FIRST SIP, THAT FEELING',
        caption: '지금 이 순간, 이끌리는 대로 즐겨',
        desc: [
          '애써 고민하지 않아도 돼',
          '코 끝에 닿는 향, 입안에 차오르는 맛',
          '그 느낌이면 충분해. 뉴드는 네 직감을 의심하지 않아',
          '지금 이 순간, 이끌리는 대로 즐겨',
        ],
      },
    ],
  },

  returnPolicy: {
    srH1: '뉴드 NEWED 반품·환불 정책',
    refundTitle: '환불',
    rules: [
      '다음과 같이 개인 기호(향·맛), 주문 착오, 단순변심에 인한 교환 및 반품이 불가합니다.',
      '개봉 및 포장 훼손의 경우, 상품 사용 및 상품의 가치가 감소한 경우',
      '소비자 보호에 관한 법률이 정하는 소비자 청약 철회 제한에 해당하는 경우',
    ],
    issuePrefix: '상품에 문제가 있는 경우, 교환·반품 사유가 확인 가능한 사진과 함께 7일 이내',
    issueSuffix: '으로 문의바랍니다.',
    channelNote:
      '추가적으로 각 판매 채널(카카오톡 선물하기 등)에서 환불·교환 관련 내용을 자세히 안내하고 있습니다. 실제 구매하신 판매 채널의 반품·교환 규정도 함께 확인해주시기 바랍니다.',
    contactLine1: '배송·교환·반품 문의 : 070-7954-3783',
    contactLine2: '(평일 10~18시/토·일·공휴일 제외)',
    faqTitle: '자주 묻는 질문',
  },

  faq: [
    {
      question: '배송비는 얼마인가요?',
      answer: '전국 무료배송입니다. 단, 제주·도서산간 지역은 배송이 불가합니다.',
    },
    {
      question: '배송은 얼마나 걸리나요?',
      answer: '출고까지 1~2일, 출고 후 배송까지 1~2일이 소요됩니다.',
    },
    {
      question: '단순변심으로 교환·반품이 가능한가요?',
      answer:
        '개인 기호(향·맛), 주문 착오, 단순변심으로 인한 교환 및 반품은 불가합니다. 개봉 및 포장이 훼손되었거나 상품을 사용해 가치가 감소한 경우에도 불가합니다.',
    },
    {
      question: '상품에 문제가 있을 때는 어떻게 하나요?',
      answer:
        '상품에 하자가 있는 경우 교환·반품 사유가 확인 가능한 사진과 함께 수령 후 7일 이내 newed@equaltable.net 으로 문의해 주세요.',
    },
    {
      question: '배송·교환·반품 문의는 어디로 하나요?',
      answer: '070-7954-3783 으로 문의 가능하며, 평일 10~18시 운영합니다(토·일·공휴일 제외).',
    },
  ],

  notFound: {
    title: '페이지를 찾을 수 없습니다',
    description: '요청하신 주소가 존재하지 않거나 이동되었습니다.',
    backHome: '홈으로 돌아가기',
  },

  seo: {
    home: {
      title: '뉴드 NEWED | 즐거운 순간엔 선명하게 맛있는 스페셜티 드립백 커피',
      description:
        '즐거운 순간엔 선명하게 맛있는 뉴드 NEWED, 한 모금에 바로 리프레쉬 되는 세상에 없던 새로운 커피',
      image: '/OGimage.png',
    },
    brand: {
      title: '뉴드 NEWED | 브랜드 소개 | 즐거운 순간엔 선명하게 맛있는 스페셜티 드립백 커피',
      description:
        '프랑스에 커피가 처음 닿은 도시, 마르세유. 뉴드는 마르세유 커피하우스가 처음 깨운 선명한 감각과 그 새로움을 있는 그대로 즐기던 마르세유 사람들의 자유로운 직관에서 영감을 받았습니다. 우리는 그 시절의 낭만을 현대적으로 재해석해 선명한 즐거움을 선사합니다.',
    },
    productsPage: {
      title: '뉴드 NEWED | 제품 소개 | 즐거운 순간엔 선명하게 맛있는 스페셜티 드립백 커피 에디션',
      description:
        '누구나 좋아할 직관적인 맛과 향의 뉴드 드립백 커피 — 달콤 고소한 딥 에디션, 싱그러운 브라이트 에디션, 카페인 중독을 벗어날 디카페인 에디션까지',
    },
    returnPolicy: {
      title: '뉴드 NEWED | 반품·환불 정책',
      description: '뉴드 반품·환불 및 교환 안내. 배송·교환·반품 문의 070-7954-3783.',
    },
    products: {
      deep: {
        title: '뉴드 NEWED | 딥에디션 | 누구나 사랑하는 Sweet & Nutty의 딥 에디션 드립백 커피',
        description:
          '달콤 고소한 Sweet & Nutty 풍미의 드립백 커피 2종, 오랑주쇼콜라와 크리미넛. 14,000원대로 부담 없이 건네는 커피 선물, 뉴드 딥 에디션.',
        image: '/og-deep.png',
      },
      bright: {
        title: '뉴드 NEWED | 브라이트에디션 | 싱그러운 과일의 향을 극대화한 Fruity & Rich의 브라이트 에디션 드립백 커피',
        description:
          '싱그러운 과일향의 Fruity & Rich 풍미의 드립백 커피 2종, 리치소르베와 피치멜바. 14,000원대로 가볍게 건네는 커피 선물, 뉴드 브라이트 에디션.',
        image: '/og-bright.png',
      },
      decaf: {
        title: '뉴드 NEWED | 디카페에디션 | 디카페인 커피의 한계를 넘어선 Chocolate & Tea의 디카페인 에디션 드립백 커피',
        description:
          '카페인 부담 없이 즐기는 Chocolate & Tea 풍미의 디카페인 드립백 커피 2종, 피스타치오가나슈와 애프리콧아뜰리에. 14,000원대 커피 선물, 뉴드 디카페인 에디션.',
        image: '/og-decaf.png',
      },
      daily: {
        title: '뉴드 NEWED | 데일리컬렉션 | 다양한 6가지 맛을 한번에 즐길 수 있는 데일리 컬렉션 드립백 커피',
        description:
          '다양한 6가지 맛을 한번에 즐길 수 있는 컬렉션, 주는 순간의 설렘과 받는 순간의 기쁨이 가득한 선물로, 한 해 동안 전하지 못했던 고마운 마음을 건네보세요',
        image: '/og-daily.png',
      },
    },
  },

  jsonld: {
    orgName: '뉴드 NEWED',
    alternateName: ['뉴드', 'NEWED'],
    legalName: '주식회사 이퀄테이블',
  },
}
