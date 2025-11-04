import React, { useState, useRef } from 'react';
import { extractTextFromPdf } from '../services/pdfService';
import { FileTextIcon } from './icons/FileTextIcon';
import { BrainIcon } from './icons/BrainIcon';

interface HomeScreenProps {
  onGenerateQuiz: (content: string, difficulty: string, numQuestions: number) => void;
  isLoading: boolean;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onGenerateQuiz, isLoading }) => {
  const [inputType, setInputType] = useState<'topic' | 'pdf'>('topic');
  const [topic, setTopic] = useState('');
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pdfFileName, setPdfFileName] = useState('');
  const [numQuestions, setNumQuestions] = useState(5);
  const [difficulty, setDifficulty] = useState('Medium');
  const [error, setError] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      setPdfFile(file);
      setPdfFileName(file.name);
      setError('');
    } else {
      setError('Please select a valid PDF file.');
      setPdfFile(null);
      setPdfFileName('');
    }
  };

  const handleGenerateClick = async () => {
    setError('');
    let content = '';

    if (inputType === 'topic') {
      if (!topic.trim()) {
        setError('Please enter a topic.');
        return;
      }
      content = topic;
    } else {
      if (!pdfFile) {
        setError('Please upload a PDF file.');
        return;
      }
      try {
        content = await extractTextFromPdf(pdfFile);
      } catch (err) {
        setError('Failed to extract text from PDF. Please try another file.');
        return;
      }
    }
    
    if (content) {
      onGenerateQuiz(content, difficulty, numQuestions);
    }
  };
  
  const triggerFileInput = () => {
      fileInputRef.current?.click();
  };

  const MemoizedBrainIcon = React.memo(BrainIcon);
  const MemoizedFileTextIcon = React.memo(FileTextIcon);

  return (
    <div className="w-full max-w-2xl bg-[#161B22] border border-gray-800 rounded-2xl shadow-2xl shadow-black/20 p-6 sm:p-8 animate-fade-in">
      <div className="text-center mb-8">
        <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
          AI Quiz Generator
        </h1>
        <p className="text-gray-400 mt-2 text-lg">
          Create engaging quizzes from any topic or PDF document instantly.
        </p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-lg font-medium text-gray-300 mb-2">1. Choose your source</label>
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => setInputType('topic')}
              className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all duration-200 ${inputType === 'topic' ? 'border-purple-500 bg-purple-500/10' : 'border-gray-700 bg-[#1C2128] hover:border-purple-500'}`}
            >
              <MemoizedBrainIcon className="w-8 h-8 mb-2 text-purple-400" />
              <span className="font-semibold text-white">Enter a Topic</span>
            </button>
            <button 
              onClick={() => setInputType('pdf')}
              className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all duration-200 ${inputType === 'pdf' ? 'border-purple-500 bg-purple-500/10' : 'border-gray-700 bg-[#1C2128] hover:border-purple-500'}`}
            >
              <MemoizedFileTextIcon className="w-8 h-8 mb-2 text-purple-400" />
              <span className="font-semibold text-white">Upload a PDF</span>
            </button>
          </div>
        </div>

        <div className="animate-fade-in">
          {inputType === 'topic' ? (
            <div>
              <label htmlFor="topic" className="block text-lg font-medium text-gray-300 mb-2">2. What's the topic?</label>
              <input
                id="topic"
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., 'The History of Ancient Rome'"
                className="w-full p-3 bg-[#0D1117] border-2 border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-colors"
              />
            </div>
          ) : (
            <div>
              <label className="block text-lg font-medium text-gray-300 mb-2">2. Upload your document</label>
              <div 
                onClick={triggerFileInput}
                className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-600 rounded-lg cursor-pointer hover:border-purple-500 hover:bg-[#1C2128] transition-colors"
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="application/pdf"
                  className="hidden"
                />
                <FileTextIcon className="w-10 h-10 text-gray-500 mb-2" />
                <p className="text-gray-400">
                  {pdfFileName ? <span className="text-purple-400">{pdfFileName}</span> : 'Click to upload or drag and drop'}
                </p>
                <p className="text-xs text-gray-500">PDF only</p>
              </div>
            </div>
          )}
        </div>

        <div>
          <label className="block text-lg font-medium text-gray-300 mb-2">3. Configure your quiz</label>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label htmlFor="numQuestions" className="block text-sm font-medium text-gray-400 mb-1">Number of Questions</label>
              <select
                id="numQuestions"
                value={numQuestions}
                onChange={(e) => setNumQuestions(Number(e.target.value))}
                className="w-full p-2.5 bg-[#0D1117] border-2 border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-colors"
              >
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="15">15</option>
                <option value="20">20</option>
                <option value="25">25</option>
              </select>
            </div>
            <div className="flex-1">
              <label htmlFor="difficulty" className="block text-sm font-medium text-gray-400 mb-1">Difficulty</label>
              <select
                id="difficulty"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full p-2.5 bg-[#0D1117] border-2 border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-colors"
              >
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>
            </div>
          </div>
        </div>
        
        {error && <p className="text-red-400 text-center font-medium">{error}</p>}

        <button
          onClick={handleGenerateClick}
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100 shadow-lg shadow-purple-500/10"
        >
          {isLoading ? 'Generating...' : 'Generate Quiz'}
        </button>
      </div>
    </div>
  );
};

export default HomeScreen;