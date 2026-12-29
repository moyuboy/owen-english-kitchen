window.DAILY = [
  {
    id: 13,
    title: "自我介绍",
    english: "Introducing Yourself",
    scene: "入职首日自我介绍",
    roles: ["同事", "我"],
    words: [
      ["introduce", "介绍", "Let me introduce myself to the team.", "让我向团队介绍一下自己。"],
      ["position", "职位", "I've just started a new position as a marketing assistant.", "我刚开始做市场助理。"],
      ["responsible for", "负责", "I'm responsible for social media.", "我负责社交媒体内容。"],
      ["graduate", "毕业", "I graduated from a university in Hangzhou.", "我毕业于杭州的一所大学。"],
      ["get along with", "与…相处", "I hope to get along well with everyone here.", "希望能和大家相处愉快。"]
    ],
    phrases: [
      ["I'm new here. Nice to meet you all.", "我是新来的，很高兴认识大家。", "初次见面先自报身份，nice to meet you 礼貌开场。"],
      ["I'm responsible for customer support.", "我负责客户支持工作。", "be responsible for 说明职责，语气自然不夸大。"],
      ["Please feel free to ask me if you need help.", "有需要帮忙的地方尽管问我。", "feel free to 热情不强加，适合对同事。"]
    ],
    dialog: [
      [0, "Welcome to the team! I'm Li Ming. Are you the new marketing assistant?", "欢迎加入团队！我是李明，你是新来的市场助理吗？"],
      [1, "Yes, that's me. I'm Wang Fang. Nice to meet you, Li Ming.", "是的，我是王芳，很高兴认识你，李明。"],
      [0, "What did you do before you joined us?", "加入我们之前你做什么工作？"],
      [1, "I graduated last year and worked for a small ad agency for six months.", "我去年毕业，在一家小广告公司工作了半年。"],
      [0, "Sounds useful. What will you be doing here?", "那很有帮助。你在这里主要负责什么？"],
      [1, "I'm responsible for social media and customer support. I'm looking forward to working with you.", "我负责社交媒体和客户支持，期待和大家一起工作。"]
    ],
    quiz: {
      audio: "I graduated last year and worked for a small ad agency for six months.",
      zh: "我去年毕业，在一家小广告公司工作了半年。",
      q: "说话人毕业后工作了多久？",
      options: ["半年", "一年", "两年"],
      answer: 0,
      why: "原文说 for six months，六个月即半年；其余无依据。"
    }
  },
  {
    id: 14,
    title: "约见与改期",
    english: "Scheduling & Changes",
    scene: "约面谈并改期",
    roles: ["同事", "我"],
    words: [
      ["appointment", "预约", "Do you have time for an appointment?", "你有时间见面吗？"],
      ["available", "有空的", "I'm available after three on Thursday.", "我周四三点以后有空。"],
      ["reschedule", "改期", "Could we reschedule our meeting to Friday?", "我们能把会议改到周五吗？"],
      ["put off", "推迟", "Let's put off the meeting until next week.", "我们把会议推迟到下周吧。"],
      ["confirm", "确认", "Could you confirm the time by message?", "你能发消息确认时间吗？"]
    ],
    phrases: [
      ["Are you free on Friday afternoon?", "你周五下午有空吗？", "问同事用 free 更口语；对上级可加 Could I ask?"],
      ["Would Friday morning work for you?", "周五上午你方便吗？", "Would... work for you 提建议，礼貌且给对方选择。"],
      ["I'm afraid I have to reschedule.", "恐怕我得改期。", "I'm afraid 缓冲坏消息；致歉后给替代时间。"]
    ],
    dialog: [
      [0, "Hi, Wang Fang. Are you free for a short meeting this week?", "嗨，王芳。这周有空开个短会吗？"],
      [1, "Sure. How about Wednesday afternoon at two?", "当然。周三下午两点怎么样？"],
      [0, "I'm afraid I have a client call then. Could we meet on Thursday morning?", "恐怕我那时要跟客户通电话。周四上午见可以吗？"],
      [1, "Thursday morning works for me. Let's say ten o'clock in the small meeting room.", "周四上午我可以。就定十点，在小会议室吧。"],
      [0, "Great. Oh, I may be late. Can we put it off until eleven?", "好的。哦，我可能会迟到，能推迟到十一点吗？"],
      [1, "No problem. I'll send you a message to confirm. See you then.", "没问题。我会发消息确认，到时见。"]
    ],
    quiz: {
      audio: "I'm afraid I have a client call at two, so could we meet on Thursday morning instead?",
      zh: "恐怕我两点要跟客户通电话，所以我们改到周四上午见可以吗？",
      q: "对方为什么想改时间？",
      options: ["两点要跟客户通电话", "周四上午有会议", "临时要出差"],
      answer: 0,
      why: "原文说 have a client call at two，因此改到周四上午；出差和已有会议未提及。"
    }
  },
  {
    id: 15,
    title: "咖啡馆点餐",
    english: "Ordering at a Café",
    scene: "在咖啡馆点饮品外带",
    roles: ["咖啡师", "我"],
    words: [
      ["latte", "拿铁", "I'd like a latte with oat milk.", "我要一杯燕麦奶拿铁。"],
      ["medium", "中杯", "Could I have a medium Americano?", "我要一杯中杯美式。"],
      ["to go", "外带", "I'll have it to go, please.", "我外带，谢谢。"],
      ["receipt", "收据", "Could I have a receipt, please?", "请给我一张收据，好吗？"],
      ["decaf", "低因咖啡", "Do you have decaf coffee?", "你们有低因咖啡吗？"]
    ],
    phrases: [
      ["Could I get a large latte to go?", "我要一大杯拿铁外带。", "Could I get 比 I want 礼貌；to go 指外带。"],
      ["Could you make it less sweet?", "能少放点糖吗？", "请求调整口味用 Could you...，加 please 更客气。"],
      ["Is that for here or to go?", "在这里喝还是外带？", "店员常用问句；回答 For here / To go 即可，简洁有礼。"]
    ],
    dialog: [
      [0, "Hi, what can I get for you today?", "你好，今天想点什么？"],
      [1, "Could I get a medium latte with oat milk? Less sweet, please.", "我要一杯中杯燕麦奶拿铁，可以少甜一点吗？"],
      [0, "Sure. For here or to go?", "好的。在这里喝还是外带？"],
      [1, "To go, please. Do you have decaf?", "外带，谢谢。你们有低因咖啡吗？"],
      [0, "Yes, we do. That's thirty-two yuan.", "有的。一共三十二元。"],
      [1, "Great. Could I have a receipt, please?", "好的。请给我一张收据好吗？"]
    ],
    quiz: {
      audio: "A medium oat milk latte to go is thirty-two yuan. We can make it decaf at no extra charge.",
      zh: "中杯燕麦奶拿铁外带三十二元，可免费换低因。",
      q: "这杯外带拿铁多少钱？",
      options: ["二十二元", "三十二元", "四十二元"],
      answer: 1,
      why: "原文说 thirty-two yuan 且 to go；其余数字干扰。"
    }
  },
  {
    id: 16,
    title: "问路与换乘",
    english: "Asking the Way",
    scene: "向路人打听地铁路线",
    roles: ["路人", "我"],
    words: [
      ["subway", "地铁", "Is the subway station near here?", "地铁站离这儿近吗？"],
      ["transfer", "换乘", "Do I need to transfer at Center Square?", "我得在中心广场换乘吗？"],
      ["exit", "出口", "Take Exit B and walk straight.", "走 B 出口直走。"],
      ["block", "街区", "It's about two blocks from here.", "离这儿大约两个街区。"],
      ["direction", "方向", "Could you tell me the direction to the museum?", "能告诉我博物馆往哪个方向走吗？"]
    ],
    phrases: [
      ["Excuse me, how do I get to the subway station?", "打扰一下，地铁站怎么走？", "Excuse me 开头礼貌；how do I get to 比 Where is 自然。"],
      ["Is it far from here?", "离这儿远吗？", "先确认距离，far from here 是固定搭配，语气友好。"],
      ["Do I need to transfer?", "我需要换乘吗？", "Do I need to 确认；对方回答后说 Thank you 即可。"]
    ],
    dialog: [
      [0, "You look a little lost. Can I help you?", "你好像迷路了，需要帮忙吗？"],
      [1, "Yes, thanks. I'm trying to get to the City Museum. Is it far from here?", "是的，谢谢。我想去市博物馆，离这儿远吗？"],
      [0, "It's about three blocks. You can take the subway or walk.", "约三个街区。你可以坐地铁或步行。"],
      [1, "I'd rather take the subway. Do I need to transfer?", "我还是坐地铁吧。需要换乘吗？"],
      [0, "No, Line 2 goes straight there. Get off at Museum Road and take Exit B.", "不用，2 号线直达。在博物馆路下车，走 B 出口。"],
      [1, "Line 2, Museum Road, Exit B. Thank you so much for your help!", "2 号线，博物馆路，B 出口。太感谢了！"]
    ],
    quiz: {
      audio: "Take Line 2 and get off at Museum Road. Exit B is the closest to the museum, about a three-minute walk.",
      zh: "坐 2 号线在博物馆路下车，B 出口离博物馆最近，步行约三分钟。",
      q: "去博物馆应从哪个出口出站？",
      options: ["A 出口", "B 出口", "C 出口"],
      answer: 1,
      why: "原文说 Exit B is the closest；A、C 未提及。"
    }
  },
  {
    id: 17,
    title: "工作间隙闲聊",
    english: "Small Talk at Work",
    scene: "上班时和同事聊周末",
    roles: ["同事", "我"],
    words: [
      ["break", "休息时间", "I usually take a walk on my break.", "我工间休息时通常散散步。"],
      ["weekend", "周末", "What are you doing this weekend?", "这周末你打算做什么？"],
      ["relax", "放松", "I just want to relax at home.", "我只想在家放松一下。"],
      ["weather", "天气", "The weather is lovely today, isn't it?", "今天天气真好，不是吗？"],
      ["catch up", "叙旧、聊近况", "Let's catch up over coffee sometime.", "改天一起喝咖啡聊聊近况吧。"]
    ],
    phrases: [
      ["How was your weekend?", "你周末过得怎么样？", "闲聊开场；问得笼统，对方可不细说。"],
      ["Lovely weather today, isn't it?", "今天天气真好，不是吗？", "反意问句拉近距离；英美人都常用天气破冰。"],
      ["I'd better get back to work.", "我得回去工作了。", "礼貌结束闲聊；I'd better 比 I must 委婉自然。"]
    ],
    dialog: [
      [0, "Morning! Did you have a good weekend?", "早！周末过得好吗？"],
      [1, "Yes, thanks. I went hiking with my family. How about you?", "挺好的，谢谢。我和家人去徒步了。你呢？"],
      [0, "I just stayed home and relaxed. The weather was perfect, though.", "我待在家放松。不过天气真好。"],
      [1, "It really was. Are you doing anything special this weekend?", "确实很好。这周末有什么特别安排吗？"],
      [0, "Not really. I might try that new café near the station.", "没什么。我可能会去试试车站附近那家新咖啡馆。"],
      [1, "Sounds nice! Well, I'd better get back to work. Let's catch up at lunch.", "听起来不错！好了，我得回去工作了，午饭时再聊。"]
    ],
    quiz: {
      audio: "I stayed home and relaxed last weekend, but I might try the new café near the station this weekend.",
      zh: "上周末我待在家放松，这个周末可能去试车站附近的新咖啡馆。",
      q: "说话人这个周末可能做什么？",
      options: ["和家人去徒步", "去新咖啡馆", "待在家休息"],
      answer: 1,
      why: "this weekend 和 might try the new café 指这个周末；徒步是对方活动，在家是上周末。"
    }
  },
  {
    id: 18,
    title: "电话留言",
    english: "Taking a Message",
    scene: "接电话替同事记留言",
    roles: ["来电者", "我"],
    words: [
      ["message", "留言", "Can I take a message for you?", "要我为您转达留言吗？"],
      ["hold on", "稍等", "Could you hold on a moment?", "您能稍等一下吗？"],
      ["reach", "联系到", "You can reach him by mobile.", "您可以打他手机联系他。"],
      ["call back", "回电话", "I'll ask him to call you back.", "我会请他给您回电话。"],
      ["extension", "分机号", "My extension is 205.", "我的分机号是 205。"]
    ],
    phrases: [
      ["Could I take a message?", "需要我帮您留言吗？", "替人留言时用，语气礼貌。"],
      ["Could you hold on a moment, please?", "请您稍等一下好吗？", "转接前先说 hold on，比 Wait 礼貌。"],
      ["I'll make sure he gets your message.", "我会确保他收到您的留言。", "承诺转达，make sure 表示负责跟进，让来电者安心。"]
    ],
    dialog: [
      [0, "Hello, is Li Ming in? This is Anna from Owen English Kitchen.", "你好，李明在吗？我是 Owen英语私厨的安娜。"],
      [1, "I'm afraid he's out at the moment. Could I take a message?", "恐怕他现在不在。要我帮您留言吗？"],
      [0, "Yes, please. Could you ask him to call me back before five?", "好的。能请他五点前给我回电话吗？"],
      [1, "Of course. Could I have your name and number, please?", "当然。能告诉我您的姓名和电话吗？"],
      [0, "It's Anna Smith. He can reach me at extension 205.", "安娜·史密斯，请他拨分机 205 找我。"],
      [1, "Got it. I'll make sure he gets your message. Thank you for calling.", "记下了。我会确保他收到您的留言。谢谢来电。"]
    ],
    quiz: {
      audio: "Please ask Li Ming to call Anna back before five at extension 205.",
      zh: "请让李明五点前回电话给安娜，分机号 205。",
      q: "安娜希望李明什么时候回电话？",
      options: ["五点以前", "五点以后", "明天上午"],
      answer: 0,
      why: "before five 表示五点之前，205 是分机号。"
    }
  }
];
