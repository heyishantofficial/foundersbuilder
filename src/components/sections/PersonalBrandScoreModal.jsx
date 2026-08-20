import React, { useState } from 'react';
import { X, CheckCircle2, Trophy, ArrowRight, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function PersonalBrandScoreModal({ isOpen, onClose, onOpenDiscovery }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isCompleted, setIsCompleted] = useState(false);

  if (!isOpen) return null;

  const questions = [
    {
      id: 'q1',
      question: '1. How consistently do you post organic content online?',
      options: [
        { text: 'Inconsistently / Rarely (Once a month or less)', points: 5 },
        { text: 'Somewhat consistent (1-2 times a week)', points: 15 },
        { text: 'Highly consistent (3-5 times a week)', points: 25 }
      ]
    },
    {
      id: 'q2',
      question: '2. Do people in your industry clearly know what you are known for?',
      options: [
        { text: 'No, my expertise is fragmented or unknown', points: 5 },
        { text: 'Only immediate network and past clients know', points: 15 },
        { text: 'Yes, I have a clearly recognized domain territory', points: 25 }
      ]
    },
    {
      id: 'q3',
      question: '3. Do you have defined content pillars and tone of voice frameworks?',
      options: [
        { text: 'No, I post randomly whatever comes to mind', points: 5 },
        { text: 'I have rough topics but no structured system', points: 15 },
        { text: 'Yes, I follow a strict strategic content matrix', points: 25 }
      ]
    },
    {
      id: 'q4',
      question: '4. Do target clients approach you directly because of your content?',
      options: [
        { text: 'Never / Almost never', points: 5 },
        { text: 'Occasionally (1-2 inbound messages per month)', points: 15 },
        { text: 'Constantly (Consistent qualified inbound pipeline)', points: 25 }
      ]
    }
  ];

  const handleSelectOption = (points) => {
    const nextAnswers = { ...answers, [currentQuestion]: points };
    setAnswers(nextAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setIsCompleted(true);
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    }
  };

  const calculateScore = () => {
    return Object.values(answers).reduce((a, b) => a + b, 0);
  };

  const resetQuiz = () => {
    setAnswers({});
    setCurrentQuestion(0);
    setIsCompleted(false);
  };

  const score = calculateScore();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-xl glass-panel p-8 rounded-3xl border border-white/15 shadow-2xl space-y-6 text-left">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full glass-panel text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {!isCompleted ? (
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block">
                PERSONAL BRAND ASSESSMENT • QUESTION 0{currentQuestion + 1} OF 04
              </span>
              <h3 className="text-xl font-heading font-bold text-white leading-snug">
                {questions[currentQuestion].question}
              </h3>
            </div>

            <div className="space-y-3">
              {questions[currentQuestion].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleSelectOption(opt.points)}
                  className="w-full p-4 rounded-xl glass-panel border border-white/10 hover:border-cyan-400/60 text-left text-xs font-medium text-slate-200 hover:text-white transition-all flex items-center justify-between group"
                >
                  <span>{opt.text}</span>
                  <ArrowRight className="w-4 h-4 text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>

            <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-cyan-400 h-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>
        ) : (
          <div className="text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-400/40 flex items-center justify-center mx-auto shadow-xl">
              <Trophy className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block">
                YOUR BRAND SCORE
              </span>
              <h3 className="text-5xl font-heading font-extrabold text-white">
                {score}<span className="text-2xl text-slate-400">/100</span>
              </h3>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed max-w-md mx-auto">
              {score < 50
                ? "You have huge expertise, but your content system is currently the bottleneck. You are invisible to potential high-ticket clients."
                : score < 80
                ? "You have a solid foundation, but lack a systematic positioning machine to convert attention into consistent retainers."
                : "You possess a strong personal presence! Now scale your reach into omnichannel authority."}
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => {
                  onClose();
                  onOpenDiscovery();
                }}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-cyan-400 text-slate-950 font-heading font-bold text-xs uppercase tracking-wider hover:bg-cyan-300 transition-all flex items-center justify-center gap-2"
              >
                <span>Fix My Content System</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={resetQuiz}
                className="w-full sm:w-auto px-4 py-3.5 rounded-xl glass-panel text-slate-300 text-xs font-mono flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
