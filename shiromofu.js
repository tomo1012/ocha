
// ========================================
// 白モフの表情切り替え機能
// ========================================

// 表情とセリフのデータ
const expressions = {

    normal: {
        face: "(ᐡ - ﻌ - ᐡ)",
        message: "お茶はいかがですかぁ？♡"
    },

    sunflower: {
        face: "(ᐡ ✧ ﻌ ✧ ᐡ)",
        message: "ひまわりの種ですぅ！！"
    },

    sad: {
        face: "(ᐡ ; ﻌ ; ᐡ)",
        message: "お財布さぁん……。"
    },

    sleep: {
        face: "(ᐡ ˘ ﻌ ˘ ᐡ)",
        message: "すやぁ……Zzz"
    },
    
    angry: {
        face: "(ᐡ •̀ ﻌ •́ ᐡ)",
        message: "おやつの時間はまだですかぁ！"
    }

};


// HTMLから表示先を取得
const faceElement = document.getElementById("mofu-face");
const messageElement = document.getElementById("mofu-message");


// 表情を変更する関数
function changeFace(expressionName) {

    const expression = expressions[expressionName];

    faceElement.textContent = expression.face;
    messageElement.textContent = expression.message;

}


// 表情切り替えボタンをすべて取得
const buttons = document.querySelectorAll(".face-buttons button");


// 各ボタンにクリック時の処理を設定
buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        const expressionName = button.dataset.face;

        changeFace(expressionName);

    });

});
