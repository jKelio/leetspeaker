export type Difficulty = 'easy' | 'medium' | 'hardcore'
export type TranslationMode = 'encode' | 'decode'
export type CopyStatus = 'idle' | 'copied' | 'error'

type SubstitutionMap = Record<string, string>

const EASY_MAP: SubstitutionMap = {
  A: '4',
  E: '3',
  I: '1',
  O: '0',
  S: '5',
  T: '7',
}

const MEDIUM_MAP: SubstitutionMap = {
  ...EASY_MAP,
  B: '8',
  G: '9',
  Z: '2',
  L: '1',
  C: '(',
  H: '|-|',
  N: '|\\|',
  W: '\\/\\/',
}

const HARDCORE_MAP: SubstitutionMap = {
  ...MEDIUM_MAP,
  A: '@',
  E: '\u20ac',
  S: '$',
  T: '+',
  M: '|\\/|',
  U: '|_|',
  V: '\\/',
}

function getMap(level: Difficulty): SubstitutionMap {
  if (level === 'easy') return EASY_MAP
  if (level === 'medium') return MEDIUM_MAP
  return HARDCORE_MAP
}

export function encodeToLeet(input: string, level: Difficulty): string {
  const map = getMap(level)
  let result = ''
  for (const char of input) {
    const upper = char.toUpperCase()
    result += map[upper] ?? char
  }
  return result
}

// Cache reverse maps per difficulty level
const reverseMapCache = new Map<Difficulty, SubstitutionMap>()

function getReverseMap(level: Difficulty): SubstitutionMap {
  if (reverseMapCache.has(level)) return reverseMapCache.get(level)!
  const forward = getMap(level)
  const reverse: SubstitutionMap = {}
  for (const [plain, leet] of Object.entries(forward)) {
    if (!reverse[leet]) reverse[leet] = plain
  }
  reverseMapCache.set(level, reverse)
  return reverse
}

export function decodeFromLeet(input: string, level: Difficulty): string {
  const reverseMap = getReverseMap(level)
  // Sort tokens by length descending for greedy longest-match
  const sortedTokens = Object.keys(reverseMap).sort((a, b) => b.length - a.length)
  let result = ''
  let i = 0
  while (i < input.length) {
    let matched = false
    for (const token of sortedTokens) {
      if (input.startsWith(token, i)) {
        result += reverseMap[token]
        i += token.length
        matched = true
        break
      }
    }
    if (!matched) {
      result += input[i]
      i++
    }
  }
  return result
}
