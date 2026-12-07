import React, { useEffect, useState } from 'react';
import { createModulesForUnit, UNIT1_CONFIG } from './data/unit1Data';
import { UNIT2_CONFIG } from './data/unit2Data';
import { UNIT3_CONFIG } from './data/unit3Data';
import { UNIT4_CONFIG } from './data/unit4Data';
import { UNIT5_CONFIG } from './data/unit5Data';
import { UNIT6_CONFIG } from './data/unit6Data';
import { UNIT7_CONFIG } from './data/unit7Data';
import { UNIT8_CONFIG } from './data/unit8Data';
import { OllieLogo } from './components/OllieMascot';
import { ReportCardSection } from './components/ReportCardSection';
import { SongsAndStorySection } from './components/SongsAndStorySection';
import { VocabularySection } from './components/VocabularySection';
import { OllieChatWidget } from './components/OllieChatWidget';
import {
  MainTopic,
  ModuleKey,
  PolaroidPhoto,
  PracticeGameId,
  SessionStats,
  SongsStorySubMode,
  StudentProfile,
  UnitConfig,
  UnitId,
  VocabSubMode,
} from './types';
import { stopSpeaking } from './utils/audioEngine';

const STORAGE_KEY_STUDENT = 'ollie_student_v2';
const STORAGE_KEY_STATS = 'ollie_units_stats_v2';

const UNITS: Record<UnitId, UnitConfig> = {
  unit1: UNIT1_CONFIG,
  unit2: UNIT2_CONFIG,
  unit3: UNIT3_CONFIG,
  unit4: UNIT4_CONFIG,
  unit5: UNIT5_CONFIG,
  unit6: UNIT6_CONFIG,
  unit7: UNIT7_CONFIG,
  unit8: UNIT8_CONFIG,
};

function createInitialStatsForUnit(unit: UnitConfig): SessionStats {
  return {
    totalScore: 0,
    totalCorrect: 0,
    totalMistakes: 0,
    currentStreak: 0,
    bestStreak: 0,
    fastBonusCount: 0,
    modules: createModulesForUnit(unit),
    polaroids: [],
  };
}

function createInitialAllStats(): Record<UnitId, SessionStats> {
  return {
    unit1: createInitialStatsForUnit(UNIT1_CONFIG),
    unit2: createInitialStatsForUnit(UNIT2_CONFIG),
    unit3: createInitialStatsForUnit(UNIT3_CONFIG),
    unit4: createInitialStatsForUnit(UNIT4_CONFIG),
    unit5: createInitialStatsForUnit(UNIT5_CONFIG),
    unit6: createInitialStatsForUnit(UNIT6_CONFIG),
    unit7: createInitialStatsForUnit(UNIT7_CONFIG),
    unit8: createInitialStatsForUnit(UNIT8_CONFIG),
  };
}

function createDefaultStudent(): StudentProfile {
  return {
    name: 'Student',
    className: 'Grade 2',
    signedInAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
}

export default function App() {
  const [student, setStudent] = useState<StudentProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_STUDENT);
      if (saved) {
        const parsed = JSON.parse(saved) as StudentProfile;
        if (parsed?.name) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return createDefaultStudent();
  });

  const [allStats, setAllStats] = useState<Record<UnitId, SessionStats>>(() => {
    const defaults = createInitialAllStats();
    try {
      const saved = localStorage.getItem(STORAGE_KEY_STATS);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<Record<UnitId, SessionStats>>;
        return {
          unit1: parsed.unit1
            ? {
                ...defaults.unit1,
                ...parsed.unit1,
                modules: { ...defaults.unit1.modules, ...(parsed.unit1.modules || {}) },
              }
            : defaults.unit1,
          unit2: parsed.unit2
            ? {
                ...defaults.unit2,
                ...parsed.unit2,
                modules: { ...defaults.unit2.modules, ...(parsed.unit2.modules || {}) },
              }
            : defaults.unit2,
          unit3: parsed.unit3
            ? {
                ...defaults.unit3,
                ...parsed.unit3,
                modules: { ...defaults.unit3.modules, ...(parsed.unit3.modules || {}) },
              }
            : defaults.unit3,
          unit4: parsed.unit4
            ? {
                ...defaults.unit4,
                ...parsed.unit4,
                modules: { ...defaults.unit4.modules, ...(parsed.unit4.modules || {}) },
              }
            : defaults.unit4,
          unit5: parsed.unit5
            ? {
                ...defaults.unit5,
                ...parsed.unit5,
                modules: { ...defaults.unit5.modules, ...(parsed.unit5.modules || {}) },
              }
            : defaults.unit5,
          unit6: parsed.unit6
            ? {
                ...defaults.unit6,
                ...parsed.unit6,
                modules: { ...defaults.unit6.modules, ...(parsed.unit6.modules || {}) },
              }
            : defaults.unit6,
          unit7: parsed.unit7
            ? {
                ...defaults.unit7,
                ...parsed.unit7,
                modules: { ...defaults.unit7.modules, ...(parsed.unit7.modules || {}) },
              }
            : defaults.unit7,
          unit8: parsed.unit8
            ? {
                ...defaults.unit8,
                ...parsed.unit8,
                modules: { ...defaults.unit8.modules, ...(parsed.unit8.modules || {}) },
              }
            : defaults.unit8,
        };
      }
    } catch {
      // ignore storage errors
    }
    return defaults;
  });

  const [activeUnitId, setActiveUnitId] = useState<UnitId>('unit1');
  const [activeTopic, setActiveTopic] = useState<MainTopic>('vocabulary');
  const [vocabSubMode, setVocabSubMode] = useState<VocabSubMode>('learn');
  const [activeGame, setActiveGame] = useState<PracticeGameId>('flashlight');
  const [songsStorySubMode, setSongsStorySubMode] = useState<SongsStorySubMode>('sing_along');

  const activeUnit = UNITS[activeUnitId];
  const stats = allStats[activeUnitId];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_STUDENT, JSON.stringify(student));
    } catch {
      // ignore iframe storage restrictions
    }
  }, [student]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_STATS, JSON.stringify(allStats));
    } catch {
      // ignore iframe storage restrictions
    }
  }, [allStats]);

  const handleSwitchUnit = (nextUnitId: UnitId) => {
    if (nextUnitId === activeUnitId) return;
    stopSpeaking();
    setActiveUnitId(nextUnitId);
  };

  const handleUpdateStudent = (name: string, className: string) => {
    setStudent((prev) => ({
      name: name.trim() || 'Student',
      className: className.trim() || 'Grade 2',
      signedInAt: prev.signedInAt,
    }));
  };

  const handleRecordAnswer = ({
    moduleKey,
    correct,
    pointsEarned,
    fastBonus,
  }: {
    moduleKey: ModuleKey;
    correct: boolean;
    pointsEarned: number;
    fastBonus: boolean;
  }) => {
    setAllStats((prevAll) => {
      const prev = prevAll[activeUnitId];
      const mod = prev.modules[moduleKey];
      const nextStreak = correct ? (fastBonus ? prev.currentStreak + 1 : prev.currentStreak) : 0;
      const nextBest = Math.max(prev.bestStreak, nextStreak);

      return {
        ...prevAll,
        [activeUnitId]: {
          ...prev,
          totalScore: prev.totalScore + pointsEarned,
          totalCorrect: prev.totalCorrect + (correct ? 1 : 0),
          totalMistakes: prev.totalMistakes + (correct ? 0 : 1),
          currentStreak: nextStreak,
          bestStreak: nextBest,
          fastBonusCount: prev.fastBonusCount + (correct && fastBonus ? 1 : 0),
          modules: {
            ...prev.modules,
            [moduleKey]: {
              ...mod,
              score: mod.score + pointsEarned,
              mistakes: mod.mistakes + (correct ? 0 : 1),
              attempts: mod.attempts + 1,
              lastUpdated: new Date().toLocaleTimeString(),
            },
          },
        },
      };
    });
  };

  const handleCompleteModule = (moduleKey: ModuleKey, bonusPoints = 0) => {
    setAllStats((prevAll) => {
      const prev = prevAll[activeUnitId];
      const mod = prev.modules[moduleKey];
      const addPts = mod.done ? 0 : bonusPoints;
      return {
        ...prevAll,
        [activeUnitId]: {
          ...prev,
          totalScore: prev.totalScore + addPts,
          modules: {
            ...prev.modules,
            [moduleKey]: {
              ...mod,
              done: true,
              score: mod.score + addPts,
              lastUpdated: new Date().toLocaleTimeString(),
            },
          },
        },
      };
    });
  };

  const handleSavePolaroid = (photo: PolaroidPhoto) => {
    setAllStats((prevAll) => ({
      ...prevAll,
      [activeUnitId]: {
        ...prevAll[activeUnitId],
        polaroids: [...prevAll[activeUnitId].polaroids, photo],
      },
    }));
  };

  const handleResetSession = () => {
    setAllStats((prevAll) => ({
      ...prevAll,
      [activeUnitId]: createInitialStatsForUnit(activeUnit),
    }));
  };

  const completedModulesMap = Object.fromEntries(
    Object.entries(stats.modules).map(([k, v]) => [k, (v as SessionStats['modules'][ModuleKey]).done])
  ) as Record<ModuleKey, boolean>;

  const completedCount = Object.values(completedModulesMap).filter(Boolean).length;
  const totalModules = Object.keys(completedModulesMap).length;

  const totalCombinedScore =
    allStats.unit1.totalScore +
    allStats.unit2.totalScore +
    allStats.unit3.totalScore +
    allStats.unit4.totalScore +
    allStats.unit5.totalScore +
    allStats.unit6.totalScore +
    allStats.unit7.totalScore +
    allStats.unit8.totalScore;

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 flex flex-col">
      {/* Top Bar Contract: Brand Logo — Nav links — 1 Primary Action */}
      <header className="no-print bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-2.5 flex items-center justify-between gap-4">
          {/* Zone 1: Ollie Mascot Logo & Title */}
          <button
            type="button"
            onClick={() => setActiveTopic('vocabulary')}
            className="flex items-center gap-2.5 text-lg md:text-xl font-extrabold tracking-tight text-orange-700 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <OllieLogo className="w-9 h-9 shrink-0" />
            <span>Learn with Ollie 2</span>
          </button>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-bold text-slate-600">
            <button
              type="button"
              onClick={() => {
                setActiveTopic('vocabulary');
                setVocabSubMode('learn');
              }}
              className={`hover:text-orange-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTopic === 'vocabulary' && vocabSubMode === 'learn'
                  ? 'text-orange-700 underline underline-offset-4'
                  : ''
              }`}
            >
              Flashcards
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTopic('vocabulary');
                setVocabSubMode('practice');
              }}
              className={`hover:text-orange-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTopic === 'vocabulary' && vocabSubMode === 'practice'
                  ? 'text-orange-700 underline underline-offset-4'
                  : ''
              }`}
            >
              Games
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTopic('songs_story');
                setSongsStorySubMode('sing_along');
              }}
              className={`hover:text-orange-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTopic === 'songs_story' && songsStorySubMode === 'sing_along'
                  ? 'text-orange-700 underline underline-offset-4'
                  : ''
              }`}
            >
              Sing-Along
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTopic('songs_story');
                setSongsStorySubMode('story_retelling');
              }}
              className={`hover:text-orange-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTopic === 'songs_story' && songsStorySubMode === 'story_retelling'
                  ? 'text-orange-700 underline underline-offset-4'
                  : ''
              }`}
            >
              Story Time
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action (Report Card) + Student Meta */}
          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden sm:inline text-xs font-bold text-slate-600 whitespace-nowrap">
              {student.name} · {student.className} ·{' '}
              <strong className="text-orange-700 tabular-nums">{totalCombinedScore} pts</strong>
            </span>
            <button
              type="button"
              onClick={() => setActiveTopic('report')}
              className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-extrabold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Report Card
            </button>
          </div>
        </div>
      </header>

      {/* Top Unit Switcher Bar (Unit 1 to Unit 8) */}
      <div className="no-print bg-orange-600 text-white border-b border-orange-700">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs md:text-sm font-extrabold uppercase tracking-wider text-orange-100">
            Learn with Ollie 2 · Select Unit
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(['unit1', 'unit2', 'unit3', 'unit4', 'unit5', 'unit6', 'unit7', 'unit8'] as UnitId[]).map((uId) => {
              const u = UNITS[uId];
              const isSelected = activeUnitId === uId;
              const uMods = Object.values(allStats[uId].modules) as SessionStats['modules'][ModuleKey][];
              const uDone = uMods.filter((m) => m.done).length;

              return (
                <button
                  key={uId}
                  type="button"
                  onClick={() => handleSwitchUnit(uId)}
                  className={`px-4 py-2 rounded-xl font-extrabold text-sm transition-all cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-white text-orange-700 shadow-sm'
                      : 'bg-orange-700/70 text-orange-50 hover:bg-orange-700'
                  }`}
                >
                  {u.title} ({uDone}/{uMods.length})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-6 space-y-6">
        {/* Unit Header + 3 Large Topic Switcher Buttons */}
        <section className="no-print space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-orange-700">
                {activeUnit.title} · {activeUnit.subtitle}
              </p>
              <h1 className="text-2xl md:text-4xl font-extrabold text-slate-900 tracking-tight mt-0.5">
                {activeUnit.title}
              </h1>
            </div>

            <div className="flex items-center gap-5 text-sm font-bold text-slate-700">
              <span>
                {activeUnit.shortLabel} Score:{' '}
                <strong className="text-orange-600 tabular-nums">{stats.totalScore} pts</strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Streak: <strong className="text-sky-700 tabular-nums">{stats.currentStreak}x</strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Progress:{' '}
                <strong className="text-emerald-700 tabular-nums">
                  {completedCount}/{totalModules}
                </strong>
              </span>
            </div>
          </div>

          {/* 3 Large Topic Switcher Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              type="button"
              onClick={() => setActiveTopic('vocabulary')}
              className={`p-5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                activeTopic === 'vocabulary'
                  ? 'bg-orange-600 text-white border-orange-700 shadow-md'
                  : 'bg-white text-slate-900 border-slate-200 hover:border-orange-400'
              }`}
            >
              <div
                className={`text-xs font-extrabold uppercase tracking-wider ${
                  activeTopic === 'vocabulary' ? 'text-orange-100' : 'text-orange-700'
                }`}
              >
                01. Vocabulary
              </div>
              <div className="text-xl font-extrabold mt-1">Vocabulary &amp; 4 Games</div>
              <div
                className={`text-xs mt-1 ${
                  activeTopic === 'vocabulary' ? 'text-orange-100' : 'text-slate-600'
                }`}
              >
                {activeUnit.vocab.length} Flip Cards, Video, Flashlight, Camera, Ollie &amp; Bridge
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveTopic('songs_story')}
              className={`p-5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                activeTopic === 'songs_story'
                  ? 'bg-orange-600 text-white border-orange-700 shadow-md'
                  : 'bg-white text-slate-900 border-slate-200 hover:border-orange-400'
              }`}
            >
              <div
                className={`text-xs font-extrabold uppercase tracking-wider ${
                  activeTopic === 'songs_story' ? 'text-orange-100' : 'text-orange-700'
                }`}
              >
                02. Songs &amp; Story
              </div>
              <div className="text-xl font-extrabold mt-1">Sing-Along &amp; Story</div>
              <div
                className={`text-xs mt-1 ${
                  activeTopic === 'songs_story' ? 'text-orange-100' : 'text-slate-600'
                }`}
              >
                Karaoke Studio, Story Retelling &amp; Mini-Games
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveTopic('report')}
              className={`p-5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                activeTopic === 'report'
                  ? 'bg-orange-600 text-white border-orange-700 shadow-md'
                  : 'bg-white text-slate-900 border-slate-200 hover:border-orange-400'
              }`}
            >
              <div
                className={`text-xs font-extrabold uppercase tracking-wider ${
                  activeTopic === 'report' ? 'text-orange-100' : 'text-orange-700'
                }`}
              >
                03. Report Card
              </div>
              <div className="text-xl font-extrabold mt-1">Student Score &amp; Export</div>
              <div
                className={`text-xs mt-1 ${
                  activeTopic === 'report' ? 'text-orange-100' : 'text-slate-600'
                }`}
              >
                Track {activeUnit.shortLabel} tasks, mistakes &amp; download PNG or PDF
              </div>
            </button>
          </div>
        </section>

        {/* Active Section Content */}
        {activeTopic === 'vocabulary' && (
          <VocabularySection
            unit={activeUnit}
            subMode={vocabSubMode}
            onChangeSubMode={setVocabSubMode}
            activeGame={activeGame}
            onSelectGame={setActiveGame}
            onRecordAnswer={handleRecordAnswer}
            onCompleteModule={handleCompleteModule}
            onSavePolaroid={handleSavePolaroid}
            onOpenReport={() => setActiveTopic('report')}
            polaroids={stats.polaroids}
            currentStreak={stats.currentStreak}
            videoDone={completedModulesMap.vocab_video}
            learnDone={completedModulesMap.vocab_learn}
          />
        )}

        {activeTopic === 'songs_story' && (
          <SongsAndStorySection
            unit={activeUnit}
            subMode={songsStorySubMode}
            onChangeSubMode={setSongsStorySubMode}
            onRecordAnswer={handleRecordAnswer}
            onCompleteModule={handleCompleteModule}
            onOpenReport={() => setActiveTopic('report')}
            completedModules={completedModulesMap}
          />
        )}

        {activeTopic === 'report' && (
          <ReportCardSection
            unit={activeUnit}
            student={student}
            stats={stats}
            onResetSession={handleResetSession}
            onUpdateStudent={handleUpdateStudent}
          />
        )}
      </main>

      {/* Floating Circular Ollie AI Chat Assistant */}
      <OllieChatWidget units={UNITS} activeUnit={activeUnit} studentName={student.name} />
    </div>
  );
}
