/* 阿公阿嬤的料理教室 第二集 — 題庫（6 食材 × 2 道，台灣常見料理）
 * 欄位同第一集：配料順序＝低鑑別度 → 高鑑別度；hint2＝口感、hint3＝場合。
 * opts／ans／odd 的規則見 questions.js 最後的說明。
 * 故事內容都是常見說法〔民〕，沒有寫年代、數字等需要查證的細節。
 */
(function(){
const D = (name, img) => ({ name, img });
window.GROUPS2 = [
  {
    id: "daikon", name: "白蘿蔔", img: "daikon",
    intro: "台語叫「菜頭」，冬天盛產最甜，煮湯、做粿、曬菜脯都行。",
    dishes: [
      {
        name: "菜頭排骨湯", img: "radish-pork-soup", level: "暖身",
        ings: [D("薑片","ginger-slices"), D("芹菜珠","celery-bits"), D("排骨","pork-ribs-raw")],
        hint2: "清清甜甜的一碗湯，蘿蔔燉到半透明",
        hint3: "冬天家裡常煮，便當店也會附一碗",
        story: "冬天的白蘿蔔最甜，跟排骨一起慢慢燉，蘿蔔吸飽肉香，一咬就出汁。最後撒一點芹菜珠，湯頭更清香。",
        ans: 2, opts: [D("蘿蔔絲餅","radish-pastry"), D("菜脯蛋","radish-omelet")],
      },
      {
        name: "蘿蔔糕", img: "turnip-cake", level: "進階",
        ings: [D("紅蔥頭","shallot"), D("蝦米","dried-shrimp"), D("在來米漿","rice-batter"), D("蒸籠","steamer")],
        hint2: "煎得外皮金黃、裡面軟嫩，沾醬油膏",
        hint3: "過年家家戶戶蒸一籠，早餐店也有",
        story: "台語叫「菜頭粿」。菜頭諧音「彩頭」，過年蒸一籠，討個「好彩頭」。平常早餐店煎兩片，淋上醬油膏。",
        ans: 0, opts: [D("菜頭排骨湯","radish-pork-soup"), D("蘿蔔絲餅","radish-pastry")],
      },
    ],
    odd: { pos: 1, bad: D("鳳梨","pineapple"), items: [D("在來米漿","rice-batter"), D("蝦米","dried-shrimp"), D("紅蔥頭","shallot")] },
    talk: {
      q: "過年的菜頭粿，你家是自己蒸、還是去市場買？",
      ext: [D("菜脯","preserved-radish"), D("蘿蔔絲餅","radish-pastry")],
    },
  },
  {
    id: "bamboo", name: "竹筍", img: "bamboo-shoot",
    intro: "夏天是竹筍的季節，天還沒亮就要上山挖，愈早挖愈嫩。",
    dishes: [
      {
        name: "涼筍沙拉", img: "cold-bamboo-salad", level: "暖身",
        ings: [D("清水","water"), D("冰塊","ice"), D("美乃滋","mayo")],
        hint2: "冰冰涼涼、又脆又甜，沾白白的醬",
        hint3: "夏天的冷盤，熱炒店、辦桌都有",
        story: "綠竹筍整支連殼煮熟，放涼再冰過，剝殼切塊。沾美乃滋一起吃，是台灣夏天很受歡迎的消暑菜。",
        ans: 1, opts: [D("竹筍湯","bamboo-soup"), D("竹筍炒肉絲","bamboo-pork-stirfry")],
      },
      {
        name: "筍乾焢肉", img: "bamboo-braised-pork", level: "進階",
        ings: [D("醬油","soy-sauce"), D("冰糖","rock-sugar"), D("五花肉","pork-belly"), D("筍乾","dried-bamboo")],
        hint2: "滷到軟爛，肉汁全被吸進去，鹹香下飯",
        hint3: "辦桌、過年才上桌的大菜",
        story: "竹筍一次收成太多吃不完，就煮過、曬乾做成筍乾，可以放很久。跟五花肉一起滷，筍乾吸飽肉汁，常常比肉還搶手。",
        ans: 0, opts: [D("涼筍沙拉","cold-bamboo-salad"), D("竹筍湯","bamboo-soup")],
      },
    ],
    odd: { pos: 3, bad: D("牛奶","milk"), items: [D("筍乾","dried-bamboo"), D("五花肉","pork-belly"), D("醬油","soy-sauce")] },
    talk: {
      q: "你吃涼筍，是沾美乃滋、還是沾醬油？",
      ext: [D("竹筍湯","bamboo-soup"), D("竹筍炒肉絲","bamboo-pork-stirfry")],
    },
  },
  {
    id: "chicken", name: "雞肉", img: "chicken",
    intro: "早年很多人家後院養雞，拜拜、過年或有客人來，才捨得殺一隻。",
    dishes: [
      {
        name: "三杯雞", img: "three-cup-chicken", level: "暖身",
        ings: [D("醬油","soy-sauce"), D("麻油","sesame-oil"), D("米酒","rice-wine"), D("九層塔","basil")],
        hint2: "醬汁收得乾乾的，又鹹又香，黏在雞肉上",
        hint3: "熱炒店必點，用小砂鍋端上桌",
        story: "一般的說法是一杯麻油、一杯醬油、一杯米酒，所以叫「三杯」。起鍋前丟一大把九層塔，整間店都香。",
        ans: 2, opts: [D("白斬雞","white-cut-chicken"), D("鹹酥雞","salty-chicken")],
      },
      {
        name: "麻油雞", img: "sesame-oil-chicken", level: "進階",
        ings: [D("米酒","rice-wine"), D("麻油","sesame-oil"), D("老薑","ginger-slices")],
        hint2: "湯色深深的，喝下去全身暖起來",
        hint3: "坐月子、冬天進補",
        story: "坐月子的招牌菜。老薑用黑麻油慢慢煸到捲起來，再下雞肉、倒米酒，一鍋煮好，整條巷子都聞得到。",
        ans: 1, opts: [D("三杯雞","three-cup-chicken"), D("白斬雞","white-cut-chicken")],
      },
    ],
    odd: { pos: 0, bad: D("番茄醬","ketchup"), items: [D("老薑","ginger-slices"), D("米酒","rice-wine"), D("麻油","sesame-oil")] },
    talk: {
      q: "冬天進補，你家是煮麻油雞、還是薑母鴨？",
      ext: [D("白斬雞","white-cut-chicken"), D("鹹酥雞","salty-chicken")],
    },
  },
  {
    id: "tofu", name: "豆腐", img: "tofu",
    intro: "黃豆磨成豆漿再做成豆腐，便宜又營養，菜市場一早就有。",
    dishes: [
      {
        name: "皮蛋豆腐", img: "century-egg-tofu", level: "暖身",
        ings: [D("青蔥","scallion"), D("柴魚","bonito-flakes"), D("醬油膏","soy-paste"), D("皮蛋","century-egg")],
        hint2: "冰冰涼涼、軟軟嫩嫩，不用開火",
        hint3: "熱炒店、清粥小菜的開胃菜",
        story: "嫩豆腐冰涼了切開，鋪上皮蛋、撒柴魚和蔥花，再淋醬油膏，幾分鐘就上桌。夏天沒胃口時最常出現。",
        ans: 0, opts: [D("紅燒豆腐","braised-tofu"), D("豆花","douhua")],
      },
      {
        name: "臭豆腐", img: "stinky-tofu", level: "進階",
        ings: [D("辣椒醬","chili-sauce"), D("一鍋熱油","hot-oil-wok"), D("台式泡菜","tw-kimchi")],
        hint2: "聞起來臭臭的，吃起來外酥內嫩",
        hint3: "夜市遠遠就聞得到",
        story: "豆腐泡過發酵的滷水，才有那股特別的「臭」。炸到外皮酥脆，戳開塞進台式泡菜、淋辣椒醬。也有人愛清蒸或麻辣的吃法。",
        ans: 2, opts: [D("皮蛋豆腐","century-egg-tofu"), D("豆花","douhua")],
      },
    ],
    odd: { pos: 2, bad: D("香蕉","banana"), items: [D("豆腐","tofu"), D("台式泡菜","tw-kimchi"), D("辣椒醬","chili-sauce")] },
    talk: {
      q: "臭豆腐，你喜歡炸的、還是麻辣的？",
      ext: [D("紅燒豆腐","braised-tofu"), D("豆花","douhua")],
    },
  },
  {
    id: "rice-noodles", name: "米粉", img: "rice-noodles",
    intro: "用米做成的細麵條。新竹風大，米粉曬得又乾又 Q，名氣最大。",
    dishes: [
      {
        name: "炒米粉", img: "fried-rice-noodles", level: "暖身",
        ings: [D("紅蘿蔔","carrot"), D("乾香菇","dried-mushroom"), D("高麗菜絲","cabbage-shreds")],
        hint2: "乾乾鬆鬆、一條一條都很入味",
        hint3: "拜拜、廟會、請客時炒一大鍋",
        story: "香菇、蝦米、肉絲先爆香，再加高麗菜和泡軟的米粉一起拌炒。拜拜炒一大鍋，親戚鄰居都分得到。",
        ans: 1, opts: [D("芋頭米粉","taro-rice-noodle"), D("肉羹米粉","rice-noodle-geng")],
      },
      {
        name: "米粉湯", img: "rice-noodle-soup", level: "進階",
        ings: [D("豬大骨","pork-bones"), D("油蔥酥","fried-shallots"), D("芹菜珠","celery-bits"), D("黑白切","heibai-qie")],
        hint2: "粗粗的米粉，湯頭濁濁的，煮得軟軟的",
        hint3: "早市、小吃攤，點一碗再切一盤小菜",
        story: "米粉湯用的是粗米粉，在大骨湯裡煮到吸飽湯汁。旁邊配一盤黑白切，豬肝連、豆干、海帶，想吃什麼切什麼。",
        ans: 0, opts: [D("炒米粉","fried-rice-noodles"), D("菜頭排骨湯","radish-pork-soup")],
      },
    ],
    odd: { pos: 0, bad: D("西瓜","watermelon"), items: [D("豬大骨","pork-bones"), D("油蔥酥","fried-shallots"), D("芹菜珠","celery-bits")] },
    talk: {
      q: "家裡拜拜，是炒米粉、還是煮米粉湯？",
      ext: [D("芋頭米粉","taro-rice-noodle"), D("肉羹米粉","rice-noodle-geng")],
    },
  },
  {
    id: "red-beans", name: "紅豆", img: "red-beans",
    intro: "暗紅色的小豆子，屏東萬丹的紅豆最有名，冬天收成。",
    dishes: [
      {
        name: "紅豆湯圓", img: "red-bean-tangyuan", level: "暖身",
        ings: [D("清水","water"), D("冰糖","rock-sugar"), D("小湯圓","small-tangyuan")],
        hint2: "甜甜熱熱的，一顆一顆 QQ 的",
        hint3: "冬天晚上、冬至的甜湯",
        story: "紅豆先泡水，再慢慢煮到開花、綿綿的，加糖，最後丟進小湯圓。冬天來一碗，從肚子暖起來。",
        ans: 2, opts: [D("紅豆冰","red-bean-ice"), D("紅豆麵包","red-bean-bread")],
      },
      {
        name: "紅豆餅", img: "wheel-cake", level: "進階",
        ings: [D("雞蛋","egg"), D("麵糊","batter"), D("圓形鐵模","wheel-mold")],
        hint2: "圓圓扁扁，外皮香香，咬開滿滿的餡",
        hint3: "市場口、夜市的小攤，現烤現賣",
        story: "圓形鐵模一格一格倒麵糊、放紅豆餡，再蓋上另一半。有人叫紅豆餅、有人叫車輪餅，也有人叫它今川燒。",
        ans: 1, opts: [D("紅豆湯圓","red-bean-tangyuan"), D("紅豆冰","red-bean-ice")],
      },
    ],
    odd: { pos: 3, bad: D("醬油","soy-sauce"), items: [D("紅豆","red-beans"), D("雞蛋","egg"), D("麵糊","batter")] },
    talk: {
      q: "你叫它紅豆餅、還是車輪餅？",
      ext: [D("紅豆冰","red-bean-ice"), D("紅豆麵包","red-bean-bread")],
    },
  },
];
})();
