import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ModuleKey, SongsStorySubMode, UnitConfig } from '../types';
import {
  KaraokeBeatPlayer,
  playCorrectSound,
  playTrophyFanfare,
  playWrongSound,
  speakPraiseWithLabel,
  speakText,
  speakTryAgain,
  stopSpeaking,
} from '../utils/audioEngine';
import { OllieMascot, SpeakerIcon, VocabIllustration } from './OllieMascot';

interface SongsAndStorySectionProps {
  unit: UnitConfig;
  subMode: SongsStorySubMode;
  onChangeSubMode: (mode: SongsStorySubMode) => void;
  onRecordAnswer: (params: {
    moduleKey: ModuleKey;
    correct: boolean;
    pointsEarned: number;
    fastBonus: boolean;
  }) => void;
  onCompleteModule: (moduleKey: ModuleKey, bonusPoints?: number) => void;
  onOpenReport: () => void;
  completedModules: Record<ModuleKey, boolean>;
}

export const SongsAndStorySection: React.FC<SongsAndStorySectionProps> = ({
  unit,
  subMode,
  onChangeSubMode,
  onRecordAnswer,
  onCompleteModule,
  onOpenReport,
  completedModules,
}) => {
  // Sing-Along state
  const [selectedSongId, setSelectedSongId] = useState<'song_1' | 'song_2'>('song_1');
  const [isKaraokePlaying, setIsKaraokePlaying] = useState(false);
  const [voiceGuideOn, setVoiceGuideOn] = useState(true);
  const [activeVerseIdx, setActiveVerseIdx] = useState<number>(0);
  const [activeLineIdx, setActiveLineIdx] = useState<number>(0);
  const [showSongVideo, setShowSongVideo] = useState(true);
  const [showSongGame, setShowSongGame] = useState(false);

  // Song Lyric Beat Game state
  const songQuizQuestions = unit.songQuizQuestions;
  const [songQuizIdx, setSongQuizIdx] = useState(0);
  const [songQuizDone, setSongQuizDone] = useState(false);
  const [songQuizScore, setSongQuizScore] = useState(0);
  const [songQuizFeedback, setSongQuizFeedback] = useState<string | null>(null);
  const [songQuizWrongShake, setSongQuizWrongShake] = useState(false);
  const songQuizStartRef = useRef<number>(Date.now());

  // Story Retelling state
  const [activeStorySceneIdx, setActiveStorySceneIdx] = useState<number | null>(null);
  const [isTellingFullStory, setIsTellingFullStory] = useState(false);
  const [showStoryVideo, setShowStoryVideo] = useState(true);
  const [showStoryGame, setShowStoryGame] = useState(false);

  // Story Timeline Game state
  const [storyOrderStep, setStoryOrderStep] = useState(1);
  const [placedSceneIds, setPlacedSceneIds] = useState<number[]>([]);
  const [shuffledScenes, setShuffledScenes] = useState(() =>
    [...unit.story.scenes].sort(() => Math.random() - 0.5)
  );
  const [storyGameScore, setStoryGameScore] = useState(0);
  const [storyGameFeedback, setStoryGameFeedback] = useState<string | null>(null);
  const [storyGameShake, setStoryGameShake] = useState(false);
  const [storyGameDone, setStoryGameDone] = useState(false);
  const storyGameStartRef = useRef<number>(Date.now());

  const beatPlayerRef = useRef<KaraokeBeatPlayer | null>(null);
  const karaokeCancelRef = useRef(false);
  const storyCancelRef = useRef(false);

  const selectedSong = useMemo(
    () => unit.songs.find((s) => s.id === selectedSongId) || unit.songs[0],
    [unit.songs, selectedSongId]
  );

  // Reset playback & mini-games cleanly whenever switching Unit
  useEffect(() => {
    karaokeCancelRef.current = true;
    storyCancelRef.current = true;
    beatPlayerRef.current?.stop();
    stopSpeaking();
    setSelectedSongId('song_1');
    setIsKaraokePlaying(false);
    setActiveVerseIdx(0);
    setActiveLineIdx(0);
    setShowSongGame(false);
    setSongQuizIdx(0);
    setSongQuizDone(false);
    setSongQuizScore(0);
    setSongQuizFeedback(null);
    setIsTellingFullStory(false);
    setActiveStorySceneIdx(null);
    setShowStoryGame(false);
    setStoryOrderStep(1);
    setPlacedSceneIds([]);
    setShuffledScenes([...unit.story.scenes].sort(() => Math.random() - 0.5));
    setStoryGameScore(0);
    setStoryGameFeedback(null);
    setStoryGameDone(false);
  }, [unit.id, unit.story.scenes]);

  useEffect(() => {
    beatPlayerRef.current = new KaraokeBeatPlayer();
    return () => {
      karaokeCancelRef.current = true;
      storyCancelRef.current = true;
      beatPlayerRef.current?.stop();
      stopSpeaking();
    };
  }, []);

  const stopKaraoke = () => {
    karaokeCancelRef.current = true;
    beatPlayerRef.current?.stop();
    stopSpeaking();
    setIsKaraokePlaying(false);
  };

  const startKaraoke = () => {
    if (isKaraokePlaying) {
      stopKaraoke();
      return;
    }

    karaokeCancelRef.current = false;
    setIsKaraokePlaying(true);
    setActiveVerseIdx(0);
    setActiveLineIdx(0);
    beatPlayerRef.current?.start(`${unit.id}_${selectedSong.id}`, selectedSong.tempoBpm);

    const flatSteps: { vIdx: number; lIdx: number; text: string }[] = [];
    selectedSong.verses.forEach((v, vIdx) => {
      v.lines.forEach((line, lIdx) => {
        flatSteps.push({ vIdx, lIdx, text: line });
      });
    });

    const playStep = (stepIndex: number) => {
      if (karaokeCancelRef.current || stepIndex >= flatSteps.length) {
        if (!karaokeCancelRef.current) {
          stopKaraoke();
          playCorrectSound();
          speakPraiseWithLabel('Awesome! Love it!');
          onCompleteModule(selectedSong.id, 15);
        }
        return;
      }

      const item = flatSteps[stepIndex];
      setActiveVerseIdx(item.vIdx);
      setActiveLineIdx(item.lIdx);

      if (voiceGuideOn) {
        speakText(item.text, {
          rate: 0.94,
          pitch: 1.08,
          onEnd: () => {
            if (!karaokeCancelRef.current) {
              window.setTimeout(() => playStep(stepIndex + 1), 220);
            }
          },
        });
      } else {
        window.setTimeout(() => playStep(stepIndex + 1), 1900);
      }
    };

    playStep(0);
  };

  // Song Quiz Handlers (speaks full real song line with target word!)
  const openSongGame = () => {
    stopKaraoke();
    setShowSongGame(true);
    setSongQuizIdx(0);
    setSongQuizDone(false);
    setSongQuizScore(0);
    setSongQuizFeedback(null);
    songQuizStartRef.current = Date.now();
    speakText(songQuizQuestions[0].fullLine);
  };

  const handleAnswerSongQuiz = (chosenWord: string) => {
    if (songQuizDone || songQuizFeedback) return;
    const currentQ = songQuizQuestions[songQuizIdx];
    const elapsed = Date.now() - songQuizStartRef.current;
    const isFast = elapsed < 5000;

    if (chosenWord === currentQ.answerWord) {
      const pts = 10 + (isFast ? 5 : 0);
      playCorrectSound();
      const praise = speakPraiseWithLabel();
      setSongQuizScore((s) => s + pts);
      setSongQuizFeedback(
        `${praise} +${pts} pts! "${currentQ.fullLine}"${isFast ? ' (Fast Streak +5!)' : ''}`
      );
      onRecordAnswer({
        moduleKey: 'song_game',
        correct: true,
        pointsEarned: pts,
        fastBonus: isFast,
      });
    } else {
      playWrongSound();
      speakTryAgain();
      setSongQuizWrongShake(true);
      onRecordAnswer({
        moduleKey: 'song_game',
        correct: false,
        pointsEarned: 0,
        fastBonus: false,
      });
      setTimeout(() => setSongQuizWrongShake(false), 450);
    }
  };

  const handleNextSongQuiz = () => {
    const next = songQuizIdx + 1;
    if (next >= songQuizQuestions.length) {
      setSongQuizDone(true);
      setSongQuizFeedback(null);
      onCompleteModule('song_game');
      playTrophyFanfare();
    } else {
      setSongQuizIdx(next);
      setSongQuizFeedback(null);
      songQuizStartRef.current = Date.now();
      const q = songQuizQuestions[next];
      speakText(q.fullLine);
    }
  };

  // Story Retelling Handlers
  const stopStoryPlayback = () => {
    storyCancelRef.current = true;
    setIsTellingFullStory(false);
    setActiveStorySceneIdx(null);
    stopSpeaking();
  };

  const speakSingleScene = (idx: number) => {
    stopStoryPlayback();
    const scene = unit.story.scenes[idx];
    setActiveStorySceneIdx(idx);
    speakText(scene.lines.join(' '), {
      rate: 0.9,
      onEnd: () => {
        setActiveStorySceneIdx(null);
      },
    });
  };

  const tellFullStory = () => {
    if (isTellingFullStory) {
      stopStoryPlayback();
      return;
    }

    storyCancelRef.current = false;
    setIsTellingFullStory(true);

    const readScene = (idx: number) => {
      if (storyCancelRef.current || idx >= unit.story.scenes.length) {
        if (!storyCancelRef.current) {
          setIsTellingFullStory(false);
          setActiveStorySceneIdx(null);
          playCorrectSound();
          speakPraiseWithLabel('Well done!');
          onCompleteModule('story_retelling', 15);
        }
        return;
      }

      setActiveStorySceneIdx(idx);
      speakText(unit.story.scenes[idx].lines.join(' '), {
        rate: 0.9,
        onEnd: () => {
          if (!storyCancelRef.current) {
            window.setTimeout(() => readScene(idx + 1), 450);
          }
        },
      });
    };

    readScene(0);
  };

  // Story Timeline Game Handlers
  const resetStoryGame = () => {
    setStoryOrderStep(1);
    setPlacedSceneIds([]);
    setShuffledScenes([...unit.story.scenes].sort(() => Math.random() - 0.5));
    setStoryGameScore(0);
    setStoryGameFeedback(null);
    setStoryGameDone(false);
    storyGameStartRef.current = Date.now();
  };

  const handlePickStorySceneOrder = (sceneId: number) => {
    if (storyGameDone || placedSceneIds.includes(sceneId)) return;
    const elapsed = Date.now() - storyGameStartRef.current;
    const isFast = elapsed < 5000;

    if (sceneId === storyOrderStep) {
      const pts = 10 + (isFast ? 5 : 0);
      playCorrectSound();
      const praise = speakPraiseWithLabel();
      setPlacedSceneIds((prev) => [...prev, sceneId]);
      setStoryGameScore((s) => s + pts);
      setStoryGameFeedback(
        `${praise} +${pts} pts! Scene ${sceneId} is in the right spot!${isFast ? ' (Fast Streak +5!)' : ''}`
      );
      onRecordAnswer({
        moduleKey: 'story_game',
        correct: true,
        pointsEarned: pts,
        fastBonus: isFast,
      });

      storyGameStartRef.current = Date.now();
      if (storyOrderStep >= unit.story.scenes.length) {
        setStoryGameDone(true);
        onCompleteModule('story_game');
        playTrophyFanfare();
      } else {
        setStoryOrderStep(storyOrderStep + 1);
      }
    } else {
      playWrongSound();
      speakTryAgain();
      setStoryGameShake(true);
      setStoryGameFeedback(`Oooop... Try again! Which part happens in Step ${storyOrderStep}?`);
      onRecordAnswer({
        moduleKey: 'story_game',
        correct: false,
        pointsEarned: 0,
        fastBonus: false,
      });
      setTimeout(() => setStoryGameShake(false), 450);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Room Tab Switcher: Sing-Along vs Story Retelling */}
      <div className="bg-white border-2 border-sky-200 rounded-3xl p-4 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              stopStoryPlayback();
              onChangeSubMode('sing_along');
            }}
            className={`px-6 py-3.5 rounded-2xl font-extrabold text-base md:text-lg transition-all cursor-pointer whitespace-nowrap ${
              subMode === 'sing_along'
                ? 'bg-orange-500 text-white shadow-md scale-[1.02]'
                : 'bg-sky-50 text-sky-900 hover:bg-sky-100 border border-sky-200'
            }`}
          >
            🎤 Sing-Along
          </button>
          <button
            type="button"
            onClick={() => {
              stopKaraoke();
              onChangeSubMode('story_retelling');
            }}
            className={`px-6 py-3.5 rounded-2xl font-extrabold text-base md:text-lg transition-all cursor-pointer whitespace-nowrap ${
              subMode === 'story_retelling'
                ? 'bg-sky-600 text-white shadow-md scale-[1.02]'
                : 'bg-amber-50 text-amber-900 hover:bg-amber-100 border border-amber-200'
            }`}
          >
            📖 Story Retelling
          </button>
        </div>

        <div className="text-sm font-bold text-slate-600">
          {unit.title} · Bright Karaoke &amp; Story Studio
        </div>
      </div>

      {/* ROOM 1: SING-ALONG ROOM */}
      {subMode === 'sing_along' ? (
        <div className="space-y-6">
          {/* Song Picker + Mini-Game Switch */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {unit.songs.map((song, idx) => {
              const isSelected = !showSongGame && selectedSongId === song.id;
              return (
                <button
                  key={song.id}
                  type="button"
                  onClick={() => {
                    stopKaraoke();
                    setShowSongGame(false);
                    setSelectedSongId(song.id);
                    setActiveVerseIdx(0);
                    setActiveLineIdx(0);
                  }}
                  className={`p-5 rounded-3xl border-2 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-orange-500 text-white border-orange-600 shadow-md'
                      : 'bg-white text-slate-900 border-sky-200 hover:border-orange-400'
                  }`}
                >
                  <div className="text-3xl mb-1" aria-hidden="true">
                    {song.iconEmoji}
                  </div>
                  <div className="font-extrabold text-lg">
                    Song {idx + 1}: {song.title}
                  </div>
                  <div
                    className={`text-xs mt-1 font-semibold ${
                      isSelected ? 'text-orange-100' : 'text-slate-500'
                    }`}
                  >
                    {completedModules[song.id]
                      ? 'Completed · Ready to sing again'
                      : 'Karaoke & YouTube Video'}
                  </div>
                </button>
              );
            })}

            <button
              type="button"
              onClick={openSongGame}
              className={`p-5 rounded-3xl border-2 text-left transition-all cursor-pointer ${
                showSongGame
                  ? 'bg-lime-400 text-slate-950 border-lime-500 shadow-md'
                  : 'bg-yellow-100 text-slate-900 border-yellow-300 hover:bg-yellow-200'
              }`}
            >
              <div className="text-3xl mb-1" aria-hidden="true">
                🎯🎵
              </div>
              <div className="font-extrabold text-lg">Song Game: Lyric Beat Match</div>
              <div className="text-xs mt-1 font-semibold text-slate-700">
                {completedModules.song_game
                  ? 'Completed · Play again for fun!'
                  : 'Listen to the song lyric & tap the matching word'}
              </div>
            </button>
          </div>

          {/* SONG QUIZ MINI-GAME */}
          {showSongGame ? (
            <div
              className={`bg-white border-4 border-yellow-400 rounded-3xl p-6 md:p-8 shadow-sm space-y-6 ${
                songQuizWrongShake ? 'animate-wrong-shake border-red-500' : ''
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-sky-700">
                    Sing-Along Mini-Game · {songQuizQuestions[songQuizIdx]?.songTitle}
                  </div>
                  <h3 className="text-2xl font-extrabold text-slate-900 mt-1">
                    Lyric Beat Match ({songQuizIdx + 1}/{songQuizQuestions.length})
                  </h3>
                </div>
                <div className="text-2xl font-extrabold text-orange-600 tabular-nums">
                  {songQuizScore} pts
                </div>
              </div>

              {songQuizDone ? (
                <div className="text-center py-8 bg-yellow-50 rounded-3xl border-2 border-yellow-300">
                  <div className="flex justify-center mb-3">
                    <OllieMascot mood="celebrating" className="w-28 h-28 animate-ollie-hop" />
                  </div>
                  <h4 className="text-2xl font-extrabold text-slate-900">Superstar Singer!</h4>
                  <p className="text-slate-700 mt-2">
                    You finished Lyric Beat Match with{' '}
                    <strong className="text-orange-600 tabular-nums">{songQuizScore} points</strong>!
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={openSongGame}
                      className="px-6 py-3.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold cursor-pointer"
                    >
                      Play Again
                    </button>
                    <button
                      type="button"
                      onClick={onOpenReport}
                      className="px-6 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-extrabold cursor-pointer"
                    >
                      View Report Card
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="bg-sky-50 border-2 border-sky-200 rounded-3xl p-6 text-center space-y-4">
                    <button
                      type="button"
                      onClick={() => speakText(songQuizQuestions[songQuizIdx].fullLine)}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-extrabold cursor-pointer"
                    >
                      <SpeakerIcon className="w-5 h-5" />
                      <span>Listen Lyric</span>
                    </button>
                    <p className="text-2xl md:text-3xl font-extrabold text-slate-900 leading-snug">
                      {songQuizQuestions[songQuizIdx].promptLine}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {songQuizQuestions[songQuizIdx].options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleAnswerSongQuiz(opt)}
                        disabled={Boolean(songQuizFeedback)}
                        className="p-4 rounded-3xl bg-white border-4 border-orange-200 hover:border-orange-500 hover:bg-orange-50 flex flex-col items-center gap-2 transition-all cursor-pointer"
                      >
                        <VocabIllustration word={opt} className="w-20 h-20" />
                        <span className="text-lg font-extrabold text-slate-900">{opt}</span>
                      </button>
                    ))}
                  </div>

                  {songQuizFeedback && (
                    <div className="p-5 rounded-2xl bg-lime-100 border-2 border-lime-400 flex flex-wrap items-center justify-between gap-4">
                      <span className="text-lg font-extrabold text-slate-900">
                        {songQuizFeedback}
                      </span>
                      <button
                        type="button"
                        onClick={handleNextSongQuiz}
                        className="px-6 py-3 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold cursor-pointer"
                      >
                        Next Lyric
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          ) : (
            /* KARAOKE MINI-STUDIO */
            <div className="bg-white border-4 border-orange-300 rounded-3xl p-5 md:p-7 shadow-sm space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 bg-gradient-to-r from-orange-500 via-amber-500 to-sky-500 text-white rounded-3xl p-5">
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-yellow-100">
                    Karaoke Mini-Studio · {selectedSong.tempoBpm} BPM
                  </div>
                  <h3 className="text-2xl md:text-3xl font-extrabold mt-0.5">
                    🎶 {selectedSong.title}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setVoiceGuideOn((v) => !v)}
                    className={`px-4 py-3 rounded-2xl font-extrabold text-sm transition-colors cursor-pointer whitespace-nowrap ${
                      voiceGuideOn
                        ? 'bg-yellow-300 text-slate-950'
                        : 'bg-white/20 text-white hover:bg-white/30'
                    }`}
                  >
                    {voiceGuideOn ? '🗣️ Voice Guide: ON' : '🎵 Music Only: SOLO'}
                  </button>

                  <button
                    type="button"
                    onClick={startKaraoke}
                    className={`px-6 py-3.5 rounded-2xl font-extrabold text-base shadow-md transition-transform active:scale-95 cursor-pointer whitespace-nowrap ${
                      isKaraokePlaying
                        ? 'bg-red-600 hover:bg-red-700 text-white'
                        : 'bg-white text-orange-700 hover:bg-yellow-100'
                    }`}
                  >
                    {isKaraokePlaying ? '⏹ Stop Karaoke' : '▶️ Play Karaoke Beat'}
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowSongVideo((v) => !v)}
                    className="px-4 py-3 rounded-2xl bg-sky-700 hover:bg-sky-800 text-white font-bold text-sm cursor-pointer whitespace-nowrap"
                  >
                    {showSongVideo ? 'Hide Video' : 'Show Video'}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {showSongVideo && (
                  <div className="lg:col-span-5 space-y-3">
                    <div className="aspect-video rounded-2xl overflow-hidden border-2 border-sky-200 bg-slate-900 shadow-sm">
                      <iframe
                        src={`https://www.youtube.com/embed/${selectedSong.youtubeId}`}
                        title={selectedSong.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full border-0"
                      />
                    </div>
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-600 px-1">
                      <span>Official Song Video</span>
                      <a
                        href={selectedSong.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sky-700 underline hover:text-sky-900"
                      >
                        Open on YouTube
                      </a>
                    </div>
                  </div>
                )}

                <div className={`${showSongVideo ? 'lg:col-span-7' : 'lg:col-span-12'} space-y-4`}>
                  {selectedSong.verses.map((verse, vIdx) => {
                    const isActiveVerse = isKaraokePlaying && activeVerseIdx === vIdx;
                    const verseText = verse.lines.join(' ');

                    return (
                      <div
                        key={verse.id}
                        className={`rounded-3xl p-5 border-2 transition-all ${
                          isActiveVerse
                            ? 'bg-yellow-100 border-orange-500 shadow-md scale-[1.01]'
                            : 'bg-sky-50/60 border-sky-200'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                          <div className="flex items-center gap-3">
                            <span
                              className={`text-3xl ${isActiveVerse ? 'animate-bounce' : ''}`}
                              aria-hidden="true"
                            >
                              {verse.emoji}
                            </span>
                            <span className="font-extrabold text-lg text-slate-900">
                              Verse {vIdx + 1}: {verse.keyword}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                stopKaraoke();
                                speakText(verseText);
                              }}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm cursor-pointer"
                            >
                              <SpeakerIcon className="w-4 h-4" />
                              <span>Listen</span>
                            </button>
                          </div>
                        </div>

                        <div className="space-y-1.5 pl-1">
                          {verse.lines.map((line, lIdx) => {
                            const isCurrentLine = isActiveVerse && activeLineIdx === lIdx;
                            return (
                              <p
                                key={lIdx}
                                className={`text-lg md:text-xl font-bold transition-colors px-2 py-0.5 rounded-lg ${
                                  isCurrentLine ? 'bg-orange-500 text-white' : 'text-slate-800'
                                }`}
                              >
                                {line}
                              </p>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* ROOM 2: STORY RETELLING ROOM */
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 bg-white border-2 border-sky-200 rounded-3xl p-4 shadow-sm">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setShowStoryGame(false)}
                className={`px-6 py-3 rounded-2xl font-extrabold text-base cursor-pointer transition-all ${
                  !showStoryGame
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'bg-sky-50 text-sky-900 hover:bg-sky-100'
                }`}
              >
                📖 Story Timeline: {unit.story.title}
              </button>
              <button
                type="button"
                onClick={() => {
                  stopStoryPlayback();
                  resetStoryGame();
                  setShowStoryGame(true);
                }}
                className={`px-6 py-3 rounded-2xl font-extrabold text-base cursor-pointer transition-all ${
                  showStoryGame
                    ? 'bg-lime-400 text-slate-950 shadow-sm'
                    : 'bg-yellow-100 text-slate-900 hover:bg-yellow-200'
                }`}
              >
                🧩 Story Order Game
              </button>
            </div>

            {!showStoryGame && (
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowStoryVideo((v) => !v)}
                  className="px-4 py-2.5 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-sm cursor-pointer"
                >
                  {showStoryVideo ? 'Hide Story Video' : 'Show Story Video'}
                </button>
                <button
                  type="button"
                  onClick={tellFullStory}
                  className={`px-6 py-3 rounded-2xl font-extrabold text-base cursor-pointer ${
                    isTellingFullStory
                      ? 'bg-red-600 text-white'
                      : 'bg-orange-500 hover:bg-orange-600 text-white shadow-sm'
                  }`}
                >
                  {isTellingFullStory ? '⏹ Stop Story' : '🔊 Tell Full Story'}
                </button>
              </div>
            )}
          </div>

          {showStoryGame ? (
            /* STORY TIMELINE ORDER GAME */
            <div
              className={`bg-white border-4 border-lime-400 rounded-3xl p-6 md:p-8 shadow-sm space-y-6 ${
                storyGameShake ? 'animate-wrong-shake border-red-500' : ''
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-2xl font-extrabold text-slate-900">
                    🧩 Put &ldquo;{unit.story.title}&rdquo; in Order!
                  </h3>
                  <p className="text-slate-600 font-medium mt-1">
                    {storyGameDone
                      ? 'You put the entire story timeline in order!'
                      : `Tap the story card that comes in Step ${storyOrderStep} of ${unit.story.scenes.length}!`}
                  </p>
                </div>
                <div className="text-2xl font-extrabold text-orange-600 tabular-nums">
                  {storyGameScore} pts
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {unit.story.scenes.map((_, i) => {
                  const slot = i + 1;
                  const placed = unit.story.scenes.find(
                    (s) => s.id === slot && placedSceneIds.includes(s.id)
                  );
                  return (
                    <div
                      key={slot}
                      className={`p-4 rounded-2xl border-2 min-h-[116px] flex flex-col items-center justify-center text-center ${
                        placed
                          ? 'bg-lime-100 border-lime-500'
                          : slot === storyOrderStep
                            ? 'bg-yellow-50 border-orange-400 border-dashed'
                            : 'bg-slate-50 border-slate-200 border-dashed'
                      }`}
                    >
                      <div className="text-xs font-extrabold uppercase text-slate-500">
                        Step {slot}
                      </div>
                      {placed ? (
                        <>
                          <div className="text-3xl my-1" aria-hidden="true">
                            {placed.emojis.join(' ')}
                          </div>
                          <div className="font-extrabold text-sm text-slate-900">
                            {placed.title}
                          </div>
                        </>
                      ) : (
                        <div className="text-sm font-bold text-slate-400 mt-2">Waiting...</div>
                      )}
                    </div>
                  );
                })}
              </div>

              {storyGameFeedback && (
                <div className="p-4 rounded-2xl bg-sky-50 border-2 border-sky-300 font-extrabold text-slate-900">
                  {storyGameFeedback}
                </div>
              )}

              {storyGameDone ? (
                <div className="text-center py-6 bg-lime-50 rounded-3xl border-2 border-lime-300">
                  <div className="flex justify-center mb-2">
                    <OllieMascot mood="celebrating" className="w-28 h-28 animate-ollie-hop" />
                  </div>
                  <h4 className="text-2xl font-extrabold text-slate-900">Amazing Storyteller!</h4>
                  <div className="mt-4 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={resetStoryGame}
                      className="px-6 py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold cursor-pointer"
                    >
                      Play Again
                    </button>
                    <button
                      type="button"
                      onClick={onOpenReport}
                      className="px-6 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-extrabold cursor-pointer"
                    >
                      View Report Card
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {shuffledScenes.map((scene) => {
                    const isUsed = placedSceneIds.includes(scene.id);
                    return (
                      <button
                        key={scene.id}
                        type="button"
                        disabled={isUsed}
                        onClick={() => handlePickStorySceneOrder(scene.id)}
                        className={`p-5 rounded-3xl border-3 text-left transition-all ${
                          isUsed
                            ? 'bg-slate-100 border-slate-200 opacity-40 cursor-default'
                            : 'bg-white border-sky-300 hover:border-orange-500 hover:bg-orange-50/40 cursor-pointer shadow-sm'
                        }`}
                      >
                        <div className="text-4xl mb-2" aria-hidden="true">
                          {scene.emojis.join(' ')}
                        </div>
                        <div className="space-y-1">
                          {scene.lines.map((line, i) => (
                            <p key={i} className="text-base font-bold text-slate-900">
                              {line}
                            </p>
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            /* STORY TIMELINE & RETELLING STUDIO */
            <div className="space-y-6">
              {showStoryVideo && (
                <div className="bg-white border-4 border-sky-300 rounded-3xl p-5 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <h3 className="text-xl font-extrabold text-slate-900">
                      🎬 Story Video: {unit.story.title}
                    </h3>
                    <a
                      href={unit.story.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-sky-700 underline"
                    >
                      Open on YouTube
                    </a>
                  </div>
                  <div className="max-w-2xl mx-auto aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-slate-200">
                    <iframe
                      src={`https://www.youtube.com/embed/${unit.story.youtubeId}`}
                      title={unit.story.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {unit.story.scenes.map((scene, idx) => {
                  const isActive = activeStorySceneIdx === idx;

                  return (
                    <div
                      key={scene.id}
                      className={`rounded-3xl p-6 border-4 transition-all ${scene.bgTone} ${
                        isActive ? 'ring-4 ring-orange-400 scale-[1.01] shadow-lg' : 'shadow-sm'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <div className="font-extrabold text-sm uppercase tracking-wider text-slate-700">
                          Scene {scene.id} · {scene.title}
                        </div>
                        <div className="text-4xl" aria-hidden="true">
                          {scene.emojis.join(' ')}
                        </div>
                      </div>

                      <div className="bg-white rounded-2xl p-4 border border-slate-200/80 space-y-1.5 mb-5">
                        {scene.lines.map((line, lIdx) => (
                          <p key={lIdx} className="text-lg font-bold text-slate-900 leading-snug">
                            {line}
                          </p>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => speakSingleScene(idx)}
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-base cursor-pointer shadow-sm"
                        >
                          <SpeakerIcon className="w-5 h-5" />
                          <span>Speak</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
