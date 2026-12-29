/* Owen英语私厨 · 食材与冷链课程（food.js）
 * 普通脚本：挂载 window.FOOD，供 app.js 与 store.js 读取。
 * 每课 5 词/3 句/6 轮对话/1 题；dialog 0 客户、1 销售。
 */
window.FOOD = [
{
  id: 1,
  title: "牛排部位与等级",
  english: "Beef Cuts & Grades",
  scene: "为酒店扒房比较两款澳牛，确认分级和每份克重",
  roles: ["酒店主厨", "销售"],
  words: [
    ["ribeye", "肋眼牛排", "The ribeye is well marbled, so it stays juicy on the grill.", "肋眼花纹好，烤后依然多汁。"],
    ["sirloin", "西冷牛排", "The sirloin is leaner than the ribeye, with a firmer bite.", "西冷比肋眼瘦，口感更紧实。"],
    ["tenderloin","牛里脊（菲力部位）","Would your chef prefer tenderloin or grain-fed sirloin for the banquet?","宴会用肉，主厨更想用菲力还是谷饲西冷？"],
    ["marbling","大理石花纹（肌内脂肪）","Let’s compare the marbling scores of these Australian Wagyu and Angus samples.","我们来比较这两份澳洲和牛与安格斯牛样品的大理石花纹评分。"],
    ["quality grade","品质等级","Wagyu and Angus refer to cattle breeds, not quality grades.","和牛与安格斯牛指牛的品种，并非品质等级。"]
  ],
  phrases: [
    ["Would you like the ribeye cut into 250-gram portions?", "需要把肋眼牛排分切成每份 250 克吗？", "确认每份克重；250-gram 作定语，gram 不加 s。"],
    ["What thickness do you usually slice it at?", "你们通常切成多厚？", "用 at 接厚度；先问清客户的常规规格。"],
    ["The ribeye is well marbled, which gives it a rich flavor and good juiciness.", "肋眼花纹好，因此风味浓郁、汁水充足。", "把部位特点和入口口感连起来说。"]
  ],
  dialog: [
    [0, "We're choosing steaks for the hotel grill. How do Australian Wagyu and Angus compare?", "我们正在为酒店扒房挑选牛排。澳洲和牛和安格斯有什么不同？"],
    [1, "This Wagyu sample has finer marbling. The grain-fed Angus has a firmer bite.", "这份和牛样品的脂肪花纹更细腻，谷饲安格斯样品口感更紧实。"],
    [0, "How is quality graded, and does the same grade mean the same eating quality?", "品质怎么分级？同一等级的口感都一样吗？"],
    [1, "Let's check which grading system each supplier uses. Even at the same marbling score, different cuts can taste different.", "先核对供应商用的分级体系。即使花纹评分相同，不同部位的口感也可能有差异。"],
    [0, "Understood. We'd like the ribeye cut into 250-gram portions. Can you arrange a sample?", "明白。肋眼请按每份 250 克分切，能安排样品吗？"],
    [1, "Yes. I'll confirm the cut specification and sample date with our production team and get back to you.", "可以。我会和生产团队确认分切规格和样品日期，再回复您。"]
  ],
  quiz: {
    audio: "This Australian Wagyu sample has fine marbling and a rich, buttery texture.",
    zh: "这份澳洲和牛样品的大理石花纹细腻，口感丰润如黄油。",
    q: "这份澳洲和牛样品有什么特点？",
    options: ["大理石花纹细腻，口感奶香丰润", "脂肪较少，肉质更紧实", "只能用于火锅切片"],
    answer: 0,
    why: "fine marbling 指细腻的脂肪花纹，buttery texture 描述丰润口感。"
  }
},
{
  id: 2,
  title: "羊肉与禽肉",
  english: "Lamb & Poultry",
  scene: "为烧烤店采购比较羔羊分切件与鸡翅中的规格和报价",
  roles: ["烧烤店采购", "销售"],
  words: [
    ["lamb", "羔羊肉", "Lamb has a mild flavor and is often served as chops or racks.", "羔羊肉膻味轻，常做成羊排或羊架。"],
    ["mutton", "羊肉（成年羊）", "Mutton is stronger in flavor and is better suited to slow cooking.", "成年羊肉风味更浓，更适合慢炖。"],
    ["poultry", "禽肉", "Poultry must be stored separately from raw red meat to avoid cross-contamination.", "禽肉须与生红肉分开存放，避免交叉污染。"],
    ["drumstick", "鸡琵琶腿", "We pack the chicken drumsticks in 2 kg bags, ten bags to a carton.", "鸡琵琶腿按每袋 2 公斤包装，每箱十袋。"],
    ["mid-joint wing", "鸡翅中", "Mid-joint wings are the middle part of the wing, with two bones and tender meat.", "鸡翅中是鸡翅中段，有两根骨头，肉质嫩。"]
  ],
  phrases: [
    ["Should the lamb be bone-in or boneless?", "羊肉要带骨还是去骨？", "下单前确认分切方式；bone-in 带骨，boneless 去骨。"],
    ["The chicken wings are sold by the carton, with ten bags inside.", "鸡翅按箱销售，每箱十袋。", "by the carton 指按箱计价。"],
    ["How would you like the lamb cut — chops or a whole rack?", "羊肉想怎么切——羊排还是整块羊架？", "用 How would you like... 问偏好。"]
  ],
  dialog: [
    [0, "We're adding lamb skewers and grilled wings to our summer menu. What lamb cuts do you have?", "我们夏季菜单要加羊肉串和烤鸡翅，你们有哪些羊肉分切件？"],
    [1, "For skewers, I'd recommend boneless lamb shoulder. It has enough fat to stay tender over charcoal.", "做羊肉串我推荐去骨羊肩肉，脂肪适中，炭火烤也不容易柴。"],
    [0, "Good. Is the lamb frozen or chilled, and how is it packed?", "好的。羊肉是冷冻还是冰鲜？怎么包装？"],
    [1, "It's frozen at minus eighteen degrees Celsius, packed in 5 kg cartons. The chicken mid-joint wings come in 2 kg bags, ten bags to a carton.", "羊肉在零下十八摄氏度冷冻，用 5 公斤纸箱包装。鸡翅中是 2 公斤袋装，每箱十袋。"],
    [0, "That works for us. Can you quote both items with delivery to our store in Hangzhou?", "可以。能报一下这两个品项送到我们杭州门店的价格吗？"],
    [1, "Sure. I'll send the quotation with prices and lead times by tomorrow morning.", "好的，我明天上午把报价、单价和交货周期发给您。"]
  ],
  quiz: {
    audio: "The lamb is frozen at minus eighteen degrees Celsius and packed in five-kilogram cartons.",
    zh: "羔羊肉在零下十八摄氏度冷冻，用五公斤纸箱包装。",
    q: "根据听力内容，这批羔羊肉如何包装？",
    options: ["每箱十公斤", "每箱五公斤", "每袋两公斤，每箱十袋"],
    answer: 1,
    why: "每箱五公斤指羔羊肉；两公斤袋装十袋是鸡翅中。"
  }
},
{
  id: 3,
  title: "海鲜规格",
  english: "Seafood Specifications",
  scene: "向日本料理主厨说明冰鲜三文鱼柳与单冻虾的规格",
  roles: ["日料店主厨", "销售"],
  words: [
    ["salmon", "三文鱼", "We can supply both chilled and frozen salmon fillets.", "我们可以供应冰鲜和冷冻三文鱼柳。"],
    ["fillet", "鱼柳（去骨鱼片）", "The fillets are boneless and skin-on, and each one weighs about 1.2 to 1.5 kilograms.", "鱼柳去骨带皮，每片约重 1.2 至 1.5 公斤。"],
    ["head-on", "带头（虾）", "Head-on shrimp keep more flavor, but they take more time to prep.", "带头虾风味更足，但备料更费时。"],
    ["deveined", "已去虾线的", "The shrimp are peeled and deveined to save prep time.", "虾已去壳去虾线，能节省备餐时间。"],
    ["glaze", "冰衣（包冰）", "The glaze helps protect the frozen shrimp from drying out during storage.", "冰衣有助于防止冷冻虾在储存过程中失水。"]
  ],
  phrases: [
    ["Would you like the shrimp head-on or headless?", "虾要带头还是去头？", "确认虾的加工形态；headless 指去头。"],
    ["The shrimp are individually quick frozen, so they won't stick together in the bag.", "这批虾是单只速冻的，在袋中不会粘连。", "individual quick frozen 常缩写为 IQF，指单冻。"],
    ["Let me confirm the size grade and packing with you before I quote.", "报价前，我先和您确认规格等级和包装。", "先确认规格再报价，避免偏差。"]
  ],
  dialog: [
    [0, "I need chilled salmon fillets for our sushi counter. Can you tell me the size and packaging?", "我们的寿司台需要冰鲜三文鱼柳。能说一下规格和包装吗？"],
    [1, "The fillets are boneless, skin-on, and each one weighs about 1.2 to 1.5 kilograms. They're packed two fillets per vacuum bag.", "鱼柳去骨带皮，每片约 1.2 至 1.5 公斤，每袋真空包装两片。"],
    [0, "Good. And what about the shrimp? We use them for tempura.", "好的。那虾呢？我们用来做天妇罗。"],
    [1, "We offer a 16/20 count, meaning 16 to 20 shrimp per pound. They're peeled, deveined and individually quick frozen.", "有 16/20 规格，即每磅 16 到 20 只。已去壳、去虾线，单只速冻。"],
    [0, "That sounds right. Can you send me the spec sheet and prices for both?", "听起来合适。能把两个品项的规格书和价格发给我吗？"],
    [1, "Of course. I'll email the spec sheet today and confirm the prices with you tomorrow.", "当然。我今天把规格书邮件发给您，明天和您确认价格。"]
  ],
  quiz: {
    audio: "Our shrimp are peeled and deveined, and the glaze is about ten percent.",
    zh: "我们的虾已去壳去虾线，冰衣约一成。",
    q: "根据听力内容，关于这批虾哪项正确？",
    options: ["带头带壳，冰衣约两成", "已去壳但保留虾线，无冰衣", "已去壳去虾线，冰衣约一成"],
    answer: 2,
    why: "原文说 peeled and deveined，冰衣约一成。"
  }
},
{
  id: 4,
  title: "乳制品与西餐配料",
  english: "Dairy & Western Ingredients",
  scene: "以西餐通用知识说明黄油、淡奶油和奶酪的规格与用法（非在售清单）",
  roles: ["西餐厅主厨", "销售"],
  words: [
    ["butter", "黄油", "Unsalted butter usually has about 82 percent milk fat and is used for baking and pan sauces.", "无盐黄油乳脂通常约 82%，用于烘焙和煎锅酱汁。"],
    ["whipping cream", "淡奶油（稀奶油）", "Whipping cream with around 35 percent fat can be whipped to soft or firm peaks.", "乳脂约 35% 的淡奶油可打发至软性或硬性发泡。"],
    ["mozzarella", "马苏里拉奶酪", "Fresh mozzarella is soft and mild, while low-moisture mozzarella melts well on pizza.", "新鲜马苏里拉柔软清淡，低水分型在披萨上融化性更好。"],
    ["vanilla", "香草", "Vanilla pods and vanilla extract are common flavorings for pastry and desserts.", "香草荚和香草精是糕点和甜品常用香料。"],
    ["parmesan", "帕玛森奶酪", "Parmesan is a hard, aged cheese with a nutty, salty flavor.", "帕玛森是成熟硬质奶酪，带坚果香和咸味。"]
  ],
  phrases: [
    ["We stock both unsalted and salted butter. Which do you prefer for the kitchen?", "我们有无盐和有盐黄油，厨房更想用哪种？", "先问清盐分规格；无盐黄油常用于烘焙和酱汁，便于控制咸度。"],
    ["The whipping cream is 35 percent fat, so it's suitable for both sauces and desserts.", "这款淡奶油乳脂含量 35%，做酱汁和甜品都合适。", "说乳脂含量时顺带讲适用场景，方便后厨判断。"],
    ["How many cases of butter would you like us to put on the order?", "黄油您想让我们按多少箱下单？", "确认订货量；case 指箱，不是单件。"]
  ],
  dialog: [
    [0, "We're updating our brunch menu and comparing butter, cream and cheese. Could you go over the general specs? This is for reference, not an order.", "我们更新早午餐菜单，想比较黄油、淡奶油和奶酪的通用规格。只作参考，不是下单。"],
    [1, "Sure. As general product knowledge, unsalted butter is usually about 82% milk fat, and whipping cream about 35%.", "当然。作为通用产品知识，无盐黄油乳脂通常约 82%，淡奶油约 35%。"],
    [0, "What about mozzarella? We use it for pizza and salads.", "马苏里拉呢？我们用来做披萨和沙拉。"],
    [1, "Fresh mozzarella is soft and mild, while low-moisture mozzarella melts well on pizza. Vanilla pods and extract are common in pastry.", "新鲜马苏里拉柔软清淡，低水分型在披萨上融化更好。香草常用于糕点。"],
    [0, "Good to know. How does shelf life compare?", "了解了。保质期有什么差别？"],
    [1, "Fresh mozzarella has a shorter shelf life, so always check the best-before date on the pack.", "新鲜马苏里拉保质期较短，务必查看包装上的最佳食用日期。"]
  ],
  quiz: {
    audio: "The unsalted butter has eighty-two percent milk fat, which makes it a good choice for baking and pan sauces.",
    zh: "这款无盐黄油乳脂含量为 82%，很适合烘焙和做煎锅酱汁。",
    q: "根据听力内容，这类黄油适合用来做什么？",
    options: ["烘焙和做煎锅酱汁", "制作冰淇淋和饮品", "高温油炸"],
    answer: 0,
    why: "原文说适合烘焙和煎锅酱汁，未提及其他用途。"
  }
},
{
  id: 5,
  title: "包装与重量公差",
  english: "Packaging & Weight Tolerance",
  scene: "向精品超市采购说明零售真空包装、标签与重量公差",
  roles: ["超市采购", "销售"],
  words: [
    ["vacuum pack", "真空包装", "Each steak for retail is vacuum-packed and labeled with the cut, net weight and batch code.", "零售装每块牛排独立真空包装，并标注部位、净重和批次号。"],
    ["net weight", "净重", "Net weight is the weight of the product without the packaging.", "净重是产品不含包装的重量。"],
    ["tare weight", "皮重", "Please record the tare weight so the net weight can be checked.", "请记录皮重，以便核对净重。"],
    ["tolerance", "公差", "We can agree a weight tolerance for the retail packs and write it into the order confirmation.", "零售装可约定重量公差，并写进订单确认书。"],
    ["traceability", "可追溯性", "Clear batch codes and labels make traceability possible from the factory to the shelf.", "清晰的批次号和标签让追溯可以从工厂查到货架。"]
  ],
  phrases: [
    ["What weight tolerance do you accept on portioned cuts?", "分切肉您这边接受多大的重量公差？", "先确认客户能接受的公差范围，再谈分切和报价。"],
    ["Each label shows the net weight, batch code and best-before date.", "每张标签都标有净重、批次号和最佳食用日期。", "介绍标签要素；best-before date 不是过期日。"],
    ["Could you confirm the packaging format — vacuum-packed or tray-packed?", "能确认一下包装形式吗——真空包装还是托盘包装？", "确认零售包装形式；tray-packed 指托盘包装。"]
  ],
  dialog: [
    [0, "Our stores need portioned beef for the chilled shelf. What packaging do you use for retail?", "我们门店需要上冷藏货架的分切牛肉，零售装用什么包装？"],
    [1, "Each steak is vacuum-packed individually, with the net weight, batch code and best-before date on the label.", "每块牛排单独真空包装，标签印有净重、批次号和最佳食用日期。"],
    [0, "What about weight? Shoppers expect the pack to match the label.", "重量呢？顾客希望包装重量和标签一致。"],
    [1, "We can agree a tolerance of plus or minus two percent on portioned cuts and write it into the order confirmation.", "分切件可以约定正负 2% 的公差，并写进订单确认书。"],
    [0, "Good. Please make sure the batch code is readable on every carton, and that the seals are checked before packing.", "好的。请确保每箱批次号清晰可读，并在包装前检查封口。"],
    [1, "Understood. I'll confirm the seal check with our packing team and send you a sample label before the first delivery.", "明白。我会和包装团队确认封口检查，并在首次送货前把标签样张发给您。"]
  ],
  quiz: {
    audio: "Each carton is marked with a batch code and a best-before date, and the net weight is printed on the pack label.",
    zh: "每箱都标有批次号和最佳食用日期，净重则印在包装标签上。",
    q: "根据听力内容，净重印在哪里？",
    options: ["外箱封口处", "包装标签上", "送货单上"],
    answer: 1,
    why: "原文说净重印在 pack label；批次号和最佳食用日期标在每箱上。"
  }
},
{
  id: 6,
  title: "冷链储存与解冻",
  english: "Cold Chain Storage & Thawing",
  scene: "指导中央厨房库管做好到货验收、冷藏冷冻与解冻",
  roles: ["中央厨房库管", "销售"],
  words: [
    ["cold chain", "冷链", "The cold chain covers the whole journey from the factory to the kitchen, including storage and transport.", "冷链覆盖从工厂到厨房的全过程，包括储存和运输。"],
    ["chilled", "冷藏的（冰鲜）", "The label on this chilled beef specifies zero to four degrees Celsius.", "这款冰鲜牛肉的标签标明储存温度为 0 至 4 摄氏度。"],
    ["frozen", "冷冻的", "The label says to store this frozen product at minus eighteen degrees Celsius or below.", "标签要求这款冻品在零下十八摄氏度或更低温度储存。"],
    ["thaw", "解冻", "The safest way to thaw meat is in the refrigerator, not on the counter.", "最安全的解冻方式是在冰箱里，而不是放在台面上。"],
    ["temperature log", "温度记录", "The receiving staff should check the temperature and record it in the temperature log.", "收货人员应检查温度，并记入温度记录。"]
  ],
  phrases: [
    ["Please check the core temperature on arrival and note it in the temperature log.", "到货时请检查产品中心温度，并记入温度记录。", "core temperature 指产品中心温度。"],
    ["The label says to thaw this product in the refrigerator and not to refreeze it.", "标签说明这款产品应在冷藏室解冻，解冻后不要再冷冻。", "不同产品须分别核对标签要求。"],
    ["How long will the delivery take, and will the truck stay at the required temperature?", "送货需要多久？车厢会一直保持规定的温度吗？", "同时确认运输时长和全程温控。"]
  ],
  dialog: [
    [0, "We're a central kitchen and need clear storage instructions before our first delivery. What temperature should we keep the beef at?", "我们是中央厨房，首批送货前需要明确的储存指引。牛肉要保持在什么温度？"],
    [1, "The label for this batch specifies zero to four degrees Celsius. Please check and log the temperature on arrival.", "这批冰鲜牛肉的标签要求保持在 0 至 4 摄氏度。到货时请检查温度并记录。"],
    [0, "Got it. What if we can't use all the packs right away?", "明白。如果有些包装不能马上用完怎么办？"],
    [1, "Keep unopened packs chilled and follow the use-by date. Please check the label before freezing any of them.", "未开封的产品继续冷藏，遵守标签上的食用期限。冷冻前请先核对标签要求。"],
    [0, "Okay. And for thawing?", "好的。那解冻呢？"],
    [1, "Thaw it in the refrigerator, and never refreeze it once it has been thawed. We'll include the full instructions in the delivery documents.", "请在冰箱里解冻，解冻后不要再冷冻。完整说明会随送货单据一并提供。"]
  ],
  quiz: {
    audio: "Thaw the beef in the refrigerator, and do not refreeze it once it has been thawed.",
    zh: "请在冰箱里解冻牛肉，解冻后不要再冷冻。",
    q: "根据听力内容，关于解冻哪项做法是正确的？",
    options: ["放在常温台面上解冻，解冻后再冷冻", "用温水浸泡解冻，解冻后不再冷冻", "在冰箱里解冻，解冻后不再冷冻"],
    answer: 2,
    why: "原文要求冷藏解冻且不得复冻；其余做法相反。"
  }
}
];
