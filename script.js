// All Easy Quiz Questions Pool
const allEasyQuestions = [
    {
        question: "What color do you get when you mix red and yellow?",
        options: ["Purple", "Orange", "Green", "Blue"],
        correct: 1,
        explanation: "Red and yellow combine to make orange."
    },
    {
        question: "How many days are there in a week?",
        options: ["5", "6", "7", "8"],
        correct: 2,
        explanation: "There are 7 days in a week: Monday through Sunday."
    },
    {
        question: "What is 2 + 2?",
        options: ["3", "4", "5", "6"],
        correct: 1,
        explanation: "2 plus 2 equals 4."
    },
    {
        question: "Which animal says 'meow'?",
        options: ["Dog", "Cat", "Cow", "Bird"],
        correct: 1,
        explanation: "Cats make the 'meow' sound."
    },
    {
        question: "What is the opposite of hot?",
        options: ["Warm", "Cool", "Cold", "Freezing"],
        correct: 2,
        explanation: "Cold is the opposite of hot."
    },
    {
        question: "How many legs does a spider have?",
        options: ["6", "8", "10", "12"],
        correct: 1,
        explanation: "Spiders have 8 legs."
    },
    {
        question: "What do bees make?",
        options: ["Milk", "Honey", "Bread", "Cheese"],
        correct: 1,
        explanation: "Bees make honey."
    },
    {
        question: "Which season comes after winter?",
        options: ["Summer", "Fall", "Spring", "Autumn"],
        correct: 2,
        explanation: "Spring comes after winter."
    },
    {
        question: "What is the first letter of the alphabet?",
        options: ["B", "A", "C", "D"],
        correct: 1,
        explanation: "A is the first letter of the alphabet."
    },
    {
        question: "How many fingers are on one hand?",
        options: ["4", "5", "6", "3"],
        correct: 1,
        explanation: "There are 5 fingers on one hand."
    },
    {
        question: "What do we use to see?",
        options: ["Ears", "Nose", "Eyes", "Mouth"],
        correct: 2,
        explanation: "We use our eyes to see."
    },
    {
        question: "Which fruit is yellow and curved?",
        options: ["Apple", "Banana", "Orange", "Grape"],
        correct: 1,
        explanation: "A banana is yellow and curved."
    },
    {
        question: "What sound does a dog make?",
        options: ["Meow", "Moo", "Bark", "Chirp"],
        correct: 2,
        explanation: "Dogs bark."
    },
    {
        question: "How many wheels does a bicycle have?",
        options: ["1", "2", "3", "4"],
        correct: 1,
        explanation: "A bicycle has 2 wheels."
    },
    {
        question: "What is the color of grass?",
        options: ["Blue", "Red", "Green", "Yellow"],
        correct: 2,
        explanation: "Grass is green."
    },
    {
        question: "Which meal do we eat in the morning?",
        options: ["Dinner", "Lunch", "Breakfast", "Snack"],
        correct: 2,
        explanation: "Breakfast is the morning meal."
    },
    {
        question: "What do fish live in?",
        options: ["Trees", "Water", "Air", "Sand"],
        correct: 1,
        explanation: "Fish live in water."
    },
    {
        question: "How many months are in a year?",
        options: ["10", "11", "12", "13"],
        correct: 2,
        explanation: "There are 12 months in a year."
    },
    {
        question: "What is 5 - 3?",
        options: ["1", "2", "3", "4"],
        correct: 1,
        explanation: "5 minus 3 equals 2."
    },
    {
        question: "Which animal is known as man's best friend?",
        options: ["Cat", "Dog", "Bird", "Fish"],
        correct: 1,
        explanation: "Dogs are known as man's best friend."
    },
    {
        question: "What do we wear on our feet?",
        options: ["Hat", "Gloves", "Shoes", "Shirt"],
        correct: 2,
        explanation: "We wear shoes on our feet."
    },
    {
        question: "Which is bigger: an elephant or a mouse?",
        options: ["Mouse", "Elephant", "Same size", "Can't tell"],
        correct: 1,
        explanation: "An elephant is much bigger than a mouse."
    },
    {
        question: "What comes after the number 9?",
        options: ["8", "10", "11", "7"],
        correct: 1,
        explanation: "10 comes after 9."
    },
    {
        question: "Which bird can't fly?",
        options: ["Eagle", "Penguin", "Robin", "Hawk"],
        correct: 1,
        explanation: "Penguins cannot fly, but they are excellent swimmers."
    },
    {
        question: "What is the color of the sun?",
        options: ["Blue", "Green", "Yellow", "Purple"],
        correct: 2,
        explanation: "The sun appears yellow to us."
    },
    {
        question: "How many sides does a triangle have?",
        options: ["2", "3", "4", "5"],
        correct: 1,
        explanation: "A triangle has 3 sides."
    },
    {
        question: "What do we use to write?",
        options: ["Spoon", "Pen", "Cup", "Plate"],
        correct: 1,
        explanation: "We use a pen (or pencil) to write."
    },
    {
        question: "Which is faster: a car or a bicycle?",
        options: ["Bicycle", "Car", "Same speed", "Depends"],
        correct: 1,
        explanation: "A car is faster than a bicycle."
    },
    {
        question: "What do cows give us?",
        options: ["Eggs", "Milk", "Honey", "Wool"],
        correct: 1,
        explanation: "Cows give us milk."
    },
    {
        question: "How many eyes do people have?",
        options: ["1", "2", "3", "4"],
        correct: 1,
        explanation: "People have 2 eyes."
    }
];

// Currently selected questions for this game session
let quizQuestions = [];

// Game State
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 30;
let timer = null;
let userAnswers = [];
let isAnswered = false;

// DOM Elements
const screens = {
    start: document.getElementById('start-screen'),
    quiz: document.getElementById('quiz-screen'),
    results: document.getElementById('results-screen'),
    review: document.getElementById('review-screen')
};

const elements = {
    startBtn: document.getElementById('start-btn'),
    restartBtn: document.getElementById('restart-btn'),
    reviewBtn: document.getElementById('review-btn'),
    backToResults: document.getElementById('back-to-results'),
    nextBtn: document.getElementById('next-btn'),
    scoreDisplay: document.getElementById('score'),
    currentQuestionNum: document.getElementById('current-question'),
    totalQuestions: document.getElementById('total-questions'),
    progressFill: document.getElementById('progress-fill'),
    timerDisplay: document.getElementById('timer-display'),
    timerBar: document.getElementById('timer-bar'),
    questionText: document.getElementById('question-text'),
    answersContainer: document.getElementById('answers-container'),
    feedback: document.getElementById('feedback'),
    finalScore: document.getElementById('final-score'),
    correctCount: document.getElementById('correct-count'),
    wrongCount: document.getElementById('wrong-count'),
    accuracy: document.getElementById('accuracy'),
    performanceMessage: document.getElementById('performance-message'),
    reviewContainer: document.getElementById('review-container')
};

// Event Listeners
elements.startBtn.addEventListener('click', startQuiz);
elements.restartBtn.addEventListener('click', restartQuiz);
elements.reviewBtn.addEventListener('click', showReview);
elements.backToResults.addEventListener('click', showResults);
elements.nextBtn.addEventListener('click', nextQuestion);

// Randomize questions for each game
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Select random questions for this game session
function selectRandomQuestions(count = 10) {
    const shuffledQuestions = shuffleArray(allEasyQuestions);
    return shuffledQuestions.slice(0, count);
}

// Initialize the game
function init() {
    // Select 10 random questions for this session
    quizQuestions = selectRandomQuestions(10);
    elements.totalQuestions.textContent = quizQuestions.length;
    showScreen('start');
}

// Show specific screen
function showScreen(screenName) {
    Object.values(screens).forEach(screen => {
        screen.classList.remove('active');
    });
    screens[screenName].classList.add('active');
}

// Start Quiz
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    updateScore();
    showScreen('quiz');
    loadQuestion();
}

// Load current question
function loadQuestion() {
    if (currentQuestionIndex >= quizQuestions.length) {
        endQuiz();
        return;
    }

    const question = quizQuestions[currentQuestionIndex];
    isAnswered = false;
    
    // Update question counter and progress
    elements.currentQuestionNum.textContent = currentQuestionIndex + 1;
    const progress = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
    elements.progressFill.style.width = `${progress}%`;
    
    // Display question
    elements.questionText.textContent = question.question;
    
    // Clear previous answers and feedback
    elements.answersContainer.innerHTML = '';
    elements.feedback.innerHTML = '';
    elements.feedback.className = 'feedback';
    elements.nextBtn.style.display = 'none';
    
    // Create answer buttons
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'answer-btn';
        button.textContent = option;
        button.addEventListener('click', () => selectAnswer(index));
        elements.answersContainer.appendChild(button);
    });
    
    // Start timer
    startTimer();
}

// Start Timer
function startTimer() {
    timeLeft = 30;
    elements.timerDisplay.textContent = timeLeft;
    elements.timerBar.style.setProperty('--timer-width', '100%');
    
    // Reset timer bar animation
    elements.timerBar.style.animation = 'none';
    elements.timerBar.offsetHeight; // Trigger reflow
    elements.timerBar.style.animation = 'timerCountdown 30s linear forwards';
    
    timer = setInterval(() => {
        timeLeft--;
        elements.timerDisplay.textContent = timeLeft;
        
        // Change timer color when time is running low
        if (timeLeft <= 10) {
            elements.timerDisplay.style.color = '#FF6B6B';
            elements.timerBar.querySelector('::after').style.background = '#FF6B6B';
        }
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            if (!isAnswered) {
                selectAnswer(-1); // Auto-select wrong answer when time runs out
            }
        }
    }, 1000);
}

// Add timer animation CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes timerCountdown {
        from { 
            --timer-width: 100%; 
        }
        to { 
            --timer-width: 0%; 
        }
    }
    .timer-bar::after {
        width: var(--timer-width, 100%);
    }
`;
document.head.appendChild(style);

// Select Answer
function selectAnswer(selectedIndex) {
    if (isAnswered) return;
    
    isAnswered = true;
    clearInterval(timer);
    
    const question = quizQuestions[currentQuestionIndex];
    const answerButtons = document.querySelectorAll('.answer-btn');
    
    // Store user answer
    userAnswers.push({
        questionIndex: currentQuestionIndex,
        selectedAnswer: selectedIndex,
        correctAnswer: question.correct,
        isCorrect: selectedIndex === question.correct
    });
    
    // Disable all buttons
    answerButtons.forEach(btn => btn.classList.add('disabled'));
    
    if (selectedIndex === question.correct) {
        // Correct answer
        score++;
        updateScore();
        answerButtons[selectedIndex].classList.add('correct');
        showFeedback(true, question.explanation);
    } else {
        // Wrong answer
        if (selectedIndex >= 0) {
            answerButtons[selectedIndex].classList.add('wrong');
        }
        answerButtons[question.correct].classList.add('correct');
        showFeedback(false, question.explanation);
    }
    
    // Show next button after a delay
    setTimeout(() => {
        elements.nextBtn.style.display = 'block';
    }, 1500);
}

// Show Feedback
function showFeedback(isCorrect, explanation) {
    const feedbackEl = elements.feedback;
    
    if (isCorrect) {
        feedbackEl.className = 'feedback correct';
        feedbackEl.innerHTML = `
            <div>🎉 Correct!</div>
            <div style="font-size: 0.9rem; margin-top: 10px; opacity: 0.9;">${explanation}</div>
        `;
    } else {
        feedbackEl.className = 'feedback wrong';
        feedbackEl.innerHTML = `
            <div>❌ Wrong!</div>
            <div style="font-size: 0.9rem; margin-top: 10px; opacity: 0.9;">${explanation}</div>
        `;
    }
}

// Update Score
function updateScore() {
    elements.scoreDisplay.textContent = score;
}

// Next Question
function nextQuestion() {
    currentQuestionIndex++;
    loadQuestion();
}

// End Quiz
function endQuiz() {
    const correctAnswers = score;
    const wrongAnswers = quizQuestions.length - score;
    const accuracy = Math.round((score / quizQuestions.length) * 100);
    
    // Update results display
    elements.finalScore.textContent = score;
    elements.correctCount.textContent = correctAnswers;
    elements.wrongCount.textContent = wrongAnswers;
    elements.accuracy.textContent = `${accuracy}%`;
    
    // Performance message
    let message = '';
    if (accuracy >= 90) {
        message = '🏆 Outstanding! You\'re a quiz master!';
    } else if (accuracy >= 70) {
        message = '🎉 Great job! Well done!';
    } else if (accuracy >= 50) {
        message = '👍 Good effort! Keep learning!';
    } else {
        message = '📚 Keep studying and try again!';
    }
    elements.performanceMessage.textContent = message;
    
    showScreen('results');
}

// Show Results Screen
function showResults() {
    showScreen('results');
}

// Show Review Screen
function showReview() {
    displayReview();
    showScreen('review');
}

// Display Review
function displayReview() {
    const container = elements.reviewContainer;
    container.innerHTML = '';
    
    userAnswers.forEach((userAnswer, index) => {
        const question = quizQuestions[userAnswer.questionIndex];
        const reviewItem = document.createElement('div');
        reviewItem.className = 'review-item';
        
        const answersHtml = question.options.map((option, optionIndex) => {
            let className = 'review-answer';
            let prefix = '';
            
            if (optionIndex === question.correct) {
                className += ' correct-answer';
                prefix = '✓ ';
            }
            
            if (userAnswer.selectedAnswer === optionIndex) {
                if (userAnswer.isCorrect) {
                    className += ' user-correct';
                    prefix = '✓ ';
                } else {
                    className += ' user-wrong';
                    prefix = '✗ ';
                }
            }
            
            return `<div class="${className}">${prefix}${option}</div>`;
        }).join('');
        
        reviewItem.innerHTML = `
            <div class="review-question">Question ${index + 1}: ${question.question}</div>
            <div class="review-answers">${answersHtml}</div>
            <div class="review-result ${userAnswer.isCorrect ? 'correct' : 'wrong'}">
                ${userAnswer.isCorrect ? '✓ Correct' : '✗ Wrong'}
            </div>
            <div style="margin-top: 15px; opacity: 0.8; font-size: 0.9rem;">
                ${question.explanation}
            </div>
        `;
        
        container.appendChild(reviewItem);
    });
}

// Restart Quiz
function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    timeLeft = 30;
    isAnswered = false;
    
    if (timer) {
        clearInterval(timer);
    }
    
    updateScore();
    elements.progressFill.style.width = '0%';
    elements.currentQuestionNum.textContent = '1';
    elements.timerDisplay.style.color = 'white';
    
    showScreen('start');
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (screens.quiz.classList.contains('active') && !isAnswered) {
        const key = e.key;
        if (['1', '2', '3', '4'].includes(key)) {
            const index = parseInt(key) - 1;
            const answerButtons = document.querySelectorAll('.answer-btn');
            if (answerButtons[index]) {
                selectAnswer(index);
            }
        }
    }
    
    if (e.key === 'Enter') {
        if (screens.start.classList.contains('active')) {
            startQuiz();
        } else if (screens.quiz.classList.contains('active') && elements.nextBtn.style.display !== 'none') {
            nextQuestion();
        } else if (screens.results.classList.contains('active')) {
            restartQuiz();
        }
    }
    
    if (e.key === 'Escape') {
        if (screens.review.classList.contains('active')) {
            showResults();
        }
    }
});

// Add visual enhancements for better UX
function addVisualEnhancements() {
    // Add hover sound effect simulation (visual feedback)
    document.querySelectorAll('.btn, .answer-btn').forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.style.transform = 'translateY(-2px) scale(1.02)';
        });
        
        btn.addEventListener('mouseleave', () => {
            if (!btn.classList.contains('correct') && !btn.classList.contains('wrong')) {
                btn.style.transform = '';
            }
        });
    });
    
    // Add particle animation on correct answer
    function createParticles(element) {
        for (let i = 0; i < 10; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 6px;
                height: 6px;
                background: #FFD93D;
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                animation: particle-burst 1s ease-out forwards;
            `;
            
            const rect = element.getBoundingClientRect();
            particle.style.left = (rect.left + rect.width / 2) + 'px';
            particle.style.top = (rect.top + rect.height / 2) + 'px';
            
            document.body.appendChild(particle);
            
            setTimeout(() => {
                if (document.body.contains(particle)) {
                    document.body.removeChild(particle);
                }
            }, 1000);
        }
    }
    
    // Add particle burst animation CSS
    const particleStyle = document.createElement('style');
    particleStyle.textContent = `
        @keyframes particle-burst {
            0% {
                transform: translate(0, 0) scale(1);
                opacity: 1;
            }
            100% {
                transform: translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px) scale(0);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(particleStyle);
    
    // Enhanced feedback for correct answers
    const originalSelectAnswer = selectAnswer;
    selectAnswer = function(selectedIndex) {
        const result = originalSelectAnswer.call(this, selectedIndex);
        
        if (selectedIndex === quizQuestions[currentQuestionIndex].correct) {
            const correctButton = document.querySelectorAll('.answer-btn')[selectedIndex];
            if (correctButton) {
                setTimeout(() => {
                    createParticles(correctButton);
                }, 500);
            }
        }
        
        return result;
    };
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    init();
    addVisualEnhancements();
});

// Service Worker registration for offline capability (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Prevent context menu on mobile for better UX
document.addEventListener('contextmenu', (e) => {
    if (window.innerWidth <= 768) {
        e.preventDefault();
    }
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.hidden && timer) {
        // Pause timer when page is hidden
        clearInterval(timer);
    } else if (!document.hidden && screens.quiz.classList.contains('active') && !isAnswered) {
        // Resume timer when page is visible again
        startTimer();
    }
});

console.log('🎯 Interactive Quiz Game loaded successfully!');
