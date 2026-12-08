/**
 * quiz.js - Interactive IKS Quiz Controller
 * Manages question flow, option selection, server validation, score tallying, and results.
 */

let currentTopic = 'All Topics';
let questionsList = [];
let currentIndex = 0;
let userScore = 0;
let selectedOptionIndex = null;
let isAnswerChecked = false;

async function startQuiz(topic) {
  currentTopic = topic;
  currentIndex = 0;
  userScore = 0;
  selectedOptionIndex = null;
  isAnswerChecked = false;

  try {
    const res = await fetch(`/api/quiz/questions?topic=${encodeURIComponent(topic)}`);
    const data = await res.json();
    questionsList = data.questions || [];

    if (questionsList.length === 0) {
      alert('No questions available for this topic.');
      return;
    }

    document.getElementById('quizTopicSelectScreen').style.display = 'none';
    document.getElementById('quizResultsScreen').style.display = 'none';
    document.getElementById('quizActiveScreen').style.display = 'block';

    document.getElementById('quizTopicLabel').textContent = currentTopic;
    renderCurrentQuestion();
  } catch (err) {
    alert('Failed to load quiz questions. Please check connection.');
  }
}

function renderCurrentQuestion() {
  if (currentIndex >= questionsList.length) {
    finishQuiz();
    return;
  }

  const q = questionsList[currentIndex];
  selectedOptionIndex = null;
  isAnswerChecked = false;

  // Counter & Progress
  document.getElementById('quizCounter').textContent = `Question ${currentIndex + 1} of ${questionsList.length}`;
  const pct = ((currentIndex + 1) / questionsList.length) * 100;
  document.getElementById('quizProgressBar').style.width = `${pct}%`;

  // Question Text
  document.getElementById('questionText').textContent = q.question;

  // Hide feedback & reset buttons
  document.getElementById('feedbackBox').style.display = 'none';
  document.getElementById('checkAnswerBtn').style.display = 'inline-block';
  document.getElementById('checkAnswerBtn').disabled = true;
  document.getElementById('nextQuestionBtn').style.display = 'none';

  // Render 4 Options
  const container = document.getElementById('optionsContainer');
  container.innerHTML = '';

  const labels = ['A', 'B', 'C', 'D'];
  q.options.forEach((optText, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'quiz-option-btn';
    btn.id = `optBtn_${idx}`;
    btn.innerHTML = `
      <span style="width: 24px; height: 24px; border-radius: 4px; background: #F2EADB; display: inline-flex; align-items: center; justify-content: center; font-weight: bold; font-size: 12px;">
        ${labels[idx]}
      </span>
      <span>${optText}</span>
    `;

    btn.addEventListener('click', () => {
      if (!isAnswerChecked) {
        selectOption(idx);
      }
    });

    container.appendChild(btn);
  });
}

function selectOption(index) {
  selectedOptionIndex = index;

  // Highlight selected
  for (let i = 0; i < 4; i++) {
    const b = document.getElementById(`optBtn_${i}`);
    if (b) {
      if (i === index) {
        b.classList.add('selected');
      } else {
        b.classList.remove('selected');
      }
    }
  }

  document.getElementById('checkAnswerBtn').disabled = false;
}

document.addEventListener('DOMContentLoaded', () => {
  const checkBtn = document.getElementById('checkAnswerBtn');
  const nextBtn = document.getElementById('nextQuestionBtn');
  const exitBtn = document.getElementById('exitQuizBtn');
  const retryBtn = document.getElementById('retryBtn');
  const changeTopicBtn = document.getElementById('changeTopicBtn');

  if (checkBtn) {
    checkBtn.addEventListener('click', async () => {
      if (selectedOptionIndex === null || isAnswerChecked) return;

      const q = questionsList[currentIndex];
      try {
        const res = await fetch('/api/quiz/check', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            question_id: q.id,
            selected_option: selectedOptionIndex
          })
        });

        const result = await res.json();
        isAnswerChecked = true;

        if (result.is_correct) {
          userScore++;
        }

        // Style option buttons
        for (let i = 0; i < 4; i++) {
          const b = document.getElementById(`optBtn_${i}`);
          if (!b) continue;

          b.disabled = true;
          if (i === result.correct_option_index) {
            b.className = 'quiz-option-btn correct';
          } else if (i === selectedOptionIndex && !result.is_correct) {
            b.className = 'quiz-option-btn incorrect';
          } else {
            b.style.opacity = '0.5';
          }
        }

        // Display Explanation
        const feedbackBox = document.getElementById('feedbackBox');
        const badge = document.getElementById('feedbackBadge');
        badge.textContent = result.is_correct ? '✓ Correct Answer' : '✗ Incorrect Answer';
        badge.style.color = result.is_correct ? '#1F6B42' : '#B2533E';

        document.getElementById('explanationText').textContent = result.explanation;
        document.getElementById('sourceRefText').textContent = `Classical Reference: ${result.source_ref}`;
        feedbackBox.style.display = 'block';

        // Toggle buttons
        checkBtn.style.display = 'none';
        nextBtn.style.display = 'inline-block';
        nextBtn.textContent = (currentIndex < questionsList.length - 1) ? 'Next Question →' : 'View Results →';
      } catch (err) {
        alert('Error validating answer.');
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentIndex++;
      renderCurrentQuestion();
    });
  }

  if (exitBtn) {
    exitBtn.addEventListener('click', () => {
      document.getElementById('quizActiveScreen').style.display = 'none';
      document.getElementById('quizTopicSelectScreen').style.display = 'block';
    });
  }

  if (retryBtn) {
    retryBtn.addEventListener('click', () => {
      startQuiz(currentTopic);
    });
  }

  if (changeTopicBtn) {
    changeTopicBtn.addEventListener('click', () => {
      document.getElementById('quizResultsScreen').style.display = 'none';
      document.getElementById('quizTopicSelectScreen').style.display = 'block';
    });
  }
});

async function finishQuiz() {
  document.getElementById('quizActiveScreen').style.display = 'none';
  document.getElementById('quizResultsScreen').style.display = 'block';

  const total = questionsList.length;
  const pct = Math.round((userScore / total) * 100);

  document.getElementById('resultsTopic').textContent = `Topic: ${currentTopic}`;
  document.getElementById('finalScoreNum').textContent = userScore;
  document.getElementById('finalTotalNum').textContent = `/ ${total}`;
  document.getElementById('percentageText').textContent = `Performance: ${pct}%`;

  // Log in SQLite backend
  try {
    await fetch('/api/quiz/finish', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        topic: currentTopic,
        score: userScore,
        total_questions: total
      })
    });
  } catch (e) {
    // silently continue
  }
}
