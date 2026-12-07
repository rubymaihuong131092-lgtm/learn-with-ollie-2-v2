import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ModuleKey, PolaroidPhoto, PracticeGameId, UnitConfig, VocabItem } from '../types';
import {
  playBoingSound,
  playCameraClickSound,
  playCorrectSound,
  playMunchSound,
  playTrophyFanfare,
  playWrongSound,
  speakPraiseWithLabel,
  speakText,
  speakTryAgain,
} from '../utils/audioEngine';
import { OllieMascot, SpeakerIcon, VocabIllustration } from './OllieMascot';

interface PracticeGamesProps {
  unit: UnitConfig;
  activeGame: PracticeGameId;
  onSelectGame: (game: PracticeGameId) => void;
  onRecordAnswer: (params: {
    moduleKey: ModuleKey;
    correct: boolean;
    pointsEarned: number;
    fastBonus: boolean;
  }) => void;
  onCompleteModule: (moduleKey: ModuleKey) => void;
  onSavePolaroid: (photo: PolaroidPhoto) => void;
  onOpenReport: () => void;
  polaroids: PolaroidPhoto[];
  currentStreak: number;
}

const GAME_TABS: { id: PracticeGameId; moduleKey: ModuleKey; title: string; shortDesc: string }[] = [
  {
    id: 'flashlight',
    moduleKey: 'game_flashlight',
    title: 'Game 1: Magic Flashlight',
    shortDesc: 'Search the dark classroom to find the word',
  },
  {
    id: 'camera',
    moduleKey: 'game_camera',
    title: 'Game 2: Magic Camera',
    shortDesc: 'Snap a Polaroid photo when the target enters the lens',
  },
  {
    id: 'hungry_ollie',
    moduleKey: 'game_hungry_ollie',
    title: 'Game 3: Hungry Ollie',
    shortDesc: 'Feed Ollie the matching vocabulary plate',
  },
  {
    id: 'rainbow_bridge',
    moduleKey: 'game_rainbow_bridge',
    title: 'Game 4: Rainbow Bridge',
    shortDesc: 'Hop across 3 stone steps to win the trophy',
  },
];

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pickChoices(vocabList: VocabItem[], target: VocabItem, total: number): VocabItem[] {
  const others = shuffleArray(vocabList.filter((v) => v.id !== target.id)).slice(0, total - 1);
  return shuffleArray([target, ...others]);
}

function renderHighlightedSentence(sentence: string, word: string) {
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  const parts = sentence.split(regex);
  return parts.map((part, idx) =>
    part.toLowerCase() === word.toLowerCase() ? (
      <mark key={idx} className="bg-yellow-300 text-slate-900 px-1.5 py-0.5 rounded font-bold">
        {part}
      </mark>
    ) : (
      <span key={idx}>{part}</span>
    )
  );
}

interface ExplanationState {
  vocab: VocabItem;
  praise: string;
  points: number;
  fastBonus: boolean;
  responseSeconds: number;
}

export const PracticeGames: React.FC<PracticeGamesProps> = ({
  unit,
  activeGame,
  onSelectGame,
  onRecordAnswer,
  onCompleteModule,
  onSavePolaroid,
  onOpenReport,
  polaroids,
  currentStreak,
}) => {
  const TOTAL_ROUNDS = activeGame === 'rainbow_bridge' ? 3 : 5;

  const [roundIndex, setRoundIndex] = useState(0);
  const [roundTargets, setRoundTargets] = useState<VocabItem[]>(() =>
    shuffleArray(unit.vocab).slice(0, 5)
  );
  const [roundScore, setRoundScore] = useState(0);
  const [roundMistakes, setRoundMistakes] = useState(0);
  const [gameFinished, setGameFinished] = useState(false);
  const [explanation, setExplanation] = useState<ExplanationState | null>(null);
  const [shakeWrong, setShakeWrong] = useState(false);
  const [wrongMessage, setWrongMessage] = useState<string | null>(null);
  const [elapsedMs, setElapsedMs] = useState(0);

  const promptStartRef = useRef<number>(Date.now());

  // Game 1 Flashlight state
  const flashlightStageRef = useRef<HTMLDivElement | null>(null);
  const [beamPos, setBeamPos] = useState({ x: 260, y: 150 });
  const [roomLit, setRoomLit] = useState(false);

  // Game 2 Camera state
  const cameraStageRef = useRef<HTMLDivElement | null>(null);
  const [cameraFlash, setCameraFlash] = useState(false);
  const [trackOffset, setTrackOffset] = useState(0);
  const trackSpeedRef = useRef(1.9);

  // Game 3 Hungry Ollie state
  const [ollieMood, setOllieMood] = useState<'hungry' | 'eating' | 'oops' | 'celebrating'>('hungry');
  const [fedWordId, setFedWordId] = useState<number | null>(null);

  // Game 4 Rainbow Bridge state
  const [bridgeRows, setBridgeRows] = useState<VocabItem[][]>([]);
  const [ollieStep, setOllieStep] = useState(0); // 0 = left bank, 1..3 = stone rows, 4 = trophy bank

  const activeTabMeta = useMemo(
    () => GAME_TABS.find((t) => t.id === activeGame)!,
    [activeGame]
  );

  const currentTarget = roundTargets[roundIndex] || unit.vocab[0];

  const choiceCount = activeGame === 'flashlight' ? 6 : activeGame === 'camera' ? 4 : 4;
  const currentChoices = useMemo(() => {
    return pickChoices(unit.vocab, currentTarget, choiceCount);
  }, [unit.vocab, currentTarget, choiceCount, roundIndex, activeGame]);

  const startNewSession = useCallback(
    (gameId: PracticeGameId) => {
      const count = gameId === 'rainbow_bridge' ? 3 : 5;
      const targets = shuffleArray(unit.vocab).slice(0, count);
      setRoundTargets(targets);
      setRoundIndex(0);
      setRoundScore(0);
      setRoundMistakes(0);
      setGameFinished(false);
      setExplanation(null);
      setWrongMessage(null);
      setRoomLit(false);
      setOllieMood('hungry');
      setFedWordId(null);
      setOllieStep(0);
      promptStartRef.current = Date.now();
      setElapsedMs(0);

      if (gameId === 'rainbow_bridge') {
        const rows = targets.map((t) => pickChoices(unit.vocab, t, 3));
        setBridgeRows(rows);
      }

      const first = targets[0];
      if (first) {
        const promptPhrase =
          gameId === 'flashlight'
            ? `Find the ${first.word}!`
            : gameId === 'camera'
              ? `Take a photo of the ${first.word}!`
              : gameId === 'hungry_ollie'
                ? `I am hungry! Give me the ${first.word}, please!`
                : `Jump to the ${first.word}!`;
        speakText(promptPhrase);
      }
    },
    [unit.vocab]
  );

  useEffect(() => {
    startNewSession(activeGame);
  }, [activeGame, unit.id, startNewSession]);

  // 5-second fast streak timer ticker
  useEffect(() => {
    if (explanation || gameFinished) return;
    const id = window.setInterval(() => {
      setElapsedMs(Date.now() - promptStartRef.current);
    }, 100);
    return () => clearInterval(id);
  }, [explanation, gameFinished, roundIndex]);

  // Game 2: Smooth conveyor track animation
  useEffect(() => {
    if (activeGame !== 'camera' || explanation || gameFinished) return;
    let rafId = 0;
    const animate = () => {
      setTrackOffset((prev) => {
        const next = prev + trackSpeedRef.current;
        return next > 880 ? -360 : next;
      });
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [activeGame, explanation, gameFinished]);

  const speakCurrentPrompt = () => {
    if (!currentTarget) return;
    if (activeGame === 'flashlight') speakText(`Find the ${currentTarget.word}!`);
    else if (activeGame === 'camera') speakText(`Take a photo of the ${currentTarget.word}!`);
    else if (activeGame === 'hungry_ollie')
      speakText(`I am hungry! Give me the ${currentTarget.word}, please!`);
    else speakText(`Jump to the ${currentTarget.word}!`);
  };

  const handleCorrectPick = (vocab: VocabItem) => {
    if (explanation || gameFinished) return;
    const elapsed = Date.now() - promptStartRef.current;
    const isFast = elapsed < 5000;
    const pointsEarned = 10 + (isFast ? 5 : 0);

    setRoundScore((s) => s + pointsEarned);
    setWrongMessage(null);
    onRecordAnswer({
      moduleKey: activeTabMeta.moduleKey,
      correct: true,
      pointsEarned,
      fastBonus: isFast,
    });

    const praise = speakPraiseWithLabel();
    setExplanation({
      vocab,
      praise,
      points: pointsEarned,
      fastBonus: isFast,
      responseSeconds: Number((elapsed / 1000).toFixed(1)),
    });
  };

  const handleWrongPick = () => {
    if (explanation || gameFinished) return;
    playWrongSound();
    speakTryAgain();
    setShakeWrong(true);
    setRoundMistakes((m) => m + 1);
    setWrongMessage('Oooop... Try again! Listen carefully and check the picture.');
    onRecordAnswer({
      moduleKey: activeTabMeta.moduleKey,
      correct: false,
      pointsEarned: 0,
      fastBonus: false,
    });

    if (activeGame === 'hungry_ollie') {
      setOllieMood('oops');
      setTimeout(() => setOllieMood('hungry'), 900);
    }

    setTimeout(() => setShakeWrong(false), 450);
  };

  const handleNextRound = () => {
    const nextIdx = roundIndex + 1;
    if (nextIdx >= TOTAL_ROUNDS) {
      setGameFinished(true);
      setExplanation(null);
      onCompleteModule(activeTabMeta.moduleKey);
      playTrophyFanfare();
      return;
    }

    setRoundIndex(nextIdx);
    setExplanation(null);
    setWrongMessage(null);
    setRoomLit(false);
    setOllieMood('hungry');
    setFedWordId(null);
    promptStartRef.current = Date.now();
    setElapsedMs(0);

    const nextWord = roundTargets[nextIdx];
    if (nextWord) {
      const promptPhrase =
        activeGame === 'flashlight'
          ? `Find the ${nextWord.word}!`
          : activeGame === 'camera'
            ? `Take a photo of the ${nextWord.word}!`
            : activeGame === 'hungry_ollie'
              ? `I am hungry! Give me the ${nextWord.word}, please!`
              : `Jump to the ${nextWord.word}!`;
      speakText(promptPhrase);
    }
  };

  // Game 1 Handler
  const handleFlashlightPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!flashlightStageRef.current) return;
    const rect = flashlightStageRef.current.getBoundingClientRect();
    setBeamPos({
      x: Math.max(0, Math.min(rect.width, e.clientX - rect.left)),
      y: Math.max(0, Math.min(rect.height, e.clientY - rect.top)),
    });
  };

  const handleFlashlightChoice = (item: VocabItem) => {
    if (explanation) return;
    if (item.id === currentTarget.id) {
      setRoomLit(true);
      playCorrectSound();
      handleCorrectPick(item);
    } else {
      handleWrongPick();
    }
  };

  // Game 2 Handler: Magic Camera Shutter
  const handleSnapPhoto = () => {
    if (explanation || gameFinished) return;
    playCameraClickSound();
    setCameraFlash(true);
    setTimeout(() => setCameraFlash(false), 360);

    const stageWidth = cameraStageRef.current?.clientWidth || 720;
    const lensCenter = stageWidth / 2;

    // Each card slot is 210px wide along the track
    let snappedItem: VocabItem | null = null;
    currentChoices.forEach((choice, idx) => {
      const cardCenter = trackOffset + idx * 210 + 85;
      if (Math.abs(cardCenter - lensCenter) <= 95) {
        snappedItem = choice;
      }
    });

    if (snappedItem && (snappedItem as VocabItem).id === currentTarget.id) {
      playCorrectSound();
      onSavePolaroid({
        id: `${Date.now()}-${currentTarget.id}`,
        word: currentTarget.word,
        vocabId: currentTarget.id,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
      handleCorrectPick(currentTarget);
    } else {
      handleWrongPick();
    }
  };

  // Game 3 Handler: Hungry Ollie
  const handleFeedOllie = (item: VocabItem) => {
    if (explanation || gameFinished) return;
    if (item.id === currentTarget.id) {
      setFedWordId(item.id);
      setOllieMood('eating');
      playMunchSound();
      setTimeout(() => {
        playCorrectSound();
        handleCorrectPick(item);
      }, 320);
    } else {
      handleWrongPick();
    }
  };

  // Game 4 Handler: Rainbow Bridge
  const handleStoneClick = (rowIdx: number, item: VocabItem) => {
    if (rowIdx !== roundIndex || explanation || gameFinished) return;
    if (item.id === currentTarget.id) {
      playBoingSound();
      const nextStep = rowIdx + 1;
      setOllieStep(nextStep);
      setTimeout(() => {
        if (nextStep === 3) {
          setOllieStep(4);
          playTrophyFanfare();
        } else {
          playCorrectSound();
        }
        handleCorrectPick(item);
      }, 260);
    } else {
      handleWrongPick();
    }
  };

  const fastBonusRemainingPct = Math.max(0, Math.min(100, ((5000 - elapsedMs) / 5000) * 100));
  const fastBonusActive = elapsedMs < 5000 && !explanation && !gameFinished;

  return (
    <div className="space-y-6">
      {/* 4 Mini-Game Selector Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {GAME_TABS.map((tab) => {
          const isActive = tab.id === activeGame;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectGame(tab.id)}
              className={`text-left p-4 rounded-xl border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-orange-600 ${
                isActive
                  ? 'bg-orange-600 text-white border-orange-700 shadow-sm'
                  : 'bg-white text-slate-900 border-slate-200 hover:border-orange-300 hover:bg-orange-50/50'
              }`}
            >
              <div className="font-bold text-base leading-snug">{tab.title}</div>
              <div className={`text-xs mt-1 ${isActive ? 'text-orange-100' : 'text-slate-600'}`}>
                {tab.shortDesc}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Game Arena */}
      <div
        className={`bg-white border border-slate-200 rounded-2xl p-5 md:p-7 shadow-sm transition-transform ${
          shakeWrong ? 'animate-wrong-shake border-red-500 ring-2 ring-red-400' : ''
        }`}
      >
        {/* Top Game HUD */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={speakCurrentPrompt}
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-base transition-colors cursor-pointer whitespace-nowrap"
            >
              <SpeakerIcon className="w-5 h-5" />
              <span>Listen Prompt</span>
            </button>
            <div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Step {Math.min(roundIndex + 1, TOTAL_ROUNDS)} of {TOTAL_ROUNDS}
              </div>
              <div className="text-lg font-extrabold text-slate-900">
                {activeGame === 'flashlight' && `Find the "${currentTarget.word}"`}
                {activeGame === 'camera' && `Snap the "${currentTarget.word}"`}
                {activeGame === 'hungry_ollie' && `Feed Ollie: "${currentTarget.word}"`}
                {activeGame === 'rainbow_bridge' && `Hop to: "${currentTarget.word}"`}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6 text-sm">
            <div className="text-right">
              <div className="text-xs text-slate-500">Round Score</div>
              <div className="text-xl font-extrabold text-orange-600 tabular-nums">{roundScore} pts</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-500">Fast Streak</div>
              <div className="text-xl font-extrabold text-slate-900 tabular-nums">{currentStreak}x</div>
            </div>
          </div>
        </div>

        {/* <5s Speed Bonus Meter */}
        {!gameFinished && (
          <div className="mt-4 mb-5">
            <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
              <span className={fastBonusActive ? 'text-orange-700' : 'text-slate-500'}>
                {fastBonusActive
                  ? 'Fast Answer Bonus (+5 pts under 5 seconds)'
                  : 'Standard Answer (+10 pts)'}
              </span>
              <span className="font-mono-tabular text-slate-700">
                {Math.min(5, elapsedMs / 1000).toFixed(1)}s / 5.0s
              </span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-100 ${
                  fastBonusActive ? 'bg-orange-500' : 'bg-slate-300'
                }`}
                style={{ width: `${fastBonusRemainingPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Wrong Answer Banner */}
        {wrongMessage && !explanation && (
          <div
            role="alert"
            className="mb-4 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-800 font-semibold text-sm flex items-center justify-between"
          >
            <span>{wrongMessage}</span>
            <button
              type="button"
              onClick={speakCurrentPrompt}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold cursor-pointer"
            >
              <SpeakerIcon className="w-4 h-4" />
              <span>Hear Again</span>
            </button>
          </div>
        )}

        {/* Game Over / Victory Summary */}
        {gameFinished ? (
          <div className="py-8 px-4 text-center bg-orange-50/70 rounded-2xl border border-orange-200">
            <div className="flex justify-center mb-3">
              <OllieMascot mood="celebrating" className="w-28 h-28 animate-ollie-hop" />
            </div>
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900">
              {activeTabMeta.title} Completed!
            </h3>
            <p className="text-slate-700 mt-2 text-base">
              You scored <strong className="text-orange-600 tabular-nums">{roundScore} points</strong> with{' '}
              <strong className="tabular-nums">{roundMistakes}</strong> mistakes.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => startNewSession(activeGame)}
                className="px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-base cursor-pointer whitespace-nowrap"
              >
                Play Again
              </button>
              <button
                type="button"
                onClick={onOpenReport}
                className="px-6 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 font-bold text-base cursor-pointer whitespace-nowrap"
              >
                View Report Card
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* GAME 1: MAGIC FLASHLIGHT */}
            {activeGame === 'flashlight' && (
              <div
                ref={flashlightStageRef}
                onPointerMove={handleFlashlightPointer}
                onPointerDown={handleFlashlightPointer}
                className={`relative rounded-2xl overflow-hidden border-2 border-slate-800 p-6 min-h-[360px] touch-none select-none transition-colors duration-500 ${
                  roomLit ? 'bg-amber-50' : 'bg-slate-900'
                }`}
              >
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 relative z-10">
                  {currentChoices.map((item) => {
                    const isPicked = roomLit && item.id === currentTarget.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleFlashlightChoice(item)}
                        className={`flex flex-col items-center justify-center p-5 rounded-2xl border-2 transition-transform cursor-pointer ${
                          isPicked
                            ? 'bg-white border-orange-500 scale-105 shadow-lg'
                            : 'bg-white/95 border-slate-200 hover:scale-[1.03]'
                        }`}
                      >
                        <VocabIllustration word={item.word} className="w-24 h-24" />
                        <span className="mt-2 font-bold text-base text-slate-900 opacity-0 sm:opacity-100">
                          {roomLit ? item.word : '???'}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Dark Night Classroom Overlay with Circular Spotlight */}
                {!roomLit && (
                  <div
                    className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
                    style={{
                      background: `radial-gradient(circle 115px at ${beamPos.x}px ${beamPos.y}px, rgba(254, 240, 138, 0.14) 0%, rgba(15, 23, 42, 0.45) 55%, rgba(15, 23, 42, 0.97) 95%)`,
                    }}
                  />
                )}
                {!roomLit && (
                  <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 z-30 px-4 py-1.5 rounded-lg bg-slate-950/85 text-amber-200 text-xs font-semibold whitespace-nowrap">
                    Move your finger or mouse to shine the flashlight and tap the picture
                  </div>
                )}
              </div>
            )}

            {/* GAME 2: MAGIC CAMERA */}
            {activeGame === 'camera' && (
              <div className="space-y-5">
                <div
                  ref={cameraStageRef}
                  className="relative h-64 rounded-2xl bg-slate-900 border-4 border-slate-800 overflow-hidden select-none"
                >
                  {/* Moving Conveyor of Vocabulary Items */}
                  <div
                    className="absolute top-1/2 -translate-y-1/2 flex items-center gap-8"
                    style={{ transform: `translate3d(${trackOffset}px, -50%, 0)` }}
                  >
                    {currentChoices.map((item) => (
                      <div
                        key={item.id}
                        className="w-[178px] shrink-0 bg-white rounded-2xl p-4 flex flex-col items-center border-2 border-slate-200 shadow-md"
                      >
                        <VocabIllustration word={item.word} className="w-24 h-24" />
                        <span className="mt-1 font-bold text-sm text-slate-800">{item.word}</span>
                      </div>
                    ))}
                  </div>

                  {/* Camera Viewfinder Frame Overlay */}
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <div className="w-48 h-48 border-4 border-orange-500 rounded-2xl relative shadow-[0_0_0_9999px_rgba(15,23,42,0.45)]">
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-orange-600 text-white text-[11px] font-bold px-2.5 py-0.5 rounded">
                        TARGET LENS
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-5 h-5 border-2 border-orange-400/80 rounded-full" />
                      </div>
                    </div>
                  </div>

                  {/* White Camera Flash */}
                  {cameraFlash && (
                    <div className="pointer-events-none absolute inset-0 bg-white z-30 animate-camera-flash" />
                  )}
                </div>

                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={handleSnapPhoto}
                    disabled={Boolean(explanation)}
                    className="px-8 py-4 rounded-2xl bg-orange-600 hover:bg-orange-700 disabled:bg-slate-300 text-white font-extrabold text-lg shadow-md active:scale-95 transition-all cursor-pointer"
                  >
                    SNAP PHOTO!
                  </button>
                </div>

                {polaroids.length > 0 && (
                  <div className="pt-4 border-t border-slate-100">
                    <div className="text-sm font-bold text-slate-700 mb-3">
                      Polaroid Album ({polaroids.length} photos captured)
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {polaroids.slice(-6).map((p) => (
                        <div
                          key={p.id}
                          className="w-28 bg-white border border-slate-200 p-2 pb-3 rounded-lg shadow-sm text-center"
                        >
                          <div className="bg-orange-50 rounded p-2 flex justify-center">
                            <VocabIllustration word={p.word} className="w-16 h-16" />
                          </div>
                          <div className="mt-1.5 font-extrabold text-xs text-slate-900">
                            {p.word}
                          </div>
                          <div className="text-[10px] text-orange-600 font-bold">NICE SHOT!</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* GAME 3: HUNGRY OLLIE FEEDING */}
            {activeGame === 'hungry_ollie' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center py-4">
                <div className="grid grid-cols-2 md:grid-cols-1 gap-4">
                  {currentChoices.slice(0, 2).map((item) => {
                    const isFlying = fedWordId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleFeedOllie(item)}
                        disabled={Boolean(explanation)}
                        className={`p-4 rounded-full aspect-square max-w-[170px] mx-auto w-full bg-amber-50 border-4 border-orange-300 hover:border-orange-500 flex flex-col items-center justify-center shadow-sm transition-transform duration-300 cursor-pointer ${
                          isFlying ? 'translate-x-16 scale-50 opacity-0' : 'hover:scale-105'
                        }`}
                      >
                        <VocabIllustration word={item.word} className="w-20 h-20" />
                      </button>
                    );
                  })}
                </div>

                {/* Center Hungry Ollie */}
                <div className="flex flex-col items-center justify-center bg-sky-50 border-2 border-sky-200 rounded-3xl p-6 text-center">
                  <OllieMascot mood={ollieMood} className="w-40 h-40" />
                  <div className="mt-2 font-extrabold text-lg text-slate-900">
                    {ollieMood === 'eating'
                      ? 'Yummy! Thank you!'
                      : ollieMood === 'oops'
                        ? 'Oops! Not that one!'
                        : `Feed me: "${currentTarget.word}"`}
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-1 gap-4">
                  {currentChoices.slice(2, 4).map((item) => {
                    const isFlying = fedWordId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleFeedOllie(item)}
                        disabled={Boolean(explanation)}
                        className={`p-4 rounded-full aspect-square max-w-[170px] mx-auto w-full bg-amber-50 border-4 border-orange-300 hover:border-orange-500 flex flex-col items-center justify-center shadow-sm transition-transform duration-300 cursor-pointer ${
                          isFlying ? '-translate-x-16 scale-50 opacity-0' : 'hover:scale-105'
                        }`}
                      >
                        <VocabIllustration word={item.word} className="w-20 h-20" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* GAME 4: RAINBOW BRIDGE */}
            {activeGame === 'rainbow_bridge' && (
              <div className="rounded-2xl bg-gradient-to-b from-sky-100 via-sky-200 to-cyan-200 border-2 border-sky-300 p-5 overflow-x-auto">
                <div className="min-w-[640px] grid grid-cols-5 gap-4 items-center">
                  {/* Left Bank */}
                  <div className="bg-lime-100 border-2 border-lime-400 rounded-2xl p-4 flex flex-col items-center justify-center min-h-[260px]">
                    {ollieStep === 0 ? (
                      <OllieMascot mood="happy" className="w-24 h-24 animate-ollie-hop" />
                    ) : (
                      <span className="text-xs font-bold text-lime-800">Start Bank</span>
                    )}
                  </div>

                  {/* 3 Stepping Stone Columns (each with 3 stones) */}
                  {[0, 1, 2].map((colIdx) => {
                    const stones = bridgeRows[colIdx] || [];
                    const isCurrentColumn = colIdx === roundIndex && !explanation;
                    const isCompletedColumn = colIdx < ollieStep && ollieStep <= 3;

                    return (
                      <div key={colIdx} className="flex flex-col gap-3 items-center">
                        <div className="text-xs font-extrabold text-sky-900 bg-white/80 px-2.5 py-0.5 rounded">
                          Step {colIdx + 1}
                        </div>
                        {stones.map((stoneItem) => {
                          const isTargetStone =
                            roundTargets[colIdx] && stoneItem.id === roundTargets[colIdx].id;
                          const ollieOnThisStone =
                            ollieStep === colIdx + 1 && isTargetStone;

                          return (
                            <button
                              key={stoneItem.id}
                              type="button"
                              disabled={!isCurrentColumn}
                              onClick={() => handleStoneClick(colIdx, stoneItem)}
                              className={`relative w-28 h-24 rounded-full border-4 flex flex-col items-center justify-center transition-all ${
                                ollieOnThisStone
                                  ? 'bg-orange-100 border-orange-500 scale-105 shadow-md'
                                  : isCurrentColumn
                                    ? 'bg-white border-amber-400 hover:border-orange-500 hover:scale-105 cursor-pointer shadow'
                                    : isCompletedColumn && isTargetStone
                                      ? 'bg-lime-50 border-lime-500'
                                      : 'bg-white/75 border-slate-300 opacity-75'
                              }`}
                            >
                              {ollieOnThisStone ? (
                                <OllieMascot mood="jumping" className="w-20 h-20 animate-ollie-hop" />
                              ) : (
                                <VocabIllustration word={stoneItem.word} className="w-16 h-16" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    );
                  })}

                  {/* Right Trophy Bank */}
                  <div className="bg-amber-100 border-2 border-amber-400 rounded-2xl p-4 flex flex-col items-center justify-center min-h-[260px] text-center">
                    {ollieStep === 4 ? (
                      <>
                        <OllieMascot mood="celebrating" className="w-24 h-24 animate-ollie-hop" />
                        <span className="mt-2 font-extrabold text-sm text-amber-900">
                          TROPHY WON!
                        </span>
                      </>
                    ) : (
                      <>
                        <div className="text-5xl" aria-hidden="true">
                          🏆
                        </div>
                        <span className="mt-2 text-xs font-extrabold text-amber-900">
                          Victory Trophy
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* Detailed Explanation Card when Answer is Correct */}
        {explanation && !gameFinished && (
          <div className="mt-6 p-5 md:p-6 rounded-2xl bg-emerald-50 border-2 border-emerald-300 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xl md:text-2xl font-extrabold text-emerald-900">
                  {explanation.praise} +{explanation.points} pts
                  {explanation.fastBonus && (
                    <span className="ml-2 text-sm font-bold text-orange-700">
                      (Includes +5 Fast Streak Bonus in {explanation.responseSeconds}s!)
                    </span>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={handleNextRound}
                className="px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-base cursor-pointer whitespace-nowrap"
              >
                {roundIndex + 1 >= TOTAL_ROUNDS ? 'Finish Game' : 'Next Word'}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-5 items-center bg-white rounded-xl p-4 border border-emerald-200">
              <div className="flex justify-center">
                <VocabIllustration word={explanation.vocab.word} className="w-24 h-24" />
              </div>
              <div className="space-y-2">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="text-2xl font-extrabold text-slate-900">
                    {explanation.vocab.word}
                  </span>
                  <span className="font-mono-tabular text-base text-orange-700 font-semibold">
                    {explanation.vocab.ipa}
                  </span>
                  <span className="text-sm font-semibold text-slate-500">
                    {explanation.vocab.pos} · {explanation.vocab.meaningVi}
                  </span>
                  <button
                    type="button"
                    onClick={() => speakText(explanation.vocab.example)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-100 hover:bg-orange-200 text-orange-800 text-xs font-bold cursor-pointer"
                  >
                    <SpeakerIcon className="w-4 h-4" />
                    <span>Read Example</span>
                  </button>
                </div>
                <p className="text-sm text-slate-700">{explanation.vocab.definitionEn}</p>
                <p className="text-base font-medium text-slate-900">
                  Example: {renderHighlightedSentence(explanation.vocab.example, explanation.vocab.word)}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
