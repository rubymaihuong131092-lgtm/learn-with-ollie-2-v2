import React, { useEffect, useRef, useState } from 'react';
import { ModuleKey, PolaroidPhoto, PracticeGameId, UnitConfig, VocabSubMode } from '../types';
import {
  playCorrectSound,
  speakPraiseWithLabel,
  speakText,
  stopSpeaking,
} from '../utils/audioEngine';
import { SpeakerIcon, VocabIllustration } from './OllieMascot';
import { PracticeGames } from './PracticeGames';

interface VocabularySectionProps {
  unit: UnitConfig;
  subMode: VocabSubMode;
  onChangeSubMode: (mode: VocabSubMode) => void;
  activeGame: PracticeGameId;
  onSelectGame: (game: PracticeGameId) => void;
  onRecordAnswer: (params: {
    moduleKey: ModuleKey;
    correct: boolean;
    pointsEarned: number;
    fastBonus: boolean;
  }) => void;
  onCompleteModule: (moduleKey: ModuleKey, bonusPoints?: number) => void;
  onSavePolaroid: (photo: PolaroidPhoto) => void;
  onOpenReport: () => void;
  polaroids: PolaroidPhoto[];
  currentStreak: number;
  videoDone: boolean;
  learnDone: boolean;
}

function highlightWordInExample(sentence: string, word: string) {
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  const parts = sentence.split(regex);
  return parts.map((part, i) =>
    part.toLowerCase() === word.toLowerCase() ? (
      <mark key={i} className="bg-yellow-300 text-slate-950 px-1.5 py-0.5 rounded font-bold">
        {part}
      </mark>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export const VocabularySection: React.FC<VocabularySectionProps> = ({
  unit,
  subMode,
  onChangeSubMode,
  activeGame,
  onSelectGame,
  onRecordAnswer,
  onCompleteModule,
  onSavePolaroid,
  onOpenReport,
  polaroids,
  currentStreak,
  videoDone,
  learnDone,
}) => {
  const [flippedIds, setFlippedIds] = useState<Record<number, boolean>>({});
  const [exploredIds, setExploredIds] = useState<Record<number, boolean>>({});
  const [isAutoReading, setIsAutoReading] = useState(false);
  const [activeAutoId, setActiveAutoId] = useState<number | null>(null);
  const [showVideo, setShowVideo] = useState(false);

  const autoReadCancelRef = useRef(false);
  const cardRefs = useRef<Record<number, HTMLDivElement | null>>({});

  useEffect(() => {
    autoReadCancelRef.current = true;
    setIsAutoReading(false);
    setActiveAutoId(null);
    setFlippedIds({});
    setExploredIds({});
    setShowVideo(false);
    stopSpeaking();
  }, [unit.id]);

  useEffect(() => {
    return () => {
      autoReadCancelRef.current = true;
      stopSpeaking();
    };
  }, []);

  const markExplored = (id: number) => {
    setExploredIds((prev) => {
      if (prev[id]) return prev;
      const next = { ...prev, [id]: true };
      if (Object.keys(next).length >= unit.vocab.length && !learnDone) {
        playCorrectSound();
        speakPraiseWithLabel('Awesome! You reviewed all words!');
        onCompleteModule('vocab_learn', 10);
      }
      return next;
    });
  };

  const toggleFlip = (id: number) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
    markExplored(id);
  };

  const handleSpeakWord = (e: React.MouseEvent, id: number, word: string) => {
    e.stopPropagation();
    stopAutoRead();
    speakText(word);
    markExplored(id);
  };

  const handleSpeakSentence = (e: React.MouseEvent, id: number, example: string) => {
    e.stopPropagation();
    stopAutoRead();
    speakText(example);
    markExplored(id);
  };

  const stopAutoRead = () => {
    autoReadCancelRef.current = true;
    setIsAutoReading(false);
    setActiveAutoId(null);
    stopSpeaking();
  };

  const startAutoReadAll = () => {
    if (isAutoReading) {
      stopAutoRead();
      return;
    }

    autoReadCancelRef.current = false;
    setIsAutoReading(true);

    const readIndex = (index: number) => {
      if (autoReadCancelRef.current || index >= unit.vocab.length) {
        setIsAutoReading(false);
        setActiveAutoId(null);
        if (!autoReadCancelRef.current && !learnDone) {
          playCorrectSound();
          onCompleteModule('vocab_learn', 10);
        }
        return;
      }

      const item = unit.vocab[index];
      setActiveAutoId(item.id);
      markExplored(item.id);

      const el = cardRefs.current[item.id];
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      speakText(item.word, {
        rate: 0.88,
        onEnd: () => {
          if (autoReadCancelRef.current) return;
          window.setTimeout(() => {
            readIndex(index + 1);
          }, 550);
        },
      });
    };

    readIndex(0);
  };

  const handleMarkVideoWatched = () => {
    if (!videoDone) {
      playCorrectSound();
      speakPraiseWithLabel('Good job!');
      onCompleteModule('vocab_video', 10);
    }
  };

  const exploredCount = Object.keys(exploredIds).length;

  return (
    <div className="space-y-6">
      {/* Sub-mode Switcher: 1. Let's Learn | 2. Let's Practice */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
        <div className="flex items-center gap-2 p-1.5 bg-orange-50 rounded-xl border border-orange-100">
          <button
            type="button"
            onClick={() => {
              stopAutoRead();
              onChangeSubMode('learn');
            }}
            className={`px-5 py-2.5 rounded-lg font-bold text-base transition-colors cursor-pointer whitespace-nowrap ${
              subMode === 'learn'
                ? 'bg-orange-600 text-white shadow-sm'
                : 'text-slate-700 hover:text-orange-700'
            }`}
          >
            1. Let&apos;s Learn
          </button>
          <button
            type="button"
            onClick={() => {
              stopAutoRead();
              onChangeSubMode('practice');
            }}
            className={`px-5 py-2.5 rounded-lg font-bold text-base transition-colors cursor-pointer whitespace-nowrap ${
              subMode === 'practice'
                ? 'bg-orange-600 text-white shadow-sm'
                : 'text-slate-700 hover:text-orange-700'
            }`}
          >
            2. Let&apos;s Practice (4 Games)
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setShowVideo((v) => !v)}
            className="px-4 py-2.5 rounded-xl border border-orange-300 bg-orange-50 hover:bg-orange-100 text-orange-800 font-bold text-sm transition-colors cursor-pointer whitespace-nowrap"
          >
            {showVideo ? `Hide ${unit.shortLabel} Video` : `Watch ${unit.shortLabel} Video`}
          </button>

          {subMode === 'learn' && (
            <button
              type="button"
              onClick={startAutoReadAll}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-colors cursor-pointer whitespace-nowrap ${
                isAutoReading
                  ? 'bg-red-600 hover:bg-red-700 text-white'
                  : 'bg-orange-600 hover:bg-orange-700 text-white'
              }`}
            >
              <SpeakerIcon className="w-4 h-4" />
              <span>
                {isAutoReading
                  ? 'Stop Auto-Read'
                  : `Auto-Read All (${unit.vocab.length} Words)`}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Collapsible Vocabulary Video Panel */}
      {showVideo && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                {unit.shortLabel} Vocabulary Video
              </h3>
              <p className="text-sm text-slate-600">
                Watch and repeat the {unit.shortLabel} words along with the video.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={unit.vocabVideoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-orange-700 underline hover:text-orange-800 whitespace-nowrap"
              >
                Open on YouTube
              </a>
              <button
                type="button"
                onClick={handleMarkVideoWatched}
                disabled={videoDone}
                className={`px-4 py-2 rounded-xl font-bold text-sm whitespace-nowrap ${
                  videoDone
                    ? 'bg-emerald-100 text-emerald-800 cursor-default'
                    : 'bg-orange-600 hover:bg-orange-700 text-white cursor-pointer'
                }`}
              >
                {videoDone ? 'Completed (+10 pts)' : 'Mark Video Watched (+10 pts)'}
              </button>
            </div>
          </div>

          <div className="max-w-sm mx-auto aspect-[9/16] max-h-[480px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-900">
            <iframe
              src={`https://www.youtube.com/embed/${unit.vocabVideoEmbedId}`}
              title={`${unit.title} Vocabulary Video`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          </div>
        </div>
      )}

      {/* SUB-MODE 1: LET'S LEARN (FLIP CARDS GRID) */}
      {subMode === 'learn' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 px-1">
            <p className="text-sm font-medium text-slate-600">
              Tap any card to flip between the picture and example sentence. Reviewed:{' '}
              <strong className="text-orange-700 tabular-nums">
                {exploredCount}/{unit.vocab.length}
              </strong>
            </p>
            {!learnDone && (
              <button
                type="button"
                onClick={() => {
                  playCorrectSound();
                  speakPraiseWithLabel('Nice job!');
                  onCompleteModule('vocab_learn', 10);
                }}
                className="px-4 py-2 rounded-xl bg-white border border-orange-300 hover:bg-orange-50 text-orange-700 font-bold text-xs cursor-pointer whitespace-nowrap"
              >
                Complete Review (+10 pts)
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {unit.vocab.map((item) => {
              const isFlipped = Boolean(flippedIds[item.id]);
              const isHighlighted = activeAutoId === item.id;

              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    cardRefs.current[item.id] = el;
                  }}
                  className="perspective-1000 h-[320px]"
                >
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => toggleFlip(item.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleFlip(item.id);
                      }
                    }}
                    aria-label={`Flashcard ${item.id}: ${item.word}. Click to flip.`}
                    className={`relative w-full h-full duration-500 preserve-3d cursor-pointer rounded-2xl transition-transform ${
                      isFlipped ? 'rotate-y-180' : ''
                    }`}
                  >
                    {/* FRONT SIDE: Number, POS, Illustration, Word, IPA, Small Vector Speaker Icon */}
                    <div
                      className={`absolute inset-0 backface-hidden bg-white rounded-2xl p-5 flex flex-col justify-between border-2 transition-colors ${
                        isHighlighted
                          ? 'border-orange-600 ring-4 ring-orange-200 shadow-lg'
                          : 'border-slate-200 hover:border-orange-400 shadow-sm'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                        <span className="font-mono-tabular text-orange-700">
                          {String(item.id).padStart(2, '0')} · {item.pos}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => handleSpeakWord(e, item.id, item.word)}
                          aria-label={`Listen to ${item.word}`}
                          className="w-10 h-10 rounded-full bg-orange-600 hover:bg-orange-700 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                        >
                          <SpeakerIcon className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="flex flex-col items-center justify-center my-1">
                        <div className="w-28 h-28 rounded-2xl bg-orange-50/70 flex items-center justify-center p-2">
                          <VocabIllustration word={item.word} className="w-24 h-24" />
                        </div>
                      </div>

                      <div className="text-center">
                        <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                          {item.word}
                        </h3>
                        <p className="font-mono-tabular text-sm font-semibold text-orange-700 mt-0.5">
                          {item.ipa}
                        </p>
                      </div>
                    </div>

                    {/* BACK SIDE: Highlighted Example, Vietnamese Meaning, English Definition, Speaker Icon */}
                    <div className="absolute inset-0 backface-hidden rotate-y-180 bg-orange-600 text-white rounded-2xl p-5 flex flex-col justify-between border-2 border-orange-700 shadow-md">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-extrabold text-orange-100">
                          {String(item.id).padStart(2, '0')} · {item.word}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => handleSpeakSentence(e, item.id, item.example)}
                          aria-label={`Listen to example sentence for ${item.word}`}
                          className="w-10 h-10 rounded-full bg-white text-orange-700 hover:bg-orange-50 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                        >
                          <SpeakerIcon className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="bg-white text-slate-900 rounded-xl p-4 space-y-2.5">
                        <div className="text-base font-semibold leading-snug">
                          {highlightWordInExample(item.example, item.word)}
                        </div>
                        <div className="pt-2 border-t border-slate-100">
                          <div className="text-base font-extrabold text-orange-700">
                            {item.meaningVi}
                          </div>
                          <div className="text-xs text-slate-600 mt-1 leading-relaxed">
                            {item.definitionEn}
                          </div>
                        </div>
                      </div>

                      <div className="text-center text-xs font-semibold text-orange-100">
                        Tap card to flip back
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* SUB-MODE 2: LET'S PRACTICE (4 GAMES) */
        <PracticeGames
          unit={unit}
          activeGame={activeGame}
          onSelectGame={onSelectGame}
          onRecordAnswer={onRecordAnswer}
          onCompleteModule={onCompleteModule}
          onSavePolaroid={onSavePolaroid}
          onOpenReport={onOpenReport}
          polaroids={polaroids}
          currentStreak={currentStreak}
        />
      )}
    </div>
  );
};
