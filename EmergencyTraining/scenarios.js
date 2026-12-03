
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
