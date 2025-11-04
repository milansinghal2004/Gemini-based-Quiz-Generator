import React, { useState, useMemo } from 'react';
import { Question } from '../types';

interface QuizScreenProps {
  questions: Question[];
  onQuizComplete: (score: number) => void;
}

const QuizScreen: React.FC<QuizScreenProps> = ({ questions, onQuizComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const currentQuestion = useMemo(() => questions[currentQuestionIndex], [questions, currentQuestionIndex]);

  const handleAnswerSelect = (option: string) => {
    if (isAnswered) return;

    setIsAnswered(true);
    setSelectedAnswer(option);
    
    const isCorrect = option === currentQuestion.correctAnswer;
    let finalScore = score;

    if (isCorrect) {
      finalScore = score + 1;
      setScore(finalScore);
    }

    // Automatically move to the next question or finish after a short delay
    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(prevIndex => prevIndex + 1);
        setSelectedAnswer(null);
        setIsAnswered(false);
      } else {
        onQuizComplete(finalScore);
      }
    }, 1000); // 1-second delay for feedback
  };


  const getButtonClass = (option: string) => {
    if (!isAnswered) {
      return 'bg-[#1C2128] border-gray-700 hover:border-purple-500 hover:-translate-y-1';
    }
    if (option === currentQuestion.correctAnswer) {
      return 'bg-green-500/10 border-green-500 text-white';
    }
    if (option === selectedAnswer) {
      return 'bg-red-500/10 border-red-500 text-white';
    }
    return 'bg-[#1C2128] border-gray-700 opacity-50';
  };

  return (
    <div className="w-full max-w-3xl bg-[#161B22] border border-gray-800 rounded-2xl shadow-2xl shadow-black/20 p-6 sm:p-8 animate-fade-in">
      <div className="mb-6">
        <div className="flex justify-between items-center text-gray-400 mb-2 font-medium">
          <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
          <span>Score: <span className="text-white font-bold">{score}</span></span>
        </div>
        <div className="w-full bg-[#0D1117] rounded-full h-2.5">
          <div
            className="bg-gradient-to-r from-blue-500 to-purple-500 h-2.5 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
          ></div>
        </div>
      </div>
      
      <div key={currentQuestionIndex} className="animate-fade-in">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-white">{currentQuestion.question}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerSelect(option)}
              disabled={isAnswered}
              className={`w-full p-4 rounded-lg text-left text-lg font-medium transition-all duration-200 border-2 ${getButtonClass(option)}`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuizScreen;