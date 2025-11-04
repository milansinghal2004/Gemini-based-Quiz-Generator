import React, { useState } from 'react';
import { AppState, Question } from './types';
import { generateMCQs } from './services/geminiService';
import HomeScreen from './components/HomeScreen';
import LoadingSpinner from './components/LoadingSpinner';
import QuizScreen from './components/QuizScreen';
import ResultsScreen from './components/ResultsScreen';
import { HomeIcon } from './components/icons/HomeIcon';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.HOME);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [score, setScore] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [lastQuizConfig, setLastQuizConfig] = useState<{ content: string; difficulty: string; numQuestions: number } | null>(null);

  const handleGenerateQuiz = async (content: string, difficulty: string, numQuestions: number) => {
    setAppState(AppState.GENERATING);
    setError(null);
    try {
      const generatedQuestions = await generateMCQs(content, difficulty, numQuestions);
      if (generatedQuestions && generatedQuestions.length > 0) {
        setQuestions(generatedQuestions);
        setLastQuizConfig({ content, difficulty, numQuestions }); // Store the config for regeneration
        setAppState(AppState.QUIZ);
      } else {
        throw new Error("The generated quiz is empty. Please try a different topic or document.");
      }
    } catch (err: any) {
      setError(err.message || "An unknown error occurred while generating the quiz.");
      setAppState(AppState.HOME);
    }
  };

  const handleQuizComplete = (finalScore: number) => {
    setScore(finalScore);
    setAppState(AppState.RESULTS);
  };
  
  const handleRegenerateQuiz = () => {
    if (lastQuizConfig) {
      handleGenerateQuiz(lastQuizConfig.content, lastQuizConfig.difficulty, lastQuizConfig.numQuestions);
    }
  };

  const handleRestart = () => {
    setAppState(AppState.HOME);
    setQuestions([]);
    setScore(0);
    setError(null);
  };

  const renderContent = () => {
    switch (appState) {
      case AppState.GENERATING:
        return <LoadingSpinner text="Generating your quiz, please wait..." />;
      case AppState.QUIZ:
        return <QuizScreen questions={questions} onQuizComplete={handleQuizComplete} />;
      case AppState.RESULTS:
        return <ResultsScreen score={score} totalQuestions={questions.length} onRestart={handleRestart} onRegenerate={handleRegenerateQuiz} />;
      case AppState.HOME:
      default:
        // FIX: The comparison `appState === AppState.GENERATING` is always false
        // inside this case block due to type narrowing. As per the app's state logic,
        // HomeScreen is only displayed when not loading, so `isLoading` should be false.
        return <HomeScreen onGenerateQuiz={handleGenerateQuiz} isLoading={false} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0D1117] text-white flex flex-col items-center justify-center p-4 font-sans relative">
       {appState !== AppState.HOME && (
        <button 
          onClick={handleRestart}
          className="absolute top-4 left-4 flex items-center gap-2 px-4 py-2 bg-[#161B22] border border-gray-700 rounded-lg hover:bg-[#1C2128] hover:border-purple-500 transition-colors"
          aria-label="Back to Home"
        >
          <HomeIcon className="w-5 h-5" />
          <span className="hidden sm:inline">New Quiz</span>
        </button>
      )}
       <main className="w-full flex-grow flex items-center justify-center">
        {renderContent()}
      </main>
      {appState === AppState.HOME && error && (
        <div className="absolute bottom-4 bg-red-500/20 border border-red-500 text-red-300 px-4 py-3 rounded-lg animate-fade-in" role="alert">
          <strong className="font-bold">Error: </strong>
          <span className="block sm:inline">{error}</span>
        </div>
      )}
      <footer className="w-full text-center p-4 text-gray-500 text-sm">
        Powered by Google Gemini
      </footer>
    </div>
  );
};

export default App;