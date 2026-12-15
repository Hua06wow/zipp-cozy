/* ==========================================================================
   zipp cozy — 全站共用原生 JavaScript 互動引擎 (script.js)
   架構護欄：純原生 ES6+、零框架、零 alert()、localStorage 跨頁持久化
   ========================================================================== */

(() => {
  'use strict';

  /* ---------- 1. 單一資料來源 (Single Source of Truth) ---------- */

  const PRODUCTS = [
    {
      id: 'p01',
      name: '暖胡桃復古免釘牆壁掛層架',
      source: 'original',
      sourceLabel: '自創品牌',
      category: 'furniture',
      categoryLabel: '暖木家具與層架',
      price: 1680,
      swatches: [
        { name: '復古胡桃木', hex: '#5C3D2E' },
        { name: '暖焦糖木', hex: '#A6754B' }
      ],
      keyTag: '免釘牆',
      dimensions: '寬 60 × 深 16 × 高 14 cm',
      spaceAdvice: '適合 6–10 坪租屋床頭牆面、書桌上方或 1 坪玄關，安全承重 6 kg。',
      material: '北美胡桃木實木貼皮＋天然植物硬質木蠟油塗裝',
      lightingRef: '2700K 暖黃光下呈深焦糖棕；4000K 自然光下顯現細膩直木紋',
      shippingType: 'standard',
      shippingLabel: '一般選物宅配（NT$ 120／滿 NT$ 2,500 免運）',
      assembly: '附贈租屋免釘牆專用無痕載重五金，約 5 分鐘完成安裝',
      leadTime: '自創預購 7–14 個工作天出貨',
      image: './images/prod-01.jpg',
      featured: true
    },
    {
      id: 'p02',
      name: '焦糖木紋小坪數床頭邊櫃',
      source: 'original',
      sourceLabel: '自創品牌',
      category: 'furniture',
      categoryLabel: '暖木家具與層架',
      price: 4280,
      swatches: [
        { name: '暖焦糖木', hex: '#A6754B' },
        { name: '復古胡桃木', hex: '#5C3D2E' }
      ],
      keyTag: '簡易組裝',
      dimensions: '寬 45 × 深 36 × 高 56 cm',
      spaceAdvice: '45 cm 窄身設計專為小坪數套房打造，輕鬆收進床側或沙發扶手旁。',
      material: '橡膠木實木櫃體＋圓弧滑門＋錐形實木高腳（掃地機器人可通行）',
      lightingRef: '2700K–3000K 柔暖光最能襯托焦糖木紋立體感',
      shippingType: 'large',
      shippingLabel: '大型暖木家具專車（NT$ 350／滿 NT$ 8,000 免運）',
      assembly: '櫃體已完成組裝，僅需徒手旋上 4 支實木腳座（約 5 分鐘）',
      leadTime: '自創預購 7–14 個工作天出貨',
      image: './images/prod-02.jpg',
      featured: true
    },
    {
      id: 'p03',
      name: '奶油百褶胡桃木桌燈（2700K）',
      source: 'original',
      sourceLabel: '自創品牌',
      category: 'lighting',
      categoryLabel: '氛圍燈具',
      price: 2180,
      swatches: [
        { name: '復古胡桃木', hex: '#5C3D2E' },
        { name: '奶油亞麻', hex: '#E8E0D5' }
      ],
      keyTag: '2700K 暖光',
      dimensions: '燈罩直徑 24 × 總高 38 cm',
      spaceAdvice: '適合床頭櫃、黑膠邊櫃或拍攝背景角落，單盞即可照亮 2–3 坪暖意。',
      material: '手工車縫奶油棉麻百褶罩＋車床實木胡桃燈座（附 E27 2700K LED 燈泡）',
      lightingRef: '標準 2700K 暖黃光，與全站焦糖／胡桃木單品色溫零打架',
      shippingType: 'large',
      shippingLabel: '易碎專車加強包裝（NT$ 350／滿 NT$ 8,000 免運）',
      assembly: '免工具旋轉套上燈罩即可點亮，支援台灣 110V 插座',
      leadTime: '現貨 2–3 個工作天出貨',
      image: './images/prod-03.jpg',
      featured: true
    },
    {
      id: 'p04',
      name: '復古釉面手作暖陶植栽盆組',
      source: 'original',
      sourceLabel: '自創品牌',
      category: 'planters',
      categoryLabel: '植栽與花器',
      price: 1280,
      swatches: [
        { name: '燕麥陶土', hex: '#E8E0D5' },
        { name: '暖赤陶棕', hex: '#A6754B' }
      ],
      keyTag: '易碎加強包',
      dimensions: '大盆直徑 15 × 高 14 cm／小盆直徑 11 × 高 10 cm（含底盤一組兩入）',
      spaceAdvice: '雙尺寸高低錯落，適合窗台、玄關層架或床邊櫃營造微極繁植栽層次。',
      material: '高溫窯燒霧面粗陶＋透氣底孔設計＋同色接水陶盤',
      lightingRef: '自然光下呈溫潤霧面顆粒感，4000K 與 2700K 下皆百搭',
      shippingType: 'standard',
      shippingLabel: '一般選物宅配・加強防撞（NT$ 120／滿 NT$ 2,500 免運）',
      assembly: '開箱即用，適用 3–5 吋室內觀葉盆栽直接換盆或套盆',
      leadTime: '現貨 2–3 個工作天出貨',
      image: './images/prod-04.jpg',
      featured: true
    },
    {
      id: 'p05',
      name: '韓系原木折疊小茶几',
      source: 'curated',
      sourceLabel: '嚴選進貨',
      category: 'furniture',
      categoryLabel: '暖木家具與層架',
      price: 2450,
      swatches: [
        { name: '淺原木橡木', hex: '#D9C3A3' },
        { name: '暖焦糖木', hex: '#A6754B' }
      ],
      keyTag: '免組裝',
      dimensions: '寬 80 × 深 48 × 高 33 cm（折疊後厚度僅 8 cm）',
      spaceAdvice: '租屋客廳或 15–22 坪沙發前最佳比例，不佔走道且可隨時收折清出拍攝空間。',
      material: '進口白橡木貼皮桌板＋圓潤導角封邊＋安全鎖扣折疊木腳',
      lightingRef: '3000K 柔暖光下呈柔和蜂蜜橡木色',
      shippingType: 'large',
      shippingLabel: '大型暖木家具專車（NT$ 350／滿 NT$ 8,000 免運）',
      assembly: '完全免組裝，開箱展開鎖定腳架即可使用',
      leadTime: '現貨 2–3 個工作天出貨',
      image: './images/prod-05.jpg',
      featured: false
    },
    {
      id: 'p06',
      name: '實木多層桌面增高收納架',
      source: 'curated',
      sourceLabel: '嚴選進貨',
      category: 'furniture',
      categoryLabel: '暖木家具與層架',
      price: 1150,
      swatches: [
        { name: '暖焦糖木', hex: '#A6754B' },
        { name: '淺原木橡木', hex: '#D9C3A3' }
      ],
      keyTag: '租屋桌面必備',
      dimensions: '寬 54 × 深 21 × 高 28 cm',
      spaceAdvice: '適合寬度 90 cm 以上書桌，垂直收納陶杯、書本與筆筒，微極繁卻不顯凌亂。',
      material: '天然實木板材＋防潑水霧面漆面',
      lightingRef: '3000K–4000K 書桌工作光源下木紋溫潤自然',
      shippingType: 'standard',
      shippingLabel: '一般選物宅配（NT$ 120／滿 NT$ 2,500 免運）',
      assembly: '內附六角板手，簡易鎖螺絲約 10 分鐘完成',
      leadTime: '現貨 2–3 個工作天出貨',
      image: './images/prod-06.jpg',
      featured: false
    },
    {
      id: 'p07',
      name: '復古琥珀玻璃蘑菇氣氛小夜燈',
      source: 'curated',
      sourceLabel: '嚴選進貨',
      category: 'lighting',
      categoryLabel: '氛圍燈具',
      price: 1490,
      swatches: [
        { name: '琥珀焦糖', hex: '#A6754B' },
        { name: '深胡桃棕', hex: '#5C3D2E' }
      ],
      keyTag: '2700K 暖光',
      dimensions: '直徑 19 × 高 23 cm',
      spaceAdvice: '桌面角落與拍攝補光神器，小體積不佔空間，點亮即有韓系咖啡廳氛圍。',
      material: '一體吹製琥珀色透光玻璃＋三段觸控調光燈座',
      lightingRef: '內建 2700K 暖光燈絲燈泡，玻璃色澤隨環境明暗呈現琥珀光暈',
      shippingType: 'large',
      shippingLabel: '易碎專車加強包裝（NT$ 350／滿 NT$ 8,000 免運）',
      assembly: '開箱免組裝，插電即用（附台灣規格轉接頭）',
      leadTime: '現貨 2–3 個工作天出貨',
      image: './images/prod-07.jpg',
      featured: true
    },
    {
      id: 'p08',
      name: '無線充電夾式暖光閱讀壁燈',
      source: 'curated',
      sourceLabel: '嚴選進貨',
      category: 'lighting',
      categoryLabel: '氛圍燈具',
      price: 980,
      swatches: [
        { name: '奶油霧白', hex: '#E8E0D5' },
        { name: '淺原木點綴', hex: '#D9C3A3' }
      ],
      keyTag: '免釘牆',
      dimensions: '燈頭直徑 9 × 軟管長 34 cm（最大夾持厚度 5 cm）',
      spaceAdvice: '專為無床頭插座或不能鑽牆的租屋套房設計，可直接夾於床板或層架側緣。',
      material: '霧面烤漆鋁合金燈頭＋止滑矽膠夾具＋USB-C 充電鋰電池',
      lightingRef: '支援 2700K / 3500K / 4000K 三段色溫切換，兼顧閱讀與拍照',
      shippingType: 'standard',
      shippingLabel: '一般選物宅配（NT$ 120／滿 NT$ 2,500 免運）',
      assembly: '完全免釘牆、免組裝，充飽電可無線續航約 12 小時',
      leadTime: '現貨 2–3 個工作天出貨',
      image: './images/prod-08.jpg',
      featured: false
    },
    {
      id: 'p09',
      name: '仿真琴葉榕配編織草籃（高 90cm）',
      source: 'curated',
      sourceLabel: '嚴選進貨',
      category: 'planters',
      categoryLabel: '植栽與花器',
      price: 1850,
      swatches: [
        { name: '復古苔蘚綠', hex: '#556B4E' },
        { name: '自然草編原色', hex: '#D9C3A3' }
      ],
      keyTag: '零照顧植栽感',
      dimensions: '總高 90 × 冠幅約 45 cm（草籃直徑 25 cm）',
      spaceAdvice: '採光不足套房或忙碌上班族救星，擺放沙發旁或鏡頭邊緣瞬間拉出立體綠意。',
      material: '高擬真手感過膠葉片＋可微調枝幹＋手工天然海草編織肚籃',
      lightingRef: '4000K 自然光與 2700K 暖光下葉脈皆具啞光真實感不反塑膠光',
      shippingType: 'large',
      shippingLabel: '大型植栽專車配送（NT$ 350／滿 NT$ 8,000 免運）',
      assembly: '開箱後依喜好微調展開葉片角度並套入編織草籃即可',
      leadTime: '現貨 2–3 個工作天出貨',
      image: './images/prod-09.jpg',
      featured: true
    },
    {
      id: 'p10',
      name: '復古琥珀波紋玻璃花器',
      source: 'curated',
      sourceLabel: '嚴選進貨',
      category: 'planters',
      categoryLabel: '植栽與花器',
      price: 720,
      swatches: [
        { name: '琥珀焦糖', hex: '#A6754B' },
        { name: '復古苔蘚綠', hex: '#556B4E' }
      ],
      keyTag: '易碎加強包',
      dimensions: '口徑 8 × 瓶肚 12 × 高 21 cm',
      spaceAdvice: '插上 2–3 支尤加利葉或鮮花即可成為書桌與餐桌視覺焦點，小桌面不佔位。',
      material: '加厚手工吹製直紋琥珀色玻璃',
      lightingRef: '日光斜射時會於木桌面投射溫暖琥珀光紋',
      shippingType: 'standard',
      shippingLabel: '一般選物宅配・加強防撞（NT$ 120／滿 NT$ 2,500 免運）',
      assembly: '開箱即用，建議搭配高 30–40 cm 花材或乾燥枝條',
      leadTime: '現貨 2–3 個工作天出貨',
      image: './images/prod-10.jpg',
      featured: false
    },
    {
      id: 'p11',
      name: '奶油格紋厚織棉麻沙發蓋毯',
      source: 'curated',
      sourceLabel: '嚴選進貨',
      category: 'decor',
      categoryLabel: '復古擺飾與織品',
      price: 1350,
      swatches: [
        { name: '暖奶油米白', hex: '#E8E0D5' },
        { name: '復古焦糖線', hex: '#5C3D2E' }
      ],
      keyTag: '換季快速改色',
      dimensions: '長 165 × 寬 130 cm（含手工流蘇）',
      spaceAdvice: '覆蓋租屋房東舊沙發或單椅最快速的做法，5 秒切換韓系奶油暖木調性。',
      material: '70% 精梳棉＋30% 亞麻厚實提花梭織（可套洗衣袋柔洗）',
      lightingRef: '奶油米底配細胡桃格紋，在 2700K 暖光下呈現溫柔燕麥色調',
      shippingType: 'standard',
      shippingLabel: '一般選物宅配（NT$ 120／滿 NT$ 2,500 免運）',
      assembly: '開箱即用，可作沙發蓋毯、單椅披毯或床尾裝飾巾',
      leadTime: '現貨 2–3 個工作天出貨',
      image: './images/prod-11.jpg',
      featured: false
    },
    {
      id: 'p12',
      name: '復古胡桃木框無框感掛鏡',
      source: 'curated',
      sourceLabel: '嚴選進貨',
      category: 'decor',
      categoryLabel: '復古擺飾與織品',
      price: 1580,
      swatches: [
        { name: '復古胡桃木', hex: '#5C3D2E' },
        { name: '淺原木橡木', hex: '#D9C3A3' }
      ],
      keyTag: '免釘牆掛勾',
      dimensions: '寬 42 × 高 64 × 框厚 2.2 cm（重量約 2.6 kg）',
      spaceAdvice: '小坪數空間放大神器！掛於玄關或倚靠於桌面／床邊皆能引入窗外光線層次。',
      material: '纖細胡桃實木收邊框＋高清晰防爆安全銀鏡（背面附防濺膜）',
      lightingRef: '纖細深木框在各種色溫下皆能穩住畫面邊界感',
      shippingType: 'large',
      shippingLabel: '易碎專車加強包裝（NT$ 350／滿 NT$ 8,000 免運）',
      assembly: '隨附租屋無痕掛勾組與一般壁掛螺絲，可直掛亦可落地斜靠',
      leadTime: '現貨 2–3 個工作天出貨',
      image: './images/prod-12.jpg',
      featured: false
    }
  ];

  const PROPOSALS = [
    {
      id: 'pr01',
      title: '8 坪租屋套房的午後奶油暖木角落',
      scale: 'small',
      scaleLabel: '小坪數整區改造',
      area: '8 坪',
      budget: 'NT$ 9,800',
      lightingTemp: '2700K 暖黃光',
      isVip: false,
      featured: true,
      image: './images/prop-01.jpg',
      designNotes:
        '針對租屋套房無法大動裝潢的限制，以「免釘牆胡桃木層架」拉出牆面視覺層次，下方用奶油百褶桌燈鎖定 2700K 暖光焦點，再以奶油格紋蓋毯柔化單椅線條，微極繁卻依然留有大片奶油牆呼吸感。',
      items: [
        { type: 'product', productId: 'p01', note: '牆面免釘牆層架主角' },
        { type: 'product', productId: 'p03', note: '2700K 暖光氛圍核心' },
        { type: 'product', productId: 'p11', note: '單椅覆蓋快速統一色調' },
        {
          type: 'external',
          name: '胡桃木復古黑膠唱盤機',
          store: '合作影音選物賣場',
          note: '本案氛圍搭配示範（本站未販售，提供外部連結參考）',
          url: 'https://www.pinkoi.com/search?q=wood+turntable'
        }
      ]
    },
    {
      id: 'pr02',
      title: '免釘牆也能微極繁：6 坪套房植栽床邊區',
      scale: 'small',
      scaleLabel: '小坪數整區改造',
      area: '6 坪',
      budget: 'NT$ 7,500',
      lightingTemp: '2700K 暖黃光',
      isVip: false,
      featured: false,
      image: './images/prop-02.jpg',
      designNotes:
        '6 坪房間床側走道通常只有 50 cm，我們挑選 45 cm 窄身焦糖邊櫃，搭配無線夾式閱讀壁燈免除牽線與釘牆煩惱；用高低錯落的霧面手作陶盆疊出綠意，斜靠胡桃木框鏡延伸空間景深。',
      items: [
        { type: 'product', productId: 'p02', note: '45cm 窄身床頭收納主力' },
        { type: 'product', productId: 'p08', note: '夾式免釘牆睡前補光' },
        { type: 'product', productId: 'p04', note: '雙尺寸陶盆堆疊綠意層次' },
        { type: 'product', productId: 'p12', note: '視覺延伸放大套房空間' },
        {
          type: 'external',
          name: '燕麥色水洗純亞麻床包組',
          store: '合作織品選物店',
          note: '床面奶油低飽和基底搭配（本站未販售）',
          url: 'https://www.pinkoi.com/search?q=oatmeal+linen+bedding'
        }
      ]
    },
    {
      id: 'pr03',
      title: '創作者的韓系復古居家拍攝書桌',
      scale: 'desk',
      scaleLabel: '桌面與局部角落佈置',
      area: '2 坪角落',
      budget: 'NT$ 4,600',
      lightingTemp: '3000K 柔暖光',
      isVip: false,
      featured: true,
      image: './images/prop-03.jpg',
      designNotes:
        '專為喜歡在家拍攝桌面照與日常 Reels 的創作者規劃：以實木多層架建立「左高右低」的黃金三角構圖，右側擺上琥珀玻璃蘑菇燈與直紋琥珀花器，讓自然窗光與暖燈泡交會出迷人琥珀光影。',
      items: [
        { type: 'product', productId: 'p06', note: '垂直收納兼顧鏡頭背景層次' },
        { type: 'product', productId: 'p07', note: '琥珀玻璃點亮拍攝暖焦點' },
        { type: 'product', productId: 'p10', note: '插上尤加利葉增加自然線條' },
        {
          type: 'external',
          name: '復古奶油綠鍵帽無線機械鍵盤',
          store: '合作 3C 風格選品',
          note: '呼應奶油與苔蘚綠桌面色票（本站未販售）',
          url: 'https://www.pinkoi.com/search?q=retro+mechanical+keyboard'
        }
      ]
    },
    {
      id: 'pr04',
      title: '玄關 1 坪暖木迎賓與香氛植栽角',
      scale: 'desk',
      scaleLabel: '桌面與局部角落佈置',
      area: '1 坪角落',
      budget: 'NT$ 3,900',
      lightingTemp: '2700K 暖黃光',
      isVip: false,
      featured: false,
      image: './images/prop-04.jpg',
      designNotes:
        '小玄關不需要厚重鞋櫃，一面纖細胡桃木框掛鏡加上 60 cm 免釘牆層架，即可完成出門整裝、收納鑰匙香氛與擺放小陶盆植栽的三重機能，推開門第一眼就是療癒暖木氛圍。',
      items: [
        { type: 'product', productId: 'p01', note: '鑰匙與香氛免釘牆收納台' },
        { type: 'product', productId: 'p04', note: '霧面暖陶盆增添迎賓綠意' },
        { type: 'product', productId: 'p12', note: '出門整理儀容與採光反射' },
        {
          type: 'external',
          name: '手工胡桃木底座火山岩擴香石',
          store: '合作香氛工作室',
          note: '玄關木質調氣味搭配（本站未販售）',
          url: 'https://www.pinkoi.com/search?q=wood+aroma+diffuser+stone'
        }
      ]
    },
    {
      id: 'pr05',
      title: '18 坪首購小宅：暖核桃與綠意客廳提案',
      scale: 'large',
      scaleLabel: '大型空間軟裝',
      area: '18 坪',
      budget: 'NT$ 26,500',
      lightingTemp: '3000K 柔暖光',
      isVip: false,
      featured: true,
      image: './images/prop-05.jpg',
      designNotes:
        '以低彩度奶油布沙發為大面積背景，利用韓系折疊原木茶几保持客廳動線彈性；窗邊立起 90 cm 琴葉榕草籃拉高垂直綠意，再以格紋棉麻蓋毯與奶油百褶桌燈收斂整體暖木色溫。',
      items: [
        { type: 'product', productId: 'p05', note: '可折疊原木茶几保有寬敞動線' },
        { type: 'product', productId: 'p09', note: '90cm 琴葉榕建立垂直綠意焦點' },
        { type: 'product', productId: 'p11', note: '格紋蓋毯增添復古織品質感' },
        { type: 'product', productId: 'p03', note: '沙發邊几夜間溫潤照明' },
        {
          type: 'external',
          name: '首爾簡約低背奶油三人布沙發',
          store: '合作大型家具品牌',
          note: '本案大型主沙發參考（本站未販售）',
          url: 'https://www.pinkoi.com/search?q=cream+fabric+sofa'
        }
      ]
    },
    {
      id: 'pr06',
      title: '20 坪老屋翻新工作室的復古會客區',
      scale: 'large',
      scaleLabel: '大型空間軟裝',
      area: '20 坪',
      budget: 'NT$ 32,000',
      lightingTemp: '4000K 自然暖白',
      isVip: false,
      featured: false,
      image: './images/prop-06.jpg',
      designNotes:
        '為個人工作室與品牌主理人打造的 4000K 自然光會客拍攝區：結合焦糖木紋櫃體與原木低桌，透過大型琴葉榕與琥珀波紋花器柔化老屋建築線條，白天不開燈也超上鏡。',
      items: [
        { type: 'product', productId: 'p02', note: '焦糖木紋收納樣品與雜誌' },
        { type: 'product', productId: 'p05', note: '機動會客與商品平拍工作桌' },
        { type: 'product', productId: 'p09', note: '零照顧大型綠植填補牆角' },
        { type: 'product', productId: 'p10', note: '桌景鮮花點綴提升訪客印象' },
        {
          type: 'external',
          name: '復古藤編實木扶手會客椅',
          store: '合作原木家具選物',
          note: '搭配茶几之實木單椅參考（本站未販售）',
          url: 'https://www.pinkoi.com/search?q=rattan+wood+chair'
        }
      ]
    },
    {
      id: 'pr07',
      title: '【VIP 延伸】10 坪居家拍攝高質感光影動線拆解',
      scale: 'small',
      scaleLabel: '小坪數整區改造',
      area: '10 坪',
      budget: 'NT$ 16,200',
      lightingTemp: '2700K + 4000K 混光',
      isVip: true,
      featured: false,
      image: './images/prop-07.jpg',
      designNotes:
        'VIP 設計師光影秘訣：白天讓 4000K 窗光穿透亞麻紗簾作主漫射光，室內同時點亮 2700K 奶油百褶桌燈與琥珀蘑菇燈製造前中後景暖光漸層，手機直出即可拍出韓劇雜誌感。',
      items: [
        { type: 'product', productId: 'p01', note: '中景牆面免釘牆展示架' },
        { type: 'product', productId: 'p03', note: '主體 2700K 柔和補光' },
        { type: 'product', productId: 'p07', note: '前景琥珀光暈點綴' },
        { type: 'product', productId: 'p09', note: '窗邊投射自然葉影層次' },
        {
          type: 'external',
          name: '透光不透影燕麥亞麻紗簾',
          store: '合作窗簾訂製品牌',
          note: '柔化直射日光的拍攝秘密武器（本站未販售）',
          url: 'https://www.pinkoi.com/search?q=sheer+linen+curtain'
        }
      ]
    },
    {
      id: 'pr08',
      title: '【VIP 延伸】22 坪微極繁收藏家客餐廳全室配色表',
      scale: 'large',
      scaleLabel: '大型空間軟裝',
      area: '22 坪',
      budget: 'NT$ 38,000',
      lightingTemp: '2700K 暖黃光',
      isVip: true,
      featured: false,
      image: './images/prop-08.jpg',
      designNotes:
        'VIP 全室微極繁比例公式：遵守「60% 奶油米白大面留白 × 30% 焦糖與深胡桃暖木 × 10% 苔蘚植栽綠與陶釉細節」，即使擺滿唱片、書籍與植栽依然清爽耐看、零雜物感。',
      items: [
        { type: 'product', productId: 'p02', note: '胡桃焦糖木主收納量體' },
        { type: 'product', productId: 'p05', note: '淺橡木低桌平衡深木厚重感' },
        { type: 'product', productId: 'p04', note: '10% 陶釉與植栽細節呼應' },
        { type: 'product', productId: 'p11', note: '格紋軟質織品串聯客餐廳' },
        { type: 'product', productId: 'p12', note: '反射餐廳吊燈加倍溫潤光感' },
        {
          type: 'external',
          name: '低飽和焦糖摩洛哥平織復古地毯',
          store: '合作地毯選物品牌',
          note: '劃分客廳軟裝區塊邊界（本站未販售）',
          url: 'https://www.pinkoi.com/search?q=vintage+woven+rug'
        }
      ]
    }
  ];

  /* ---------- 2. 狀態與持久化管理 (localStorage) ---------- */

  const STORAGE_KEYS = {
    cart: 'zipp_cozy_cart',
    vip: 'zipp_cozy_vip',
    coupon: 'zipp_cozy_coupon'
  };

  const VIP_PASSCODE = 'ZIPPVIP';
  const VIP_COUPON = 'ZIPP100';
  const COUPON_DISCOUNT = 100;

  function safeStorageGet(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw !== null ? raw : fallback;
    } catch {
      return fallback;
    }
  }

  function safeStorageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      /* 忽略隱私模式寫入限制 */
    }
  }

  const state = {
    cart: (() => {
      try {
        const parsed = JSON.parse(safeStorageGet(STORAGE_KEYS.cart, '[]'));
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    })(),
    isVip: safeStorageGet(STORAGE_KEYS.vip, 'false') === 'true',
    couponCode: safeStorageGet(STORAGE_KEYS.coupon, ''),
    cartMode: 'cart', // 'cart' | 'checkout' | 'success'
    lastOrder: null,
    shopFilter: { source: 'all', category: 'all', sort: 'default' },
    proposalScale: 'all'
  };

  function saveCart() {
    safeStorageSet(STORAGE_KEYS.cart, JSON.stringify(state.cart));
    updateCartBadge();
  }

  function setVipStatus(enabled) {
    state.isVip = Boolean(enabled);
    safeStorageSet(STORAGE_KEYS.vip, state.isVip ? 'true' : 'false');
  }

  function setCoupon(code) {
    state.couponCode = code;
    safeStorageSet(STORAGE_KEYS.coupon, code);
  }

  /* ---------- 3. 通用工具函式 ---------- */

  function formatPrice(amount) {
    return `NT$ ${Number(amount).toLocaleString('zh-TW')}`;
  }

  function getProductById(id) {
    return PRODUCTS.find((item) => item.id === id) || null;
  }

  function getProposalById(id) {
    return PROPOSALS.find((item) => item.id === id) || null;
  }

  function getRelatedProposalsForProduct(productId) {
    const product = getProductById(productId);
    const direct = PROPOSALS.filter(
      (pr) =>
        (!pr.isVip || state.isVip) &&
        pr.items.some((entry) => entry.type === 'product' && entry.productId === productId)
    );
    if (direct.length >= 2) return direct.slice(0, 2);

    // 補足同風格或同品類之公開提案，讓顧客能看到更多擺放靈感
    const existingIds = new Set(direct.map((pr) => pr.id));
    const fallback = PROPOSALS.filter((pr) => {
      if (existingIds.has(pr.id) || (pr.isVip && !state.isVip)) return false;
      if (!product) return true;
      return pr.items.some((entry) => {
        if (entry.type !== 'product') return false;
        const p = getProductById(entry.productId);
        return p && p.category === product.category;
      });
    });

    const merged = [...direct, ...fallback];
    if (merged.length < 2) {
      for (const pr of PROPOSALS) {
        if (!pr.isVip && !merged.some((m) => m.id === pr.id)) {
          merged.push(pr);
        }
        if (merged.length >= 2) break;
      }
    }
    return merged.slice(0, 2);
  }

  function generateOrderNumber(prefix) {
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `${prefix}-2026${rand}`;
  }

  function showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    window.requestAnimationFrame(() => toast.classList.add('is-visible'));
    window.setTimeout(() => {
      toast.classList.remove('is-visible');
      window.setTimeout(() => toast.remove(), 260);
    }, 2600);
  }

  function copyToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(successMsg))
        .catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const input = document.createElement('input');
    input.value = text;
    document.body.appendChild(input);
    input.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch {
      showToast(`折扣碼：${text}`);
    }
    input.remove();
  }

  /* ---------- 4. 購物車計算與抽屜渲染 ---------- */

  function addToCart(productId, qty = 1) {
    const product = getProductById(productId);
    if (!product) return;
    const existing = state.cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ id: productId, qty });
    }
    state.cartMode = 'cart';
    saveCart();
    renderCartDrawer();
    showToast(`已加入購物車：${product.name}`);
  }

  function updateCartQty(productId, delta) {
    const item = state.cart.find((c) => c.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.cart = state.cart.filter((c) => c.id !== productId);
    }
    saveCart();
    renderCartDrawer();
  }

  function removeFromCart(productId) {
    state.cart = state.cart.filter((c) => c.id !== productId);
    saveCart();
    renderCartDrawer();
  }

  function calculateCartTotals() {
    let subtotal = 0;
    let totalItems = 0;
    let hasLargeItem = false;

    for (const entry of state.cart) {
      const product = getProductById(entry.id);
      if (!product) continue;
      subtotal += product.price * entry.qty;
      totalItems += entry.qty;
      if (product.shippingType === 'large') hasLargeItem = true;
    }

    const threshold = hasLargeItem ? 8000 : 2500;
    const baseShipping = hasLargeItem ? 350 : 120;
    const shippingFee = totalItems === 0 ? 0 : subtotal >= threshold ? 0 : baseShipping;
    const shippingModeLabel = hasLargeItem ? '大型暖木家具／易碎專車' : '一般選物宅配';
    const discount =
      totalItems > 0 && state.couponCode.toUpperCase() === VIP_COUPON ? COUPON_DISCOUNT : 0;
    const total = Math.max(0, subtotal + shippingFee - discount);
    const remainingForFree = Math.max(0, threshold - subtotal);
    const progressPercent = totalItems === 0 ? 0 : Math.min(100, Math.round((subtotal / threshold) * 100));

    return {
      subtotal,
      totalItems,
      hasLargeItem,
      threshold,
      shippingFee,
      shippingModeLabel,
      discount,
      total,
      remainingForFree,
      progressPercent
    };
  }

  function updateCartBadge() {
    const badge = document.getElementById('cartCount');
    if (!badge) return;
    const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
    badge.textContent = String(count);
  }

  function openCartDrawer() {
    const backdrop = document.getElementById('cartBackdrop');
    if (!backdrop) return;
    renderCartDrawer();
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closeCartDrawer() {
    const backdrop = document.getElementById('cartBackdrop');
    if (!backdrop) return;
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    if (!document.getElementById('detailModalBackdrop')?.classList.contains('is-open')) {
      document.body.classList.remove('no-scroll');
    }
    if (state.cartMode === 'success') {
      state.cartMode = 'cart';
    }
  }

  function renderCartDrawer() {
    const bodyEl = document.getElementById('cartBody');
    const footEl = document.getElementById('cartFoot');
    if (!bodyEl || !footEl) return;

    const totals = calculateCartTotals();

    // 狀態三：模擬訂購完成畫面
    if (state.cartMode === 'success' && state.lastOrder) {
      const ord = state.lastOrder;
      bodyEl.innerHTML = `
        <div class="form-success-card">
          <span class="eyebrow" style="margin-bottom:4px;">Order Confirmed (Demo)</span>
          <h3 class="form-success-card__title">模擬訂單已成立！</h3>
          <span class="form-success-card__code">訂單編號：${ord.orderNo}</span>
          <p style="font-size:13px;color:var(--color-text);margin-bottom:10px;">
            感謝 <strong>${escapeHtml(ord.name)}</strong> 的選購！系統已記錄您的選物清單，此頁面為純前端電商結帳互動展示（不會實際扣款）。
          </p>
          <ul class="info-card__list" style="margin-top:8px;">
            <li>• 訂購件數：共 ${ord.itemCount} 件商品</li>
            <li>• 配送模式：${ord.shippingModeLabel}${ord.stairCarry ? '（含 3F+ 無電梯搬運備註）' : ''}</li>
            <li>• 試算應付總額：<strong>${formatPrice(ord.total)}</strong></li>
            <li>• 通知信箱：${escapeHtml(ord.email)}</li>
          </ul>
        </div>
      `;
      footEl.innerHTML = `
        <button type="button" class="btn btn--primary btn--full" id="cartContinueBtn">繼續逛精選商品</button>
      `;
      document.getElementById('cartContinueBtn')?.addEventListener('click', () => {
        state.cartMode = 'cart';
        closeCartDrawer();
      });
      return;
    }

    // 空購物車
    if (totals.totalItems === 0) {
      bodyEl.innerHTML = `
        <div style="text-align:center;padding:48px 12px;color:var(--color-text-muted);">
          <p style="font-size:15px;font-weight:700;color:var(--color-primary);margin-bottom:8px;">購物車目前是空的</p>
          <p style="font-size:13px;margin-bottom:20px;">逛逛韓系暖木提案或精選選物，把心動的單品放進來試算運費吧！</p>
          <a href="./shop.html" class="btn btn--outline btn--sm">前往精選商品</a>
        </div>
      `;
      footEl.innerHTML = '';
      return;
    }

    // 狀態二：模擬結帳表單
    if (state.cartMode === 'checkout') {
      bodyEl.innerHTML = `
        <div style="margin-bottom:14px;">
          <button type="button" class="text-link" id="backToCartBtn">← 返回修改購物車清單</button>
        </div>
        <h3 style="font-size:16px;color:var(--color-primary);margin-bottom:12px;">填寫模擬收件資訊</h3>
        <form class="checkout-form" id="checkoutForm" novalidate>
          <div class="form-field">
            <label class="form-label" for="coName">收件人姓名<span class="req">*</span></label>
            <input class="form-control" id="coName" type="text" placeholder="請輸入真實姓名" required>
            <span class="field-error" id="err-coName"></span>
          </div>
          <div class="form-field">
            <label class="form-label" for="coPhone">聯絡手機<span class="req">*</span></label>
            <input class="form-control" id="coPhone" type="tel" placeholder="例如 0912-345-678" required>
            <span class="field-error" id="err-coPhone"></span>
          </div>
          <div class="form-field">
            <label class="form-label" for="coEmail">電子信箱<span class="req">*</span></label>
            <input class="form-control" id="coEmail" type="email" placeholder="name@example.com" required>
            <span class="field-error" id="err-coEmail"></span>
          </div>
          <div class="form-field">
            <label class="form-label" for="coAddress">收件地址<span class="req">*</span></label>
            <input class="form-control" id="coAddress" type="text" placeholder="請輸入縣市、區域與街道門牌" required>
            <span class="field-error" id="err-coAddress"></span>
          </div>
          <label class="checkbox-row">
            <input type="checkbox" id="coStairCarry">
            <span>送達地點為無電梯公寓 3 樓（含）以上，需評估專人搬運（大型家具每層加收 NT$ 100，貨到另計）</span>
          </label>
        </form>
      `;

      footEl.innerHTML = `
        <div class="summary-rows">
          <div class="summary-row"><span>商品小計（${totals.totalItems} 件）</span><span>${formatPrice(totals.subtotal)}</span></div>
          <div class="summary-row"><span>${totals.shippingModeLabel}</span><span>${totals.shippingFee === 0 ? '免運' : formatPrice(totals.shippingFee)}</span></div>
          ${totals.discount > 0 ? `<div class="summary-row" style="color:var(--color-accent);"><span>VIP 折扣碼 (${VIP_COUPON})</span><span>-${formatPrice(totals.discount)}</span></div>` : ''}
          <div class="summary-row summary-row--total"><span>應付總計</span><span>${formatPrice(totals.total)}</span></div>
        </div>
        <button type="submit" form="checkoutForm" class="btn btn--accent btn--full">確認送出模擬訂單</button>
      `;

      document.getElementById('backToCartBtn')?.addEventListener('click', () => {
        state.cartMode = 'cart';
        renderCartDrawer();
      });

      const checkoutForm = document.getElementById('checkoutForm');
      checkoutForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        handleCheckoutSubmit(totals);
      });
      return;
    }

    // 狀態一：標準購物車列表
    const progressText =
      totals.remainingForFree === 0
        ? `已達【${totals.shippingModeLabel}】免運門檻！`
        : `目前適用【${totals.shippingModeLabel}】，再加購 ${formatPrice(totals.remainingForFree)} 即享免運`;

    const itemsHtml = state.cart
      .map((entry) => {
        const product = getProductById(entry.id);
        if (!product) return '';
        return `
          <div class="cart-item">
            <img class="cart-item__img" src="${product.image}" alt="${escapeHtml(product.name)}">
            <div class="cart-item__info">
              <p class="cart-item__name">${escapeHtml(product.name)}</p>
              <p class="cart-item__meta">${formatPrice(product.price)} ・ ${product.shippingType === 'large' ? '大型／易碎專車' : '一般宅配'}</p>
              <div class="cart-item__controls">
                <div class="cart-mini-qty" aria-label="調整商品數量">
                  <button type="button" data-cart-dec="${product.id}" aria-label="減少數量">−</button>
                  <span>${entry.qty}</span>
                  <button type="button" data-cart-inc="${product.id}" aria-label="增加數量">+</button>
                </div>
                <button type="button" class="cart-remove-btn" data-cart-remove="${product.id}">移除</button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    bodyEl.innerHTML = `
      <div class="shipping-progress">
        <div>${progressText}</div>
        <div class="shipping-progress__bar" aria-hidden="true">
          <div class="shipping-progress__fill" style="width:${totals.progressPercent}%"></div>
        </div>
      </div>
      <div>${itemsHtml}</div>
    `;

    const couponApplied = state.couponCode.toUpperCase() === VIP_COUPON;
    footEl.innerHTML = `
      <div class="coupon-row">
        <input type="text" id="cartCouponInput" placeholder="輸入 VIP 優惠碼（例：ZIPP100）" value="${escapeHtml(state.couponCode)}" aria-label="輸入 VIP 優惠碼">
        <button type="button" class="btn btn--subtle btn--sm" id="applyCouponBtn">套用</button>
      </div>
      <div class="coupon-msg ${couponApplied ? 'coupon-msg--ok' : ''}" id="cartCouponMsg">
        ${couponApplied ? `已套用 VIP 專屬優惠碼 ${VIP_COUPON}，現折 NT$ 100` : ''}
      </div>
      <div class="summary-rows">
        <div class="summary-row"><span>商品小計（${totals.totalItems} 件）</span><span>${formatPrice(totals.subtotal)}</span></div>
        <div class="summary-row"><span>${totals.shippingModeLabel}</span><span>${totals.shippingFee === 0 ? '免運' : formatPrice(totals.shippingFee)}</span></div>
        ${totals.discount > 0 ? `<div class="summary-row" style="color:var(--color-accent);"><span>VIP 優惠折抵</span><span>-${formatPrice(totals.discount)}</span></div>` : ''}
        <div class="summary-row summary-row--total"><span>結帳試算總計</span><span>${formatPrice(totals.total)}</span></div>
      </div>
      <button type="button" class="btn btn--primary btn--full" id="startCheckoutBtn">前往模擬結帳</button>
    `;

    bodyEl.querySelectorAll('[data-cart-inc]').forEach((btn) => {
      btn.addEventListener('click', () => updateCartQty(btn.dataset.cartInc, 1));
    });
    bodyEl.querySelectorAll('[data-cart-dec]').forEach((btn) => {
      btn.addEventListener('click', () => updateCartQty(btn.dataset.cartDec, -1));
    });
    bodyEl.querySelectorAll('[data-cart-remove]').forEach((btn) => {
      btn.addEventListener('click', () => removeFromCart(btn.dataset.cartRemove));
    });

    document.getElementById('applyCouponBtn')?.addEventListener('click', () => {
      const input = document.getElementById('cartCouponInput');
      const msg = document.getElementById('cartCouponMsg');
      const val = (input?.value || '').trim().toUpperCase();
      if (!val) {
        setCoupon('');
        renderCartDrawer();
        return;
      }
      if (val === VIP_COUPON) {
        setCoupon(VIP_COUPON);
        renderCartDrawer();
        showToast('已套用 VIP 優惠碼 ZIPP100，現折 NT$ 100！');
      } else {
        setCoupon('');
        if (msg) {
          msg.className = 'coupon-msg coupon-msg--err';
          msg.textContent = '無效的優惠碼，可於「佈置提案」VIP 區領取體驗碼 ZIPP100。';
        }
      }
    });

    document.getElementById('startCheckoutBtn')?.addEventListener('click', () => {
      state.cartMode = 'checkout';
      renderCartDrawer();
    });
  }

  function handleCheckoutSubmit(totals) {
    const fields = [
      { id: 'coName', check: (v) => v.length >= 1, msg: '請輸入收件人姓名' },
      { id: 'coPhone', check: (v) => v.length >= 8, msg: '請輸入有效的聯絡手機號碼（至少 8 碼）' },
      { id: 'coEmail', check: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: '請輸入正確的 Email 格式' },
      { id: 'coAddress', check: (v) => v.length >= 6, msg: '請輸入完整的收件地址' }
    ];

    let firstInvalid = null;
    for (const f of fields) {
      const el = document.getElementById(f.id);
      const errEl = document.getElementById(`err-${f.id}`);
      const value = (el?.value || '').trim();
      if (!f.check(value)) {
        el?.setAttribute('aria-invalid', 'true');
        if (errEl) errEl.textContent = f.msg;
        if (!firstInvalid) firstInvalid = el;
      } else {
        el?.removeAttribute('aria-invalid');
        if (errEl) errEl.textContent = '';
      }
    }

    if (firstInvalid) {
      firstInvalid.focus();
      showToast('請完整填寫標示紅框之收件資訊');
      return;
    }

    state.lastOrder = {
      orderNo: generateOrderNumber('ZC'),
      name: document.getElementById('coName').value.trim(),
      email: document.getElementById('coEmail').value.trim(),
      stairCarry: Boolean(document.getElementById('coStairCarry')?.checked),
      itemCount: totals.totalItems,
      shippingModeLabel: totals.shippingModeLabel,
      total: totals.total
    };

    state.cart = [];
    setCoupon('');
    saveCart();
    state.cartMode = 'success';
    renderCartDrawer();
    showToast(`模擬訂單 ${state.lastOrder.orderNo} 已成立！`);
  }

  /* ---------- 5. 共用卡片 HTML 生成器 ---------- */

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderSwatchesHtml(swatches, showLabels = false) {
    return swatches
      .map(
        (s) => `
          <span style="display:inline-flex;align-items:center;gap:5px;" title="${escapeHtml(s.name)}">
            <span class="swatch-dot" style="background-color:${s.hex};"></span>
            ${showLabels ? `<span style="font-size:12px;color:var(--color-text-muted);">${escapeHtml(s.name)}</span>` : ''}
          </span>
        `
      )
      .join('');
  }

  function createProductCardHtml(product) {
    const badgeClass = product.source === 'original' ? 'badge--original' : 'badge--curated';
    return `
      <article class="product-card" data-product-id="${product.id}">
        <div class="product-card__media" data-open-product="${product.id}" role="button" tabindex="0" aria-label="檢視 ${escapeHtml(product.name)} 詳情">
          <img src="${product.image}" alt="${escapeHtml(product.name)} 自然光居家情境圖" loading="lazy">
          <span class="badge ${badgeClass} product-card__badge">${escapeHtml(product.sourceLabel)}</span>
        </div>
        <div class="product-card__body">
          <h3 class="product-card__title" data-open-product="${product.id}">${escapeHtml(product.name)}</h3>
          <div class="product-card__price-row">
            <span class="product-price">${formatPrice(product.price)}</span>
            <span class="attr-tag">${escapeHtml(product.keyTag)}</span>
          </div>
          <div class="swatch-row">
            <div class="swatches" aria-label="木色色調標示">${renderSwatchesHtml(product.swatches)}</div>
            <span style="font-size:11px;color:var(--color-text-muted);">${escapeHtml(product.categoryLabel)}</span>
          </div>
          <div class="product-card__actions">
            <button type="button" class="btn btn--primary btn--sm" style="flex:1;" data-add-cart="${product.id}">加入購物車</button>
            <button type="button" class="btn btn--subtle btn--sm" data-open-product="${product.id}">規格</button>
          </div>
        </div>
      </article>
    `;
  }

  function createProposalCardHtml(proposal, options = {}) {
    const locked = proposal.isVip && !state.isVip;
    const isHomeLink = Boolean(options.navigateToProposalsPage);
    const dataAttr = isHomeLink
      ? `data-goto-proposal="${proposal.id}"`
      : `data-open-proposal="${proposal.id}"`;

    return `
      <article class="proposal-card ${locked ? 'proposal-card--locked' : ''}" ${dataAttr} tabindex="0" role="button" aria-label="檢視佈置提案：${escapeHtml(proposal.title)}">
        <div class="proposal-card__media">
          <img src="${proposal.image}" alt="${escapeHtml(proposal.title)} 空間佈置實景" loading="lazy">
          <div class="proposal-card__badges">
            <span class="badge badge--scale">${escapeHtml(proposal.scaleLabel)}</span>
            ${proposal.isVip ? '<span class="badge badge--vip">VIP 延伸</span>' : ''}
          </div>
          ${
            locked
              ? `
              <div class="vip-lock-overlay">
                <span class="vip-lock-overlay__icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="5" y="11" width="14" height="10" rx="2"></rect>
                    <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
                  </svg>
                </span>
                <span class="vip-lock-overlay__title">VIP 專屬延伸風格提案</span>
                <span class="vip-lock-overlay__hint">開啟體驗模式即可解鎖完整清單與配色筆記</span>
              </div>
            `
              : ''
          }
        </div>
        <div class="proposal-card__body">
          <h3 class="proposal-card__title">${escapeHtml(proposal.title)}</h3>
          <div class="proposal-card__meta">
            <span>坪數：${escapeHtml(proposal.area)}</span>
            <span>預算：${escapeHtml(proposal.budget)}</span>
            <span>光線：${escapeHtml(proposal.lightingTemp)}</span>
          </div>
          <div class="proposal-card__footer">
            <span>${locked ? '點此體驗 VIP 解鎖' : `含 ${proposal.items.length} 件風格單品`}</span>
            <span>${locked ? '解鎖 →' : 'Shop the Look →'}</span>
          </div>
        </div>
      </article>
    `;
  }

  /* ---------- 6. 詳情彈窗 (商品詳情 & 提案 Shop the Look) ---------- */

  function openDetailModal(htmlContent) {
    const backdrop = document.getElementById('detailModalBackdrop');
    const body = document.getElementById('detailModalBody');
    if (!backdrop || !body) return;
    body.innerHTML = htmlContent;
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    backdrop.querySelector('.modal-dialog')?.scrollTo(0, 0);
  }

  function closeDetailModal() {
    const backdrop = document.getElementById('detailModalBackdrop');
    if (!backdrop) return;
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    if (!document.getElementById('cartBackdrop')?.classList.contains('is-open')) {
      document.body.classList.remove('no-scroll');
    }
  }

  function openProductModal(productId) {
    const product = getProductById(productId);
    if (!product) return;

    const badgeClass = product.source === 'original' ? 'badge--original' : 'badge--curated';
    const relatedProposals = getRelatedProposalsForProduct(product.id);
    const relatedHtml = relatedProposals
      .map(
        (pr) => `
          <a class="related-proposal-card" href="./proposals.html?proposal=${pr.id}">
            <img src="${pr.image}" alt="${escapeHtml(pr.title)}">
            <div>
              <p class="related-proposal-card__title">${escapeHtml(pr.title)}</p>
              <p class="related-proposal-card__meta">${escapeHtml(pr.area)} ・ ${escapeHtml(pr.lightingTemp)} → 查看擺法</p>
            </div>
          </a>
        `
      )
      .join('');

    const html = `
      <div class="modal-split">
        <div>
          <img class="modal-photo modal-photo--square" src="${product.image}" alt="${escapeHtml(product.name)} 實景圖">
        </div>
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="badge ${badgeClass}">${escapeHtml(product.sourceLabel)}</span>
            <span class="attr-tag">${escapeHtml(product.keyTag)}</span>
          </div>
          <h2 class="modal-title" id="detailModalTitle">${escapeHtml(product.name)}</h2>
          <p class="modal-price">${formatPrice(product.price)}</p>

          <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:4px;">
            <span style="font-size:12px;font-weight:700;color:var(--color-primary);">木色色點</span>
            <div class="swatches" style="gap:10px;">${renderSwatchesHtml(product.swatches, true)}</div>
          </div>

          <div class="color-notice-box">
            <strong>光源色差小提醒：</strong>不同光源下可能有些微色差，可參考官網燈具標示（${escapeHtml(product.lightingRef)}）。
          </div>

          <dl class="spec-list">
            <div class="spec-row"><dt>尺寸規格</dt><dd>${escapeHtml(product.dimensions)}</dd></div>
            <div class="spec-row"><dt>空間建議</dt><dd>${escapeHtml(product.spaceAdvice)}</dd></div>
            <div class="spec-row"><dt>材質工藝</dt><dd>${escapeHtml(product.material)}</dd></div>
            <div class="spec-row"><dt>配送方式</dt><dd>${escapeHtml(product.shippingLabel)}</dd></div>
            <div class="spec-row"><dt>組裝說明</dt><dd>${escapeHtml(product.assembly)}</dd></div>
            <div class="spec-row"><dt>出貨時程</dt><dd>${escapeHtml(product.leadTime)}</dd></div>
          </dl>

          <div class="qty-action-row">
            <div class="qty-control" aria-label="購買數量">
              <button type="button" class="qty-btn" id="modalQtyDec" aria-label="減少數量">−</button>
              <span class="qty-value" id="modalQtyVal">1</span>
              <button type="button" class="qty-btn" id="modalQtyInc" aria-label="增加數量">+</button>
            </div>
            <button type="button" class="btn btn--primary" style="flex:1;" id="modalAddCartBtn">加入購物車</button>
          </div>
        </div>
      </div>

      <div class="modal-sub-section">
        <h3 class="modal-sub-title">同款／類似單品的空間佈置靈感（點看不同擺法）</h3>
        <div class="related-proposals-grid">${relatedHtml}</div>
      </div>
    `;

    openDetailModal(html);

    let qty = 1;
    const qtyEl = document.getElementById('modalQtyVal');
    document.getElementById('modalQtyDec')?.addEventListener('click', () => {
      if (qty > 1) {
        qty -= 1;
        if (qtyEl) qtyEl.textContent = String(qty);
      }
    });
    document.getElementById('modalQtyInc')?.addEventListener('click', () => {
      qty += 1;
      if (qtyEl) qtyEl.textContent = String(qty);
    });
    document.getElementById('modalAddCartBtn')?.addEventListener('click', () => {
      addToCart(product.id, qty);
      closeDetailModal();
    });
  }

  function openProposalModal(proposalId) {
    const proposal = getProposalById(proposalId);
    if (!proposal) return;

    // 若點擊尚未解鎖的 VIP 提案，於彈窗內提供友善即時體驗解鎖
    if (proposal.isVip && !state.isVip) {
      const unlockHtml = `
        <div style="text-align:center;padding:24px 12px;">
          <span class="badge badge--vip" style="margin-bottom:12px;">zipp cozy VIP Club</span>
          <h2 class="modal-title" id="detailModalTitle">${escapeHtml(proposal.title)}</h2>
          <p style="font-size:14px;color:var(--color-text-muted);max-width:520px;margin:0 auto 20px;">
            本案為 VIP 深度延伸風格提案，包含進階光影動線拆解、完整單品配色清單，並隨附每月會員禮說明與 VIP 專屬折扣碼（<strong>${VIP_COUPON}</strong> 現折 NT$ 100）。
          </p>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn btn--accent" id="modalInstantVipBtn">一鍵開啟 VIP 體驗解鎖</button>
            <button type="button" class="btn btn--subtle" id="modalCancelVipBtn">先逛公開提案</button>
          </div>
        </div>
      `;
      openDetailModal(unlockHtml);
      document.getElementById('modalInstantVipBtn')?.addEventListener('click', () => {
        setVipStatus(true);
        renderProposalsPage();
        showToast('已開啟 VIP 體驗模式！專屬折扣碼 ZIPP100 已解鎖');
        openProposalModal(proposalId);
      });
      document.getElementById('modalCancelVipBtn')?.addEventListener('click', closeDetailModal);
      return;
    }

    const lookItemsHtml = proposal.items
      .map((entry) => {
        if (entry.type === 'product') {
          const p = getProductById(entry.productId);
          if (!p) return '';
          const badgeClass = p.source === 'original' ? 'badge--original' : 'badge--curated';
          return `
            <div class="look-item">
              <div class="look-item__left">
                <img class="look-item__thumb" src="${p.image}" alt="${escapeHtml(p.name)}">
                <div>
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:2px;">
                    <span class="badge ${badgeClass}">${escapeHtml(p.sourceLabel)}</span>
                    <span class="look-item__name">${escapeHtml(p.name)}</span>
                  </div>
                  <p class="look-item__sub">${formatPrice(p.price)} ・ ${escapeHtml(entry.note)}</p>
                </div>
              </div>
              <div class="look-item__actions">
                <a class="btn btn--subtle btn--sm" href="./shop.html?product=${p.id}">看詳情</a>
                <button type="button" class="btn btn--primary btn--sm" data-modal-add="${p.id}">加入購物車</button>
              </div>
            </div>
          `;
        }
        return `
          <div class="look-item">
            <div class="look-item__left">
              <span class="look-item__ext-icon" aria-hidden="true">外站</span>
              <div>
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:2px;">
                  <span class="badge badge--external">外部精選連結</span>
                  <span class="look-item__name">${escapeHtml(entry.name)}</span>
                </div>
                <p class="look-item__sub">${escapeHtml(entry.store)} ・ ${escapeHtml(entry.note)}</p>
              </div>
            </div>
            <div class="look-item__actions">
              <a class="btn btn--outline btn--sm" href="${entry.url}" target="_blank" rel="noopener noreferrer">前往合作賣場 ↗</a>
            </div>
          </div>
        `;
      })
      .join('');

    // 情境式 VIP 服務提示（符合使用者需求：點開看商品推薦與更多延伸風格時自然提示）
    const vipNudgeHtml = state.isVip
      ? `
        <div class="modal-vip-nudge">
          <div>
            <p class="modal-vip-nudge__title">VIP 會員體驗已啟用・本月會員禮領取中</p>
            <p class="modal-vip-nudge__desc">購物車輸入 <strong>${VIP_COUPON}</strong> 現折 NT$ 100；全站滿 NT$ 1,500 再贈手工亞麻杯墊乙入。</p>
          </div>
          <button type="button" class="btn btn--accent btn--sm" id="modalCopyCouponBtn">一鍵複製 ${VIP_COUPON}</button>
        </div>
      `
      : `
        <div class="modal-vip-nudge">
          <div>
            <p class="modal-vip-nudge__title">想看更多延伸角度、全室配色表與每月會員禮？</p>
            <p class="modal-vip-nudge__desc">開啟 zipp cozy VIP 體驗，立即解鎖 2 組深度風格提案並領取結帳折扣碼 ${VIP_COUPON}。</p>
          </div>
          <button type="button" class="btn btn--accent btn--sm" id="modalEnableVipBtn">開啟 VIP 體驗</button>
        </div>
      `;

    const html = `
      <div class="modal-split">
        <div>
          <img class="modal-photo modal-photo--portrait" src="${proposal.image}" alt="${escapeHtml(proposal.title)} 實景圖">
        </div>
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="badge badge--scale">${escapeHtml(proposal.scaleLabel)}</span>
            ${proposal.isVip ? '<span class="badge badge--vip">VIP 延伸提案</span>' : ''}
          </div>
          <h2 class="modal-title" id="detailModalTitle">${escapeHtml(proposal.title)}</h2>
          <dl class="spec-list">
            <div class="spec-row"><dt>空間坪數</dt><dd>${escapeHtml(proposal.area)}</dd></div>
            <div class="spec-row"><dt>預估預算</dt><dd>${escapeHtml(proposal.budget)}</dd></div>
            <div class="spec-row"><dt>燈具色溫</dt><dd>${escapeHtml(proposal.lightingTemp)}</dd></div>
          </dl>
          <p style="font-size:14px;color:var(--color-text-muted);line-height:1.75;margin-bottom:14px;">
            ${escapeHtml(proposal.designNotes)}
          </p>
          <div class="color-notice-box">
            <strong>燈光色溫搭配建議：</strong>本案實景以 ${escapeHtml(proposal.lightingTemp)} 呈現暖木層次，不同居家光源下可能有些微色差，可搭配下方單品木色色點選購。
          </div>
        </div>
      </div>

      <div class="modal-sub-section">
        <h3 class="modal-sub-title">Shop the Look｜本案使用單品清單</h3>
        <div class="look-list">${lookItemsHtml}</div>
        ${vipNudgeHtml}
      </div>
    `;

    openDetailModal(html);

    document.querySelectorAll('[data-modal-add]').forEach((btn) => {
      btn.addEventListener('click', () => addToCart(btn.dataset.modalAdd, 1));
    });

    document.getElementById('modalEnableVipBtn')?.addEventListener('click', () => {
      setVipStatus(true);
      if (document.body.dataset.page === 'proposals') {
        renderProposalsPage();
      }
      showToast('已開啟 VIP 體驗！已解鎖延伸提案與專屬折扣碼 ZIPP100');
      openProposalModal(proposalId);
    });

    document.getElementById('modalCopyCouponBtn')?.addEventListener('click', () => {
      copyToClipboard(VIP_COUPON, `已複製 VIP 折扣碼 ${VIP_COUPON}，可於購物車結帳折抵 NT$ 100`);
    });
  }

  /* ---------- 7. 各頁專屬初始化 ---------- */

  function bindProductCardEvents(container) {
    if (!container) return;
    container.querySelectorAll('[data-add-cart]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        addToCart(btn.dataset.addCart, 1);
      });
    });
    container.querySelectorAll('[data-open-product]').forEach((el) => {
      const handler = () => openProductModal(el.dataset.openProduct);
      el.addEventListener('click', handler);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handler();
        }
      });
    });
  }

  // 頁面一：首頁 (index.html)
  function initHomePage() {
    const propGrid = document.getElementById('homeProposalsGrid');
    if (propGrid) {
      const featuredProposals = PROPOSALS.filter((pr) => pr.featured && !pr.isVip).slice(0, 3);
      propGrid.innerHTML = featuredProposals
        .map((pr) => createProposalCardHtml(pr, { navigateToProposalsPage: true }))
        .join('');

      propGrid.querySelectorAll('[data-goto-proposal]').forEach((card) => {
        const go = () => {
          window.location.href = `./proposals.html?proposal=${card.dataset.gotoProposal}`;
        };
        card.addEventListener('click', go);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            go();
          }
        });
      });
    }

    const prodGrid = document.getElementById('homeProductsGrid');
    if (prodGrid) {
      const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 6);
      prodGrid.innerHTML = featuredProducts.map(createProductCardHtml).join('');
      bindProductCardEvents(prodGrid);
    }
  }

  // 頁面二：佈置提案頁 (proposals.html)
  function renderProposalsPage() {
    const publicGrid = document.getElementById('publicProposalsGrid');
    const countEl = document.getElementById('proposalResultCount');
    const vipControlEl = document.getElementById('vipControlContainer');
    const vipGrid = document.getElementById('vipProposalsGrid');
    if (!publicGrid) return;

    const publicList = PROPOSALS.filter(
      (pr) => !pr.isVip && (state.proposalScale === 'all' || pr.scale === state.proposalScale)
    );

    if (countEl) {
      countEl.textContent = `顯示 ${publicList.length} 組公開提案`;
    }

    publicGrid.innerHTML = publicList.map((pr) => createProposalCardHtml(pr)).join('');
    bindProposalCardEvents(publicGrid);

    // 渲染 VIP 控制區
    if (vipControlEl) {
      if (state.isVip) {
        vipControlEl.innerHTML = `
          <div class="vip-benefit-bar">
            <div>
              <p class="vip-benefit-bar__title">zipp cozy VIP 體驗模式已啟用</p>
              <p class="vip-benefit-bar__desc">
                已解鎖下方 2 組進階風格提案！本月會員禮：單筆滿 NT$ 1,500 隨箱附贈《手工亞麻杯墊乙入》，結帳輸入專屬折扣碼再折 NT$ 100。
              </p>
            </div>
            <div class="vip-coupon-box">
              <span class="coupon-pill">${VIP_COUPON}</span>
              <button type="button" class="btn btn--accent btn--sm" id="copyVipCouponBtn">一鍵複製折扣碼</button>
              <button type="button" class="btn btn--subtle btn--sm" id="resetVipBtn">切回一般訪客</button>
            </div>
          </div>
        `;
        document.getElementById('copyVipCouponBtn')?.addEventListener('click', () => {
          copyToClipboard(VIP_COUPON, `已複製 VIP 折扣碼 ${VIP_COUPON}！`);
        });
        document.getElementById('resetVipBtn')?.addEventListener('click', () => {
          setVipStatus(false);
          renderProposalsPage();
          showToast('已切回一般訪客視角');
        });
      } else {
        vipControlEl.innerHTML = `
          <div class="vip-panel">
            <div class="vip-panel__info">
              <h3 class="vip-panel__title">解鎖 VIP 延伸提案、每月會員禮與專屬折扣碼</h3>
              <p class="vip-panel__desc">
                輸入會員體驗碼 <strong>${VIP_PASSCODE}</strong> 或點擊一鍵體驗，即可立即瀏覽下方 2 組完整光影與配色提案並領取 NT$ 100 折價券。
              </p>
            </div>
            <div>
              <form class="vip-unlock-form" id="vipUnlockForm" novalidate>
                <input type="text" class="vip-code-input" id="vipCodeInput" placeholder="輸入體驗碼 ZIPPVIP" aria-label="輸入 VIP 體驗碼">
                <button type="submit" class="btn btn--outline btn--sm">輸入解鎖</button>
                <button type="button" class="btn btn--accent btn--sm" id="quickUnlockVipBtn">一鍵體驗 VIP</button>
              </form>
              <div class="field-error" id="err-vipCode" style="margin-top:4px;"></div>
            </div>
          </div>
        `;

        document.getElementById('vipUnlockForm')?.addEventListener('submit', (e) => {
          e.preventDefault();
          const input = document.getElementById('vipCodeInput');
          const err = document.getElementById('err-vipCode');
          const val = (input?.value || '').trim().toUpperCase();
          if (val === VIP_PASSCODE) {
            setVipStatus(true);
            renderProposalsPage();
            showToast('驗證成功！已解鎖 VIP 延伸提案與專屬折扣碼 ZIPP100');
          } else {
            if (err) err.textContent = `體驗碼錯誤，請輸入 ${VIP_PASSCODE} 或直接點選「一鍵體驗 VIP」`;
            input?.setAttribute('aria-invalid', 'true');
          }
        });

        document.getElementById('quickUnlockVipBtn')?.addEventListener('click', () => {
          setVipStatus(true);
          renderProposalsPage();
          showToast('已開啟 VIP 體驗模式！下方 2 組延伸提案已解鎖');
        });
      }
    }

    if (vipGrid) {
      const vipList = PROPOSALS.filter((pr) => pr.isVip);
      vipGrid.innerHTML = vipList.map((pr) => createProposalCardHtml(pr)).join('');
      bindProposalCardEvents(vipGrid);
    }
  }

  function bindProposalCardEvents(container) {
    container.querySelectorAll('[data-open-proposal]').forEach((card) => {
      const handler = () => openProposalModal(card.dataset.openProposal);
      card.addEventListener('click', handler);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handler();
        }
      });
    });
  }

  function initProposalsPage() {
    const filterGroup = document.getElementById('proposalScaleFilters');
    filterGroup?.querySelectorAll('[data-scale]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.proposalScale = btn.dataset.scale;
        filterGroup.querySelectorAll('[data-scale]').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        renderProposalsPage();
      });
    });

    renderProposalsPage();

    // 支援雙向 URL 參數自動開啟對應提案彈窗
    const params = new URLSearchParams(window.location.search);
    const targetProposalId = params.get('proposal');
    if (targetProposalId && getProposalById(targetProposalId)) {
      openProposalModal(targetProposalId);
    }
  }

  // 頁面三：精選商品頁 (shop.html)
  function renderShopProducts() {
    const grid = document.getElementById('shopProductsGrid');
    const countEl = document.getElementById('shopResultCount');
    if (!grid) return;

    const { source, category, sort } = state.shopFilter;
    let filtered = PRODUCTS.filter((p) => {
      const matchSource = source === 'all' || p.source === source;
      const matchCategory = category === 'all' || p.category === category;
      return matchSource && matchCategory;
    });

    if (sort === 'price-asc') {
      filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      filtered = [...filtered].sort((a, b) => b.price - a.price);
    }

    if (countEl) {
      countEl.textContent = `顯示 ${filtered.length} 件商品`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p>此分類組合目前沒有符合的商品，試試切換其他來源或品項篩選。</p>
          <button type="button" class="btn btn--outline btn--sm" id="resetShopFiltersBtn">重設所有篩選</button>
        </div>
      `;
      document.getElementById('resetShopFiltersBtn')?.addEventListener('click', resetShopFilters);
      return;
    }

    grid.innerHTML = filtered.map(createProductCardHtml).join('');
    bindProductCardEvents(grid);
  }

  function resetShopFilters() {
    state.shopFilter = { source: 'all', category: 'all', sort: 'default' };
    document.querySelectorAll('#sourceFilters [data-source]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.source === 'all');
    });
    document.querySelectorAll('#categoryFilters [data-category]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.category === 'all');
    });
    const sortEl = document.getElementById('shopSort');
    if (sortEl) sortEl.value = 'default';
    renderShopProducts();
  }

  function initShopPage() {
    const sourceGroup = document.getElementById('sourceFilters');
    sourceGroup?.querySelectorAll('[data-source]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.shopFilter.source = btn.dataset.source;
        sourceGroup.querySelectorAll('[data-source]').forEach((b) => b.classList.toggle('is-active', b === btn));
        renderShopProducts();
      });
    });

    const catGroup = document.getElementById('categoryFilters');
    catGroup?.querySelectorAll('[data-category]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.shopFilter.category = btn.dataset.category;
        catGroup.querySelectorAll('[data-category]').forEach((b) => b.classList.toggle('is-active', b === btn));
        renderShopProducts();
      });
    });

    const sortEl = document.getElementById('shopSort');
    sortEl?.addEventListener('change', () => {
      state.shopFilter.sort = sortEl.value;
      renderShopProducts();
    });

    renderShopProducts();

    // 支援從提案頁點進指定商品自動開啟商品詳情彈窗
    const params = new URLSearchParams(window.location.search);
    const targetProductId = params.get('product');
    if (targetProductId && getProductById(targetProductId)) {
      openProductModal(targetProductId);
    }
  }

  // 頁面四：運送與預約頁 (contact.html)
  function initContactPage() {
    // 1) FAQ 手風琴
    const faqList = document.getElementById('faqList');
    faqList?.querySelectorAll('.faq-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.faq-item');
        if (!item) return;
        const willOpen = !item.classList.contains('is-open');
        item.classList.toggle('is-open', willOpen);
        trigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
    });

    // 2) 軟裝諮詢預約表單驗證
    bindBookingForm();
  }

  function bindBookingForm() {
    const form = document.getElementById('bookingForm');
    if (!form) return;

    const rules = [
      { id: 'bookingName', test: (v) => v.length >= 1, msg: '請輸入您的姓名或稱呼' },
      { id: 'bookingEmail', test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: '請輸入正確的 Email 格式（例如 name@example.com）' },
      { id: 'bookingPhone', test: (v) => v.length >= 4, msg: '請輸入 LINE ID 或聯絡電話（至少 4 碼）' },
      { id: 'bookingSpace', test: (v) => v.length >= 1, msg: '請選擇您的空間類型與坪數' },
      { id: 'bookingBudget', test: (v) => v.length >= 1, msg: '請選擇預計軟裝預算範圍' },
      { id: 'bookingSlot', test: (v) => v.length >= 1, msg: '請選擇方便諮詢的時段' }
    ];

    // 輸入時即時清除該欄錯誤提示
    rules.forEach((rule) => {
      const el = document.getElementById(rule.id);
      const clearErr = () => {
        el?.removeAttribute('aria-invalid');
        const errEl = document.getElementById(`err-${rule.id}`);
        if (errEl) errEl.textContent = '';
      };
      el?.addEventListener('input', clearErr);
      el?.addEventListener('change', clearErr);
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let firstInvalid = null;

      for (const rule of rules) {
        const el = document.getElementById(rule.id);
        const errEl = document.getElementById(`err-${rule.id}`);
        const value = (el?.value || '').trim();
        if (!rule.test(value)) {
          el?.setAttribute('aria-invalid', 'true');
          if (errEl) errEl.textContent = rule.msg;
          if (!firstInvalid) firstInvalid = el;
        } else {
          el?.removeAttribute('aria-invalid');
          if (errEl) errEl.textContent = '';
        }
      }

      if (firstInvalid) {
        firstInvalid.focus();
        showToast('請檢查並補齊表單內標示的必填欄位');
        return;
      }

      const bookingData = {
        code: generateOrderNumber('BK'),
        name: document.getElementById('bookingName').value.trim(),
        email: document.getElementById('bookingEmail').value.trim(),
        phone: document.getElementById('bookingPhone').value.trim(),
        space: document.getElementById('bookingSpace').value,
        budget: document.getElementById('bookingBudget').value,
        slot: document.getElementById('bookingSlot').value,
        notes: document.getElementById('bookingNotes').value.trim()
      };

      const card = document.getElementById('bookingCard');
      if (!card) return;
      const originalFormHtml = card.innerHTML;

      card.innerHTML = `
        <div class="form-success-card">
          <span class="eyebrow" style="margin-bottom:6px;">Consultation Requested</span>
          <h3 class="form-success-card__title">我們已收到您的軟裝諮詢預約！</h3>
          <span class="form-success-card__code">預約編號：${bookingData.code}</span>
          <p style="font-size:14px;color:var(--color-text);margin-bottom:14px;">
            軟裝設計師將於 <strong>1–2 個工作天內</strong> 依您偏好的時段透過 Email 或 LINE 與您聯繫初談。
          </p>
          <dl class="spec-list" style="margin-bottom:18px;">
            <div class="spec-row"><dt>預約人</dt><dd>${escapeHtml(bookingData.name)}（${escapeHtml(bookingData.phone)}）</dd></div>
            <div class="spec-row"><dt>聯絡信箱</dt><dd>${escapeHtml(bookingData.email)}</dd></div>
            <div class="spec-row"><dt>空間條件</dt><dd>${escapeHtml(bookingData.space)}</dd></div>
            <div class="spec-row"><dt>預計預算</dt><dd>${escapeHtml(bookingData.budget)}</dd></div>
            <div class="spec-row"><dt>期望時段</dt><dd>${escapeHtml(bookingData.slot)}</dd></div>
            ${bookingData.notes ? `<div class="spec-row"><dt>需求備註</dt><dd>${escapeHtml(bookingData.notes)}</dd></div>` : ''}
          </dl>
          <button type="button" class="btn btn--outline btn--sm" id="resetBookingBtn">填寫另一筆預約</button>
        </div>
      `;

      showToast(`預約申請 ${bookingData.code} 已送出！`);

      document.getElementById('resetBookingBtn')?.addEventListener('click', () => {
        card.innerHTML = originalFormHtml;
        bindBookingForm();
      });
    });
  }

  /* ---------- 8. 全站共用事件綁定 & 啟動 ---------- */

  function initGlobalShell() {
    // 手機漢堡選單
    const menuToggle = document.getElementById('menuToggle');
    const siteNav = document.getElementById('siteNav');
    menuToggle?.addEventListener('click', () => {
      const willOpen = !siteNav?.classList.contains('is-open');
      siteNav?.classList.toggle('is-open', willOpen);
      menuToggle.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });

    siteNav?.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('is-open');
        menuToggle?.setAttribute('aria-expanded', 'false');
      });
    });

    // 購物車抽屜開關
    document.getElementById('cartTrigger')?.addEventListener('click', openCartDrawer);
    document.getElementById('cartClose')?.addEventListener('click', closeCartDrawer);
    document.getElementById('cartBackdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'cartBackdrop') closeCartDrawer();
    });

    // 詳情彈窗開關
    document.getElementById('detailModalClose')?.addEventListener('click', closeDetailModal);
    document.getElementById('detailModalBackdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'detailModalBackdrop') closeDetailModal();
    });

    // ESC 鍵關閉彈窗與選單
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (document.getElementById('cartBackdrop')?.classList.contains('is-open')) {
        closeCartDrawer();
      } else if (document.getElementById('detailModalBackdrop')?.classList.contains('is-open')) {
        closeDetailModal();
      } else if (siteNav?.classList.contains('is-open')) {
        siteNav.classList.remove('is-open');
        menuToggle?.setAttribute('aria-expanded', 'false');
      }
    });

    updateCartBadge();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initGlobalShell();

    const page = document.body.dataset.page;
    if (page === 'home') initHomePage();
    if (page === 'proposals') initProposalsPage();
    if (page === 'shop') initShopPage();
    if (page === 'contact') initContactPage();
  });
})();
