
// ========================================
// 1. おみくじのデータ
// ========================================

const fortunes = [
    {
        name: "大吉",
        message: "妄想がはかどる一日。"
    },
    {
        name: "中吉",
        message: "面白そうなことに寄り道してみよう。"
    },
    {
        name: "小吉",
        message: "今日は小さな幸せを拾う日。"
    },
    {
        name: "茶吉",
        message: "何もしなくても、お茶がおいしければよし。"
    },
    {
        name: "大茶吉",
        message: "ケーキを食べる理由が見つかるでしょう。"
    },
    {
        name: "休吉",
        message: "本日の出走は見送り。ゆっくり休みましょう。"
    },
    {
        name: "凶",
        message: "うまくいかないことは、明日の自分に任せましょう。"
    },
    {
        name: "大凶",
        message: "本日の運勢は大凶ですが、お茶とおやつに罪はありません。"
    }
];

// ラッキーお茶
const teas = [
    "緑茶",
    "玄米茶",
    "ほうじ茶",
    "抹茶",
    "紅茶",
    "ミルクティー",
    "ジャスミン茶",
    "ウーロン茶",
    "麦茶",
    "ルイボスティー",
    "ココア",
    "カルピス",
    "カルピスソーダ"
];

// ラッキーおやつ
const snacks = [
    "ショートケーキ",
    "チョコレートケーキ",
    "シュークリーム",
    "プリン",
    "チョコレート",
    "クッキー",
    "どら焼き",
    "大福",
    "おせんべい",
    "今川焼き",
    "アイスクリーム",
    "ひまわりの種",
    "りんごかりんとう（ツルヤ）"
];

// ========================================
// 2. HTMLの要素を取得
// ========================================

const fortuneElement = document.getElementById("fortune");
const messageElement = document.getElementById("message");
const teaElement = document.getElementById("lucky-tea");
const snackElement = document.getElementById("lucky-snack");
const drawButton = document.getElementById("draw-button");
const statusElement = document.getElementById("status");

const storageKey = "ochaOmikuji";

// ========================================
// 3. 今日の日付を取得
// ========================================

function getToday() {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

// ========================================
// 4. ランダム抽選
// ========================================

function randomPick(array) {
    const index = Math.floor(Math.random() * array.length);
    return array[index];
}

// ========================================
// 5. 結果を画面に表示
// ========================================

function showResult(result) {
    fortuneElement.textContent = result.fortune;
    messageElement.textContent = result.message;
    teaElement.textContent = result.tea;
    snackElement.textContent = result.snack;

    drawButton.disabled = true;
    drawButton.textContent = "本日のおみくじは終了しました";

    statusElement.textContent = "また明日、お待ちしております☆";
}

// ========================================
// 6. 保存済みの結果を取得
// ========================================

function getSavedResult() {
    const saved = localStorage.getItem(storageKey);

    if (saved === null) {
        return null;
    }

    return JSON.parse(saved);
}

// ========================================
// 7. おみくじを引く
// ========================================

function drawOmikuji() {
    const today = getToday();
    const saved = getSavedResult();

    // 今日すでに引いていたら、保存済みの結果を表示
    if (saved && saved.date === today) {
        showResult(saved);
        return;
    }

    // それぞれ独立して抽選
    const selectedFortune = randomPick(fortunes);
    const selectedTea = randomPick(teas);
    const selectedSnack = randomPick(snacks);

    // 抽選結果をまとめる
    const result = {
        date: today,
        fortune: selectedFortune.name,
        message: selectedFortune.message,
        tea: selectedTea,
        snack: selectedSnack
    };

    // ブラウザに保存
    localStorage.setItem(storageKey, JSON.stringify(result));

    // 結果を表示
    showResult(result);
}

// ========================================
// 8. ボタンが押されたとき
// ========================================

drawButton.addEventListener("click", drawOmikuji);

// ========================================
// 9. ページを開いたとき
// ========================================

const savedResult = getSavedResult();

if (savedResult && savedResult.date === getToday()) {
    showResult(savedResult);
}
