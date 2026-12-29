// Owen英语私厨 · 商务英语销售课程（id 7–12）：普通脚本挂载 window.SALES。
window.SALES = [
{
  id: 7,
  title: "烹饪与出成率",
  english: "Cooking & Yield",
  scene: "向酒店餐饮研发主厨说明低温慢煮熟食的规格与出成率试样",
  roles: ["研发主厨", "销售"],
  words: [
    ["yield", "出成率", "Yield is the usable weight left after trimming and cooking.", "出成率是修整和烹制后可用的重量。"],
    ["trimming loss", "修整损耗", "Trimming loss varies with the amount of fat cap on the cut.", "修整损耗随这个部位脂肪盖的多少而变化。"],
    ["cook loss","烹制损耗","Can we measure cook loss in a sous vide trial before we estimate yield?","能否先用低温慢煮试样测一下烹制损耗，再估算出成率？"],
    ["portion size", "单份克重", "Let's confirm the portion size before costing.", "我们先确认单份克重再核算成本。"],
    ["juiciness", "多汁性", "Sous vide helps retain juiciness, but handling after cooking also matters.", "低温慢煮有助于保持多汁，但烹后处理同样重要。"]
  ],
  phrases: [
    ["Yield depends on the cut, the trim and the cooking method.", "出成率取决于部位、修整和烹制方式。", "先点明影响因素，再谈数字。"],
    ["Shall we run a sous vide trial on your equipment to check the yield?", "要不要在你们的设备上做一次低温慢煮试样，核对出成率？", "把出成率谈成可验证的测试，而非口头保证。"],
    ["We can share the test results with your chef team.", "我们可以把测试结果分享给你们的厨师团队。", "承诺提供数据，推动客户内部确认。"]
  ],
  dialog: [
    [0, "We're developing a sous vide beef dish for our restaurants. What yield should we expect?", "我们在为餐厅开发一款低温慢煮牛肉，出成率大概是多少？"],
    [1, "It depends on the cut, portion size and cooking method. Shall we run a trial on your sous vide line?", "取决于部位、单份克重和烹制方式。要不要在你们的低温慢煮设备上试样？"],
    [0, "Could you test it on our equipment? We need figures for our food cost.", "你们能在我们的设备上测试吗？我们需要数据来核算食材成本。"],
    [1, "Sure. We'll weigh three portions before trimming, after trimming and after cooking, then record the cook loss and final yield.", "当然。我们会称量三份修整前、修整后和烹制后的重量，记录烹制损耗和出成率。"],
    [0, "That would help. How long will the trial take?", "这会有帮助。试样需要多久？"],
    [1, "I'll check with production and send you a trial plan with sample quantities and dates.", "我和生产部门确认后，把试样数量和时间计划发给您。"]
  ],
  quiz: {
    audio: "Let's run a sous vide trial before we set the final yield.",
    zh: "在确定最终出成率之前，我们先做一次低温慢煮试样吧。",
    q: "说话人建议先做什么？",
    options: ["直接按最低出成率报价", "先做试样再确定出成率", "更换牛肉部位"],
    answer: 1,
    why: "run a trial 指先实测再定出成率；未提其他方案。"
  }
},
{
  id: 8,
  title: "报价与起订量",
  english: "Quotation & MOQ",
  scene: "向采购经理说明谷饲西冷试单报价的条件、有效期与起订量",
  roles: ["采购经理", "销售"],
  words: [
    ["quotation", "报价单", "I'll send you a written quotation for the grain-fed sirloin trial.", "我会把谷饲西冷试单的书面报价单发给您。"],
    ["valid until", "有效期至", "This indicative price is valid until the end of the month.", "这个参考价有效期到本月底。"],
    ["minimum order quantity", "最小起订量", "Our minimum order quantity is five cases per item.", "我们每款的最小起订量是五箱。"],
    ["price list", "价目表", "Could you send me your latest price list?", "你能把最新的价目表发给我吗？"],
    ["in writing", "以书面形式", "The trial price and lead time will be confirmed in writing once the quantity is fixed.", "数量确定后，试单价格和交期将以书面形式确认。"]
  ],
  phrases: [
    ["This trial quotation is valid for fourteen days from the date of issue.", "本试单报价自开具之日起十四天内有效。", "说明有效期；价格以确认的部位、包装和数量为前提。"],
    ["The minimum order quantity is five cases per item, and we can mix items in one order.", "每款起订量是五箱，同一订单可以混装不同单品。", "报起订量时顺带说明能否混装。"],
    ["I'll confirm the trial price and lead time in writing once the quantity is fixed.", "试单数量确定后，我会以书面形式确认价格和交期。", "数量影响价格和交期，确认要落到书面。"]
  ],
  dialog: [
    [0, "We'd like an indicative price for grain-fed sirloin as a trial order. What are your conditions?", "我们想了解谷饲西冷试单的参考价，你们有什么条件？"],
    [1, "I can send a written quotation based on the cut, packing and trial quantity. It's valid for fourteen days from the date of issue.", "我可以按部位、包装和试单数量发书面报价，开具之日起十四天内有效。"],
    [0, "What's your minimum order quantity for the sirloin?", "西冷的起订量是多少？"],
    [1, "Five cases per item, and you can mix items in one order. The price is conditional on the packing and quantity we agree.", "每款五箱，可混装。价格以双方确认的包装和数量为条件。"],
    [0, "We'd like to start with a small trial order. Can you hold the price while we confirm the quantity?", "我们想先下小批量试单。在我们确认数量期间，能保留这个价格吗？"],
    [1, "I'll set out the conditions in the quotation and confirm the final price and lead time in writing once the quantity is fixed.", "条件会写进报价单，数量确定后书面确认最终价格和交期。"]
  ],
  quiz: {
    audio: "The quotation is valid for fourteen days from the date of issue.",
    zh: "本报价单自开具之日起十四天内有效。",
    q: "这份报价单的有效期从什么时候算起？",
    options: ["报价单开具之日", "客户下单之日", "货物发出之日"],
    answer: 0,
    why: "from the date of issue 即报价单开具之日。"
  }
},
{
  id: 9,
  title: "订单与交期",
  english: "Orders & Lead Time",
  scene: "与连锁门店采购确认冷链排期、分批交货与门店收货时段",
  roles: ["采购", "销售"],
  words: [
    ["purchase order", "采购订单", "Please send the purchase order by Friday so we can reserve cold-chain capacity.", "请在周五前发采购订单，方便我们预留冷链运力。"],
    ["lead time", "交货周期", "The lead time is twenty-one days after order confirmation.", "交货周期是订单确认后二十一天。"],
    ["shipment", "出货批次", "The first shipment leaves next Tuesday in a refrigerated truck.", "第一批货下周二由冷藏车发出。"],
    ["order confirmation", "订单确认", "We'll list the stores and receiving windows in the order confirmation.", "订单确认中会列明门店清单和收货时段。"],
    ["delivery schedule", "交货计划", "We'll align the delivery schedule with each store's receiving hours.", "我们会按各门店的收货时间安排交货计划。"]
  ],
  phrases: [
    ["Lead time starts from the date we confirm the order in writing.", "交货周期从我方书面确认订单之日起计算。", "交期起点要说清，避免口径不一致。"],
    ["Would you like one shipment or several deliveries?", "您希望一次出货还是分批发货？", "先问清补货节奏，再安排批次。"],
    ["I'll check cold-chain capacity and each store's receiving window before I confirm the schedule.", "确认排期前，我会核对冷链运力和各门店的收货时段。", "给出复核动作，而非当场承诺日期。"]
  ],
  dialog: [
    [0, "We're adding fifteen stores and need chilled beef on a fixed weekly schedule. Can you support that?", "我们要新增十五家门店，需要冰鲜牛肉按固定周排期送达，你们能配合吗？"],
    [1, "Yes. Lead time is twenty-one days from the date we confirm the order in writing, and we'll check cold-chain capacity for each delivery day.", "可以。交货周期从书面确认订单之日起二十一天，我们会核对每个送货日的冷链运力。"],
    [0, "We need two deliveries a week, because each store has limited receiving hours.", "我们每周需要两次送货，因为各门店收货时间有限。"],
    [1, "Please send your store list and receiving windows with the purchase order. We'll build the delivery schedule around them.", "请把门店清单和收货时段随采购订单发来，我们会据此安排交货计划。"],
    [0, "Sure. Can you split the order into two shipments?", "好的。能把订单分成两批出货吗？"],
    [1, "We can. I'll put the cold-chain plan and delivery schedule in the order confirmation.", "可以。我会把冷链方案和交货计划写进订单确认。"]
  ],
  quiz: {
    audio: "Lead time is twenty-one days from the date we confirm the order in writing.",
    zh: "交货周期是自我们书面确认订单之日起二十一天。",
    q: "交货周期从哪一天开始计算？",
    options: ["客户询价当天", "货物到达客户当天", "我方书面确认订单当天"],
    answer: 2,
    why: "from the date we confirm the order in writing 指书面确认订单之日。"
  }
},
{
  id: 10,
  title: "验收与投诉",
  english: "Receiving & Complaints",
  scene: "处理电商渠道真空包装牛肉肉色投诉，先隔离停用并交质控核查",
  roles: ["电商客服主管", "销售"],
  words: [
    ["inspection", "验收", "Inspection covers the pack, label, seal and storage temperature on arrival.", "验收包括到货时的包装、标签、封口和储存温度。"],
    ["damaged packaging","破损包装","A broken vacuum seal is one sign of damaged packaging.","真空封口破损是包装受损的一种表现。"],
    ["batch number", "批次号", "Please send us the batch number from the label for traceability.", "请把标签上的批次号发给我们，便于追溯。"],
    ["replace","更换","We’ll check the temperature records before deciding whether to replace the goods.","我们会先核查温度记录，再决定是否换货。"],
    ["claim", "索赔", "We'll review your claim as soon as we receive the details.", "我们收到详细情况后会尽快核查您的索赔。"]
  ],
  phrases: [
    ["Could you send us photos of the cartons and the batch code on the label?","能拍下外箱和标签上的批次号发给我们吗？","先留证。Color alone can’t tell us whether the beef is safe. 仅凭肉色不能判断牛肉是否安全。"],
    ["Please set the affected cases aside and don't use them until we've checked.", "请把受影响的几箱单独存放，在我们核查前不要使用。", "涉及食品质量时，先提醒客户隔离、暂停使用。"],
    ["I'll refer this to our quality control team and get back to you with their findings.", "我会把情况转交质控团队，核查后把结果反馈给您。", "质量判断交给质控，销售不自行下结论。"]
  ],
  dialog: [
    [0, "A customer has complained that the vacuum-packed beef bought online looks dark and brown. What should we do?", "有顾客投诉线上买的真空包装牛肉颜色发暗发褐，我们该怎么办？"],
    [1, "Color can vary for several reasons and doesn't by itself prove the product unsafe. Please stop using the product and set the packs aside.", "真空包装肉的颜色会因多种原因变化，单凭颜色不能证明不安全。请暂停使用并单独存放。"],
    [0, "Should we ask for photos?", "需要请顾客提供照片吗？"],
    [1, "Yes. Please send photos, the batch number, the delivery time and the storage temperature, and check whether the vacuum seal is intact.", "需要。请提供照片、批次号、到货时间和储存温度，并检查真空封口是否完好。"],
    [0, "Some packs look loose. When will we know how to handle them?", "有些包装看起来松了。什么时候能知道怎么处理？"],
    [1, "I'll hand this to our quality control team. Don't sell or use the affected packs until they confirm safety; we'll review the claim and arrange replacement if needed.", "我会转交质控团队。质控确认安全前，不要销售或使用受影响产品；我们会核查索赔，必要时安排更换。"]
  ],
  quiz: {
    audio: "Color alone can't tell us whether vacuum-packed meat is safe, so please stop using it and refer the case to quality control.",
    zh: "仅凭颜色不能判断真空包装肉是否安全，所以请暂停使用，将情况转交质控。",
    q: "遇到真空包装牛肉肉色异常，应该怎么处理？",
    options: ["暂停使用，将情况转交质控核查", "只要没有异味就可以继续使用", "按正常颜色继续销售"],
    answer: 0,
    why: "原文要求 stop using it 并转交 quality control；颜色不能单独判断安全。"
  }
},
{
  id: 11,
  title: "价格谈判",
  english: "Price Negotiation",
  scene: "火锅连锁压价时，围绕牛肉切片规格、用量与付款条件谈价",
  roles: ["采购总监", "销售"],
  words: [
    ["discount", "折扣", "We can offer a volume discount if the monthly volume supports it.", "如果月度用量上得去，我们可以考虑数量折扣。"],
    ["target price", "目标价", "May I ask what your target price is based on?", "方便问一下你们的目标价是按什么规格和用量算的吗？"],
    ["total cost", "总成本", "Let's compare total cost, including thaw loss and delivery, not just unit price.", "我们比较总成本，把解冻损耗和配送都算进去，而不只看单价。"],
    ["payment terms", "付款条件", "Longer payment terms affect our pricing.", "更长的账期会影响我们的定价。"],
    ["meet you halfway", "各让一步", "We can meet you halfway on the delivery cost.", "运费这块我们可以各让一步。"]
  ],
  phrases: [
    ["May I ask what you're comparing our price against?", "方便问一下，你们是拿我们的报价和什么作比较吗？", "先弄清比较对象的规格与用量，再谈价格。"],
    ["If we can agree on a higher volume, I'll review the price with my manager.", "如果用量能再高一些，我会和经理重新核算价格。", "把降价与条件挂钩，不当场松口。"],
    ["Instead of cutting the unit price, could we look at the payment terms?", "与其直接降单价，我们能不能谈谈付款条件？", "用非价格条件换取谈判空间。"]
  ],
  dialog: [
    [0, "Your beef slice price is higher than another supplier's. We serve hot pot, so thickness and thaw loss matter to us.", "你们的牛肉切片价格比另一家高。我们做火锅，切片厚度和解冻损耗对我们很重要。"],
    [1, "May I ask what specifications that quote is based on? Hot pot slices vary in cut, thickness and packing.", "方便问一下那份报价是按什么规格算的吗？火锅切片的部位、厚度和包装差别很大。"],
    [0, "Same cut, but we need a lower price to sign.", "同样的部位，但要签单你们得再降点价。"],
    [1, "I understand. If you can commit to a higher monthly volume, I can review the price with my manager.", "我理解。如果月度用量能再提高，我可以和经理重新核算价格。"],
    [0, "What if we pay earlier and take a fixed monthly volume?", "如果我们更早付款并锁定月度用量呢？"],
    [1, "Earlier payment gives us some room, but I'll need to check the numbers first. Let's also compare total cost, including thaw loss and delivery.", "更早付款能腾出空间，但我要先核算。我们也比较总成本，把解冻损耗和配送算进去。"]
  ],
  quiz: {
    audio: "If you can commit to a larger volume per order, I can review the price with my manager.",
    zh: "如果每单数量能再提高，我可以和经理重新核算价格。",
    q: "销售提出可以重新核算价格的条件是什么？",
    options: ["客户当天签单", "客户放弃验收", "每单数量更高"],
    answer: 2,
    why: "higher volume 是条件；销售只承诺重新核算。"
  }
},
{
  id: 12,
  title: "贸易术语与单证",
  english: "Trade Terms & Documents",
  scene: "向出口客户说明 FOB 报价的费用分界与装运单证",
  roles: ["出口客户", "销售"],
  words: [
    ["Incoterms", "国际贸易术语解释通则", "Incoterms 2020 define who arranges and pays for each part of the shipment.", "《国际贸易术语解释通则2020》明确了运输各环节由谁安排和付费。"],
    ["FOB", "船上交货（指定装运港）", "Under FOB, the seller delivers the goods on board the vessel at the named port of shipment.", "FOB 下，卖方在指定装运港将货物装上买方指定的船舶。"],
    ["bill of lading", "提单", "The carrier issues the bill of lading to the shipper.", "提单由承运人签发给托运人。"],
    ["commercial invoice", "商业发票", "The commercial invoice shows the description, quantity and price of the goods.", "商业发票载明货物的品名、数量和价格。"],
    ["certificate of origin", "原产地证书", "We'll check whether the destination country requires a certificate of origin.", "我们会核实目的国是否需要原产地证书。"]
  ],
  phrases: [
    ["Under FOB, our price covers the goods and the costs up to delivery on board at the named port of shipment.", "FOB 报价包括货款和在指定装运港交货上船为止的费用（含装船费）。", "FOB 用于海运或内河运输，装运港装船时风险转移；CIF 卖方另付至目的港的运费和保险费。"],
    ["The main documents are the commercial invoice, packing list, bill of lading and, where required, the certificate of origin.", "主要单据是商业发票、装箱单、提单，以及需要时的原产地证书。", "常见单证，按目的国要求确认。"],
    ["Could you confirm the final document requirements with your customs broker before we issue them?", "在我们出具单证前，您能和报关行确认最终的单据要求吗？", "清关要求由客户侧确认，避免单证不符。"]
  ],
  dialog: [
    [0, "Does your FOB price include ocean freight?", "你们的 FOB 价格包含海运费吗？"],
    [1, "No. Under FOB, we deliver the goods on board the vessel you nominate at the named port of shipment.", "不包含。FOB 下，我们在指定装运港把货物装上您指定的船舶。"],
    [0, "Then who books the vessel?", "那由谁订舱？"],
    [1, "You do. We'll confirm the cargo readiness date so your forwarder can arrange it.", "由你们订舱。我们会确认备货完成日期，方便你们的货代安排。"],
    [0, "What documents will we receive?", "我们会收到哪些单据？"],
    [1, "We'll prepare the commercial invoice and packing list, and the carrier will issue the bill of lading. We'll also check whether you need a certificate of origin.", "我们会准备商业发票和装箱单，提单由承运人签发。我们也会确认你们是否需要原产地证书。"]
  ],
  quiz: {
    audio: "Under FOB, the seller delivers the goods on board the vessel at the named port of shipment.",
    zh: "FOB 下，卖方在指定装运港将货物装上船。",
    q: "根据这段说明，FOB 下卖方在哪里完成交货？",
    options: ["指定装运港的船上", "指定目的港", "买方仓库"],
    answer: 0,
    why: "FOB 在指定装运港船上交货；目的港不是交货地点。"
  }
}
];
