import { useState, useMemo } from 'react'
import styles from './Translator.module.scss'
import {
  type Difficulty,
  type TranslationMode,
  type CopyStatus,
  encodeToLeet,
  decodeFromLeet,
} from '../utils/leetspeak'

const difficulties: { value: Difficulty; label: string }[] = [
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hardcore', label: 'Hardcore' },
]

export function Translator() {
  const [inputText, setInputText] = useState<string>('')
  const [difficulty, setDifficulty] = useState<Difficulty>('easy')
  const [mode, setMode] = useState<TranslationMode>('encode')
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle')

  const outputText = useMemo(() => {
    if (!inputText.trim()) return ''
    return mode === 'encode'
      ? encodeToLeet(inputText, difficulty)
      : decodeFromLeet(inputText, difficulty)
  }, [inputText, difficulty, mode])

  const handleCopy = async () => {
    if (!outputText) return
    try {
      await navigator.clipboard.writeText(outputText)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('error')
    } finally {
      setTimeout(() => setCopyStatus('idle'), 2000)
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.controls}>
        <div>
          <div className={styles.label}>Level</div>
          <div className={styles.segmentedControl}>
            {difficulties.map((d) => (
              <button
                key={d.value}
                className={difficulty === d.value ? styles.active : undefined}
                onClick={() => setDifficulty(d.value)}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className={styles.label}>Mode</div>
          <div className={styles.modeToggle}>
            <button
              className={mode === 'encode' ? styles.active : undefined}
              onClick={() => setMode('encode')}
            >
              Encode
            </button>
            <button
              className={mode === 'decode' ? styles.active : undefined}
              onClick={() => setMode('decode')}
            >
              Decode
            </button>
          </div>
        </div>
      </div>

      <div className={styles.grid}>
        <div className={styles.panel}>
          <div className={styles.label}>Input</div>
          <textarea
            className={styles.textarea}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={mode === 'encode' ? 'Type normal text...' : 'Paste leet text...'}
          />
        </div>

        <div className={styles.panel}>
          <div className={styles.label}>Output</div>
          <textarea
            className={styles.textarea}
            value={outputText}
            readOnly
            placeholder="Output appears here..."
          />
          <button
            className={[
              styles.copyButton,
              copyStatus === 'copied' ? styles.copied : '',
              copyStatus === 'error' ? styles.error : '',
            ]
              .filter(Boolean)
              .join(' ')}
            onClick={handleCopy}
            disabled={!outputText || copyStatus === 'copied'}
          >
            {copyStatus === 'copied' ? 'Copied!' : copyStatus === 'error' ? 'Failed' : 'Copy'}
          </button>
        </div>
      </div>
    </div>
  )
}
