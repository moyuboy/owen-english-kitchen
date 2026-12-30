// window.REPORTING：客户动向课程（id 19–24）。
window.REPORTING=[
{id:19,title:'汇报开场',english:'Client Update Overview',scene:'周度客户动向：总览、变化、卡点与求助',roles:['汇报对象','我'],
words:[
['client update','客户动向汇报','Here\'s a quick client update.','本周客户动向快报。'],
['bottom line','结论','The bottom line is the pipeline is growing.','结论：客户管道在增长。'],
['pipeline','客户管道','We have twenty-four clients in the pipeline.','管道里二十四位客户。'],
['active client','活跃客户','Fourteen clients are active.','十四位活跃客户。'],
['new lead','新线索','Two new leads came in.','新增两条线索。']
],
phrases:[
['Just to give you a quick update: we spoke to fifteen clients this week, and fourteen are active.','快速汇报：本周联系十五位客户，十四位活跃。','先给总览数字和结论。'],
['The main change: two clients moved to negotiation.','主要变化：两位客户进入谈判。','先总览后变化。'],
['The main blocker is the retail client\'s budget approval. Could you join a call on Thursday?','卡点是零售客户的预算审批。您周四能参加电话会吗？','说清卡点并请求支持。']
],
dialog:[
[0,'Morning! How are we tracking on the client pipeline this week?','早上好！这周客户管道进展如何？'],
[1,'Morning. Bottom line: we spoke to fifteen clients this week, and fourteen are active. Two new leads came in.','早上好。结论：本周联系十五位客户，十四位活跃，新增两条线索。'],
[0,'Good. Anything changed since last week?','不错。比上周有变化吗？'],
[1,'Yes. Two moved to negotiation, but the retail quote is stalled on budget approval.','有。两位进入谈判，但零售报价卡在预算审批。'],
[0,'Do you need support from me?','需要我支持吗？'],
[1,'Yes, please. Could you join a short call on Thursday? I\'ll send the details today.','需要的。您周四能参加短会吗？我今天发细节给您。']
],
quiz:{audio:'Bottom line: we spoke to fifteen clients this week, and fourteen are active. Two new leads came in.',zh:'本周联系十五位客户，十四位活跃，新增两条线索。',q:'本周沟通了多少位客户？',options:['十五位','十四位','二十四位'],answer:0,why:'原文说 we spoke to fifteen clients；fourteen 是活跃客户数。'}
},
{id:20,title:'客户与阶段',english:'Client Counts & Stages',scene:'说明客户数量、销售阶段与转化',roles:['汇报对象','我'],
words:[
['stage','阶段','We track clients by sales stage.','按销售阶段跟进客户。'],
['lead','线索','Eight leads are at first contact.','八条线索在首次接触。'],
['sample','样品','Six clients are testing samples.','六位客户测试样品。'],
['quotation','报价','Five clients are at quotation.','五位在报价阶段。'],
['negotiation','谈判','Three clients are in negotiation.','三位客户在谈判。']
],
phrases:[
['Twenty-four: eight at first contact, six in sampling, five at quotation, three in negotiation and two closed.','二十四位客户：八位首次接触、六位样品、五位报价、三位谈判、两位成交。','按阶段报数量。'],
['This week three clients moved forward: one to quotation and two to negotiation.','本周三位推进：一位到报价，两位到谈判。','说清谁到了哪个阶段。'],
['Two clients closed this week, so the close rate is about eight percent.','本周成交两位，成交率约百分之八。','转化要配客户总数。']
],
dialog:[
[0,'Can you walk me through the client stages this week?','能带我看本周的客户阶段吗？'],
[1,'Sure. Twenty-four clients in the pipeline: eight at first contact, six in sampling, five at quotation, three in negotiation and two closed.','好的。管道：八位首次接触、六位样品、五位报价、三位谈判、两位成交。'],
[0,'How many moved forward this week?','本周有多少向前推进？'],
[1,'Three: one from sampling to quotation, and two from quotation to negotiation.','三位：一位样品到报价，两位报价到谈判。'],
[0,'And what\'s our conversion?','目前转化率如何？'],
[1,'Two closed this week, so the close rate is about eight percent.','本周成交两位，成交率约百分之八。']
],
quiz:{audio:'We have twenty-four clients in the pipeline: eight at first contact, six in sampling, five at quotation, three in negotiation and two closed.',zh:'二十四位：八位首次接触、六位样品、五位报价、三位谈判、两位成交。',q:'报价阶段有几位客户？',options:['五位','六位','八位'],answer:0,why:'原文说 five at quotation；six 是样品，eight 是首次接触。'}
},
{id:21,title:'金额与回款',english:'Amounts & Payments',scene:'订单金额、开票、回款、逾期与付款承诺',roles:['汇报对象','我'],
words:[
['invoice','发票；开票','We invoiced fifty thousand this month.','本月开票五万美元。'],
['deposit','定金','The hotel client paid a deposit.','酒店客户付了定金。'],
['balance','尾款；余额','The hotel balance is ten thousand dollars.','酒店客户尾款一万美元。'],
['overdue','逾期','The retail balance is twelve days overdue.','零售客户尾款逾期十二天。'],
['payment status','付款状态','The payment status is part-paid.','付款状态：部分回款。']
],
phrases:[
['We\'ve invoiced fifty thousand dollars; thirty-five thousand is paid, so fifteen thousand is outstanding.','已开票五万，回款三万五，未回款一万五。','先开票回款，再报未回款。'],
['Five thousand of the outstanding amount is overdue; the due date has passed.','未回款里五千已逾期，截止日已过。','逾期金额和 due date 说清。'],
['The hotel client promised to pay the ten-thousand-dollar balance on Thursday.','酒店客户承诺周四付一万美元尾款。','承诺付款日不算到账。']
],
dialog:[
[0,'Can you give me the payment picture for this month?','能说下本月回款情况吗？'],
[1,'Sure. We\'ve invoiced fifty thousand dollars, with thirty-five thousand paid and fifteen thousand outstanding.','好的。已开票五万，回款三万五，未回款一万五。'],
[0,'Is any of it overdue?','有逾期的吗？'],
[1,'Five thousand is overdue: the retail balance is twelve days late. The other ten thousand is the hotel balance, due Thursday.','有。五千已逾期：零售尾款晚十二天。另一万是酒店尾款，周四到期。'],
[0,'Has the hotel client confirmed the payment date?','酒店客户确认付款日期了吗？'],
[1,'Yes, they promised to pay on Thursday. I\'ll get it in writing and update the payment status once it clears.','确认了，承诺周四付款。我拿到书面确认后，到账更新付款状态。']
],
quiz:{audio:'We\'ve invoiced fifty thousand dollars this month. Thirty-five thousand has been paid, so fifteen thousand is outstanding. Five thousand of that is overdue.',zh:'本月开票五万，回款三万五，未回款一万五，五千逾期。',q:'目前未回款多少？',options:['三万五千美元','五万美元','一万五千美元'],answer:2,why:'原文说 fifteen thousand is outstanding；thirty-five thousand 已回款。'}
},
{id:22,title:'听清与确认',english:'Clarifying Client Details',scene:'听不清客户名称、金额或日期时，请求放慢、重复或拼写并复述确认',roles:['汇报对象','我'],
words:[
['slow down','说慢一点','Sorry, could you slow down a little?','抱歉，能说慢一点吗？'],
['catch','听清','Sorry, I didn\'t quite catch the amount.','金额没太听清。'],
['repeat','重复一遍','Could you repeat the client\'s name?','您能重复客户名称吗？'],
['spell','拼写','Could you spell the contact\'s surname?','您能拼联系人姓氏吗？'],
['confirm','确认','Let me confirm: fifteen thousand, due Thursday.','我确认：一万五，周四到期。']
],
phrases:[
['Sorry, I didn\'t quite catch that. Could you say it again more slowly?','抱歉，没太听清。您能再慢一点说吗？','没听清很正常：先抱歉，请对方重复或放慢。'],
['Could you spell the client\'s name for me? I want to get it right.','您能拼一下客户名称吗？我想确认。','名称或缩写没听清时请对方拼写。'],
['Let me check I\'ve got this right: Client A, fifteen thousand, due Thursday.','我确认一下：Client A，一万五，周四到期。','复述客户、金额、日期请对方确认。']
],
dialog:[
[0,'Two quotes: Client A is fifteen thousand dollars, due Thursday; Client B is fifty thousand, due Tuesday.','两份报价：Client A 一万五，周四到期；Client B 五万，周二到期。'],
[1,'Sorry, I didn\'t quite catch the amount. Could you slow down? Was Client A fifteen or fifty thousand?','抱歉，金额没太听清。您能慢点吗？Client A 是一万五还是五万？'],
[0,'Fifteen thousand — fifteen, not fifty. And the contact is Ms. Lee.','一万五，不是五万。联系人 Ms. Lee。'],
[1,'Thanks. Could you spell her surname for me? Is it Lee or Leigh?','谢谢。能拼下她的姓氏吗？是 Lee 还是 Leigh？'],
[0,'L-E-E, Lee. So Client A is due Thursday, and Client B is due Tuesday.','L-E-E，Lee。Client A 周四到期，Client B 周二到期。'],
[1,'Got it. Let me confirm: Client A, fifteen thousand, due Thursday; Client B, fifty thousand, due Tuesday. I\'ll note that down.','明白。我确认：Client A 一万五，周四到期；Client B 五万，周二到期。都记下来。']
],
quiz:{audio:'Client A\'s quote is fifteen thousand dollars, due Thursday. Client B\'s quote is fifty thousand dollars, due Tuesday.',zh:'Client A 报价一万五，周四到期；Client B 五万，周二到期。',q:'Client A 的报价金额是多少？',options:['五万美元','一万五千美元','五千美元'],answer:1,why:'原文说 Client A\'s quote is fifteen thousand，due Thursday；fifty thousand 与 Tuesday 属 Client B。'}
},
{id:23,title:'卡点与风险',english:'Stalled Deals & Risks',scene:'客户失联、等审批、比价、预算或交付卡点，区分预计成交与实际到账',roles:['汇报对象','我'],
words:[
['stalled','停滞的','Two deals are stalled.','本周两笔交易停滞。'],
['on hold','搁置；暂停','The hotel deal is on hold pending budget approval.','酒店交易因预算审批搁置。'],
['compare quotes','比价','The retail client is comparing quotes.','零售客户在比价。'],
['expected close','预计成交','The expected close was Friday.','预计成交日是周五。'],
['risk','风险','The retail deal may slip to next month.','零售交易可能拖到下月。']
],
phrases:[
['The retail deal is stalled because the client is comparing quotes.','零售交易因客户比价而停滞。','卡点先说清原因。'],
['The expected close has moved from Friday to next month.','预计成交从周五推到下月。','区分预计成交和实际到账。'],
['The hotel deal is on hold pending budget approval. I\'ll follow up on Thursday.','酒店交易因预算审批搁置。我周四跟进。','每个卡点配具体下一步。']
],
dialog:[
[0,'Which deals are not moving this week?','这周哪些交易没进展？'],
[1,'Two are stalled. The retail client is comparing quotes, and the hotel deal is on hold pending budget approval.','两笔停滞。零售客户在比价，酒店交易等预算审批。'],
[0,'What\'s the risk to this month\'s numbers?','对本月数字有什么风险？'],
[1,'The retail deal is the bigger risk. Its expected close has moved from Friday to next month, so we can\'t count it yet.','零售风险更大。预计成交从周五推到下月，暂不算进来。'],
[0,'What\'s your next step on each?','这两笔下一步怎么做？'],
[1,'I\'ll call the retail buyer on Tuesday to push for a decision, and follow up on the hotel budget on Thursday. If either slips, I\'ll flag it right away.','我周二给零售买家打电话推动决定，周四跟进酒店预算。再拖的话，我会马上标记风险。']
],
quiz:{audio:'The retail deal is stalled because the client is comparing quotes. Its expected close has moved from Friday to next month.',zh:'零售交易因客户比价停滞，预计成交从周五推到下月。',q:'零售交易为什么停滞？',options:['客户在等预算审批','客户在比较报价','客户已经失联'],answer:1,why:'原文说 because the client is comparing quotes；预算审批是酒店的问题。'}
},
{id:24,title:'下一步与跟进',english:'Next Steps & Follow-Up',scene:'总结行动计划、联系优先级、付款承诺、负责人和截止时间，并请求协助',roles:['汇报对象','我'],
words:[
['next step','下一步','The next step is to call the retail buyer.','下一步：周二给零售买家打电话。'],
['priority','优先事项','The retail client is my top priority.','零售客户是我的首要事项。'],
['action item','行动项','Let me recap the action items with deadlines.','复述行动项和截止时间。'],
['deadline','截止时间','The deadline for the revised quote is Wednesday.','修改后报价截止周三。'],
['follow up','跟进','I\'ll follow up on the hotel payment on Thursday.','我周四跟进酒店付款。']
],
phrases:[
['My priority this week is the retail client; I\'ll send the revised quote by Wednesday noon.','本周优先零售客户，周三中午前发修改后报价。','说清客户、动作和截止时间。'],
['The hotel client promised to pay on Thursday, so I\'ll follow up on Wednesday to confirm.','酒店客户承诺周四付款，我周三跟进确认。','承诺付款日不等于到账日。'],
['Could you introduce me to the retail buyer\'s manager? I\'ll send the action list by end of day.','能介绍零售买家的经理吗？今天下班前发行动清单。','请求具体协助并承诺书面跟进。']
],
dialog:[
[0,'Before we finish, what are the key next steps for this week?','结束前说下，本周关键下一步是什么？'],
[1,'My top priority is the retail client. I\'ll call them on Tuesday and send the revised quote by Wednesday noon.','首要事项是零售客户。我周二打电话，周三中午前发修改报价。'],
[0,'Who owns the hotel payment follow-up?','谁负责酒店付款跟进？'],
[1,'I do. They promised to pay the ten-thousand-dollar balance on Thursday; I\'ll follow up on Wednesday and confirm the due date.','我负责。他们承诺周四付一万美元尾款，我周三跟进确认。'],
[0,'Is there anything you need from me?','你需要我帮忙吗？'],
[1,'Yes, please. Could you introduce me to the retail buyer\'s manager? I\'ll send the action list by end of day with owners and deadlines.','需要的。能介绍零售买家的经理吗？今天下班前发行动清单，含负责人和截止时间。']
],
quiz:{audio:'I\'ll call the retail buyer on Tuesday and send the revised quote by Wednesday noon. I\'ll follow up on the hotel payment on Thursday.',zh:'周二给零售买家打电话，周三中午前发修改后报价，周四跟进酒店付款。',q:'什么时候发修改后的报价？',options:['周二','周四','周三中午前'],answer:2,why:'原文说 send the revised quote by Wednesday noon；Tuesday 是打电话，Thursday 是酒店付款。'}
}
];
