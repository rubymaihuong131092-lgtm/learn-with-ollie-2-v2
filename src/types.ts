export type UnitId = 'unit1' | 'unit2' | 'unit3' | 'unit4' | 'unit5' | 'unit6' | 'unit7' | 'unit8';
export type MainTopic = 'vocabulary' | 'songs_story' | 'report';
export type VocabSubMode = 'learn' | 'practice';
export type SongsStorySubMode = 'sing_along' | 'story_retelling';
export type PracticeGameId = 'flashlight' | 'camera' | 'hungry_ollie' | 'rainbow_bridge';

export type ModuleKey =
  | 'vocab_learn'
  | 'vocab_video'
  | 'game_flashlight'
  | 'game_camera'
  | 'game_hungry_ollie'
  | 'game_rainbow_bridge'
  | 'song_1'
  | 'song_2'
  | 'song_game'
  | 'story_retelling'
  | 'story_game';

export interface VocabItem {
  id: number;
  word: string;
  ipa: string;
  pos: string;
  definitionEn: string;
  meaningVi: string;
  example: string;
  accentColor: string;
}

export interface SongVerse {
  id: string;
  keyword: string;
  emoji: string;
  lines: string[];
}

export interface SongItem {
  id: 'song_1' | 'song_2';
  title: string;
  youtubeId: string;
  youtubeUrl: string;
  tempoBpm: number;
  iconEmoji: string;
  verses: SongVerse[];
}

export interface SongQuizQuestion {
  promptLine: string;
  fullLine: string;
  answerWord: string;
  options: string[];
  songTitle: string;
}

export interface StoryScene {
  id: number;
  title: string;
  emojis: string[];
  actionLabel: string;
  lines: string[];
  bgTone: string;
}

export interface StoryItem {
  title: string;
  youtubeId: string;
  youtubeUrl: string;
  scenes: StoryScene[];
}

export interface UnitConfig {
  id: UnitId;
  shortLabel: string;
  title: string;
  subtitle: string;
  vocabVideoUrl: string;
  vocabVideoEmbedId: string;
  vocab: VocabItem[];
  songs: SongItem[];
  songQuizQuestions: SongQuizQuestion[];
  story: StoryItem;
}

export interface ModuleRecord {
  key: ModuleKey;
  label: string;
  category: 'Vocabulary' | 'Practice Games' | 'Songs & Story';
  done: boolean;
  score: number;
  mistakes: number;
  attempts: number;
  lastUpdated?: string;
}

export interface PolaroidPhoto {
  id: string;
  word: string;
  vocabId: number;
  timestamp: string;
}

export interface StudentProfile {
  name: string;
  className: string;
  signedInAt: string;
}

export interface SessionStats {
  totalScore: number;
  totalCorrect: number;
  totalMistakes: number;
  currentStreak: number;
  bestStreak: number;
  fastBonusCount: number;
  modules: Record<ModuleKey, ModuleRecord>;
  polaroids: PolaroidPhoto[];
}
