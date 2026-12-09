// 音声読み上げ機能

const speechLocales = {
    ja: "ja-JP",
    en: "en-US",
    zh: "zh-CN",
    yue: "zh-HK",
    ko: "ko-KR",
    hi: "hi-IN"
};

// 音声読み上げ機能

let speechEnabled = true;

function speakText(text) {

    if (!speechEnabled) {
        return;
    }

    // 前の音声を停止
    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    // 言語設定
    speech.lang = speechLocales[currentLanguage] || "ja-JP";
    
    const voice = speechSynthesis.getVoices()
        .find(v => v.lang === speech.lang);

    if (voice) {
        speech.voice = voice;
        console.log("使用音声:", voice.name);
}

    switch (currentMode) {
        case "child":
            speech.rate = 0.8;
            break;

        case "senior":
            speech.rate = 0.75;
            break;

        /*case "foreign":
            speech.rate = 0.8;
            break;*/

        default:
            speech.rate = 1.0;
    }

    speech.pitch = 1.0;
    speech.volume = 1.0;


    speech.onerror = function(event) {
        console.error("読み上げエラー:", event.error);
    };

    speech.onstart = function() {
        console.log("読み上げ開始:", speech.lang);
    };

    speech.onend = function() {
        console.log("読み上げ終了");
    };

    // 音声再生
    window.speechSynthesis.speak(speech);
}

// 音声停止
function stopSpeech() {
    window.speechSynthesis.cancel();
}

// ============================
// 音声認識機能
// ============================

let recognition = null;
let isListening = false;

function startRecognition() {

    if (!isTraining || isListening) {
        return;
    }

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    // ブラウザの対応確認
    if (!SpeechRecognition) {
        alert("音声認識に対応していません。");
        return;
    }

    // 指令員の音声を停止
    stopSpeech();

    recognition = new SpeechRecognition();

    // 言語設定
    recognition.lang = speechLocales[currentLanguage] || "ja-JP";
    // 音声認識の設定
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    // 音声認識開始
    recognition.onstart = function() {

        isListening = true;

        document.getElementById("mic-button")
            .classList.add("recording");

        console.log("音声認識開始");
    };

    recognition.onsoundstart = function() {
        console.log("音を検出");
    };

    recognition.onspeechstart = function() {
        console.log("人間の発話を検出");
    };

    recognition.onspeechend = function() {
        console.log("発話終了");
    };

recognition.onaudioend = function() {
    console.log("マイク入力終了");
};

    // 音声認識結果
    recognition.onresult = function(event) {

        if (!isTraining) {
            return;
        }

        let text = "";

        for (let i = 0; i < event.results.length; i++) {
        text += event.results[i][0].transcript;
        }


        document.getElementById("user-input").value = text;

        console.log("認識結果:", text);
    };

    // エラー処理
    recognition.onerror = function(event) {
        console.error("音声認識エラー:", event.error);
    };

    // 音声認識終了
    recognition.onend = function() {

        isListening = false;
        recognition = null;

        document.getElementById("mic-button")
            .classList.remove("recording");

        console.log("音声認識終了");
    };

    try {
        isListening = true;
        recognition.start();
    } catch (error) {
        isListening = false;
        recognition = null;
        console.error(error);
    }
}

// マイクの停止
function stopRecognition() {

    if (recognition !== null) {
        recognition.abort();
    }
}

// マイクの切り替え
function toggleMicrophone() {

    if (isListening && recognition) {
        recognition.stop();
    } else {
        startRecognition();
    }
}