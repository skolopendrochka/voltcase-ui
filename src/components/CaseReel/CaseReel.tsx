import { useEffect, useRef, useState } from 'react'
import { cx } from '../../cx'
import { rarityLabel, type Rarity } from '../../types'

export interface ReelItem {
  id: string
  title: string
  rarity: Rarity
}

export interface CaseReelProps {
  /** Предметы, которые едут по ленте */
  items: ReelItem[]
  /** Увеличьте значение, чтобы запустить прокрутку */
  spinKey?: number
  /** Индекс предмета, на котором остановится лента */
  winnerIndex?: number
  /** Длительность анимации в миллисекундах */
  duration?: number
  /** Вызывается, когда лента остановилась */
  onRest?: (item: ReelItem) => void
}

const TILE = 148
const GAP = 10
const STEP = TILE + GAP
const LOOPS = 8

export function CaseReel({
  items,
  spinKey = 0,
  winnerIndex = 0,
  duration = 4800,
  onRest,
}: CaseReelProps) {
  const frameRef = useRef<HTMLDivElement>(null)
  const onRestRef = useRef(onRest)
  const [offset, setOffset] = useState(0)
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    onRestRef.current = onRest
  }, [onRest])

  const safeWinner = items.length
    ? ((winnerIndex % items.length) + items.length) % items.length
    : 0
  const sequence = items.length
    ? Array.from({ length: LOOPS + 3 }, () => items).flat()
    : []

  useEffect(() => {
    const frame = frameRef.current
    if (!frame || items.length === 0) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const center = (index: number) => frame.clientWidth / 2 - TILE / 2 - index * STEP
    const targetIndex = LOOPS * items.length + safeWinner

    if (spinKey === 0 || reduce) {
      setAnimate(false)
      setOffset(center(spinKey === 0 ? Math.min(2, items.length - 1) : targetIndex))
      if (spinKey !== 0 && reduce) onRestRef.current?.(items[safeWinner])
      return
    }

    setAnimate(false)
    setOffset(center(0))
    let secondFrame = 0
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        setAnimate(true)
        setOffset(center(targetIndex))
      })
    })
    const timer = window.setTimeout(() => {
      onRestRef.current?.(items[safeWinner])
    }, duration)

    return () => {
      cancelAnimationFrame(firstFrame)
      cancelAnimationFrame(secondFrame)
      window.clearTimeout(timer)
    }
  }, [duration, items, safeWinner, spinKey])

  return (
    <div
      className="vc-reel"
      style={{ ['--vc-reel-duration' as string]: `${duration}ms` }}
    >
      <div
        ref={frameRef}
        className="vc-reel__frame"
        aria-label="Лента кейса"
        aria-busy={animate}
      >
        <div className="vc-reel__fade" aria-hidden="true" />
        <div className="vc-reel__marker" aria-hidden="true" />
        <div
          className={cx('vc-reel__track', animate && 'is-animated')}
          style={{ transform: `translate3d(${offset}px, 0, 0)` }}
        >
          {sequence.map((item, index) => (
            <article
              key={`${item.id}-${index}`}
              className={cx('vc-reel__item', `vc-rarity-${item.rarity}`)}
            >
              <span>{rarityLabel[item.rarity]}</span>
              <strong>{item.title}</strong>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
