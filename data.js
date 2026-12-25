/* ============================================================
 * 数据文件：由 01_题库.json 与 02_客人座位表.json 自动同步生成，
 * 内容与母本一字不差。如需改题，请改 JSON 后重新同步，勿手改本文件。
 * ========================================================== */
const QUESTION_BANK = 
{
  "version": "2026.09.14-ai-diagnosis-checkout-v6",
  "notice": "湘西地域相关商品品类／课堂情境商品标签，价格为课堂模拟价",
  "questions": [
    {
      "id": "T01",
      "type": "total",
      "level": 1,
      "product": "凤凰姜糖",
      "emoji": "🍬",
      "image": "assets/products/fenghuang-ginger-candy.webp",
      "unitPrice": 9,
      "quantity": 4,
      "unit": "袋",
      "customer": "吴奶奶",
      "avatar": "👵",
      "text": "凤凰姜糖每袋9元，我想买4袋，一共要付多少元？"
    },
    {
      "id": "T02",
      "type": "total",
      "level": 1,
      "product": "丹青泡椒",
      "emoji": "🌶️",
      "image": "assets/products/danqing-pickled-pepper.webp",
      "unitPrice": 18,
      "quantity": 4,
      "unit": "罐",
      "customer": "张伯伯",
      "avatar": "👨‍🦳",
      "text": "丹青泡椒每罐18元，我要买4罐，一共要付多少元？"
    },
    {
      "id": "T03",
      "type": "total",
      "level": 2,
      "product": "龙山百合干片",
      "emoji": "🌼",
      "image": "assets/products/longshan-dried-lily.webp",
      "unitPrice": 48,
      "quantity": 2,
      "unit": "包",
      "customer": "周老师",
      "avatar": "👩‍🏫",
      "text": "龙山百合干片每包48元，我要买2包，一共要付多少元？"
    },
    {
      "id": "T04",
      "type": "total",
      "level": 1,
      "product": "袋装湘西糍粑",
      "emoji": "🍙",
      "image": "assets/products/xiangxi-ciba.webp",
      "unitPrice": 12,
      "quantity": 5,
      "unit": "袋",
      "customer": "小雨姐姐",
      "avatar": "👩",
      "text": "袋装湘西糍粑每袋12元，我买5袋，一共要付多少元？"
    },
    {
      "id": "T05",
      "type": "total",
      "level": 2,
      "product": "湘西酸鱼礼盒",
      "emoji": "🐟",
      "image": "assets/products/xiangxi-sour-fish.webp",
      "unitPrice": 45,
      "quantity": 2,
      "unit": "盒",
      "customer": "小雨姐姐",
      "avatar": "👩",
      "text": "湘西酸鱼礼盒每盒45元，我想买2盒，一共要付多少元？"
    },
    {
      "id": "T06",
      "type": "total",
      "level": 3,
      "product": "湘西猕猴桃果粒饮料",
      "emoji": "🥝",
      "image": "assets/products/xiangxi-kiwifruit.webp",
      "unitPrice": 6,
      "quantity": 8,
      "unit": "瓶",
      "customer": "研学小队长",
      "avatar": "🧒",
      "text": "湘西猕猴桃果粒饮料每瓶6元，我们小队要8瓶，一共要付多少元？"
    },
    {
      "id": "T07",
      "type": "total",
      "level": 1,
      "product": "湘西酸鱼礼盒",
      "emoji": "🐟",
      "image": "assets/products/xiangxi-sour-fish.webp",
      "unitPrice": 45,
      "quantity": 3,
      "unit": "盒",
      "customer": "唐阿姨",
      "avatar": "👩",
      "text": "导购员，你好！这张小票上，湘西酸鱼礼盒每盒45元，我买了3盒。请帮我核一核，一共要付多少元？"
    },
    {
      "id": "Q01",
      "type": "quantity",
      "level": 1,
      "product": "湘西黄牛肉干（小袋）",
      "emoji": "🥩",
      "image": "assets/products/xiangxi-beef-jerky.webp",
      "unitPrice": 25,
      "quantity": 4,
      "unit": "袋",
      "customer": "刘奶奶",
      "avatar": "👵",
      "text": "湘西黄牛肉干每袋25元，我带了100元，正好可以买几袋？"
    },
    {
      "id": "Q02",
      "type": "quantity",
      "level": 1,
      "product": "古丈毛尖",
      "emoji": "🍵",
      "image": "assets/products/xiangxi-tea.webp",
      "unitPrice": 70,
      "quantity": 5,
      "unit": "盒",
      "customer": "石爷爷",
      "avatar": "👴",
      "text": "古丈毛尖每盒70元，我带了350元，正好可以买几盒？"
    },
    {
      "id": "Q03",
      "type": "quantity",
      "level": 1,
      "product": "保靖黄金茶",
      "emoji": "🫖",
      "image": "assets/products/xiangxi-tea.webp",
      "unitPrice": 80,
      "quantity": 3,
      "unit": "盒",
      "customer": "乐乐",
      "avatar": "👦",
      "text": "保靖黄金茶每盒80元，我准备了240元，正好可以买几盒？"
    },
    {
      "id": "Q04",
      "type": "quantity",
      "level": 2,
      "product": "永顺莓茶",
      "emoji": "🌿",
      "image": "assets/products/xiangxi-tea.webp",
      "unitPrice": 60,
      "quantity": 5,
      "unit": "罐",
      "customer": "小满",
      "avatar": "👧",
      "text": "永顺莓茶每罐60元，我带了300元，正好可以买几罐？"
    },
    {
      "id": "Q05",
      "type": "quantity",
      "level": 3,
      "product": "湘西山茶油",
      "emoji": "🫙",
      "image": "assets/products/xiangxi-camellia-oil.webp",
      "unitPrice": 80,
      "quantity": 4,
      "unit": "瓶",
      "customer": "阿明哥哥",
      "avatar": "🧑",
      "text": "湘西山茶油每瓶80元，我有320元，正好可以买几瓶？"
    },
    {
      "id": "Q06",
      "type": "quantity",
      "level": 2,
      "product": "凤凰雪茶",
      "emoji": "🍃",
      "image": "assets/products/xiangxi-tea.webp",
      "unitPrice": 40,
      "quantity": 5,
      "unit": "盒",
      "customer": "旅行团阿姨",
      "avatar": "👩‍🦱",
      "text": "凤凰雪茶每盒40元，我带了200元，正好可以买几盒？"
    },
    {
      "id": "Q07",
      "type": "quantity",
      "level": 1,
      "product": "凤凰猕猴桃果脯",
      "emoji": "🥝",
      "image": "assets/products/xiangxi-kiwifruit.webp",
      "unitPrice": 20,
      "quantity": 6,
      "unit": "袋",
      "customer": "小航",
      "avatar": "👦",
      "text": "小导购员，我有120元，猕猴桃果脯每袋20元。请帮我看看，正好可以买几袋？"
    },
    {
      "id": "U01",
      "type": "unit",
      "level": 1,
      "product": "凤凰姜糖",
      "emoji": "🍬",
      "image": "assets/products/fenghuang-ginger-candy.webp",
      "unitPrice": 9,
      "quantity": 4,
      "unit": "袋",
      "customer": "吴奶奶",
      "avatar": "👵",
      "text": "4袋凤凰姜糖一共36元，平均每袋多少元？"
    },
    {
      "id": "U02",
      "type": "unit",
      "level": 1,
      "product": "保靖黄金茶",
      "emoji": "🫖",
      "image": "assets/products/xiangxi-tea.webp",
      "unitPrice": 80,
      "quantity": 3,
      "unit": "盒",
      "customer": "林阿姨",
      "avatar": "👩",
      "text": "3盒保靖黄金茶一共240元，平均每盒多少元？"
    },
    {
      "id": "U03",
      "type": "unit",
      "level": 1,
      "product": "丹青泡椒",
      "emoji": "🌶️",
      "image": "assets/products/danqing-pickled-pepper.webp",
      "unitPrice": 18,
      "quantity": 5,
      "unit": "罐",
      "customer": "石叔叔",
      "avatar": "👨",
      "text": "5罐丹青泡椒一共90元，平均每罐多少元？"
    },
    {
      "id": "U04",
      "type": "unit",
      "level": 2,
      "product": "湘西干米粉",
      "emoji": "🍜",
      "image": "assets/products/xiangxi-dry-rice-noodles.webp",
      "unitPrice": 12,
      "quantity": 4,
      "unit": "袋",
      "customer": "陈叔叔",
      "avatar": "👨",
      "text": "4袋湘西干米粉一共48元，平均每袋多少元？"
    },
    {
      "id": "U05",
      "type": "unit",
      "level": 2,
      "product": "凤凰猕猴桃果脯",
      "emoji": "🥝",
      "image": "assets/products/xiangxi-kiwifruit.webp",
      "unitPrice": 20,
      "quantity": 3,
      "unit": "袋",
      "customer": "阿哲哥哥",
      "avatar": "🧑",
      "text": "3袋凤凰猕猴桃果脯一共60元，平均每袋多少元？"
    },
    {
      "id": "U06",
      "type": "unit",
      "level": 3,
      "product": "盒装凤凰血粑鸭",
      "emoji": "🍲",
      "image": "assets/products/xiangxi-blood-rice-duck.webp",
      "unitPrice": 48,
      "quantity": 3,
      "unit": "盒",
      "customer": "王叔叔",
      "avatar": "👨",
      "text": "盒装凤凰血粑鸭共3盒，一共144元，平均每盒多少元？"
    },
    {
      "id": "U07",
      "type": "unit",
      "level": 1,
      "product": "盒装凤凰血粑鸭",
      "emoji": "🍲",
      "image": "assets/products/xiangxi-blood-rice-duck.webp",
      "unitPrice": 48,
      "quantity": 4,
      "unit": "盒",
      "customer": "游客叔叔",
      "avatar": "👨",
      "text": "导购员，我买了4盒凤凰血粑鸭，一共付了192元。请帮我看看，平均每盒多少元？"
    }
  ]
};

const SEATING = 
{
  "scenes": [
    {
      "id": "hall",
      "name": "一楼大厅",
      "shortName": "大厅",
      "icon": "🏮",
      "image": "assets/scene_hall.webp",
      "slots": [
        0,
        1,
        2
      ]
    },
    {
      "id": "left",
      "name": "左侧风味货架",
      "shortName": "左侧货架",
      "icon": "🍬",
      "image": "assets/scene_left_aisle.webp",
      "slots": [
        3,
        5,
        6
      ]
    },
    {
      "id": "tea",
      "name": "右侧茶香货架",
      "shortName": "茶香货架",
      "icon": "🍵",
      "image": "assets/scene_right_tea.webp",
      "slots": [
        4,
        7,
        8
      ]
    },
    {
      "id": "upstairs",
      "name": "二楼礼品区",
      "shortName": "上二楼",
      "icon": "🎁",
      "image": "assets/scene_second_floor.webp",
      "slots": [
        9,
        10,
        11
      ]
    },
    {
      "id": "checkout",
      "name": "收银台·小票核验站",
      "shortName": "小票核验",
      "icon": "🧾",
      "image": "assets/scene_checkout_receipt_v1.webp",
      "slots": [
        12,
        13,
        14
      ]
    }
  ],
  "guests": [
    {
      "id": "g00",
      "sceneId": "hall",
      "name": "吴奶奶",
      "role": "老奶奶",
      "avatar": "👵",
      "voiceRole": "grandma",
      "point": [
        16,
        31
      ],
      "questionId": "T01",
      "supportQuestionId": "T02",
      "audio": "assets/voices/guest_00_wu_nainai.mp3",
      "supportAudio": "assets/voices/guest_00_support.mp3",
      "thanksAudio": "assets/voices/guest_00_thanks.mp3"
    },
    {
      "id": "g01",
      "sceneId": "hall",
      "name": "石爷爷",
      "role": "老爷爷",
      "avatar": "👴",
      "voiceRole": "grandpa",
      "point": [
        59,
        31
      ],
      "questionId": "Q02",
      "supportQuestionId": "Q01",
      "audio": "assets/voices/guest_01_shi_yeye.mp3",
      "supportAudio": "assets/voices/guest_01_support.mp3",
      "thanksAudio": "assets/voices/guest_01_thanks.mp3"
    },
    {
      "id": "g02",
      "sceneId": "hall",
      "name": "林阿姨",
      "role": "中年顾客",
      "avatar": "👩",
      "voiceRole": "middleFemale",
      "point": [
        82,
        31
      ],
      "questionId": "U02",
      "supportQuestionId": "U01",
      "audio": "assets/voices/guest_02_lin_ayi.mp3",
      "supportAudio": "assets/voices/guest_02_support.mp3",
      "thanksAudio": "assets/voices/guest_02_thanks.mp3"
    },
    {
      "id": "g03",
      "sceneId": "left",
      "name": "张伯伯",
      "role": "长者顾客",
      "avatar": "👨‍🦳",
      "voiceRole": "grandpa",
      "point": [
        65,
        26
      ],
      "questionId": "T02",
      "supportQuestionId": "T01",
      "audio": "assets/voices/guest_03_zhang_bobo.mp3",
      "supportAudio": "assets/voices/guest_03_support.mp3",
      "thanksAudio": "assets/voices/guest_03_thanks.mp3"
    },
    {
      "id": "g04",
      "sceneId": "tea",
      "name": "小满",
      "role": "小学生",
      "avatar": "👧",
      "voiceRole": "girl",
      "point": [
        17,
        48
      ],
      "questionId": "Q04",
      "supportQuestionId": "Q01",
      "audio": "assets/voices/guest_04_xiaoman.mp3",
      "supportAudio": "assets/voices/guest_04_support.mp3",
      "thanksAudio": "assets/voices/guest_04_thanks.mp3"
    },
    {
      "id": "g05",
      "sceneId": "left",
      "name": "陈叔叔",
      "role": "中年顾客",
      "avatar": "👨",
      "voiceRole": "middleMale",
      "point": [
        35,
        21
      ],
      "questionId": "U04",
      "supportQuestionId": "U01",
      "audio": "assets/voices/guest_05_chen_shushu.mp3",
      "supportAudio": "assets/voices/guest_05_support.mp3",
      "thanksAudio": "assets/voices/guest_05_thanks.mp3"
    },
    {
      "id": "g06",
      "sceneId": "left",
      "name": "刘奶奶",
      "role": "老奶奶",
      "avatar": "👵",
      "voiceRole": "grandma",
      "point": [
        48,
        33
      ],
      "questionId": "Q01",
      "supportQuestionId": "Q02",
      "audio": "assets/voices/guest_06_liu_nainai.mp3",
      "supportAudio": "assets/voices/guest_06_support.mp3",
      "thanksAudio": "assets/voices/guest_06_thanks.mp3"
    },
    {
      "id": "g07",
      "sceneId": "tea",
      "name": "周老师",
      "role": "中年顾客",
      "avatar": "👩‍🏫",
      "voiceRole": "middleFemale",
      "point": [
        39,
        36
      ],
      "questionId": "T03",
      "supportQuestionId": "T01",
      "audio": "assets/voices/guest_07_zhou_laoshi.mp3",
      "supportAudio": "assets/voices/guest_07_support.mp3",
      "thanksAudio": "assets/voices/guest_07_thanks.mp3"
    },
    {
      "id": "g08",
      "sceneId": "tea",
      "name": "阿哲哥哥",
      "role": "青年顾客",
      "avatar": "🧑",
      "voiceRole": "youngMale",
      "point": [
        84,
        25
      ],
      "questionId": "U05",
      "supportQuestionId": "U01",
      "audio": "assets/voices/guest_08_azhe_gege.mp3",
      "supportAudio": "assets/voices/guest_08_support.mp3",
      "thanksAudio": "assets/voices/guest_08_thanks.mp3"
    },
    {
      "id": "g09",
      "sceneId": "upstairs",
      "name": "小雨姐姐",
      "role": "青年顾客",
      "avatar": "👩",
      "voiceRole": "middleFemale",
      "point": [
        17,
        41
      ],
      "questionId": "T05",
      "supportQuestionId": "T04",
      "audio": "assets/voices/guest_09_xiaoyu.mp3",
      "supportAudio": "assets/voices/guest_09_support.mp3",
      "thanksAudio": "assets/voices/guest_09_thanks.mp3"
    },
    {
      "id": "g10",
      "sceneId": "upstairs",
      "name": "乐乐",
      "role": "小学生",
      "avatar": "👦",
      "voiceRole": "boy",
      "point": [
        87,
        54
      ],
      "questionId": "Q03",
      "supportQuestionId": "Q01",
      "audio": "assets/voices/guest_10_lele.mp3",
      "supportAudio": "assets/voices/guest_10_support.mp3",
      "thanksAudio": "assets/voices/guest_10_thanks.mp3"
    },
    {
      "id": "g11",
      "sceneId": "upstairs",
      "name": "王叔叔",
      "role": "中年顾客",
      "avatar": "👨",
      "voiceRole": "middleMale",
      "point": [
        39,
        27
      ],
      "questionId": "U06",
      "supportQuestionId": "U01",
      "audio": "assets/voices/guest_11_wang_shushu.mp3",
      "supportAudio": "assets/voices/guest_11_support.mp3",
      "thanksAudio": "assets/voices/guest_11_thanks.mp3"
    },
    {
      "id": "g12",
      "sceneId": "checkout",
      "name": "唐阿姨",
      "role": "中年顾客",
      "avatar": "👩",
      "voiceRole": "middleFemale",
      "point": [
        25,
        17
      ],
      "questionId": "T07",
      "supportQuestionId": "T01",
      "audio": "assets/voices/guest_12_tang_ayi.mp3",
      "supportAudio": "assets/voices/guest_12_support.mp3",
      "thanksAudio": "assets/voices/guest_12_thanks.mp3"
    },
    {
      "id": "g13",
      "sceneId": "checkout",
      "name": "小航",
      "role": "小学生",
      "avatar": "👦",
      "voiceRole": "boy",
      "point": [
        48,
        28
      ],
      "questionId": "Q07",
      "supportQuestionId": "Q01",
      "audio": "assets/voices/guest_13_xiaohang.mp3",
      "supportAudio": "assets/voices/guest_13_support.mp3",
      "thanksAudio": "assets/voices/guest_13_thanks.mp3"
    },
    {
      "id": "g14",
      "sceneId": "checkout",
      "name": "游客叔叔",
      "role": "成年游客",
      "avatar": "👨",
      "voiceRole": "middleMale",
      "point": [
        72,
        50
      ],
      "questionId": "U07",
      "supportQuestionId": "U01",
      "audio": "assets/voices/guest_14_youke_shushu.mp3",
      "supportAudio": "assets/voices/guest_14_support.mp3",
      "thanksAudio": "assets/voices/guest_14_thanks.mp3"
    }
  ]
};
