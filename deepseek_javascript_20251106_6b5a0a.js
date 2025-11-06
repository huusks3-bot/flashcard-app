// FILE: script.js
// Dữ liệu flashcard mẫu
const flashcardData = [
    {
        question: "AI là viết tắt của từ gì?",
        answer: "Artificial Intelligence - Trí tuệ nhân tạo"
    },
    {
        question: "HTML là viết tắt của từ gì?",
        answer: "HyperText Markup Language - Ngôn ngữ đánh dấu siêu văn bản"
    },
    {
        question: "CSS là viết tắt của từ gì?",
        answer: "Cascading Style Sheets - Bảng kiểu xếp chồng"
    },
    {
        question: "JavaScript được tạo ra năm nào?",
        answer: "1995"
    },
    {
        question: "React.js được phát triển bởi công ty nào?",
        answer: "Facebook (Meta)"
    }
];

// Biến toàn cục
let currentCardIndex = 0;
let score = 0;
let learnedCards = 0;
let currentQuiz = null;

// Khởi tạo app
function initializeApp() {
    showCard(currentCardIndex);
    updateProgress();
}

// Hiển thị flashcard
function showCard(index) {
    const card = flashcardData[index];
    document.getElementById('question').textContent = card.question;
    document.getElementById('answer').textContent = card.answer;
    document.getElementById('card-counter').textContent = `Thẻ ${index + 1}/${flashcardData.length}`;
    
    // Reset flashcard về mặt trước
    document.querySelector('.flashcard').classList.remove('flipped');
}

// Lật thẻ
function flipCard() {
    document.querySelector('.flashcard').classList.toggle('flipped');
}

// Chuyển thẻ tiếp theo
function nextCard() {
    if (currentCardIndex < flashcardData.length - 1) {
        currentCardIndex++;
        showCard(currentCardIndex);
    }
}

// Chuyển thẻ trước đó
function prevCard() {
    if (currentCardIndex > 0) {
        currentCardIndex--;
        showCard(currentCardIndex);
    }
}

// Đánh giá độ khó thẻ
function rateCard(difficulty) {
    learnedCards++;
    updateProgress();
    
    // Hiệu ứng feedback
    const buttons = document.querySelectorAll('.difficulty-buttons button');
    buttons.forEach(btn => btn.style.transform = 'scale(1)');
    event.target.style.transform = 'scale(1.1)';
    
    // Tự động chuyển thẻ sau 1 giây
    setTimeout(() => {
        if (currentCardIndex < flashcardData.length - 1) {
            nextCard();
        }
    }, 1000);
}

// Tạo bài kiểm tra
function generateQuiz(type) {
    currentQuiz = type;
    const quizContainer = document.getElementById('quiz-container');
    const resultDiv = document.getElementById('quiz-result');
    resultDiv.innerHTML = '';
    resultDiv.className = 'quiz-result';
    
    if (type === 'multiple-choice') {
        generateMultipleChoiceQuiz();
    } else if (type === 'true-false') {
        generateTrueFalseQuiz();
    }
}

// Tạo quiz trắc nghiệm
function generateMultipleChoiceQuiz() {
    const quizContainer = document.getElementById('quiz-container');
    const randomCard = flashcardData[Math.floor(Math.random() * flashcardData.length)];
    
    // Tạo các lựa chọn ngẫu nhiên
    const options = [randomCard.answer];
    while (options.length < 4) {
        const randomOption = flashcardData[Math.floor(Math.random() * flashcardData.length)].answer;
        if (!options.includes(randomOption)) {
            options.push(randomOption);
        }
    }
    
    // Xáo trộn các lựa chọn
    options.sort(() => Math.random() - 0.5);
    
    quizContainer.innerHTML = `
        <div class="quiz-question">${randomCard.question}</div>
        <div class="quiz-options">
            ${options.map(option => 
                `<div class="quiz-option" onclick="checkAnswer('${option}', '${randomCard.answer}')">
                    ${option}
                </div>`
            ).join('')}
        </div>
    `;
}

// Tạo quiz đúng/sai
function generateTrueFalseQuiz() {
    const quizContainer = document.getElementById('quiz-container');
    const randomCard = flashcardData[Math.floor(Math.random() * flashcardData.length)];
    
    // Tạo câu hỏi đúng/sai ngẫu nhiên
    const isTrue = Math.random() > 0.5;
    let statement, correctAnswer;
    
    if (isTrue) {
        statement = randomCard.answer;
        correctAnswer = 'true';
    } else {
        // Tạo câu trả lời sai
        const wrongAnswers = flashcardData
            .filter(card => card.answer !== randomCard.answer)
            .map(card => card.answer);
        statement = wrongAnswers[Math.floor(Math.random() * wrongAnswers.length)];
        correctAnswer = 'false';
    }
    
    quizContainer.innerHTML = `
        <div class="quiz-question">"${statement}" có phải là đáp án cho câu hỏi "${randomCard.question}" không?</div>
        <div class="quiz-options">
            <div class="quiz-option" onclick="checkTrueFalse('true', '${correctAnswer}')">✅ Đúng</div>
            <div class="quiz-option" onclick="checkTrueFalse('false', '${correctAnswer}')">❌ Sai</div>
        </div>
    `;
}

// Kiểm tra đáp án trắc nghiệm
function checkAnswer(selected, correct) {
    const options = document.querySelectorAll('.quiz-option');
    options.forEach(option => {
        if (option.textContent === correct) {
            option.classList.add('correct');
        }
        if (option.textContent === selected && selected !== correct) {
            option.classList.add('incorrect');
        }
        option.style.pointerEvents = 'none';
    });
    
    if (selected === correct) {
        score += 10;
        showQuizResult('Chính xác! +10 điểm 🎉', 'good');
    } else {
        showQuizResult('Sai rồi! 😢 Thử lại nhé!', 'poor');
    }
    
    updateProgress();
}

// Kiểm tra đáp án đúng/sai
function checkTrueFalse(selected, correct) {
    const options = document.querySelectorAll('.quiz-option');
    options.forEach(option => {
        if ((option.textContent.includes('Đúng') && correct === 'true') || 
            (option.textContent.includes('Sai') && correct === 'false')) {
            option.classList.add('correct');
        }
        if ((option.textContent.includes('Đúng') && selected === 'true' && correct === 'false') ||
            (option.textContent.includes('Sai') && selected === 'false' && correct === 'true')) {
            option.classList.add('incorrect');
        }
        option.style.pointerEvents = 'none';
    });
    
    if (selected === correct) {
        score += 10;
        showQuizResult('Chính xác! +10 điểm 🎉', 'good');
    } else {
        showQuizResult('Sai rồi! 😢 Thử lại nhé!', 'poor');
    }
    
    updateProgress();
}

// Hiển thị kết quả quiz
function showQuizResult(message, type) {
    const resultDiv = document.getElementById('quiz-result');
    resultDiv.textContent = message;
    resultDiv.className = `quiz-result ${type}`;
}

// Reset quiz
function resetQuiz() {
    document.getElementById('quiz-container').innerHTML = '<p>Chọn loại câu hỏi để bắt đầu!</p>';
    document.getElementById('quiz-result').innerHTML = '';
    document.getElementById('quiz-result').className = 'quiz-result';
}

// Cập nhật tiến độ
function updateProgress() {
    document.getElementById('learned-count').textContent = `${learnedCards} thẻ`;
    document.getElementById('score').textContent = `${score} điểm`;
    
    let achievement = 'Mới bắt đầu';
    if (score >= 50) achievement = 'Học viên xuất sắc 🏆';
    else if (score >= 30) achievement = 'Học viên giỏi ⭐';
    else if (score >= 10) achievement = 'Đang tiến bộ 📈';
    
    document.getElementById('achievement').textContent = achievement;
}

// Khởi chạy app khi trang load
document.addEventListener('DOMContentLoaded', initializeApp);