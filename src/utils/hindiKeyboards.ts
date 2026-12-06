import { HindiLayout } from '../types/typing';

export interface HindiKeyDef {
  code: string;
  qwerty: string;
  normal: string;
  shift: string;
  width?: number; // relative units (1 = standard key)
}

export type HindiKeyboardRows = HindiKeyDef[][];

/**
 * Standard Government of India INSCRIPT Hindi keyboard layout
 * Mapped by physical KeyboardEvent.code
 */
export const INSCRIPT_ROWS: HindiKeyboardRows = [
  [
    { code: 'Backquote', qwerty: '`', normal: 'ॊ', shift: 'ऒ' },
    { code: 'Digit1', qwerty: '1', normal: '१', shift: 'ऍ' },
    { code: 'Digit2', qwerty: '2', normal: '२', shift: 'ॅ' },
    { code: 'Digit3', qwerty: '3', normal: '३', shift: '्र' },
    { code: 'Digit4', qwerty: '4', normal: '४', shift: 'र्' },
    { code: 'Digit5', qwerty: '5', normal: '५', shift: 'ज्ञ' },
    { code: 'Digit6', qwerty: '6', normal: '६', shift: 'त्र' },
    { code: 'Digit7', qwerty: '7', normal: '७', shift: 'क्ष' },
    { code: 'Digit8', qwerty: '8', normal: '८', shift: 'श्र' },
    { code: 'Digit9', qwerty: '9', normal: '९', shift: '(' },
    { code: 'Digit0', qwerty: '0', normal: '०', shift: ')' },
    { code: 'Minus', qwerty: '-', normal: '-', shift: 'ः' },
    { code: 'Equal', qwerty: '=', normal: 'ृ', shift: 'ऋ' },
  ],
  [
    { code: 'KeyQ', qwerty: 'Q', normal: 'ौ', shift: 'औ' },
    { code: 'KeyW', qwerty: 'W', normal: 'ै', shift: 'ऐ' },
    { code: 'KeyE', qwerty: 'E', normal: 'ा', shift: 'आ' },
    { code: 'KeyR', qwerty: 'R', normal: 'ी', shift: 'ई' },
    { code: 'KeyT', qwerty: 'T', normal: 'ू', shift: 'ऊ' },
    { code: 'KeyY', qwerty: 'Y', normal: 'ब', shift: 'भ' },
    { code: 'KeyU', qwerty: 'U', normal: 'ह', shift: 'ङ' },
    { code: 'KeyI', qwerty: 'I', normal: 'ग', shift: 'घ' },
    { code: 'KeyO', qwerty: 'O', normal: 'द', shift: 'ध' },
    { code: 'KeyP', qwerty: 'P', normal: 'ज', shift: 'झ' },
    { code: 'BracketLeft', qwerty: '[', normal: 'ड', shift: 'ढ' },
    { code: 'BracketRight', qwerty: ']', normal: '़', shift: 'ञ' },
    { code: 'Backslash', qwerty: '\\', normal: 'ॉ', shift: 'ऑ' },
  ],
  [
    { code: 'KeyA', qwerty: 'A', normal: 'ो', shift: 'ओ' },
    { code: 'KeyS', qwerty: 'S', normal: 'े', shift: 'ए' },
    { code: 'KeyD', qwerty: 'D', normal: '्', shift: 'अ' },
    { code: 'KeyF', qwerty: 'F', normal: 'ि', shift: 'इ' },
    { code: 'KeyG', qwerty: 'G', normal: 'ु', shift: 'उ' },
    { code: 'KeyH', qwerty: 'H', normal: 'प', shift: 'फ' },
    { code: 'KeyJ', qwerty: 'J', normal: 'र', shift: 'ऱ' },
    { code: 'KeyK', qwerty: 'K', normal: 'क', shift: 'ख' },
    { code: 'KeyL', qwerty: 'L', normal: 'त', shift: 'थ' },
    { code: 'Semicolon', qwerty: ';', normal: 'च', shift: 'छ' },
    { code: 'Quote', qwerty: "'", normal: 'ट', shift: 'ठ' },
  ],
  [
    { code: 'KeyZ', qwerty: 'Z', normal: 'ॆ', shift: 'ऎ' },
    { code: 'KeyX', qwerty: 'X', normal: 'ं', shift: 'ँ' },
    { code: 'KeyC', qwerty: 'C', normal: 'म', shift: 'ण' },
    { code: 'KeyV', qwerty: 'V', normal: 'न', shift: 'ऩ' },
    { code: 'KeyB', qwerty: 'B', normal: 'व', shift: 'ळ' },
    { code: 'KeyN', qwerty: 'N', normal: 'ल', shift: 'ळ' },
    { code: 'KeyM', qwerty: 'M', normal: 'स', shift: 'श' },
    { code: 'Comma', qwerty: ',', normal: ',', shift: 'ष' },
    { code: 'Period', qwerty: '.', normal: '.', shift: '।' },
    { code: 'Slash', qwerty: '/', normal: 'य', shift: 'य़' },
  ],
];

/**
 * Standard Kruti Dev 010 / Remington Gail layout mapped to Unicode Devanagari
 * Matches Remington exam muscle memory: k->ा, d->क, f->ि, s->े, h->ी, j->र, l->स, etc.
 */
export const KRUTIDEV_ROWS: HindiKeyboardRows = [
  [
    { code: 'Backquote', qwerty: '`', normal: 'ृ', shift: '्' },
    { code: 'Digit1', qwerty: '1', normal: '१', shift: '!' },
    { code: 'Digit2', qwerty: '2', normal: '२', shift: '/' },
    { code: 'Digit3', qwerty: '3', normal: '३', shift: 'रु' },
    { code: 'Digit4', qwerty: '4', normal: '४', shift: '+' },
    { code: 'Digit5', qwerty: '5', normal: '५', shift: ':' },
    { code: 'Digit6', qwerty: '6', normal: '६', shift: '‘' },
    { code: 'Digit7', qwerty: '7', normal: '७', shift: '-' },
    { code: 'Digit8', qwerty: '8', normal: '८', shift: '’' },
    { code: 'Digit9', qwerty: '9', normal: '९', shift: ';' },
    { code: 'Digit0', qwerty: '0', normal: '०', shift: 'द्ध' },
    { code: 'Minus', qwerty: '-', normal: '.', shift: 'ऋ' },
    { code: 'Equal', qwerty: '=', normal: 'त्र', shift: '्' },
  ],
  [
    { code: 'KeyQ', qwerty: 'Q', normal: 'ु', shift: 'फ' },
    { code: 'KeyW', qwerty: 'W', normal: 'ू', shift: 'ॅ' },
    { code: 'KeyE', qwerty: 'E', normal: 'म', shift: 'म्' },
    { code: 'KeyR', qwerty: 'R', normal: 'त', shift: 'त्' },
    { code: 'KeyT', qwerty: 'T', normal: 'ज', shift: 'ज्' },
    { code: 'KeyY', qwerty: 'Y', normal: 'ल', shift: 'ल्' },
    { code: 'KeyU', qwerty: 'U', normal: 'न', shift: 'न्' },
    { code: 'KeyI', qwerty: 'I', normal: 'प', shift: 'प्' },
    { code: 'KeyO', qwerty: 'O', normal: 'व', shift: 'व्' },
    { code: 'KeyP', qwerty: 'P', normal: 'च', shift: 'च्' },
    { code: 'BracketLeft', qwerty: '[', normal: 'ख', shift: 'क्ष' },
    { code: 'BracketRight', qwerty: ']', normal: ',', shift: 'द्व' },
    { code: 'Backslash', qwerty: '\\', normal: '?', shift: '।' },
  ],
  [
    { code: 'KeyA', qwerty: 'A', normal: 'ं', shift: '।', },
    { code: 'KeyS', qwerty: 'S', normal: 'े', shift: 'ै' },
    { code: 'KeyD', qwerty: 'D', normal: 'क', shift: 'क्' },
    { code: 'KeyF', qwerty: 'F', normal: 'ि', shift: 'थ' },
    { code: 'KeyG', qwerty: 'G', normal: 'ह', shift: 'ळ' },
    { code: 'KeyH', qwerty: 'H', normal: 'ी', shift: 'भ' },
    { code: 'KeyJ', qwerty: 'J', normal: 'र', shift: 'श्र' },
    { code: 'KeyK', qwerty: 'K', normal: 'ा', shift: 'ज्ञ' },
    { code: 'KeyL', qwerty: 'L', normal: 'स', shift: 'स्' },
    { code: 'Semicolon', qwerty: ';', normal: 'य', shift: 'रू' },
    { code: 'Quote', qwerty: "'", normal: 'श', shift: 'ष' },
  ],
  [
    { code: 'KeyZ', qwerty: 'Z', normal: '्र', shift: 'र्' },
    { code: 'KeyX', qwerty: 'X', normal: 'ग', shift: 'ग्' },
    { code: 'KeyC', qwerty: 'C', normal: 'ब', shift: 'ब्' },
    { code: 'KeyV', qwerty: 'V', normal: 'अ', shift: 'ट' },
    { code: 'KeyB', qwerty: 'B', normal: 'इ', shift: 'ठ' },
    { code: 'KeyN', qwerty: 'N', normal: 'द', shift: 'छ' },
    { code: 'KeyM', qwerty: 'M', normal: 'उ', shift: 'ड' },
    { code: 'Comma', qwerty: ',', normal: 'ए', shift: 'ढ' },
    { code: 'Period', qwerty: '.', normal: 'ण', shift: 'झ' },
    { code: 'Slash', qwerty: '/', normal: 'ध', shift: 'घ' },
  ],
];

/**
 * Mangal Unicode uses the Windows/Unicode Inscript key map as its standard reference
 */
export const MANGAL_ROWS: HindiKeyboardRows = INSCRIPT_ROWS;

export function getHindiKeyboardRows(layout: HindiLayout): HindiKeyboardRows {
  if (layout === 'krutidev') return KRUTIDEV_ROWS;
  if (layout === 'inscript') return INSCRIPT_ROWS;
  return MANGAL_ROWS;
}

const buildLookupMap = (rows: HindiKeyboardRows): Record<string, { normal: string; shift: string }> => {
  const map: Record<string, { normal: string; shift: string }> = {};
  for (const row of rows) {
    for (const key of row) {
      map[key.code] = { normal: key.normal, shift: key.shift };
    }
  }
  return map;
};

const INSCRIPT_MAP = buildLookupMap(INSCRIPT_ROWS);
const KRUTIDEV_MAP = buildLookupMap(KRUTIDEV_ROWS);

/**
 * Converts a physical keyboard press (code + shiftKey) to Devanagari text
 * for Inscript or Kruti Dev layouts. Returns null if key should pass through.
 */
export function mapPhysicalKeyToHindi(
  code: string,
  shiftKey: boolean,
  layout: HindiLayout
): string | null {
  if (layout === 'mangal') return null; // Mangal uses native OS/IME Unicode input
  if (code === 'Space') return ' ';

  const table = layout === 'krutidev' ? KRUTIDEV_MAP : INSCRIPT_MAP;
  const entry = table[code];
  if (!entry) return null;

  return shiftKey ? entry.shift : entry.normal;
}

/**
 * Kruti Dev compound vowel helper:
 * Users typing Remington often type combinations like:
 * अ + ा -> आ, ए + े -> ऐ, अ + ा + े -> ओ, अ + ा + ै -> औ, इ + र् -> ई, उ + ू -> ऊ, ं + ॅ -> ँ
 */
export function applyKrutiDevComposition(currentTyped: string, incoming: string): string {
  if (currentTyped.length === 0) return incoming;
  const last = currentTyped[currentTyped.length - 1];

  // अ + ा -> आ
  if (last === 'अ' && incoming === 'ा') {
    return currentTyped.slice(0, -1) + 'आ';
  }
  // आ + े -> ओ
  if (last === 'आ' && incoming === 'े') {
    return currentTyped.slice(0, -1) + 'ओ';
  }
  // आ + ै -> औ
  if (last === 'आ' && incoming === 'ै') {
    return currentTyped.slice(0, -1) + 'औ';
  }
  // ा + े -> ो (matra o)
  if (last === 'ा' && incoming === 'े') {
    return currentTyped.slice(0, -1) + 'ो';
  }
  // ा + ै -> ौ (matra au)
  if (last === 'ा' && incoming === 'ै') {
    return currentTyped.slice(0, -1) + 'ौ';
  }
  // ए + े -> ऐ
  if (last === 'ए' && incoming === 'े') {
    return currentTyped.slice(0, -1) + 'ऐ';
  }
  // इ + र् -> ई
  if (last === 'इ' && incoming === 'र्') {
    return currentTyped.slice(0, -1) + 'ई';
  }
  // उ + ू -> ऊ
  if (last === 'उ' && incoming === 'ू') {
    return currentTyped.slice(0, -1) + 'ऊ';
  }
  // ं + ॅ -> ँ
  if (last === 'ं' && incoming === 'ॅ') {
    return currentTyped.slice(0, -1) + 'ँ';
  }

  return currentTyped + incoming;
}

export interface KeyHighlightTarget {
  code: string;
  shiftRequired: boolean;
  hintNote?: string;
}

/**
 * Finds the exact key (and whether Shift is needed) on the active Hindi layout
 * for the next expected Devanagari character in the passage.
 */
export function findHindiKeyForChar(
  char: string | undefined,
  layout: HindiLayout
): KeyHighlightTarget | null {
  if (!char) return null;
  if (char === ' ') {
    return { code: 'Space', shiftRequired: false };
  }

  const rows = getHindiKeyboardRows(layout);

  // Direct exact match first
  for (const row of rows) {
    for (const key of row) {
      if (key.normal === char) {
        return { code: key.code, shiftRequired: false };
      }
      if (key.shift === char) {
        return { code: key.code, shiftRequired: true };
      }
    }
  }

  // Kruti Dev composite vowels / matras hints
  if (layout === 'krutidev') {
    const compositeMap: Record<string, KeyHighlightTarget> = {
      'आ': { code: 'KeyV', shiftRequired: false, hintNote: 'V (अ) + K (ा)' },
      'ई': { code: 'KeyB', shiftRequired: false, hintNote: 'B (इ) + Shift+Z' },
      'ऊ': { code: 'KeyM', shiftRequired: false, hintNote: 'M (उ) + W (ू)' },
      'ऐ': { code: 'Comma', shiftRequired: false, hintNote: ', (ए) + S (े)' },
      'ओ': { code: 'KeyV', shiftRequired: false, hintNote: 'V + K + S' },
      'औ': { code: 'KeyV', shiftRequired: false, hintNote: 'V + K + Shift+S' },
      'ो': { code: 'KeyK', shiftRequired: false, hintNote: 'K (ा) + S (े)' },
      'ौ': { code: 'KeyK', shiftRequired: false, hintNote: 'K (ा) + Shift+S (ै)' },
      'ँ': { code: 'KeyA', shiftRequired: false, hintNote: 'A (ं) + Shift+W (ॅ)' },
      'ः': { code: 'Digit5', shiftRequired: true, hintNote: 'Shift + 5 (:)' },
      '्': { code: 'Equal', shiftRequired: true, hintNote: 'Shift + = (हलंत)' },
      'ड़': { code: 'KeyM', shiftRequired: true },
      'ढ़': { code: 'Comma', shiftRequired: true },
    };
    if (compositeMap[char]) return compositeMap[char];
  }

  // Common Devanagari nukta fallback
  if (char === 'ड़') return findHindiKeyForChar('ड', layout);
  if (char === 'ढ़') return findHindiKeyForChar('ढ', layout);

  return null;
}

export const HINDI_LAYOUT_INFO: Record<
  HindiLayout,
  { name: string; subtitle: string; badge: string }
> = {
  mangal: {
    name: 'Mangal (Unicode)',
    subtitle: 'Standard Unicode Devanagari input (works with OS Hindi IME or copy-free Unicode typing)',
    badge: 'Unicode',
  },
  inscript: {
    name: 'Inscript',
    subtitle: 'Official Government of India physical QWERTY-to-Inscript keystroke mapping',
    badge: 'Govt Std',
  },
  krutidev: {
    name: 'Kruti Dev (Remington)',
    subtitle: 'Physical Remington keystroke mapping (k→ा, d→क, f→ि, s→े, h→ी) converted to Unicode in real time',
    badge: 'Remington',
  },
};
