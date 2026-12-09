
// 初期設定
let currentLanguage = "ja";
let currentMode = "normal";
let currentCallMode = "manual";


const translations = {
    ja: {
        "main-title": "緊急通報練習システム",
        "description": "緊急時に落ち着いて通報できるように練習しましょう。",
        "language-title": "言語選択 / Language",
        "mode-title": "練習モード",
        "normal": "一般向け",
        "child": "子ども向け",
        "senior": "高齢者向け",
        "start-button": "練習を始める",
        "scenario-title": "シナリオ選択",
        "fire-button": "火災",
        "medical-button": "救急",
        "earthquake-button": "地震による被害",
        "back-button": "ホームに戻る",
        "warning-text": "訓練専用です。実際の119番には接続されません。"
    },

    en: {
        "main-title": "Emergency Call Simulator",
        "description": "Practice making an emergency call calmly.",
        "language-title": "Language",
        "mode-title": "Training Mode",
        "normal": "Standard",
        "child": "Children",
        "senior": "Seniors",
        "start-button": "Start Training",
        "scenario-title": "Select a Scenario",
        "fire-button": "Fire",
        "medical-button": "Medical Emergency",
        "earthquake-button": "Earthquake Damage",
        "back-button": "Back to Home",
        "warning-text": "Training only. This website does not contact emergency services."
    }
};

// 日本語・英語の翻訳データ
Object.assign(translations.ja, {
    "settings-title": "緊急通報練習システム",
    "call-mode-title": "通話方式",
    "auto-title": "自動通話",
    "auto-description": "自動で音声会話を行います。",
    "manual-title": "手動通話",
    "manual-description": "マイクと送信ボタンを操作します。",
    "settings-next-button": "次へ",
    "settings-back-button": "設定に戻る"
});

Object.assign(translations.en, {
    "settings-title": "Emergency Call Simulator",
    "call-mode-title": "Call Mode",
    "auto-title": "Automatic Call",
    "auto-description": "Automatic voice conversation.",
    "manual-title": "Manual Call",
    "manual-description": "Control the microphone and send button.",
    "settings-next-button": "Next",
    "settings-back-button": "Back to Settings"
});


// 言語切り替え
function changeLanguage(language) {

    currentLanguage = language;

    const texts = {
        ...translations.en,
        ...translations[language]
    };

    for (const id in texts) {

        const element = document.getElementById(id);

        if (element) {
            element.textContent = texts[id];
        }
    }

    document.documentElement.lang = language;
    document.title = texts["main-title"];

    const languages = [
        "ja", "en", "zh", "yue", "ko", "hi"
    ];

    languages.forEach(lang => {

        const button =
            document.getElementById(lang + "-button");

        if (button) {
            button.classList.toggle(
                "selected",
                lang === language
            );
        }
    });

    console.log("Language:", currentLanguage);
}


// 練習モード選択
function selectMode(mode) {

    currentMode = mode;

    const buttons =
        document.querySelectorAll(".mode-button");

    buttons.forEach(button => {
        button.classList.remove("selected");
    });

    document.getElementById(mode)
        .classList.add("selected");

    console.log("Mode:", currentMode);
}


// 練習開始
function startTraining() {

    document.getElementById("home-screen")
        .hidden = true;

    document.getElementById("scenario-screen")
        .hidden = false;

    console.log("Training started");
    console.log("Language:", currentLanguage);
    console.log("Mode:", currentMode);
}


// ホーム画面に戻る
function backToHome() {

    document.getElementById("scenario-screen")
        .hidden = true;

    document.getElementById("home-screen")
        .hidden = false;
}


// =========================
// 緊急通報システム
// =========================

// 現在選択されているシナリオ
let currentScenario = null;

// 現在の質問番号
let questionIndex = 0;

// 会話履歴
let conversationHistory = [];

// 練習が進行中かどうか
let isTraining = false;


// 通報画面用の翻訳データ

Object.assign(translations.ja, {
    "call-title": "緊急通報練習",
    "call-status-text": "模擬通報中",
    "situation-heading": "現在の状況",
    "send-button": "送信",
    "end-button": "練習を終了する"
});

Object.assign(translations.en, {
    "call-title": "Emergency Call Training",
    "call-status-text": "Simulated Call in Progress",
    "situation-heading": "Current Situation",
    "send-button": "Send",
    "end-button": "End Training"
});


// =========================
// シナリオ選択
// =========================

function selectScenario(type) {

    currentScenario =
        scenarios[type]?.[currentLanguage];

    if (!currentScenario) {
        alert("This scenario is not available in this language.");
        return;
    }
    questionIndex = 0;
    conversationHistory = [];
    isTraining = true;

    // 画面を切り替える
    document.getElementById("scenario-screen")
        .hidden = true;

    document.getElementById("call-screen")
        .hidden = false;

    // シナリオ情報を表示
    document.getElementById("situation-title")
        .textContent = currentScenario.title;

    document.getElementById("situation-text")
        .textContent = currentScenario.description;

    // 通報画面の言語を反映
    changeLanguage(currentLanguage);

    // 前回の会話を削除
    document.getElementById("chat-box")
        .replaceChildren();

    const input =
        document.getElementById("user-input");

    input.value = "";
    input.disabled = false;

    const placeholders = {
        ja: "通報内容を入力してください",
        en: "Enter your response",
        zh: "请输入您的回答",
        yue: "請輸入你嘅回答",
        ko: "답변을 입력하세요",
        hi: "अपना उत्तर दर्ज करें"
    };

    input.placeholder =
        placeholders[currentLanguage] || placeholders.en;

    input.setAttribute("aria-label", input.placeholder);

    document.getElementById("send-button")
        .disabled = false;

    document.getElementById("mic-button")
        .disabled = false;

    // 最初の質問を表示
    askQuestion();

    input.focus();
}


// =========================
// メッセージ表示
// =========================

function addMessage(sender, message) {

    const chatBox =
        document.getElementById("chat-box");

    const messageElement =
        document.createElement("div");

    const label =
        document.createElement("span");

    label.classList.add("message-label");

    messageElement.classList.add("message");

    if (sender === "operator") {

        messageElement.classList.add(
            "operator-message"
        );

        label.textContent =
            currentLanguage === "ja"
            ? "通信指令員（訓練）"
            : "Training Dispatcher";

    } else {

        messageElement.classList.add(
            "user-message"
        );

        label.textContent =
            currentLanguage === "ja"
            ? "あなた"
            : "You";
    }

    messageElement.appendChild(label);

    messageElement.appendChild(
        document.createTextNode(message)
    );

    chatBox.appendChild(messageElement);

    // 最新のメッセージまでスクロール
    chatBox.scrollTop = chatBox.scrollHeight;

    // 会話履歴を保存
    conversationHistory.push({
        sender: sender,
        message: message
    });
     // 通信指令員の発言を読み上げる（12/03追加）
    if (sender === "operator") {
        speakText(message);
    }
}


// =========================
// 通信指令員からの質問
// =========================

function askQuestion() {

    if (
        questionIndex <
        currentScenario.questions.length
    ) {

        const question =
            currentScenario.questions[questionIndex];

        addMessage("operator", question);

    } else {

        finishConversation();
    }
}


// =========================
// 利用者の回答を送信
// =========================

function sendMessage() {

    // 練習中でなければ送信しない
    if (!isTraining) {
        return;
    }

    const input =
        document.getElementById("user-input");

    // 現在の入力内容を取得
    const message = input.value.trim();

    // マイクが動作中なら停止
    if (isListening) {
        stopRecognition();
    }

    // 空欄の場合は送信しない
    if (message === "") {
        return;
    }

    addMessage("user", message);

    input.value = "";

    // 次の質問へ進む
    questionIndex++;

    askQuestion();

    if (isTraining) {
        input.focus();
    }
}

// =========================
// すべての質問が終了
// =========================

function finishConversation() {

    isTraining = false;

    stopRecognition();

    const finishMessages = {
        ja: "以上で模擬通報は終了です。お疲れさまでした。",
        en: "The simulated emergency call is complete. Thank you for participating.",
        zh: "模拟紧急呼叫已结束。感谢您的参与。",
        yue: "模擬緊急求助電話已經結束。多謝你參與。",
        ko: "모의 긴급 신고가 종료되었습니다. 수고하셨습니다.",
        hi: "आपातकालीन कॉल का अभ्यास समाप्त हो गया है। भाग लेने के लिए धन्यवाद।"
    };

    const finishStatus = {
        ja: "練習終了",
        en: "Training Complete",
        zh: "训练结束",
        yue: "訓練結束",
        ko: "연습 종료",
        hi: "अभ्यास समाप्त"
    };

    const message = finishMessages[currentLanguage];

    console.log("終了時の言語:", currentLanguage);
    console.log("終了メッセージ:", message);

    addMessage("operator", message || finishMessages.en);

    document.getElementById("call-status-text")
        .textContent =
            finishStatus[currentLanguage] || finishStatus.en;

    document.getElementById("user-input")
        .disabled = true;

    document.getElementById("send-button")
        .disabled = true;

    console.log("会話履歴:", conversationHistory);
}


// =========================
// 練習を終了する
// =========================

function endTraining() {

    isTraining = false;

    stopSpeech();
    stopRecognition();

    document.getElementById("call-screen")
        .hidden = true;

    document.getElementById("scenario-screen")
        .hidden = false;

    console.log("練習終了");
}


// =========================
// Enterキーで送信
// =========================

document.getElementById("user-input")
    .addEventListener("keydown", function(event) {

        if (
            event.key === "Enter" &&
            !event.isComposing
        ) {

            event.preventDefault();
            sendMessage();
        }
    });

    // ============================
// 多言語翻訳データ
// ============================

const translationKeys = [
    "settings-title",
    "main-title",
    "description",
    "language-title",
    "call-mode-title",
    "auto-title",
    "auto-description",
    "manual-title",
    "manual-description",
    "settings-next-button",
    "settings-back-button",
    "mode-title",
    "normal",
    "child",
    "senior",
    "start-button",
    "scenario-title",
    "fire-button",
    "medical-button",
    "earthquake-button",
    "back-button",
    "call-title",
    "call-status-text",
    "situation-heading",
    "send-button",
    "end-button",
    "warning-text"
];

const languageTexts = {

    zh: [
        "紧急呼叫训练系统",
        "紧急呼叫训练系统",
        "练习在紧急情况下冷静求助。",
        "语言选择",
        "通话方式",
        "自动通话",
        "自动进行语音对话。",
        "手动通话",
        "手动操作麦克风和发送按钮。",
        "下一步",
        "返回设置",
        "训练模式",
        "普通模式",
        "儿童模式",
        "老年人模式",
        "开始训练",
        "选择场景",
        "火灾",
        "医疗急救",
        "地震灾害",
        "返回",
        "紧急呼叫训练",
        "模拟通话中",
        "当前情况",
        "发送",
        "结束训练",
        "仅供训练使用，不会连接真实的119服务。"
    ],

    yue: [
        "緊急求助電話訓練系統",
        "緊急求助電話訓練系統",
        "練習喺緊急情況下冷靜求助。",
        "語言選擇",
        "通話模式",
        "自動通話",
        "自動進行語音對話。",
        "手動通話",
        "自己操作咪高峰同發送掣。",
        "下一步",
        "返回設定",
        "訓練模式",
        "一般模式",
        "兒童模式",
        "長者模式",
        "開始訓練",
        "選擇情境",
        "火警",
        "緊急救護",
        "地震災害",
        "返回",
        "緊急求助電話訓練",
        "模擬通話中",
        "目前情況",
        "發送",
        "結束訓練",
        "只供訓練用途，唔會接駁真正嘅119服務。"
    ],

    ko: [
        "긴급 신고 연습 시스템",
        "긴급 신고 연습 시스템",
        "긴급 상황에서 침착하게 신고하는 연습을 합니다.",
        "언어 선택",
        "통화 방식",
        "자동 통화",
        "자동으로 음성 대화를 합니다.",
        "수동 통화",
        "마이크와 전송 버튼을 직접 조작합니다.",
        "다음",
        "설정으로 돌아가기",
        "연습 모드",
        "일반 모드",
        "어린이 모드",
        "고령자 모드",
        "연습 시작",
        "상황 선택",
        "화재",
        "응급 상황",
        "지진 피해",
        "돌아가기",
        "긴급 신고 연습",
        "모의 통화 중",
        "현재 상황",
        "전송",
        "연습 종료",
        "연습용 사이트이며 실제 119에 연결되지 않습니다."
    ],

    hi: [
        "आपातकालीन कॉल अभ्यास",
        "आपातकालीन कॉल अभ्यास",
        "आपातकालीन स्थिति में शांत रहकर कॉल करने का अभ्यास करें।",
        "भाषा चुनें",
        "कॉल का तरीका",
        "स्वचालित कॉल",
        "स्वचालित रूप से बातचीत करें।",
        "मैनुअल कॉल",
        "माइक्रोफ़ोन और भेजने वाले बटन का उपयोग करें।",
        "आगे",
        "सेटिंग्स पर वापस जाएँ",
        "अभ्यास का प्रकार",
        "सामान्य",
        "बच्चों के लिए",
        "वरिष्ठ नागरिकों के लिए",
        "अभ्यास शुरू करें",
        "स्थिति चुनें",
        "आग",
        "चिकित्सा आपातकाल",
        "भूकंप",
        "वापस",
        "आपातकालीन कॉल अभ्यास",
        "अभ्यास कॉल जारी है",
        "वर्तमान स्थिति",
        "भेजें",
        "अभ्यास समाप्त करें",
        "यह केवल अभ्यास के लिए है। यह वास्तविक 119 सेवा से नहीं जुड़ता है।"
    ]
};

for (const lang in languageTexts) {

    translations[lang] = {};

    translationKeys.forEach((key, index) => {

        translations[lang][key] =
            languageTexts[lang][index];

    });
}

function selectCallMode(mode) {

    currentCallMode = mode;

    document.getElementById("auto-button")
        ?.classList.toggle("selected", mode === "auto");

    document.getElementById("manual-button")
        ?.classList.toggle("selected", mode === "manual");
}

function openHome() {

    document.getElementById("settings-screen")
        .hidden = true;

    document.getElementById("home-screen")
        .hidden = false;
}

function backToSettings() {

    document.getElementById("home-screen")
        .hidden = true;

    document.getElementById("settings-screen")
        .hidden = false;
}