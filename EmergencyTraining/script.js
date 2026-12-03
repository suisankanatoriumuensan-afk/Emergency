
// 初期設定
let currentLanguage = "ja";
let currentMode = "normal";

// 日本語・英語の翻訳データ
const translations = {

    ja: {
        "main-title": "緊急通報練習システム",
        "description":
            "緊急時に落ち着いて通報できるように練習しましょう。",
        "language-title": "言語選択 / Language",
        "mode-title": "練習モード",
        "normal": "一般向け",
        "child": "子ども向け",
        "senior": "高齢者向け",
        "foreign": "外国人向け",
        "start-button": "練習を始める",
        "scenario-title": "シナリオ選択",
        "fire-button": "火災",
        "medical-button": "救急",
        "earthquake-button": "地震による被害",
        "back-button": "ホームに戻る",
        "warning-text":
            "※ このサイトは訓練専用です。実際の119番には接続されません。"
    },

    en: {
        "main-title": "Emergency Call Simulator",
        "description":
            "Practice making an emergency call calmly.",
        "language-title": "Language",
        "mode-title": "Training Mode",
        "normal": "Standard",
        "child": "Children",
        "senior": "Seniors",
        "foreign": "Foreign Residents",
        "start-button": "Start Training",
        "scenario-title": "Select a Scenario",
        "fire-button": "Fire",
        "medical-button": "Medical Emergency",
        "earthquake-button": "Earthquake Damage",
        "back-button": "Back to Home",
        "warning-text":
            "Training only. This website does not contact emergency services."
    }
};


// 言語切り替え
function changeLanguage(language) {

    currentLanguage = language;

    const texts = translations[language];

    for (const id in texts) {
        document.getElementById(id).textContent = texts[id];
    }

    document.documentElement.lang = language;
    document.title = texts["main-title"];

    document.getElementById("ja-button")
        .classList.toggle("selected", language === "ja");

    document.getElementById("en-button")
        .classList.toggle("selected", language === "en");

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
        scenarios[type][currentLanguage];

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

    input.placeholder =
        currentLanguage === "ja"
        ? "通報内容を入力してください"
        : "Enter your response";

    input.setAttribute(
        "aria-label",
        currentLanguage === "ja"
        ? "通報内容"
        : "Your response"
    );

    document.getElementById("send-button")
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

    if (!isTraining) {
        return;
    }

    const input =
        document.getElementById("user-input");

    const message = input.value.trim();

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

    const message =
        currentLanguage === "ja"
        ? "以上で模擬通報は終了です。お疲れさまでした。"
        : "The simulated emergency call is complete.";

    addMessage("operator", message);

    document.getElementById("call-status-text")
        .textContent =
            currentLanguage === "ja"
            ? "練習終了"
            : "Training Complete";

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
