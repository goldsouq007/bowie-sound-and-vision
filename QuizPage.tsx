import { useState } from 'react';
import { PageHero } from '@/components/PageSections';
import { quiz } from '@/data/quiz';
import { CheckCircle2, XCircle, RotateCcw, Trophy } from 'lucide-react';

export function QuizPage() {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = quiz[index];
  const total = quiz.length;

  const pick = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === q.answer) setScore((s) => s + 1);
  };

  const next = () => {
    if (index + 1 >= total) {
      setFinished(true);
    } else {
      setIndex(index + 1);
      setPicked(null);
    }
  };

  const restart = () => {
    setIndex(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  };

  const verdict =
    score >= total * 0.87
      ? { title: 'Absolute Beginners', text: 'Nothing left to teach you. The archive salutes you.' }
      : score >= total * 0.6
        ? { title: 'Rebel Rebel', text: 'A strong showing. A few corners of the catalogue still to explore.' }
        : score >= total * 0.34
          ? { title: 'A New Career in a New Town', text: 'Solid groundwork — the timeline and discography pages will fill the gaps.' }
          : { title: 'The Laughing Gnome', text: 'Everyone starts somewhere. Try the Timeline page and come back.' };

  if (finished) {
    const pct = Math.round((score / total) * 100);
    return (
      <div>
        <PageHero kicker="The result" title={verdict.title} />
        <div className="mx-auto max-w-2xl px-5 sm:px-8 pb-24 text-center">
          <div className="glass-card rounded-3xl p-12 anim-fade-up">
            <Trophy className="h-12 w-12 text-amber-500 mx-auto" strokeWidth={1.5} />
            <p className="display-title text-6xl text-stone-100 mt-6">
              {score}<span className="text-stone-500 text-3xl">/{total}</span>
            </p>
            <div className="mt-6 h-2 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-600 to-amber-400 transition-all duration-1000"
                style={{ width: `${pct}%` }}
              />
            </div>
            <p className="mt-6 text-stone-300">{verdict.text}</p>
            <button
              onClick={restart}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-amber-500 px-7 py-3 text-sm font-medium text-[#1a1206] hover:bg-amber-400 transition-colors"
            >
              <RotateCcw className="h-4 w-4" /> Play again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHero
        kicker="The examination"
        title="The Bowie Quiz"
        subtitle="Fifteen questions, one per era of the career. No time limit, no pressure — the archive is open book."
      />
      <div className="mx-auto max-w-2xl px-5 sm:px-8 pb-24">
        <div className="flex items-center justify-between mb-6">
          <p className="font-mono text-xs tracking-[0.25em] text-stone-500">
            QUESTION {index + 1} / {total}
          </p>
          <p className="font-mono text-xs tracking-[0.25em] text-amber-500">SCORE {score}</p>
        </div>
        <div className="h-1 rounded-full bg-white/10 overflow-hidden mb-10">
          <div
            className="h-full bg-amber-500 transition-all duration-500"
            style={{ width: `${((index + (picked !== null ? 1 : 0)) / total) * 100}%` }}
          />
        </div>

        <div key={q.id} className="anim-fade-up">
          <h2 className="display-title text-2xl sm:text-3xl text-stone-100 leading-snug">{q.question}</h2>

          <div className="mt-8 space-y-3">
            {q.options.map((opt, i) => {
              const isAnswer = i === q.answer;
              const isPicked = i === picked;
              let cls = 'border-white/15 hover:border-amber-500/50 hover:bg-white/5';
              if (picked !== null) {
                if (isAnswer) cls = 'border-green-600/60 bg-green-600/10';
                else if (isPicked) cls = 'border-red-600/60 bg-red-600/10';
                else cls = 'border-white/10 opacity-50';
              }
              return (
                <button
                  key={opt}
                  onClick={() => pick(i)}
                  disabled={picked !== null}
                  className={`w-full text-left flex items-center gap-4 rounded-xl border px-5 py-4 transition-all ${cls}`}
                >
                  <span className="font-mono text-xs text-stone-500">{String.fromCharCode(65 + i)}</span>
                  <span className="flex-1 text-stone-200">{opt}</span>
                  {picked !== null && isAnswer && <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0" />}
                  {picked !== null && isPicked && !isAnswer && <XCircle className="h-5 w-5 text-red-500 shrink-0" />}
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <div className="mt-6 glass-card rounded-xl p-5 anim-fade-in">
              <p className="text-sm text-stone-300 leading-relaxed">{q.explanation}</p>
              <button
                onClick={next}
                className="mt-5 rounded-full bg-amber-500 px-6 py-2.5 text-sm font-medium text-[#1a1206] hover:bg-amber-400 transition-colors"
              >
                {index + 1 >= total ? 'See the result' : 'Next question'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
