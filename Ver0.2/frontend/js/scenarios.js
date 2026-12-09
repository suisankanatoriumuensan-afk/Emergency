
// シナリオデータ

const scenarios = {

    // 火災シナリオ
    fire: {
        ja: {
            title: "住宅火災",
            description:
                "あなたは自宅の近くを歩いています。" +
                "近所の住宅の2階から煙が出ています。" +
                "場所は架空の防災町1丁目2番3号です。",

            questions: [
                "119番消防です。火事ですか、救急ですか？",
                "火事が発生している場所を教えてください。",
                "何が燃えていますか？",
                "逃げ遅れた人はいますか？",
                "あなたは安全な場所にいますか？"
            ]
        },

        en: {
            title: "House Fire",
            description:
                "You are walking near your home. " +
                "Smoke is coming from the second floor " +
                "of a house at 1-2-3 Bosai Town (fictional).",

            questions: [
                "Fire department. Is it a fire or a medical emergency?",
                "Where is the fire?",
                "What is burning?",
                "Is anyone trapped inside?",
                "Are you in a safe place?"
            ]
        }
    },

    // 救急シナリオ
    medical: {
        ja: {
            title: "公園で人が倒れている",
            description:
                "あなたは架空の防災中央公園にいます。" +
                "目の前で男性が倒れました。" +
                "呼びかけても反応がありません。",

            questions: [
                "119番消防です。火事ですか、救急ですか？",
                "救急車が向かう場所を教えてください。",
                "どのような状況ですか？",
                "倒れた人に意識はありますか？",
                "呼吸の状態は分かりますか？"
            ]
        },

        en: {
            title: "Medical Emergency in a Park",
            description:
                "You are in the fictional Bosai Central Park. " +
                "A man has collapsed in front of you. " +
                "He does not respond when you speak to him.",

            questions: [
                "Fire department. Is it a fire or a medical emergency?",
                "Where should the ambulance go?",
                "What happened?",
                "Is the person conscious?",
                "Can you tell me if the person is breathing?"
            ]
        }
    },

    // 地震シナリオ
    earthquake: {
        ja: {
            title: "地震による建物の倒壊",
            description:
                "大きな地震が発生しました。" +
                "架空の防災町3丁目で建物が倒壊し、" +
                "けが人が1人います。",

            questions: [
                "119番消防です。火事ですか、救急ですか？",
                "被害が発生している場所を教えてください。",
                "どのような被害が発生していますか？",
                "けがをした人は何人いますか？",
                "あなたは安全な場所にいますか？"
            ]
        },

        en: {
            title: "Earthquake Damage",
            description:
                "A major earthquake has occurred. " +
                "A building has collapsed in fictional Bosai Town, " +
                "District 3. One person is injured.",

            questions: [
                "Fire department. Is it a fire or a medical emergency?",
                "Where has the damage occurred?",
                "What kind of damage has occurred?",
                "How many people are injured?",
                "Are you in a safe place?"
            ]
        }
    }
    
};

scenarios.fire.zh = {
    title: "住宅火灾",
    description:
        "附近一栋住宅的二楼正在冒烟。地址是虚构的防灾町1丁目2番3号。",
    questions: [
        "这里是119消防部门。是火灾还是医疗急救？",
        "请告诉我火灾发生的地点。",
        "什么东西正在燃烧？",
        "有人被困在里面吗？",
        "您现在在安全的地方吗？"
    ]
};


// ========================================
// 普通話（Mandarin Chinese）
// ========================================

scenarios.fire.zh = {
    title: "住宅火灾",
    description:
        "您正在家附近散步。" +
        "附近一栋住宅的二楼正在冒烟。" +
        "地址是虚构的防灾町1丁目2番3号。",

    questions: [
        "这里是119消防部门。是火灾还是医疗急救？",
        "请告诉我火灾发生的地点。",
        "什么东西正在燃烧？",
        "有人被困在里面吗？",
        "您现在在安全的地方吗？"
    ]
};

scenarios.medical.zh = {
    title: "公园里有人倒下",
    description:
        "您在虚构的防灾中央公园。" +
        "一名男子突然倒下，呼叫他也没有反应。",

    questions: [
        "这里是119消防部门。是火灾还是医疗急救？",
        "救护车应该去哪里？",
        "发生了什么事情？",
        "患者有意识吗？",
        "患者有呼吸吗？"
    ]
};

scenarios.earthquake.zh = {
    title: "地震导致建筑物倒塌",
    description:
        "发生了大地震。" +
        "虚构的防灾町3丁目有建筑物倒塌，一人受伤。",

    questions: [
        "这里是119消防部门。是火灾还是医疗急救？",
        "灾害发生在哪里？",
        "发生了什么损害？",
        "有多少人受伤？",
        "您现在安全吗？"
    ]
};


// ========================================
// 広東語（Cantonese）
// ========================================

scenarios.fire.yue = {
    title: "住宅火警",
    description:
        "你喺屋企附近散步。" +
        "附近一間屋嘅二樓冒緊煙。" +
        "地址係虛構嘅防災町1丁目2番3號。",

    questions: [
        "呢度係119消防。係火警定係救護？",
        "請問火警發生喺邊度？",
        "有咩嘢燒緊？",
        "有冇人困喺入面？",
        "你而家喺安全嘅地方嗎？"
    ]
};

scenarios.medical.yue = {
    title: "公園有人暈低",
    description:
        "你喺虛構嘅防災中央公園。" +
        "有個男人突然暈低，叫佢都冇反應。",

    questions: [
        "呢度係119消防。係火警定係救護？",
        "救護車要去邊度？",
        "發生咗咩事？",
        "傷者有冇知覺？",
        "傷者有冇呼吸？"
    ]
};

scenarios.earthquake.yue = {
    title: "地震導致樓宇倒塌",
    description:
        "發生咗大地震。" +
        "虛構嘅防災町3丁目有樓宇倒塌，" +
        "一個人受傷。",

    questions: [
        "呢度係119消防。係火警定係救護？",
        "邊度發生咗災害？",
        "有咩損毀？",
        "有幾多人受傷？",
        "你而家安全嗎？"
    ]
};


// ========================================
// 韓国語（Korean）
// ========================================

scenarios.fire.ko = {
    title: "주택 화재",
    description:
        "집 근처를 걷고 있습니다. " +
        "근처 주택의 2층에서 연기가 나고 있습니다. " +
        "주소는 가상의 보사이마치 1-2-3입니다.",

    questions: [
        "119 소방입니다. 화재입니까, 응급 상황입니까?",
        "화재가 발생한 장소를 알려주세요.",
        "무엇이 타고 있습니까?",
        "안에 갇힌 사람이 있습니까?",
        "지금 안전한 곳에 있습니까?"
    ]
};

scenarios.medical.ko = {
    title: "공원에서 사람이 쓰러짐",
    description:
        "가상의 보사이 중앙공원에 있습니다. " +
        "한 남성이 갑자기 쓰러졌습니다. " +
        "말을 걸어도 반응이 없습니다.",

    questions: [
        "119 소방입니다. 화재입니까, 응급 상황입니까?",
        "구급차가 어디로 가야 합니까?",
        "무슨 일이 발생했습니까?",
        "환자에게 의식이 있습니까?",
        "환자가 숨을 쉬고 있습니까?"
    ]
};

scenarios.earthquake.ko = {
    title: "지진으로 인한 건물 붕괴",
    description:
        "큰 지진이 발생했습니다. " +
        "가상의 보사이마치 3초메에서 건물이 무너져 " +
        "한 명이 다쳤습니다.",

    questions: [
        "119 소방입니다. 화재입니까, 응급 상황입니까?",
        "피해가 발생한 장소는 어디입니까?",
        "어떤 피해가 발생했습니까?",
        "부상자는 몇 명입니까?",
        "지금 안전한 곳에 있습니까?"
    ]
};


// ========================================
// ヒンディー語（Hindi）
// ========================================

scenarios.fire.hi = {
    title: "घर में आग",
    description:
        "आप अपने घर के पास टहल रहे हैं। " +
        "पास के एक घर की दूसरी मंजिल से धुआँ निकल रहा है। " +
        "काल्पनिक पता बोसाई टाउन 1-2-3 है।",

    questions: [
        "यह 119 अग्निशमन सेवा है। आग लगी है या चिकित्सा आपातकाल है?",
        "आग कहाँ लगी है?",
        "क्या जल रहा है?",
        "क्या कोई अंदर फँसा हुआ है?",
        "क्या आप सुरक्षित स्थान पर हैं?"
    ]
};

scenarios.medical.hi = {
    title: "पार्क में एक व्यक्ति गिर गया",
    description:
        "आप काल्पनिक बोसाई सेंट्रल पार्क में हैं। " +
        "एक आदमी अचानक गिर गया है। " +
        "बुलाने पर वह कोई प्रतिक्रिया नहीं दे रहा है।",

    questions: [
        "यह 119 सेवा है। आग लगी है या चिकित्सा आपातकाल है?",
        "एम्बुलेंस कहाँ भेजनी है?",
        "क्या हुआ है?",
        "क्या व्यक्ति होश में है?",
        "क्या व्यक्ति साँस ले रहा है?"
    ]
};

scenarios.earthquake.hi = {
    title: "भूकंप से इमारत गिर गई",
    description:
        "एक बड़ा भूकंप आया है। " +
        "काल्पनिक बोसाई टाउन के क्षेत्र 3 में " +
        "एक इमारत गिर गई है और एक व्यक्ति घायल है।",

    questions: [
        "यह 119 सेवा है। आग लगी है या चिकित्सा आपातकाल है?",
        "घटना कहाँ हुई है?",
        "क्या नुकसान हुआ है?",
        "कितने लोग घायल हैं?",
        "क्या आप सुरक्षित स्थान पर हैं?"
    ]
};

console.log("6言語のシナリオデータ読み込み完了");
