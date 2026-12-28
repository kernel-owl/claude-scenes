import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register, ThemeSetArgs, ThemeStyle } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENES, SINO_DELAY } from './scenes.js'
import type { Mood } from '../types'

// Forest green and gold by night, ivory and forest ink by day.
const { theme, problems } = makeColors({
  label: 'Forest and gold',
  roles: { accent: '#c9a45c', danger: '#b8402f', success: '#4e9a5b', warning: '#c2701c', pro: '#7a5a9a' },
  light: {
    // Gold is too pale on ivory, so the light mode's accent is forest green.
    roles: { accent: '#195d36' },
    gray: {
      anchors: {
        'surface-0': '#efe7d5',
        'surface-1': '#f5efe1',
        'surface-2': '#fbf7ec',
        'text-primary': '#1a3227',
        'text-secondary': '#3d5548',
        'text-muted': '#54675b',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0a1f19',
        'surface-1': '#133128',
        'surface-2': '#18382e',
        'surface-3': '#1d3f34',
        'text-primary': '#f4efe3',
        'text-secondary': '#dcc48c',
        'text-muted': '#bfa670',
      },
    },
  },
})

// The frame and sidebar take surface-0, deeper than the chat. Replies take the scene's own page color.
const colors = {
  ...theme,
  inputs: {
    light: { ...theme.inputs.light, 'bg-assistant-message': '#efe7d5' as const },
    dark: { ...theme.inputs.dark, 'bg-assistant-message': '#0e2a22' as const },
  },
}

const STYLE: ThemeStyle = {
  Text: { lineHeight: 25 },
  Heading: { color: 'text-accent' },
  // The page's own color with a feathered edge: a scene fades out behind a reply, and no
  // panel shows. Tool rows keep the app's look.
  AssistantMessage: { backgroundColor: 'bg-assistant-message', paddingY: 8, shadow: { blur: 14, color: 'bg-assistant-message' } },
  // One step lighter than the page, with no outline, melting into it at the edge.
  UserMessage: {
    color: 'text-primary',
    backgroundColor: 'surface-1',
    borderWidth: 0,
    radius: 20,
    paddingX: 18,
    paddingY: 12,
    shadow: { blur: 22, color: 'surface-1' },
  },
}
const mood = atom({ plugin: 'forest-gold', key: 'mood' } as const, 'svg')

// Tools that go somewhere to look: a browser, the web, or a connector's own search.
const isTrip = (tool: string): boolean =>
  /^(WebSearch|WebFetch)$|^mcp__(claude-in-chrome|Claude_Browser|remote-devices)__/.test(tool) ||
  (/^mcp__(?!ccd_).*__(\w+_)?(search|find|lookup)(_\w+)?$/.test(tool))
// Bookkeeping that says nothing of where Claude is working.
const isNeutral = (tool: string): boolean => /^(ToolSearch|ScheduleWakeup)$|^mcp__ccd_/.test(tool)

// How long a drawing that plays once takes, in ms: leaving, and the two ways home.
const PLAYS: Partial<Record<Mood, number>> = { away: 5600, back: 8000, workingBack: 8000 }
type Wanted = 'svg' | 'working' | 'away'
let wanted: Wanted = 'svg'
let isPlaying = false

// Draws what is wanted now, and once a move has played out, what is wanted by then.
const settle = async ($: EngineInterface): Promise<void> => {
  const now = await read($, mood)
  const isSame = now === wanted || (wanted === 'svg' && now === 'back') || (wanted === 'working' && now === 'workingBack')
  if (isPlaying || isSame) {
    return
  }
  const next: Mood = now !== 'away' ? wanted : wanted === 'svg' ? 'back' : 'workingBack'
  const lasts = PLAYS[next]
  if (lasts !== undefined) {
    isPlaying = true
    $.clock.after(lasts, () => {
      isPlaying = false
      void settle($).catch(error => $.ui.log(`forest-gold: ${String(error)}`))
    })
  }
  await update($, mood, () => next)
}

// The drawing is a nicety: a failure here never holds up a turn or a tool.
const turnTo = async ($: EngineInterface, to: Wanted): Promise<void> => {
  wanted = to
  try {
    await settle($)
  } catch (error) {
    $.ui.log(`forest-gold: ${String(error)}`)
  }
}
// The sinogram slides one period in this many ms.
const SLIDE = 80000
let drawn = { key: '', source: '' }

// One drawing, its sinogram where the time puts it. Kept until the drawing changes, as a new
// text would start the animal's move again.
const timed = async ($: EngineInterface, key: string, svg: string): Promise<string> => {
  if (!svg.includes(SINO_DELAY)) {
    return svg
  }
  if (drawn.key !== key) {
    const now = await $.clock.now().catch(() => 0)
    drawn = { key, source: svg.replace(SINO_DELAY, `-${((now % SLIDE) / 1000).toFixed(2)}s`) }
  }

  return drawn.source
}

const NAMES = Object.keys(SCENES)
const OFF = 'off'
const FIRST = 'owl'

const isKnown = (name: unknown): name is string =>
  typeof name === 'string' && (name === OFF || NAMES.includes(name))

/** The scene picked last, kept across sessions. */
const chosen = async ($: EngineInterface): Promise<string> => {
  const name = await $.store.get('background').catch(() => undefined)

  return isKnown(name) ? name : FIRST
}

const show = async ($: EngineInterface, name: string): Promise<void> => {
  const plain: ThemeSetArgs = {
    colors,
    // No frost: the sidebar and the other panels stay solid beside the scene.
    backdrop: name === OFF ? { color: 'surface-0' } : { scene: name, glass: false },
  }
  // An older build refuses `style`: fall back to the colors and the scene.
  const set = await $.theme.set({ ...plain, style: STYLE }).catch(error => {
    $.ui.toast(`forest-gold: ${String(error)}`)

    return $.theme.set(plain)
  })
  $.ui.status(set.isDrawn ? undefined : set.reason)
}

const list = (current: string): string =>
  [
    'Scenes:',
    ...NAMES.map(name => `${name === current ? '>' : '-'} ${name}: ${SCENES[name]?.about ?? ''}`),
    `${current === OFF ? '>' : '-'} off: plain background`,
    'Type /scene and a name, or /scene next to step through them.',
  ].join('\n')

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    await $.command.register({
      name: 'scene',
      description: 'Change the background scene',
      argumentHint: `[${[...NAMES, OFF, 'next'].join(' | ')}]`,
      immediate: true,
    })
    await show($, await chosen($))

    return next(e)
  })

  on('turn.start', async ($, e, next) => {
    if (e.agentId === undefined) {
      await turnTo($, 'working')
    }

    return next(e)
  })

  on('tool.call', async ($, e, next) => {
    if (e.agentId === undefined && !isNeutral(e.tool)) {
      await turnTo($, isTrip(e.tool) ? 'away' : 'working')
    }

    return next(e)
  }).catch(($, e, next) => next(e))

  on('turn.complete', async ($, e, next) => {
    if (e.agentId === undefined) {
      await turnTo($, 'svg')
    }

    return next(e)
  })

  on('command.run', { command: 'scene' }, async ($, e) => {
    const current = await chosen($)
    const asked = e.args.trim().toLowerCase()
    const name = asked === 'next' ? (NAMES[(NAMES.indexOf(current) + 1) % NAMES.length] ?? FIRST) : asked

    if (name === '') {
      return { text: list(current) }
    }
    if (!isKnown(name)) {
      return { text: `No scene called "${name}".\n${list(current)}` }
    }
    await $.store.set('background', name)
    await show($, name)

    return { text: `Background: ${name}` }
  })

  on('ui.render', { component: 'Backdrop' }, async ($, e, next) => {
    const scene = e.props.plugin === 'forest-gold' ? SCENES[e.props.scene] : undefined

    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || scene === undefined) {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)

    // Only a scene with moods reads one, so the others are not drawn again at every turn.
    const now = scene.working === undefined ? 'svg' : await read($, mood)
    const source = await timed($, `${e.props.scene} ${now}`, scene[now] ?? scene.svg)

    return <Svg source={source} alt={`Background: ${scene.about}`} isInteractive />
  })
}
