import React, { useState, useMemo } from 'react';
import { 
  HelpCircle, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  RotateCcw, 
  Trophy, 
  BookOpen, 
  Sparkles,
  BarChart2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { db } from '../services/db';
import { QuizQuestion } from '../types';

interface QuizPageProps {
  onNavigate: (tab: string, entryId?: string) => void;
}

export const QuizPage: React.FC<QuizPageProps> = ({ onNavigate }) => {
  const [selectedTopic, setSelectedTopic] = useState<string>('All Topics');
  const [isQuizActive, setIsQuizActive] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);
  const [userAnswers, setUserAnswers] = useState<{
    questionId: string;
    questionText: string;
    selectedOption: number;
    correctOption: number;
    isCorrect: boolean;
  }[]>([]);
  const [isFinished, setIsFinished] = useState(false);

  const availableQuestions = useMemo(() => {
    return db.getQuizQuestions(selectedTopic);
  }, [selectedTopic]);

  const currentQ = availableQuestions[currentQuestionIndex];

  const handleStartQuiz = (topic: string) => {
    setSelectedTopic(topic);
    setIsQuizActive(true);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswerChecked(false);
    setUserAnswers([]);
    setIsFinished(false);
  };

  const handleOptionSelect = (index: number) => {
    if (!isAnswerChecked) {
      setSelectedOption(index);
    }
  };

  const handleCheckAnswer = () => {
    if (selectedOption === null || !currentQ) return;
    setIsAnswerChecked(true);

    const isCorrect = selectedOption === currentQ.correctOptionIndex;
    setUserAnswers(prev => [
      ...prev,
      {
        questionId: currentQ.id,
        questionText: currentQ.question,
        selectedOption,
        correctOption: currentQ.correctOptionIndex,
        isCorrect
      }
    ]);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < availableQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswerChecked(false);
    } else {
      // Finish quiz
      const correctCount = userAnswers.filter(a => a.isCorrect).length;
      const total = availableQuestions.length;
      const percentage = Math.round((correctCount / total) * 100);

      db.recordQuizAttempt({
        topic: selectedTopic,
        score: correctCount,
        totalQuestions: total,
        percentage,
        answers: userAnswers
      });

      setIsFinished(true);

      if (percentage >= 70) {
        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 }
          });
        } catch {}
      }
    }
  };

  const handleRestart = () => {
    setIsQuizActive(false);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswerChecked(false);
    setUserAnswers([]);
    setIsFinished(false);
  };

  // 1. Topic Selection Screen
  if (!isQuizActive) {
    const allQ = db.getQuizQuestions();
    const topics = [
      'All Topics',
      'Fundamental Concepts',
      'Daily Lifestyle & Dinacharya',
      'Dravyaguna & Medicinal Plants',
      'Classical Texts & IKS History'
    ];

    return (
      <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-150">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#996515]">
            Formative Assessment · Self-Evaluation
          </span>
          <h1 className="font-serif text-3xl font-bold text-[#163826] mt-1">
            Interactive IKS Quiz System
          </h1>
          <p className="text-xs sm:text-sm text-[#6B5F4A] mt-1">
            Test your comprehension of classical principles, Dravyaguna pharmacology, and historical treatises with instant source-cited feedback.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {topics.map(topic => {
            const count = topic === 'All Topics' 
              ? allQ.length 
              : allQ.filter(q => q.topic.toLowerCase() === topic.toLowerCase()).length;

            return (
              <div
                key={topic}
                onClick={() => handleStartQuiz(topic)}
                className="group bg-white p-6 rounded-2xl border border-[#E6DCBA] hover:border-[#163826] hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF4E6] text-[#8C6D1F] flex items-center justify-center group-hover:bg-[#163826] group-hover:text-[#D4AF37] transition-colors">
                    <HelpCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-base font-bold text-[#163826] group-hover:text-[#255E3D]">
                      {topic}
                    </h3>
                    <p className="text-xs text-[#70644E] mt-1">
                      {count} questions verified from classical Shastras & official pharmacopoeias.
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-[#F2EADB] flex items-center justify-between text-xs font-semibold text-[#163826]">
                  <span>Start Module</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-[#FAF4E6] p-4 rounded-xl border border-[#DECFA7] text-xs text-[#52452F]">
          <strong>Academic Grading Note:</strong> Each question is formulated directly from primary text references (such as Charaka Samhita Sutrasthana and the Ayurvedic Pharmacopoeia of India). Correct answers reveal the chapter and verse citation.
        </div>
      </div>
    );
  }

  // 2. Results Screen
  if (isFinished) {
    const score = userAnswers.filter(a => a.isCorrect).length;
    const total = availableQuestions.length;
    const percentage = Math.round((score / total) * 100);

    return (
      <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in duration-200">
        
        {/* Scorecard Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E6DCBA] text-center space-y-4 shadow-sm">
          <div className="w-16 h-16 rounded-full bg-[#FAF4E6] text-[#B8860B] flex items-center justify-center mx-auto border border-[#E0D2A7]">
            <Trophy className="w-8 h-8" />
          </div>

          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#8C6D1F]">
              Assessment Completed: {selectedTopic}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#163826] mt-1">
              {percentage >= 80 ? 'Outstanding Scholarly Mastery!' : percentage >= 50 ? 'Commendable Academic Understanding' : 'Revise Classical Records'}
            </h2>
          </div>

          <div className="py-4">
            <div className="text-5xl font-bold text-[#163826] font-serif">
              {score} <span className="text-2xl text-[#8C7A5F]">/ {total}</span>
            </div>
            <div className="text-sm font-semibold text-[#8C6D1F] mt-1">
              Score: {percentage}%
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              onClick={() => handleStartQuiz(selectedTopic)}
              className="px-5 py-2.5 rounded-xl bg-[#163826] text-[#FAF7F0] text-xs font-semibold hover:bg-[#204F36] transition-colors flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retry Quiz</span>
            </button>
            <button
              onClick={handleRestart}
              className="px-5 py-2.5 rounded-xl border border-[#D9CDAE] text-[#4F4432] text-xs font-semibold hover:bg-[#FAF4E6] transition-colors"
            >
              Select Another Topic
            </button>
            <button
              onClick={() => onNavigate('analytics')}
              className="px-5 py-2.5 rounded-xl border border-[#D9CDAE] text-[#163826] text-xs font-semibold hover:bg-[#FAF4E6] transition-colors flex items-center gap-1.5"
            >
              <BarChart2 className="w-4 h-4" />
              <span>View Analytics</span>
            </button>
          </div>
        </div>

        {/* Detailed Question Review */}
        <div className="space-y-4">
          <h3 className="font-serif text-lg font-bold text-[#163826]">
            Question Review & Classical Citations
          </h3>

          <div className="space-y-3">
            {userAnswers.map((ans, idx) => {
              const qObj = availableQuestions.find(q => q.id === ans.questionId);
              if (!qObj) return null;

              return (
                <div
                  key={idx}
                  className={`p-4 rounded-xl border bg-white space-y-2 ${
                    ans.isCorrect ? 'border-emerald-200' : 'border-rose-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="font-semibold text-xs text-[#282116] flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#FAF4E6] text-[#705E3D] flex items-center justify-center text-[11px] shrink-0">
                        {idx + 1}
                      </span>
                      <span>{ans.questionText}</span>
                    </div>
                    {ans.isCorrect ? (
                      <span className="text-emerald-700 font-semibold text-xs flex items-center gap-1 shrink-0">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Correct</span>
                      </span>
                    ) : (
                      <span className="text-rose-700 font-semibold text-xs flex items-center gap-1 shrink-0">
                        <XCircle className="w-4 h-4" />
                        <span>Incorrect</span>
                      </span>
                    )}
                  </div>

                  <div className="text-xs text-[#524734] space-y-1 pl-7">
                    <div>
                      <strong>Your Answer:</strong> {qObj.options[ans.selectedOption]}
                    </div>
                    {!ans.isCorrect && (
                      <div className="text-emerald-800">
                        <strong>Correct Answer:</strong> {qObj.options[ans.correctOption]}
                      </div>
                    )}
                    <div className="text-[11px] text-[#695B44] bg-[#FAF7F0] p-2 rounded-lg border border-[#EDE4CD] mt-2">
                      <span className="font-semibold text-[#8C6D1F]">Explanation:</span> {qObj.explanation}
                      <div className="text-[#8C461F] mt-1 font-mono text-[10px]">
                        Ref: {qObj.sourceRef}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    );
  }

  // 3. Active Quiz Question Screen
  const totalQ = availableQuestions.length;
  const progressPercent = Math.round(((currentQuestionIndex + 1) / totalQ) * 100);

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in duration-150">
      
      {/* Header & Progress */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-[#7A6F5B]">
          <span className="font-semibold text-[#8C6D1F]">Topic: {selectedTopic}</span>
          <span className="font-mono">
            Question {currentQuestionIndex + 1} of {totalQ}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 rounded-full bg-[#E8E0CE] overflow-hidden">
          <div 
            className="h-full bg-[#163826] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E6DCBA] space-y-6 shadow-xs">
        
        <h2 className="font-serif text-lg sm:text-xl font-bold text-[#163826] leading-snug">
          {currentQ.question}
        </h2>

        {/* 4 Options */}
        <div className="space-y-3">
          {currentQ.options.map((option, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrect = idx === currentQ.correctOptionIndex;

            let optionStyle = 'border-[#E0D4BA] bg-white text-[#2B2317] hover:border-[#163826] hover:bg-[#FAF7F0]';
            if (isAnswerChecked) {
              if (isCorrect) {
                optionStyle = 'border-emerald-600 bg-emerald-50 text-emerald-900 font-semibold';
              } else if (isSelected && !isCorrect) {
                optionStyle = 'border-rose-500 bg-rose-50 text-rose-900 line-through';
              } else {
                optionStyle = 'border-[#E6DCBA] bg-white text-[#8C7E6A] opacity-60';
              }
            } else if (isSelected) {
              optionStyle = 'border-[#163826] bg-[#F2ECDC] text-[#163826] font-semibold ring-1 ring-[#163826]';
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleOptionSelect(idx)}
                disabled={isAnswerChecked}
                className={`w-full p-4 rounded-xl border text-left text-xs sm:text-sm transition-all flex items-center justify-between cursor-pointer ${optionStyle}`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                    isSelected ? 'bg-[#163826] text-white' : 'bg-[#F2EADB] text-[#615139]'
                  }`}>
                    {['A', 'B', 'C', 'D'][idx]}
                  </span>
                  <span>{option}</span>
                </div>

                {isAnswerChecked && isCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                )}
                {isAnswerChecked && isSelected && !isCorrect && (
                  <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Feedback & Explanation Drawer (after checking) */}
        {isAnswerChecked && (
          <div className="p-4 rounded-2xl bg-[#FAF6EC] border border-[#E8DCBF] space-y-2 animate-in fade-in duration-200">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#8C6D1F] uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Classical Explanation & Bibliographic Reference</span>
            </div>
            <p className="text-xs text-[#4F4433] leading-relaxed">
              {currentQ.explanation}
            </p>
            <div className="text-[11px] font-mono text-[#8C461F] pt-1">
              Source: {currentQ.sourceRef}
            </div>
          </div>
        )}

        {/* Action Controls */}
        <div className="pt-2 flex justify-between items-center border-t border-[#F0E8D7]">
          <button
            onClick={handleRestart}
            className="text-xs font-semibold text-[#7A6F5B] hover:text-[#26221D] transition-colors"
          >
            Exit Quiz
          </button>

          {!isAnswerChecked ? (
            <button
              onClick={handleCheckAnswer}
              disabled={selectedOption === null}
              className="px-6 py-2.5 rounded-xl bg-[#163826] text-[#FAF7F0] text-xs font-semibold hover:bg-[#204F36] transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-2xs"
            >
              Check Answer
            </button>
          ) : (
            <button
              onClick={handleNextQuestion}
              className="px-6 py-2.5 rounded-xl bg-[#163826] text-[#FAF7F0] text-xs font-semibold hover:bg-[#204F36] transition-colors flex items-center gap-1.5 shadow-2xs"
            >
              <span>{currentQuestionIndex < totalQ - 1 ? 'Next Question' : 'View Results'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

      </div>

    </div>
  );
};
