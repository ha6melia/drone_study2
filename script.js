// ページ切り替え
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });
  document.getElementById(pageId).classList.add('active');
}

// クイズ問題（例：二等試験向け、三択形式）
const quizData = [
  {
    question: "ドローンの飛行に必要な「航空法」の目的は？",
    options: ["航空機の安全と秩序を守るため", "ドローンの販売を促進するため", "気象観測のため"],
    answer: 0
  },
  {
    question: "飛行禁止空域に含まれるものはどれ？",
    options: ["空港周辺", "農地の上空", "海上"],
    answer: 0
  },
  {
    question: "日没後に飛行させる場合に必要な許可は？",
    options: ["夜間飛行の承認", "重量制限の免除", "気象庁の許可"],
    answer: 0
  },
  {
    question: "無人航空機（二等資格）の最大飛行高度は？",
    options: ["150m", "300m", "500m"],
    answer: 0
  },
  {
    question: "目視外飛行を行う場合に必要なことは？",
    options: ["国土交通大臣の承認", "天気予報の提出", "操縦者の登録抹消"],
    answer: 0
  }
];

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  document.getElementById("result").innerText = "";
  document.getElementById("next-btn").style.display = "none";
  showQuestion();
}

function showQuestion() {
  const questionData = quizData[currentQuestionIndex];
  const quizContainer = document.getElementById("quiz-container");
  
  quizContainer.innerHTML = `
    <div class="question">${questionData.question}</div>
    <div class="options">
      ${questionData.options.map((opt, i) => `
        <button onclick="selectAnswer(${i})">${opt}</button>
      `).join("")}
    </div>
  `;
}

function selectAnswer(selected) {
  const questionData = quizData[currentQuestionIndex];
  const options = document.querySelectorAll(".options button");
  
  options.forEach((btn, i) => {
    if (i === questionData.answer) {
      btn.style.backgroundColor = "#a5d6a7"; // 正解: 緑
    } else if (i === selected) {
      btn.style.backgroundColor = "#ef9a9a"; // 不正解: 赤
    }
    btn.disabled = true;
  });
  
  if (selected === questionData.answer) {
    score++;
  }
  
  document.getElementById("next-btn").style.display = "inline-block";
}

function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < quizData.length) {
    showQuestion();
    document.getElementById("next-btn").style.display = "none";
  } else {
    showResult();
  }
}

function showResult() {
  const result = document.getElementById("result");
  result.innerText = `終了！ 正解数: ${score} / ${quizData.length}`;
}
