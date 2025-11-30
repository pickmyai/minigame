const correctOptionsPool = [
    {
        text: "小灰，你的尾巴很特別！",
        feedback: "真的嗎？謝謝你！"
    },
    {
        text: "你的尾巴功能真多，真厲害！",
        feedback: "嘿嘿，我也覺得很厲害！"
    },
    {
        text: "不要灰心，你是獨一無二的！",
        feedback: "謝謝你的鼓勵，我好多了！"
    },
    {
        text: "我們都喜歡你的大尾巴！",
        feedback: "太好了，我也喜歡我的尾巴！"
    }
];

const wrongOptionsPool = [
    {
        text: "你的尾巴長得真奇怪，好醜喔！",
        feedback: "你怎麼可以這樣說..."
    },
    {
        text: "把尾巴剪掉，大家才會喜歡你。",
        feedback: "我才不要剪掉我的尾巴！"
    },
    {
        text: "你的尾巴像掃把一樣，髒兮兮的。",
        feedback: "我每天都有梳理它的！"
    },
    {
        text: "沒有人會喜歡你的大尾巴。",
        feedback: "嗚嗚...真的嗎？"
    },
    {
        text: "你應該躲起來，別讓人看到你的尾巴。",
        feedback: "為什麼我要躲起來..."
    },
    {
        text: "你的尾巴太大了，真礙事。",
        feedback: "可是它很有用啊！"
    },
    {
        text: "笨松鼠，你的尾巴真好笑。",
        feedback: "我不笨，也不好笑！"
    },
    {
        text: "你的尾巴一點用都沒有。",
        feedback: "亂說！它可以當被子也可以當枕頭！"
    },
    {
        text: "快點把尾巴藏在背後吧。",
        feedback: "我不想藏起來..."
    }
];

let score = 0;
const maxScore = 3;
let availableCorrect = [];
let availableWrong = [];

const squirrelImg = document.getElementById('squirrel-img');
const speechBubble = document.getElementById('speech-bubble');
const speechText = document.getElementById('speech-text');
const optionsContainer = document.getElementById('options-container');
const winOverlay = document.getElementById('win-overlay');

function initGame() {
    score = 0;
    // Clone pools
    availableCorrect = [...correctOptionsPool];
    availableWrong = [...wrongOptionsPool];

    // Shuffle pools initially
    availableCorrect.sort(() => 0.5 - Math.random());
    availableWrong.sort(() => 0.5 - Math.random());

    setSquirrelState('sad');
    nextRound();
}

function setSquirrelState(state) {
    switch (state) {
        case 'sad':
            squirrelImg.src = 'squirrel_sad.png';
            break;
        case 'happy':
            squirrelImg.src = 'squirrel_happy.png';
            break;
        case 'win':
            squirrelImg.src = 'squirrel_win.png';
            break;
    }
}

function showSpeech(text) {
    speechText.textContent = text;
    speechBubble.classList.remove('hidden');
    setTimeout(() => {
        speechBubble.classList.add('hidden');
    }, 3000);
}

function nextRound() {
    if (score >= maxScore) {
        handleWin();
        return;
    }

    optionsContainer.innerHTML = '';

    // Pick 1 correct option
    if (availableCorrect.length === 0) {
        // Should not happen if maxScore <= correctOptionsPool.length
        console.error("Ran out of correct options!");
        return;
    }
    const correctOpt = availableCorrect.pop();
    correctOpt.isCorrect = true;

    // Pick 3 wrong options
    const wrongOpts = [];
    for (let i = 0; i < 3; i++) {
        if (availableWrong.length > 0) {
            const opt = availableWrong.pop();
            opt.isCorrect = false;
            wrongOpts.push(opt);
        }
    }

    // Combine and shuffle
    const roundOptions = [correctOpt, ...wrongOpts];
    roundOptions.sort(() => 0.5 - Math.random());

    roundOptions.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = opt.text;
        btn.onclick = () => handleOptionClick(opt, btn);
        optionsContainer.appendChild(btn);
    });
}

function handleOptionClick(option, btn) {
    // Disable all buttons to prevent double clicks
    const allBtns = optionsContainer.querySelectorAll('.option-btn');
    allBtns.forEach(b => b.disabled = true);

    if (option.isCorrect) {
        btn.classList.add('correct');
        score++;
        setSquirrelState('happy');
        showSpeech(option.feedback);
        squirrelImg.classList.add('jump');
        setTimeout(() => squirrelImg.classList.remove('jump'), 500);

        // Wait a bit then next round
        setTimeout(() => {
            setSquirrelState('sad'); // Reset to sad/neutral for next question? Or keep happy?
            // Prompt says "squirrel gives happy reaction". 
            // If we go to next round, maybe back to neutral/waiting?
            // Let's keep it 'happy' for a moment, then maybe 'sad' implies "I still have more worries"?
            // Or just 'sad' as default state waiting for praise.
            setSquirrelState('sad');
            nextRound();
        }, 2000);

    } else {
        btn.classList.add('wrong');
        setSquirrelState('sad');
        showSpeech(option.feedback);
        squirrelImg.classList.add('shake');
        setTimeout(() => squirrelImg.classList.remove('shake'), 500);

        // If wrong, give a chance to try again? Or move to next round?
        // Usually in these games, you must pick the right one.
        // Let's re-enable buttons (except the wrong one)
        setTimeout(() => {
            allBtns.forEach(b => {
                if (!b.classList.contains('wrong')) {
                    b.disabled = false;
                }
            });
        }, 1000);
    }
}

function handleWin() {
    setSquirrelState('win');
    winOverlay.classList.remove('hidden');
}

// Start
initGame();
