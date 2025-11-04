import React from 'react';

interface ResultsScreenProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
  onRegenerate: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ score, totalQuestions, onRestart, onRegenerate }) => {
  const percentage = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;

  const getFeedback = () => {
    if (percentage >= 80) return { text: "Excellent! You're a true master!", color: "text-green-400" };
    if (percentage >= 50) return { text: "Good job! Keep practicing to improve.", color: "text-yellow-400" };
    return { text: "Keep trying! Every attempt is a step forward.", color: "text-red-400" };
  };

  const feedback = getFeedback();

  return (
    <div className="w-full max-w-md bg-[#161B22] border border-gray-800 rounded-2xl shadow-2xl shadow-black/20 p-8 text-center animate-fade-in">
      <h2 className="text-4xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Quiz Complete!</h2>
      <p className={`text-lg mb-6 font-medium ${feedback.color}`}>{feedback.text}</p>
      
      <div className="bg-gradient-to-br from-[#1C2128] to-transparent border border-gray-800 rounded-lg p-6 mb-8">
        <p className="text-xl text-gray-300">Your Score</p>
        <p className="text-6xl font-bold my-2 text-white">
          {score} <span className="text-3xl text-gray-400">/ {totalQuestions}</span>
        </p>
        <p className={`text-3xl font-semibold ${feedback.color}`}>{percentage}%</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={onRegenerate}
          className="w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg shadow-purple-500/10"
        >
          Try Again on Same Topic
        </button>
        <button
          onClick={onRestart}
          className="w-full bg-[#1C2128] border-2 border-gray-700 hover:border-purple-500 text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-105"
        >
          Create a New Quiz
        </button>
      </div>
    </div>
  );
};

export default ResultsScreen;