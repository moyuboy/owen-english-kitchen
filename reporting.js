// 工作汇报课程（id 19–24），挂载 window.REPORTING。
window.REPORTING=[
{id:19,title:'汇报开场',english:'Opening a Status Update',scene:'周度进展汇报：先结论后阻碍',roles:['汇报对象','我'],
words:[
['status update','进展汇报','Here\'s a quick update on the rollout.','快速汇报上线进展。'],
['bottom line','结论','The bottom line is we\'re on track.','结论：进展符合计划。'],
['on track','按计划进行','Testing is on track.','测试按计划进行。'],
['blocker','阻碍','The blocker is the late stock data.','主要阻碍：库存数据延迟。'],
['heads-up','提前告知','I wanted to give you a heads-up about a risk.','提前告知一个风险。']
],
phrases:[
['Just to give you a quick update: we\'re on track for Friday.','快速汇报：我们按计划周五完成。','先给结论和时间点。'],
['The first part is fine. I need help with the late data.','第一部分顺利，需要帮忙的是数据延迟。','先进展后阻碍。'],
['Is there anything you\'d like me to prioritise this week?','这周您希望我优先处理什么？','结尾问优先级。']
],
dialog:[
[0,'Morning! How are we tracking on the rollout this week?','早上好！这周上线进展如何？'],
[1,'Morning. Bottom line: we\'re on track for Friday. Training and testing are nearly done.','早上好。结论：按计划周五完成。培训和测试快结束。'],
[0,'Nice. Is anything slowing you down?','不错。有拖慢进度吗？'],
[1,'One blocker. The stock data is two days late, so I\'ve asked for a daily file.','阻碍：库存数据晚两天，已要求每天发一份。'],
[0,'No worries. Do you need me to step in?','没关系。需要我出面吗？'],
[1,'Yes, please. A word to their manager would help. I\'ll keep you posted.','需要的。您跟他们经理说一声就好。我会随时更新。']
],
quiz:{audio:'Bottom line: we\'re on track for Friday, but the warehouse data is two days late.',zh:'仍按周五完成，但仓库数据晚两天。',q:'目前的主要问题是什么？',options:['培训还没有开始','上线要推迟到下周','仓库数据晚了两天'],answer:2,why:'原文说 the data is two days late，仍 on track；培训已完成。'}
},
{id:20,title:'数字与趋势',english:'Numbers & Trends',scene:'一页数据：收入、目标差距与原因',roles:['汇报对象','我'],
words:[
['revenue','收入','Revenue was eighty-two thousand dollars in March.','三月收入八万二千元。'],
['target','目标','We\'re six percent behind target.','比目标低百分之六。'],
['gap','差距','Two delayed orders explain most of the gap.','两个延迟订单解释主要差距。'],
['trend','趋势','The trend is improving since mid-month.','从月中起趋势在改善。'],
['account for','占；解释','Two delayed orders account for most of the gap.','两个延迟订单占主要差距。']
],
phrases:[
['Revenue came in at eighty-two thousand dollars, up four percent on February.','收入八万二千元，比二月增长百分之四。','先数字后对比。'],
['We\'re six percent behind target; most of the gap is two delayed orders.','比目标低百分之六，差距主要来自两个延迟订单。','差距要配原因。'],
['The good news is the trend has been improving since mid-month.','好消息是从月中起趋势一直在改善。','问题后补趋势。']
],
dialog:[
[0,'Thanks for joining. Could you walk me through the March numbers?','感谢参加。能带我看三月数字吗？'],
[1,'Sure. Revenue was eighty-two thousand dollars, up four percent on February.','好的。收入八万二千元，比二月增长百分之四。'],
[0,'Good. How does that compare with our target?','不错。和我们的目标相比呢？'],
[1,'We\'re six percent behind target. Two delayed orders, worth about five thousand dollars, explain the gap.','比目标低百分之六。差距来自两个延迟订单，约五千元。'],
[0,'Right. Is the trend getting better?','明白。趋势在好转吗？'],
[1,'Yes. Weekly revenue has been rising since mid-month, so I expect to close the gap by April.','是的。周收入从月中起上升，预计四月补上差距。']
],
quiz:{audio:'Revenue came in at eighty-two thousand dollars, up four percent on February. We\'re still six percent behind target.',zh:'收入八万二千元，比二月增长百分之四，比目标低百分之六。',q:'收入比二月增长了多少？',options:['百分之十四','百分之四','百分之四十'],answer:1,why:'原文说 up four percent on February；six percent 是低于目标。'}
},
{id:21,title:'解释延期',english:'Explaining Delays',scene:'交付延期时说明原因、影响和补救',roles:['汇报对象','我'],
words:[
['delay','延期','I\'m afraid there will be a three-day delay.','恐怕要延期三天。'],
['run into','遇到','We ran into a problem during final testing.','最终测试遇到问题。'],
['impact','影响','The impact is the customer gets the order three days late.','客户晚三天收到货。'],
['workaround','临时补救方案','As a workaround, we can send half on Friday.','临时补救：周五先发一半。'],
['catch up','赶上','We can catch up on the rest by Monday.','剩余周一前赶上。']
],
phrases:[
['I\'m afraid I have some bad news: the delivery will be three days late.','恐怕有个坏消息：交付要晚三天。','坏消息直接说。'],
['It happened because a key part failed final testing.','原因是关键部件未通过最终测试。','用事实说原因。'],
['To make up for it, we can send half the order on Friday and the rest on Monday.','补救方案：周五先发一半，其余周一发。','致歉后马上给补救方案。']
],
dialog:[
[0,'Hi, I was expecting your update today. Are we still on for Friday\'s delivery?','你好，我在等更新。周五还能交付吗？'],
[1,'I\'m afraid not. There\'ll be a three-day delay: the order will now arrive on Monday.','恐怕不行。延期三天，订单周一才到。'],
[0,'Okay. What happened?','好的。怎么回事？'],
[1,'A key part failed testing, so we had to reorder it. The impact: only half can leave on Friday.','关键部件未通过测试，只能重订。影响是周五只能先发一半。'],
[0,'That\'s not ideal. What\'s your plan to fix it?','这不太理想。有什么补救计划？'],
[1,'We\'ll send half on Friday as a workaround, and the rest on Monday. I\'ll confirm the courier tomorrow.','补救方案是周五先发一半，其余周一发。明天确认承运。']
],
quiz:{audio:'The delivery will be three days late. A key part failed testing, so we\'ll send half the order on Friday and the rest on Monday.',zh:'交付晚三天。部件未通过测试，周五先发一半，其余周一发。',q:'说话人打算怎样减少延期的影响？',options:['把全部订单推迟到下周','取消订单并重新生产','周五先发一半订单，其余周一发'],answer:2,why:'原文说 send half the order on Friday and the rest on Monday。'}
},
{id:22,title:'澄清听不懂',english:'Clarifying & Checking',scene:'没听清时请对方重复，确认时间、地区、数字',roles:['汇报对象','我'],
words:[
['slow down','说慢一点','Sorry, could you slow down a little?','抱歉，您能说慢一点吗？'],
['catch','听清','Sorry, I didn\'t quite catch the number.','数字没太听清。'],
['repeat','重复一遍','Could you repeat the briefing time?','您能重复说明会时间吗？'],
['confirm','确认','Let me confirm: Thursday the twelfth at nine thirty.','我确认：十二号周四九点半。'],
['region','地区','Was that the North region or the South region?','是北区还是南区？']
],
phrases:[
['Sorry, I didn\'t quite catch that. Could you say it again more slowly?','抱歉，没太听清。您能再慢一点说吗？','没听清很正常：先抱歉，请对方重复或放慢。'],
['Let me check I\'ve got this right: Thursday the twelfth, nine thirty, North region.','我确认：十二号周四九点半，北区。','复述时间、地点、数字请确认。'],
['Sorry, was that fifteen or fifty? And the North or South region?','抱歉，是十五还是五十？北区还是南区？','听不清时给两个选项。']
],
dialog:[
[0,'So the briefing is Thursday the twelfth, nine thirty, for the North team. Can you make it?','说明会十二号周四九点半，面向北区。能参加吗？'],
[1,'Sorry, I didn\'t quite catch that. Could you slow down? Was it the twelfth or the twentieth?','抱歉，没太听清。您能慢点吗？是十二号还是二十号？'],
[0,'No worries. The twelfth, Thursday the twelfth.','没关系，十二号，周四十二号。'],
[1,'Thanks. Was that the North or South region?','谢谢。是北区还是南区？'],
[0,'The North region. And there are fifteen people, not fifty.','北区。十五个人，不是五十个。'],
[1,'Got it: Thursday the twelfth, nine thirty, North region, fifteen people. I\'ll email to confirm.','明白：十二号周四九点半，北区，十五人。我发邮件确认。']
],
quiz:{audio:'The briefing is on Thursday the twelfth at nine thirty, in the North region. There are fifteen people on the list, not fifty.',zh:'说明会十二号周四九点半在北区。十五人，不是五十人。',q:'说明会安排在哪个地区，有多少人参加？',options:['北区，十五人','北区，五十人','南区，十五人'],answer:0,why:'原文说 fifteen people, not fifty 和 North region。'}
},
{id:23,title:'讲一页PPT',english:'Presenting One Slide',scene:'一分钟讲一页PPT：标题、趋势、原因与建议',roles:['汇报对象','我'],
words:[
['slide','幻灯片','This slide shows six weeks of sales.','最近六周的销售额。'],
['chart','图表','The chart shows a clear upward trend from week two.','从第二周起明显上升。'],
['peak','达到峰值','Sales peaked at three hundred units in week four.','第四周达到三百件的峰值。'],
['level off','趋于平稳','After that, sales levelled off at around two hundred and fifty.','之后稳定在两百五十左右。'],
['recommend','建议','I\'d recommend increasing stock for the two best sellers.','给两个畅销单品加库存。']
],
phrases:[
['This slide shows weekly sales; the key message is sales are recovering.','这页展示周销售额，核心信息是销售回升。','先点标题和核心。'],
['Sales peaked at three hundred in week four, then levelled off at around two hundred and fifty.','第四周达到三百的峰值，之后稳定在两百五十左右。','描述图表用 peak/level off。'],
['The rise was mainly due to the new promotion. My recommendation is to repeat it next month.','上升主要因为新促销。建议下月再做。','趋势后紧跟原因和建议。']
],
dialog:[
[0,'You\'ve got one minute. Can you talk me through the slide?','你有一分钟。能讲讲这页PPT吗？'],
[1,'Sure. The title is \'Weekly Sales\'. The chart shows an upward trend over six weeks.','好的。标题 Weekly Sales，图表显示六周上升。'],
[0,'Where did the growth come from?','增长来自哪里？'],
[1,'Sales peaked at three hundred in week four, then levelled off at around two hundred and fifty. Most of the rise came from two new products.','第四周三百的峰值，随后稳定在两百五十左右。增长主要来自两个新品。'],
[0,'And what are you suggesting?','那你有什么建议？'],
[1,'My recommendation is to stock up on those two products next month. If you agree, I\'ll send the plan today.','我建议下月给这两个产品加库存。同意的话，今天发计划。']
],
quiz:{audio:'Sales peaked at three hundred units in week four, then levelled off at around two hundred and fifty units.',zh:'第四周三百件的峰值，之后稳定在两百五十件左右。',q:'第四周之后，销售额发生了什么变化？',options:['继续升到四百件','稳定在两百五十件左右','降到一百五十件'],answer:1,why:'原文说 peaked at three hundred in week four, then levelled off at around two hundred and fifty。'}
},
{id:24,title:'问答与跟进',english:'Q&A & Follow-Up',scene:'回答提问、说明未知，复述行动项与截止时间',roles:['汇报对象','我'],
words:[
['follow up','跟进','I\'ll follow up with the warehouse and update you by Wednesday.','跟进仓库，周三前更新。'],
['action item','行动项','Let me recap the action items before we wrap up.','结束前复述行动项。'],
['deadline','截止时间','The deadline for the price list is Wednesday afternoon.','价格表截止周三下午。'],
['find out','查清','I don\'t know yet, but I\'ll find out this afternoon.','今天下午会查清。'],
['come back to you','答复您','I\'ll come back to you by Thursday with the figures.','周四前给您答复和数字。']
],
phrases:[
['That\'s a good question. I don\'t have the exact figure yet, but I\'ll find out and come back to you by Thursday.','问题很好。我还没确切数字，会查清并在周四前答复。','不知道就直说，并给时间。'],
['Just to recap the action items: I\'ll send the draft by Thursday noon, and you\'ll review it by Monday.','复述行动项：我周四中午前发草稿，您周一前审。','复述谁做什么、何时完成。'],
['So the deadline is Friday, and I\'m the owner of that action. Is that right?','截止周五，这项行动我负责，对吗？','用复述加确认问句收尾。']
],
dialog:[
[0,'Thanks for the update. Will the extra stock cover the May promotion?','谢谢更新。多备的库存够五月促销吗？'],
[1,'Good question. I don\'t have the final number yet, but I\'ll check with the warehouse and come back by Thursday.','问题很好。我还没最终数字，会跟仓库核实，周四前答复。'],
[0,'Okay. And who\'s going to update the price list?','好的。那谁来更新价格表？'],
[1,'Sure. I\'ll send the new price list to the team by Wednesday afternoon.','我来。周三下午前发新价格表。'],
[0,'Great. Can you recap the action items before we wrap up?','好的。结束前能复述一下行动项吗？'],
[1,'Sure. I\'ll send the price list by Wednesday afternoon and confirm the stock figures by Thursday. Could you review them by Friday?','好的。周三下午前发价格表，周四前确认库存数字。您周五前能审阅吗？']
],
quiz:{audio:'I don\'t have the exact figure yet, but I\'ll check with the warehouse and come back to you by Thursday. The deadline for the price list is Wednesday afternoon.',zh:'我还没确切数字，会跟仓库核实，周四前答复。价格表截止周三下午。',q:'说话人承诺什么时候答复库存数字？',options:['周三下午','周五前','周四前'],answer:2,why:'原文说 come back to you by Thursday；Wednesday afternoon 是价格表截止时间。'}
}
];
