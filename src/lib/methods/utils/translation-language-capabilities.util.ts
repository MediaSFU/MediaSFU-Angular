/**
 * Translation language capabilities.
 *
 * GENERATED FILE - do not edit by hand. Regenerated from MediaSFU's translation language
 * measurements (measured 2026-10-20).
 *
 * Each language is rated three ways, per managed preset and per measured provider:
 * - speak:    how well a speaker who sets this language is transcribed (speech-to-text)
 * - captions: how well translated captions read in this language (translation model)
 * - voice:    whether translated speech in this language uses a natural voice (text-to-speech)
 *
 * Use listenerGroup() to group listener languages, speakerListing() to build speaker lists,
 * and AUTO_DETECT_LANGUAGES to decide when automatic language detection is reliable.
 */

import type { TTSSupport, VoiceGender } from './translation-languages.util';

export type SpeakTier = 'excellent' | 'good' | 'basic' | 'none';
export type CaptionTier = 'excellent' | 'good' | 'basic' | 'none';
export type VoiceTier = 'natural' | 'basic' | 'none' | 'unknown';
export type LanguageCapabilityPreset = 'system' | 'demo';
export type ListenerGroup = 'natural-voice' | 'captions-basic-voice' | 'captions-only' | 'captions-preview' | 'hidden';
export type SpeakerListing = 'yes' | 'beta' | 'no';

/** Provider ids for each stage, e.g. `deepgram:nova-3`, `openai:gpt-4o-mini`, `fish:s2.1-pro`. */
export interface LanguageCapabilityProviders {
  stt: string;
  llm: string;
  /** LLM used for captions in languages where `llm` is below good and this one is good. */
  llmFallback?: string;
  tts: string;
}

/** A managed preset name, or a custom stack of provider ids from PROVIDER_CAPABILITIES. */
export type LanguageCapabilityStack = LanguageCapabilityPreset | LanguageCapabilityProviders;

export interface LanguageCapability {
  /** Speech-to-text quality when the speaker sets this language. */
  speak: SpeakTier;
  /** Quality of translated captions into this language. */
  captions: CaptionTier;
  /** Translated speech in this language. */
  voice: VoiceTier;
  /** Voice genders the voice route offers for this language. */
  voiceGenders?: VoiceGender[];
  /** Providers the rating applies to. */
  providers: LanguageCapabilityProviders;
  /** ISO date of the measurement; empty for languages that were not measured. */
  measuredAt: string;
}

export interface VoiceCapability {
  voice: VoiceTier;
  genders?: VoiceGender[];
}

export interface ListenerLanguageGroup<T> {
  group: ListenerGroup;
  label: string;
  note: string;
  languages: T[];
}

export const LANGUAGE_CAPABILITIES_MEASURED_AT = '2026-10-20';

/** Languages covered by the measurement, in table order. */
export const MEASURED_LANGUAGE_CODES: string[] = [
  'en', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'ar', 'hi', 'bn', 'pa', 'te', 'mr', 'ta', 'ur',
  'gu', 'kn', 'ml', 'ne', 'si', 'nl', 'pl', 'tr', 'cs', 'el', 'hu', 'ro', 'sv', 'da', 'fi', 'no', 'sk', 'uk',
  'bg', 'hr', 'et', 'lt', 'lv', 'sl', 'sr', 'bs', 'mk', 'is', 'ga', 'cy', 'mt', 'lb', 'sq', 'be', 'he', 'fa',
  'ps', 'ku', 'vi', 'th', 'id', 'ms', 'tl', 'km', 'lo', 'my', 'sw', 'yo', 'ig', 'ha', 'zu', 'xh', 'af', 'st',
  'tn', 'sn', 'am', 'so', 'rw', 'mg', 'ny', 'ee', 'tw', 'gaa', 'ka', 'hy', 'az', 'eu', 'gl', 'ca', 'la', 'eo',
  'kk', 'tg', 'ky', 'tk', 'mn', 'uz',
];

/** Provider stacks behind the managed presets. */
export const LANGUAGE_CAPABILITY_PRESET_STACKS: Record<LanguageCapabilityPreset, LanguageCapabilityProviders> = {
  system: { stt: 'deepgram:nova-3', llm: 'groq:openai/gpt-oss-120b:low', llmFallback: 'gemini:gemini-3.5-flash-lite', tts: 'default' },
  demo: { stt: 'deepgram:nova-3', llm: 'groq:openai/gpt-oss-20b', tts: 'default' },
};

export const LISTENER_GROUP_LABELS: Record<ListenerGroup, string> = {
  'natural-voice': 'Natural voice',
  'captions-basic-voice': 'Captions + basic voice',
  'captions-only': 'Captions only',
  'captions-preview': 'Captions (preview)',
  hidden: 'Not available',
};

export const LISTENER_GROUP_NOTES: Record<ListenerGroup, string> = {
  'natural-voice': 'Translated voice and captions',
  'captions-basic-voice': 'Captions, with a simpler voice',
  'captions-only': 'Live captions in your language',
  'captions-preview': 'Early caption support',
  hidden: '',
};

const GENDER_SETS: Record<string, VoiceGender[]> = {
  fm: ['female', 'male'],
  f: ['female'],
  m: ['male'],
  n: ['neutral'],
};

const voiceRows = (rows: Record<string, [VoiceTier, string?]>): Record<string, VoiceCapability> => {
  const out: Record<string, VoiceCapability> = {};
  for (const [code, [voice, genders]] of Object.entries(rows)) {
    out[code] = genders && GENDER_SETS[genders] ? { voice, genders: GENDER_SETS[genders] } : { voice };
  }
  return out;
};

/** Measured tiers per provider id, then language code. Used to rate custom provider stacks. */
export const PROVIDER_CAPABILITIES: {
  stt: Record<string, Record<string, SpeakTier>>;
  llm: Record<string, Record<string, CaptionTier>>;
  tts: Record<string, Record<string, VoiceCapability>>;
} = {
  stt: {
    'deepgram:nova-3': {
      en: 'excellent', es: 'excellent', fr: 'good', de: 'excellent', it: 'excellent', pt: 'excellent',
      ru: 'excellent', zh: 'excellent', ja: 'excellent', ko: 'good', ar: 'excellent', hi: 'excellent',
      bn: 'good', pa: 'good', te: 'good', mr: 'basic', ta: 'basic', ur: 'excellent', gu: 'excellent',
      kn: 'excellent', ml: 'none', ne: 'none', nl: 'excellent', pl: 'excellent', tr: 'excellent',
      cs: 'excellent', el: 'good', hu: 'excellent', ro: 'excellent', sv: 'good', da: 'basic', fi: 'good',
      no: 'excellent', sk: 'excellent', uk: 'excellent', bg: 'good', hr: 'excellent', et: 'excellent',
      lt: 'good', lv: 'excellent', sl: 'excellent', sr: 'excellent', bs: 'excellent', mk: 'basic', is: 'none',
      ga: 'none', cy: 'good', mt: 'none', lb: 'none', be: 'good', he: 'basic', fa: 'good', ps: 'basic',
      ku: 'none', vi: 'excellent', th: 'excellent', id: 'excellent', ms: 'excellent', tl: 'excellent',
      km: 'none', lo: 'none', my: 'none', sw: 'good', yo: 'none', ig: 'none', ha: 'none', zu: 'none',
      xh: 'none', af: 'good', sn: 'none', am: 'none', so: 'none', ny: 'none', ka: 'good', hy: 'good',
      az: 'none', eu: 'excellent', gl: 'excellent', ca: 'good', kk: 'excellent', tg: 'none', ky: 'none',
      mn: 'good', uz: 'none',
    },
    'deepgram:nova-3:auto': {
      en: 'excellent', es: 'excellent', fr: 'good', de: 'excellent', it: 'excellent', pt: 'excellent',
      ru: 'excellent', zh: 'excellent', ja: 'excellent', ko: 'good', ar: 'none', hi: 'excellent', bn: 'none',
      pa: 'none', te: 'none', mr: 'none', ta: 'none', ur: 'none', gu: 'none', kn: 'none', ml: 'none',
      ne: 'none', nl: 'excellent', pl: 'excellent', tr: 'excellent', cs: 'excellent', el: 'good',
      hu: 'excellent', ro: 'none', sv: 'good', da: 'basic', fi: 'good', no: 'excellent', sk: 'excellent',
      uk: 'excellent', bg: 'good', hr: 'none', et: 'excellent', lt: 'excellent', lv: 'excellent', sl: 'none',
      sr: 'none', bs: 'none', mk: 'none', is: 'none', ga: 'none', cy: 'none', mt: 'none', lb: 'none',
      be: 'none', he: 'none', fa: 'none', ps: 'none', ku: 'none', vi: 'excellent', th: 'good',
      id: 'excellent', ms: 'good', tl: 'none', km: 'none', lo: 'none', my: 'none', sw: 'none', yo: 'none',
      ig: 'none', ha: 'none', zu: 'none', xh: 'none', af: 'none', sn: 'none', am: 'none', so: 'none',
      ny: 'none', ka: 'none', hy: 'none', az: 'none', eu: 'none', gl: 'basic', ca: 'none', kk: 'none',
      tg: 'none', ky: 'none', mn: 'none', uz: 'none',
    },
    'openai:gpt-4o-transcribe': {
      en: 'excellent', es: 'excellent', fr: 'good', de: 'excellent', it: 'excellent', pt: 'excellent',
      ru: 'excellent', zh: 'excellent', ja: 'excellent', ko: 'excellent', ar: 'excellent', hi: 'good',
      bn: 'good', pa: 'good', te: 'basic', mr: 'none', ta: 'basic', ur: 'excellent', gu: 'excellent',
      kn: 'excellent', ml: 'good', ne: 'excellent', nl: 'excellent', pl: 'excellent', tr: 'excellent',
      cs: 'excellent', el: 'excellent', hu: 'excellent', ro: 'excellent', sv: 'excellent', da: 'excellent',
      fi: 'excellent', no: 'excellent', sk: 'excellent', uk: 'excellent', bg: 'excellent', hr: 'excellent',
      et: 'excellent', lt: 'excellent', lv: 'excellent', sl: 'excellent', sr: 'excellent', bs: 'excellent',
      mk: 'excellent', is: 'excellent', ga: 'none', cy: 'basic', mt: 'good', lb: 'good', be: 'excellent',
      he: 'good', fa: 'good', ps: 'basic', ku: 'none', vi: 'excellent', th: 'excellent', id: 'excellent',
      ms: 'excellent', tl: 'excellent', km: 'excellent', lo: 'basic', my: 'basic', sw: 'good', yo: 'none',
      ig: 'none', ha: 'basic', zu: 'none', xh: 'none', af: 'excellent', sn: 'none', am: 'none', so: 'none',
      ny: 'none', ka: 'good', hy: 'excellent', az: 'excellent', eu: 'basic', gl: 'excellent', ca: 'excellent',
      kk: 'excellent', tg: 'good', ky: 'excellent', mn: 'basic', uz: 'none',
    },
  },
  llm: {
    'openai:gpt-4o-mini': {
      en: 'excellent', es: 'excellent', fr: 'excellent', de: 'excellent', it: 'excellent', pt: 'excellent',
      ru: 'excellent', zh: 'excellent', ja: 'excellent', ko: 'excellent', ar: 'excellent', hi: 'excellent',
      bn: 'good', pa: 'good', te: 'good', mr: 'excellent', ta: 'good', ur: 'excellent', gu: 'excellent',
      kn: 'good', ml: 'excellent', ne: 'good', si: 'good', nl: 'excellent', pl: 'excellent', tr: 'excellent',
      cs: 'excellent', el: 'excellent', hu: 'excellent', ro: 'excellent', sv: 'excellent', da: 'excellent',
      fi: 'excellent', no: 'excellent', sk: 'excellent', uk: 'excellent', bg: 'excellent', hr: 'excellent',
      et: 'good', lt: 'excellent', lv: 'excellent', sl: 'excellent', sr: 'excellent', bs: 'excellent',
      mk: 'excellent', is: 'excellent', ga: 'basic', cy: 'excellent', mt: 'excellent', lb: 'good', sq: 'good',
      be: 'excellent', he: 'excellent', fa: 'excellent', ps: 'good', ku: 'basic', vi: 'excellent',
      th: 'excellent', id: 'good', ms: 'excellent', tl: 'excellent', km: 'basic', lo: 'none', my: 'basic',
      sw: 'excellent', yo: 'basic', ig: 'good', ha: 'good', zu: 'basic', xh: 'good', af: 'excellent',
      st: 'none', tn: 'none', sn: 'basic', am: 'none', so: 'good', rw: 'basic', mg: 'good', ny: 'none',
      ee: 'none', tw: 'none', gaa: 'none', ka: 'good', hy: 'good', az: 'excellent', eu: 'good',
      gl: 'excellent', ca: 'excellent', la: 'good', eo: 'excellent', kk: 'excellent', tg: 'good',
      ky: 'excellent', tk: 'good', mn: 'good', uz: 'excellent',
    },
    'groq:openai/gpt-oss-20b': {
      en: 'excellent', es: 'good', fr: 'excellent', de: 'excellent', it: 'excellent', pt: 'good',
      ru: 'excellent', zh: 'excellent', ja: 'good', ko: 'excellent', ar: 'excellent', hi: 'excellent',
      bn: 'excellent', pa: 'excellent', te: 'excellent', mr: 'excellent', ta: 'good', ur: 'good',
      gu: 'excellent', kn: 'excellent', ml: 'excellent', ne: 'excellent', si: 'good', nl: 'excellent',
      pl: 'basic', tr: 'basic', cs: 'excellent', el: 'excellent', hu: 'excellent', ro: 'excellent',
      sv: 'excellent', da: 'excellent', fi: 'excellent', no: 'excellent', sk: 'good', uk: 'excellent',
      bg: 'excellent', hr: 'good', et: 'basic', lt: 'good', lv: 'basic', sl: 'excellent', sr: 'excellent',
      bs: 'excellent', mk: 'good', is: 'excellent', ga: 'none', cy: 'none', mt: 'basic', lb: 'none',
      sq: 'good', be: 'good', he: 'good', fa: 'excellent', ps: 'good', ku: 'none', vi: 'good', th: 'good',
      id: 'excellent', ms: 'excellent', tl: 'basic', km: 'none', lo: 'none', my: 'none', sw: 'good',
      yo: 'basic', ig: 'good', ha: 'none', zu: 'basic', xh: 'basic', af: 'excellent', st: 'none', tn: 'none',
      sn: 'basic', am: 'none', so: 'none', rw: 'basic', mg: 'basic', ny: 'none', ee: 'none', tw: 'none',
      gaa: 'none', ka: 'good', hy: 'good', az: 'good', eu: 'good', gl: 'good', ca: 'excellent', la: 'basic',
      eo: 'good', kk: 'excellent', tg: 'none', ky: 'excellent', tk: 'basic', mn: 'none', uz: 'basic',
    },
    'groq:openai/gpt-oss-20b:low': {
      en: 'excellent', es: 'excellent', fr: 'excellent', de: 'excellent', it: 'excellent', pt: 'good',
      ru: 'good', zh: 'excellent', ja: 'excellent', ko: 'good', ar: 'good', hi: 'excellent', bn: 'good',
      pa: 'good', te: 'excellent', mr: 'excellent', ta: 'good', ur: 'excellent', gu: 'excellent',
      kn: 'excellent', ml: 'excellent', ne: 'excellent', si: 'good', nl: 'excellent', pl: 'basic',
      tr: 'basic', cs: 'excellent', el: 'good', hu: 'excellent', ro: 'good', sv: 'excellent', da: 'excellent',
      fi: 'good', no: 'excellent', sk: 'good', uk: 'excellent', bg: 'excellent', hr: 'excellent', et: 'good',
      lt: 'good', lv: 'basic', sl: 'good', sr: 'excellent', bs: 'excellent', mk: 'excellent', is: 'basic',
      ga: 'none', cy: 'basic', mt: 'basic', lb: 'good', sq: 'good', be: 'excellent', he: 'good', fa: 'good',
      ps: 'basic', ku: 'none', vi: 'good', th: 'good', id: 'good', ms: 'excellent', tl: 'excellent',
      km: 'none', lo: 'none', my: 'none', sw: 'basic', yo: 'none', ig: 'good', ha: 'none', zu: 'basic',
      xh: 'none', af: 'good', st: 'none', tn: 'none', sn: 'basic', am: 'none', so: 'basic', rw: 'none',
      mg: 'good', ny: 'none', ee: 'none', tw: 'none', gaa: 'none', ka: 'basic', hy: 'good', az: 'good',
      eu: 'basic', gl: 'basic', ca: 'good', la: 'none', eo: 'good', kk: 'excellent', tg: 'none', ky: 'good',
      tk: 'good', mn: 'none', uz: 'good',
    },
    'groq:openai/gpt-oss-120b:low': {
      en: 'excellent', es: 'excellent', fr: 'excellent', de: 'excellent', it: 'excellent', pt: 'excellent',
      ru: 'excellent', zh: 'good', ja: 'good', ko: 'excellent', ar: 'excellent', hi: 'excellent',
      bn: 'excellent', pa: 'basic', te: 'excellent', mr: 'excellent', ta: 'good', ur: 'good', gu: 'excellent',
      kn: 'excellent', ml: 'excellent', ne: 'excellent', si: 'good', nl: 'excellent', pl: 'excellent',
      tr: 'excellent', cs: 'excellent', el: 'excellent', hu: 'excellent', ro: 'good', sv: 'excellent',
      da: 'excellent', fi: 'excellent', no: 'good', sk: 'excellent', uk: 'excellent', bg: 'excellent',
      hr: 'excellent', et: 'excellent', lt: 'excellent', lv: 'excellent', sl: 'excellent', sr: 'excellent',
      bs: 'excellent', mk: 'good', is: 'good', ga: 'none', cy: 'good', mt: 'good', lb: 'good', sq: 'good',
      be: 'good', he: 'excellent', fa: 'excellent', ps: 'good', ku: 'none', vi: 'basic', th: 'excellent',
      id: 'excellent', ms: 'excellent', tl: 'basic', km: 'none', lo: 'none', my: 'none', sw: 'good',
      yo: 'good', ig: 'basic', ha: 'good', zu: 'basic', xh: 'basic', af: 'excellent', st: 'none', tn: 'none',
      sn: 'basic', am: 'none', so: 'basic', rw: 'good', mg: 'basic', ny: 'none', ee: 'none', tw: 'none',
      gaa: 'none', ka: 'good', hy: 'basic', az: 'excellent', eu: 'none', gl: 'excellent', ca: 'excellent',
      la: 'good', eo: 'excellent', kk: 'excellent', tg: 'basic', ky: 'good', tk: 'basic', mn: 'good',
      uz: 'good',
    },
    'gemini:gemini-2.5-flash-lite': {
      en: 'excellent', es: 'excellent', fr: 'excellent', de: 'excellent', it: 'excellent', pt: 'excellent',
      ru: 'excellent', zh: 'excellent', ja: 'good', ko: 'excellent', ar: 'excellent', hi: 'excellent',
      bn: 'good', pa: 'basic', te: 'good', mr: 'excellent', ta: 'excellent', ur: 'good', gu: 'excellent',
      kn: 'good', ml: 'good', ne: 'excellent', si: 'good', nl: 'excellent', pl: 'excellent', tr: 'excellent',
      cs: 'excellent', el: 'excellent', hu: 'excellent', ro: 'good', sv: 'excellent', da: 'excellent',
      fi: 'excellent', no: 'excellent', sk: 'excellent', uk: 'excellent', bg: 'excellent', hr: 'excellent',
      et: 'good', lt: 'excellent', lv: 'excellent', sl: 'good', sr: 'excellent', bs: 'good', mk: 'excellent',
      is: 'good', ga: 'excellent', cy: 'excellent', mt: 'excellent', lb: 'excellent', sq: 'excellent',
      be: 'excellent', he: 'excellent', fa: 'excellent', ps: 'good', ku: 'good', vi: 'good', th: 'excellent',
      id: 'excellent', ms: 'good', tl: 'good', km: 'good', lo: 'good', my: 'excellent', sw: 'good',
      yo: 'none', ig: 'good', ha: 'excellent', zu: 'basic', xh: 'good', af: 'excellent', st: 'basic',
      tn: 'none', sn: 'basic', am: 'basic', so: 'basic', rw: 'basic', mg: 'good', ny: 'none', ee: 'none',
      tw: 'none', gaa: 'none', ka: 'good', hy: 'good', az: 'excellent', eu: 'basic', gl: 'excellent',
      ca: 'excellent', la: 'excellent', eo: 'excellent', kk: 'excellent', tg: 'excellent', ky: 'excellent',
      tk: 'excellent', mn: 'excellent', uz: 'excellent',
    },
    'gemini:gemini-3.5-flash-lite': {
      en: 'excellent', es: 'excellent', fr: 'excellent', de: 'excellent', it: 'excellent', pt: 'excellent',
      ru: 'excellent', zh: 'good', ja: 'excellent', ko: 'excellent', ar: 'excellent', hi: 'excellent',
      bn: 'good', pa: 'excellent', te: 'excellent', mr: 'good', ta: 'good', ur: 'excellent', gu: 'excellent',
      kn: 'excellent', ml: 'excellent', ne: 'excellent', si: 'excellent', nl: 'excellent', pl: 'excellent',
      tr: 'excellent', cs: 'excellent', el: 'excellent', hu: 'excellent', ro: 'excellent', sv: 'excellent',
      da: 'excellent', fi: 'excellent', no: 'excellent', sk: 'excellent', uk: 'excellent', bg: 'excellent',
      hr: 'excellent', et: 'excellent', lt: 'excellent', lv: 'excellent', sl: 'excellent', sr: 'excellent',
      bs: 'excellent', mk: 'excellent', is: 'excellent', ga: 'excellent', cy: 'excellent', mt: 'excellent',
      lb: 'good', sq: 'excellent', be: 'excellent', he: 'excellent', fa: 'excellent', ps: 'good',
      ku: 'excellent', vi: 'excellent', th: 'good', id: 'excellent', ms: 'good', tl: 'good', km: 'good',
      lo: 'excellent', my: 'excellent', sw: 'good', yo: 'good', ig: 'good', ha: 'excellent', zu: 'good',
      xh: 'excellent', af: 'excellent', st: 'basic', tn: 'basic', sn: 'excellent', am: 'basic',
      so: 'excellent', rw: 'basic', mg: 'good', ny: 'good', ee: 'none', tw: 'none', gaa: 'none',
      ka: 'excellent', hy: 'excellent', az: 'excellent', eu: 'excellent', gl: 'excellent', ca: 'excellent',
      la: 'excellent', eo: 'excellent', kk: 'excellent', tg: 'excellent', ky: 'good', tk: 'excellent',
      mn: 'excellent', uz: 'excellent',
    },
  },
  tts: {
    'default': voiceRows({
      en: ['natural', 'fm'], es: ['natural', 'fm'], fr: ['natural', 'fm'], de: ['natural', 'fm'],
      it: ['natural', 'fm'], pt: ['natural', 'fm'], ru: ['natural', 'fm'], zh: ['natural', 'fm'],
      ja: ['natural', 'fm'], ko: ['natural', 'fm'], ar: ['natural', 'fm'], hi: ['natural', 'fm'],
      bn: ['natural', 'fm'], pa: ['natural', 'fm'], te: ['natural', 'fm'], mr: ['natural', 'fm'],
      ta: ['basic', 'fm'], ur: ['natural', 'fm'], gu: ['natural', 'fm'], kn: ['natural', 'fm'],
      ml: ['basic', 'f'], ne: ['none'], si: ['unknown'], nl: ['natural', 'fm'], pl: ['natural', 'fm'],
      tr: ['natural', 'fm'], cs: ['natural', 'fm'], el: ['natural', 'fm'], hu: ['natural', 'fm'],
      ro: ['basic'], sv: ['natural', 'fm'], da: ['natural', 'fm'], fi: ['natural', 'fm'],
      no: ['natural', 'fm'], sk: ['natural', 'm'], uk: ['none'], bg: ['basic'], hr: ['natural', 'fm'],
      et: ['natural', 'fm'], lt: ['basic'], lv: ['natural', 'fm'], sl: ['basic'], sr: ['natural', 'fm'],
      bs: ['basic'], mk: ['none'], is: ['none'], ga: ['none'], cy: ['basic'], mt: ['none'], lb: ['none'],
      sq: ['basic'], be: ['basic'], he: ['basic', 'fm'], fa: ['natural', 'fm'], ps: ['basic'], ku: ['none'],
      vi: ['none'], th: ['natural', 'fm'], id: ['natural', 'fm'], ms: ['natural', 'fm'],
      tl: ['natural', 'fm'], km: ['none'], lo: ['none'], my: ['none'], sw: ['natural', 'fm'], yo: ['basic'],
      ig: ['none'], ha: ['none'], zu: ['none'], xh: ['none'], af: ['basic', 'fm'], st: ['none'], tn: ['none'],
      sn: ['basic'], am: ['none'], so: ['none'], rw: ['none'], mg: ['none'], ny: ['none'], ee: ['none'],
      tw: ['none'], gaa: ['none'], ka: ['basic'], hy: ['basic'], az: ['basic', 'fm'], eu: ['basic'],
      gl: ['basic'], ca: ['natural', 'fm'], la: ['basic'], eo: ['none'], kk: ['basic'], tg: ['none'],
      ky: ['none'], tk: ['none'], mn: ['basic'], uz: ['none'],
    }),
    'openai:gpt-4o-mini-tts': voiceRows({
      en: ['basic', 'fm'], es: ['basic', 'fm'], fr: ['basic', 'fm'], de: ['basic', 'fm'], it: ['basic', 'fm'],
      pt: ['basic', 'fm'], ru: ['basic', 'fm'], zh: ['basic', 'fm'], ja: ['basic', 'fm'], ko: ['basic', 'fm'],
      ar: ['basic', 'fm'], hi: ['basic', 'fm'], bn: ['none'], pa: ['none'], te: ['none'], mr: ['basic', 'fm'],
      ta: ['basic', 'fm'], ur: ['basic', 'fm'], gu: ['none'], kn: ['basic', 'fm'], ml: ['none'],
      ne: ['basic', 'fm'], si: ['none'], nl: ['basic', 'fm'], pl: ['basic', 'fm'], tr: ['basic', 'fm'],
      cs: ['basic', 'fm'], el: ['basic', 'fm'], hu: ['basic', 'fm'], ro: ['basic', 'fm'], sv: ['basic', 'fm'],
      da: ['basic', 'fm'], fi: ['basic', 'fm'], no: ['basic', 'fm'], sk: ['basic', 'fm'], uk: ['basic', 'fm'],
      bg: ['basic', 'fm'], hr: ['basic', 'fm'], et: ['basic', 'fm'], lt: ['basic', 'fm'], lv: ['basic', 'fm'],
      sl: ['basic', 'fm'], sr: ['basic', 'fm'], bs: ['basic', 'fm'], mk: ['basic', 'fm'], is: ['basic', 'fm'],
      ga: ['none'], cy: ['basic', 'fm'], mt: ['none'], lb: ['none'], sq: ['none'], be: ['none', 'fm'],
      he: ['basic', 'fm'], fa: ['basic', 'fm'], ps: ['none'], ku: ['none'], vi: ['basic', 'fm'],
      th: ['basic', 'fm'], id: ['basic', 'fm'], ms: ['basic', 'fm'], tl: ['basic', 'fm'], km: ['none'],
      lo: ['none'], my: ['none'], sw: ['basic', 'fm'], yo: ['none'], ig: ['none'], ha: ['none'], zu: ['none'],
      xh: ['none'], af: ['basic', 'fm'], st: ['none'], tn: ['none'], sn: ['none'], am: ['none'], so: ['none'],
      rw: ['none'], mg: ['none'], ny: ['none'], ee: ['none'], tw: ['none'], gaa: ['none'], ka: ['none'],
      hy: ['basic', 'fm'], az: ['basic', 'fm'], eu: ['none'], gl: ['basic', 'fm'], ca: ['basic', 'fm'],
      la: ['none'], eo: ['none'], kk: ['basic', 'fm'], tg: ['none'], ky: ['none'], tk: ['none'], mn: ['none'],
      uz: ['none'],
    }),
    'elevenlabs:eleven_flash_v2_5': voiceRows({
      en: ['basic', 'fm'], es: ['basic', 'fm'], fr: ['basic', 'fm'], de: ['basic', 'fm'], it: ['basic', 'fm'],
      pt: ['basic', 'fm'], ru: ['basic', 'fm'], zh: ['none', 'fm'], ja: ['basic', 'fm'], ko: ['basic', 'fm'],
      ar: ['basic', 'fm'], hi: ['basic', 'fm'], bn: ['none'], pa: ['none'], te: ['none'], mr: ['none'],
      ta: ['basic', 'fm'], ur: ['none'], gu: ['none'], kn: ['none'], ml: ['none'], ne: ['none'], si: ['none'],
      nl: ['basic', 'fm'], pl: ['basic', 'fm'], tr: ['basic', 'fm'], cs: ['basic', 'fm'], el: ['basic', 'fm'],
      hu: ['basic', 'fm'], ro: ['basic', 'fm'], sv: ['basic', 'fm'], da: ['basic', 'fm'], fi: ['basic', 'fm'],
      no: ['basic', 'fm'], sk: ['basic', 'fm'], uk: ['basic', 'fm'], bg: ['basic', 'fm'], hr: ['basic', 'fm'],
      et: ['none'], lt: ['none'], lv: ['none'], sl: ['none'], sr: ['none'], bs: ['none'], mk: ['none'],
      is: ['none'], ga: ['none'], cy: ['none'], mt: ['none'], lb: ['none'], sq: ['none'], be: ['none'],
      he: ['none'], fa: ['none'], ps: ['none'], ku: ['none'], vi: ['basic', 'fm'], th: ['none'],
      id: ['basic', 'fm'], ms: ['basic', 'fm'], tl: ['basic', 'fm'], km: ['none'], lo: ['none'], my: ['none'],
      sw: ['none'], yo: ['none'], ig: ['none'], ha: ['none'], zu: ['none'], xh: ['none'], af: ['none'],
      st: ['none'], tn: ['none'], sn: ['none'], am: ['none'], so: ['none'], rw: ['none'], mg: ['none'],
      ny: ['none'], ee: ['none'], tw: ['none'], gaa: ['none'], ka: ['none'], hy: ['none'], az: ['none'],
      eu: ['none'], gl: ['none'], ca: ['none'], la: ['none'], eo: ['none'], kk: ['none'], tg: ['none'],
      ky: ['none'], tk: ['none'], mn: ['none'], uz: ['none'],
    }),
    'google:cloud-tts': voiceRows({
      en: ['natural', 'fm'], es: ['natural', 'fm'], fr: ['natural', 'fm'], de: ['natural', 'fm'],
      it: ['natural', 'fm'], pt: ['natural', 'fm'], ru: ['natural', 'fm'], zh: ['natural', 'fm'],
      ja: ['natural', 'fm'], ko: ['natural', 'fm'], ar: ['natural', 'fm'], hi: ['natural', 'fm'],
      bn: ['natural', 'fm'], pa: ['natural', 'fm'], te: ['natural', 'fm'], mr: ['natural', 'fm'],
      ta: ['natural', 'fm'], ur: ['natural', 'fm'], gu: ['natural', 'fm'], kn: ['natural', 'fm'],
      ml: ['natural', 'fm'], ne: ['none'], si: ['none'], nl: ['natural', 'fm'], pl: ['natural', 'fm'],
      tr: ['natural', 'fm'], cs: ['natural', 'fm'], el: ['natural', 'fm'], hu: ['natural', 'fm'],
      ro: ['natural', 'fm'], sv: ['basic', 'fm'], da: ['natural', 'fm'], fi: ['natural', 'fm'],
      no: ['natural', 'fm'], sk: ['natural', 'fm'], uk: ['natural', 'fm'], bg: ['natural', 'fm'],
      hr: ['natural', 'fm'], et: ['natural', 'fm'], lt: ['natural', 'fm'], lv: ['natural', 'fm'],
      sl: ['natural', 'fm'], sr: ['natural', 'fm'], bs: ['none'], mk: ['none'], is: ['natural', 'f'],
      ga: ['none'], cy: ['none'], mt: ['none'], lb: ['none'], sq: ['none'], be: ['none'],
      he: ['natural', 'fm'], fa: ['none'], ps: ['none'], ku: ['none'], vi: ['natural', 'fm'],
      th: ['natural', 'fm'], id: ['natural', 'fm'], ms: ['natural', 'fm'], tl: ['natural', 'fm'],
      km: ['none'], lo: ['none'], my: ['none'], sw: ['natural', 'fm'], yo: ['none'], ig: ['none'],
      ha: ['none'], zu: ['none'], xh: ['none'], af: ['natural', 'f'], st: ['none'], tn: ['none'],
      sn: ['none'], am: ['basic', 'fm'], so: ['none'], rw: ['none'], mg: ['none'], ny: ['none'], ee: ['none'],
      tw: ['none'], gaa: ['none'], ka: ['none'], hy: ['none'], az: ['none'], eu: ['basic', 'f'],
      gl: ['natural', 'f'], ca: ['natural', 'f'], la: ['none'], eo: ['none'], kk: ['none'], tg: ['none'],
      ky: ['none'], tk: ['none'], mn: ['none'], uz: ['none'],
    }),
  },
};

/** Languages that automatic language detection recognises reliably (rated good or better). */
export const AUTO_DETECT_LANGUAGES: string[] = [
  'en', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'hi', 'nl', 'pl', 'tr', 'cs', 'el', 'hu', 'sv',
  'fi', 'no', 'sk', 'uk', 'bg', 'et', 'lt', 'lv', 'vi', 'th', 'id', 'ms',
];

type CapabilityStage = 'stt' | 'llm' | 'tts';
const PROVIDER_ALIASES: Record<CapabilityStage, Record<string, string>> = {
  stt: { deepgram: 'deepgram:nova-3', 'nova-3': 'deepgram:nova-3', 'gpt-4o-transcribe': 'openai:gpt-4o-transcribe' },
  llm: { 'gpt-4o-mini': 'openai:gpt-4o-mini', 'gpt-oss-20b': 'groq:openai/gpt-oss-20b', 'openai/gpt-oss-20b': 'groq:openai/gpt-oss-20b', 'gemini-3.5-flash-lite': 'gemini:gemini-3.5-flash-lite', 'gemini-2.5-flash-lite': 'gemini:gemini-2.5-flash-lite' },
  tts: { system: 'default', mediasfu: 'default', 'gpt-4o-mini-tts': 'openai:gpt-4o-mini-tts', eleven_flash_v2_5: 'elevenlabs:eleven_flash_v2_5' },
};

const PRESET_TTS_ROUTE_DEFAULT = 'fish:s2.1-pro';
const PRESET_TTS_ROUTES: Record<string, string> = {
  en: 'deepgram:aura-2', es: 'deepgram:aura-2', fr: 'deepgram:aura-2', de: 'deepgram:aura-2',
  it: 'deepgram:aura-2', ja: 'deepgram:aura-2', nl: 'deepgram:aura-2',
};

type CapabilityOverride = Partial<Pick<LanguageCapability, 'speak' | 'captions' | 'voice' | 'voiceGenders'>>;
const PRESET_OVERRIDES: Record<LanguageCapabilityPreset, Record<string, CapabilityOverride>> = {
  system: {},
  demo: {},
};

const normalizeCapabilityCode = (code: string): string =>
  typeof code === 'string' ? (code.trim().toLowerCase().split(/[-_]/)[0] ?? '') : '';

const resolveProviderId = (stage: CapabilityStage, id: string | undefined): string | undefined => {
  if (!id || typeof id !== 'string') return undefined;
  const trimmed = id.trim();
  if (PROVIDER_CAPABILITIES[stage][trimmed]) return trimmed;
  const alias = PROVIDER_ALIASES[stage][trimmed.toLowerCase()];
  return alias && PROVIDER_CAPABILITIES[stage][alias] ? alias : undefined;
};

const isGoodCaptions = (tier: CaptionTier | undefined): boolean => tier === 'excellent' || tier === 'good';

/** Main LLM captions, unless they are below good and the fallback LLM's are good. */
const withCaptionFallback = (main: CaptionTier, fallback: CaptionTier | undefined): CaptionTier =>
  !isGoodCaptions(main) && fallback && isGoodCaptions(fallback) ? fallback : main;

const unmeasuredCapability = (providers: LanguageCapabilityProviders): LanguageCapability => ({
  speak: 'none',
  captions: 'none',
  voice: 'unknown',
  providers: { ...providers },
  measuredAt: '',
});

const buildPreset = (preset: LanguageCapabilityPreset): Record<string, LanguageCapability> => {
  const stack = LANGUAGE_CAPABILITY_PRESET_STACKS[preset];
  const out: Record<string, LanguageCapability> = {};
  for (const code of MEASURED_LANGUAGE_CODES) {
    const voice = PROVIDER_CAPABILITIES.tts[stack.tts]?.[code];
    const capability: LanguageCapability = {
      speak: PROVIDER_CAPABILITIES.stt[stack.stt]?.[code] ?? 'none',
      captions: withCaptionFallback(
        PROVIDER_CAPABILITIES.llm[stack.llm]?.[code] ?? 'none',
        stack.llmFallback ? PROVIDER_CAPABILITIES.llm[stack.llmFallback]?.[code] : undefined,
      ),
      voice: voice?.voice ?? 'unknown',
      ...(voice?.genders ? { voiceGenders: voice.genders } : {}),
      providers: {
        stt: stack.stt,
        llm: stack.llm,
        ...(stack.llmFallback ? { llmFallback: stack.llmFallback } : {}),
        tts: PRESET_TTS_ROUTES[code] ?? PRESET_TTS_ROUTE_DEFAULT,
      },
      measuredAt: LANGUAGE_CAPABILITIES_MEASURED_AT,
      ...PRESET_OVERRIDES[preset][code],
    };
    if (capability.voiceGenders && !capability.voiceGenders.length) delete capability.voiceGenders;
    out[code] = capability;
  }
  return out;
};

/** Ratings per managed preset, then language code. */
export const LANGUAGE_CAPABILITIES: Record<LanguageCapabilityPreset, Record<string, LanguageCapability>> = {
  system: buildPreset('system'),
  demo: buildPreset('demo'),
};

/** True when the language was part of the measurement. */
export function isLanguageMeasured(code: string): boolean {
  return Object.prototype.hasOwnProperty.call(LANGUAGE_CAPABILITIES.system, normalizeCapabilityCode(code));
}

/**
 * Rating for a language on a managed preset ('system' by default) or on a custom provider stack.
 * For a custom stack, each stage uses the measured provider when known and the system preset otherwise.
 * An optional llmFallback supplies captions where the main LLM is below good and the fallback is good.
 */
export function getLanguageCapability(code: string, stack: LanguageCapabilityStack = 'system'): LanguageCapability {
  const normalized = normalizeCapabilityCode(code);
  if (typeof stack === 'string' || !stack) {
    const preset: LanguageCapabilityPreset = stack === 'demo' ? 'demo' : 'system';
    return LANGUAGE_CAPABILITIES[preset][normalized] ?? unmeasuredCapability(LANGUAGE_CAPABILITY_PRESET_STACKS[preset]);
  }
  const base = LANGUAGE_CAPABILITIES.system[normalized] ?? unmeasuredCapability(LANGUAGE_CAPABILITY_PRESET_STACKS.system);
  const stt = resolveProviderId('stt', stack.stt);
  const llm = resolveProviderId('llm', stack.llm);
  const llmFallback = resolveProviderId('llm', stack.llmFallback);
  const tts = resolveProviderId('tts', stack.tts);
  const speak = stt ? PROVIDER_CAPABILITIES.stt[stt]?.[normalized] : undefined;
  const mainCaptions = llm ? PROVIDER_CAPABILITIES.llm[llm]?.[normalized] : undefined;
  const fallbackCaptions = llmFallback ? PROVIDER_CAPABILITIES.llm[llmFallback]?.[normalized] : undefined;
  const voice = tts ? PROVIDER_CAPABILITIES.tts[tts]?.[normalized] : undefined;
  const voiceGenders = voice ? voice.genders : base.voiceGenders;
  const fallbackLabel = llmFallback ? stack.llmFallback : mainCaptions ? undefined : base.providers.llmFallback;
  return {
    speak: speak ?? base.speak,
    captions: withCaptionFallback(mainCaptions ?? base.captions, fallbackCaptions),
    voice: voice?.voice ?? base.voice,
    ...(voiceGenders && voiceGenders.length ? { voiceGenders } : {}),
    providers: {
      stt: speak ? stack.stt : base.providers.stt,
      llm: mainCaptions ? stack.llm : base.providers.llm,
      ...(fallbackLabel ? { llmFallback: fallbackLabel } : {}),
      tts: voice ? stack.tts : base.providers.tts,
    },
    measuredAt: base.measuredAt,
  };
}

/** Where a language belongs in a listener (translated language) picker. */
export function listenerGroup(c: LanguageCapability): ListenerGroup {
  if (c.captions === 'excellent' || c.captions === 'good') {
    if (c.voice === 'natural') return 'natural-voice';
    if (c.voice === 'basic') return 'captions-basic-voice';
    return 'captions-only';
  }
  if (c.captions === 'basic') return 'captions-preview';
  return 'hidden';
}

/** Whether a language belongs in a speaker (spoken language) picker: 'beta' languages are listed with a label. */
export function speakerListing(c: LanguageCapability): SpeakerListing {
  if (c.speak === 'excellent' || c.speak === 'good') return 'yes';
  if (c.speak === 'basic') return 'beta';
  return 'no';
}

/** True when automatic language detection recognises this language reliably. */
export function supportsAutoDetect(code: string): boolean {
  return AUTO_DETECT_LANGUAGES.includes(normalizeCapabilityCode(code));
}

/** Legacy single rating derived from a capability (matches LANGUAGE_METADATA ttsSupport for the system preset). */
export function capabilityTtsSupport(c: LanguageCapability): TTSSupport {
  switch (listenerGroup(c)) {
    case 'natural-voice':
      return c.captions === 'excellent' ? 'excellent' : 'good';
    case 'captions-basic-voice':
      return 'moderate';
    case 'captions-only':
      return 'limited';
    default:
      return 'unknown';
  }
}

const LISTENER_GROUP_ORDER: ListenerGroup[] = ['natural-voice', 'captions-basic-voice', 'captions-only', 'captions-preview'];

/**
 * Groups listener languages in display order: natural voice, captions + basic voice, captions only, then
 * preview. Languages without usable captions are left out. Languages outside the measurement are placed in
 * the preview group so a host-provided language is never dropped silently. Empty groups are omitted.
 */
export function groupListenerLanguages<T extends { code: string }>(
  languages: T[],
  stack: LanguageCapabilityStack = 'system',
): ListenerLanguageGroup<T>[] {
  const buckets = new Map<ListenerGroup, T[]>();
  for (const lang of languages) {
    if (!lang || lang.code === 'auto') continue;
    const group = isLanguageMeasured(lang.code)
      ? listenerGroup(getLanguageCapability(lang.code, stack))
      : 'captions-preview';
    if (group === 'hidden') continue;
    const bucket = buckets.get(group) ?? [];
    bucket.push(lang);
    buckets.set(group, bucket);
  }
  return LISTENER_GROUP_ORDER.filter((group) => buckets.has(group)).map((group) => ({
    group,
    label: LISTENER_GROUP_LABELS[group],
    note: LISTENER_GROUP_NOTES[group],
    languages: buckets.get(group) as T[],
  }));
}

/**
 * Speaker languages that transcribe well enough to list. Each entry carries `beta: true` when the language
 * is supported at a basic level. Languages outside the measurement are kept and marked beta.
 */
export function filterSpeakerLanguages<T extends { code: string }>(
  languages: T[],
  stack: LanguageCapabilityStack = 'system',
): Array<T & { beta: boolean }> {
  const out: Array<T & { beta: boolean }> = [];
  for (const lang of languages) {
    if (!lang || lang.code === 'auto') continue;
    const listing = isLanguageMeasured(lang.code)
      ? speakerListing(getLanguageCapability(lang.code, stack))
      : 'beta';
    if (listing === 'no') continue;
    out.push({ ...lang, beta: listing === 'beta' });
  }
  return out;
}
