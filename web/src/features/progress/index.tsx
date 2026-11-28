import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

const STORAGE_KEY = 'aula-fea:progress'

interface ProgressState {
  /** `moduleId/lessonId` keys of completed lessons. */
  lessons: string[]
  /** Exercise ids marked solved. */
  exercises: string[]
  /** Last lesson opened, for "continue where you left off". */
  last?: { moduleId: string; lessonId: string }
}

const EMPTY: ProgressState = { lessons: [], exercises: [] }

function read(): ProgressState {
  if (typeof window === 'undefined') return EMPTY
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return EMPTY
    const parsed = JSON.parse(raw) as Partial<ProgressState>
    return {
      lessons: Array.isArray(parsed.lessons) ? parsed.lessons : [],
      exercises: Array.isArray(parsed.exercises) ? parsed.exercises : [],
      last: parsed.last,
    }
  } catch {
    return EMPTY
  }
}

export const lessonKey = (moduleId: string, lessonId: string) => `${moduleId}/${lessonId}`

interface ProgressValue {
  isLessonDone: (moduleId: string, lessonId: string) => boolean
  toggleLesson: (moduleId: string, lessonId: string) => void
  isExerciseDone: (id: string) => boolean
  toggleExercise: (id: string) => void
  /** Called on lesson view to power "continue where you left off". */
  recordVisit: (moduleId: string, lessonId: string) => void
  last: ProgressState['last']
  doneLessonCount: number
  doneExerciseCount: number
  /** Completed lessons within one module. */
  moduleDoneCount: (moduleId: string, lessonIds: string[]) => number
  reset: () => void
}

const ProgressContext = createContext<ProgressValue | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(read)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      /* quota or private mode — progress is a convenience, not critical */
    }
  }, [state])

  const toggleIn = (list: string[], id: string) =>
    list.includes(id) ? list.filter((x) => x !== id) : [...list, id]

  const value = useMemo<ProgressValue>(() => {
    const lessonSet = new Set(state.lessons)
    const exerciseSet = new Set(state.exercises)
    return {
      isLessonDone: (m, l) => lessonSet.has(lessonKey(m, l)),
      toggleLesson: (m, l) =>
        setState((s) => ({ ...s, lessons: toggleIn(s.lessons, lessonKey(m, l)) })),
      isExerciseDone: (id) => exerciseSet.has(id),
      toggleExercise: (id) => setState((s) => ({ ...s, exercises: toggleIn(s.exercises, id) })),
      recordVisit: (moduleId, lessonId) =>
        setState((s) =>
          s.last?.moduleId === moduleId && s.last?.lessonId === lessonId
            ? s
            : { ...s, last: { moduleId, lessonId } },
        ),
      last: state.last,
      doneLessonCount: state.lessons.length,
      doneExerciseCount: state.exercises.length,
      moduleDoneCount: (moduleId, lessonIds) =>
        lessonIds.reduce((n, l) => n + (lessonSet.has(lessonKey(moduleId, l)) ? 1 : 0), 0),
      reset: () => setState(EMPTY),
    }
  }, [state])

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress(): ProgressValue {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used inside <ProgressProvider>')
  return ctx
}

// `recordVisit` is called from a render effect on the lesson page; guarding the
// no-op case above keeps that from looping.
