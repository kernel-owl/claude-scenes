import { expect, mock, test } from 'claude-code/testing'

import { checkColors } from './make-colors.js'
import { SCENES } from './scenes.js'

const START = { cwd: '/', surface: 'desktop', isInteractive: true } as const

test('the theme is sent once and the desktop app can paint it', async ($, on) => {
  const sent: { colors?: unknown; style?: unknown }[] = []

  on('theme.set', (_, e) => {
    sent.push(e)
    return { value: { isDrawn: true, requestId: 'theme' } }
  })
  on('command.register', () => ({ value: { command: 'scene' } }))
  on('store.get', () => ({ value: undefined }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))

  await $.session.start(START)

  expect(sent.length).toBe(1)
  expect(sent[0]?.style === undefined).toBe(false)
  const unpainted = checkColors(sent[0]?.colors).filter(line => line.startsWith("Desktop won't paint"))
  expect(unpainted.length).toBe(0)
})

test('a build that refuses style still gets the colors', async ($, on) => {
  const sent: { colors?: unknown }[] = []

  on('theme.set', (_, e) => {
    if (e.style !== undefined) {
      return { deny: 'style is not known' }
    }
    sent.push(e)
    return { value: { isDrawn: true, requestId: 'theme' } }
  })
  on('command.register', () => ({ value: { command: 'scene' } }))
  on('store.get', () => ({ value: undefined }))
  on('ui.toast', () => ({ value: undefined }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))

  await $.session.start(START)

  expect(sent.length).toBe(1)
  expect(sent[0]?.colors === undefined).toBe(false)
})

// What the person types; the test leaves out where it was typed.
const typed = (args: string) => ({ command: 'scene', args }) as never

test('/scene changes the backdrop, keeps it, and refuses an unknown name', async ($, on) => {
  const scenes: unknown[] = []
  let kept: unknown

  on('ui.status', () => ({ value: undefined }))
  on('theme.set', (_, e) => {
    scenes.push(e.backdrop?.scene ?? 'off')
    return { value: { isDrawn: true, requestId: 'theme' } }
  })
  on('store.get', () => ({ value: kept }))
  on('store.set', (_, e) => {
    kept = e.value
    return { value: undefined }
  })

  await $.command.run(typed('tree'))
  await $.command.run(typed('next'))
  await $.command.run(typed('off'))
  const wrong = await $.command.run(typed('walrus'))

  expect(scenes.join(' ')).toBe('tree ripples off')
  expect(kept).toBe('off')
  expect(wrong.text?.startsWith('No scene called')).toBe(true)
})

test('every scene is drawn on the desktop', async $ => {
  for (const scene of Object.keys(SCENES)) {
    const ui = await $.ui.mount({
      plugin: 'forest-gold',
      component: 'Backdrop',
      requestId: 'backdrop',
      surface: 'desktop',
      props: { scene, plugin: 'forest-gold', glass: { blur: 16, opacity: 0.6 } },
    })

    expect((await ui.find({ type: 'Svg' })) === undefined).toBe(false)
    await ui.unmount()
  }
})

test('the penguin fishes, slides off on his belly, and waddles home', async ($, on) => {
  const clock = mock.clock(on)
  on('turn.start', (_, e) => ({ turnId: e.turnId }))
  on('turn.complete', () => ({ text: '' }))
  on('tool.call', () => ({ result: 'ok' }))
  const ui = await $.ui.mount({
    plugin: 'forest-gold',
    component: 'Backdrop',
    requestId: 'backdrop',
    surface: 'desktop',
    props: { scene: 'penguin', plugin: 'forest-gold', glass: { blur: 16, opacity: 0.6 } },
  })
  const has = async (name: string) => JSON.stringify(await ui.find({ type: 'Svg' }) ?? '').includes(`@keyframes ${name} `)

  expect(await has('psway')).toBe(true)
  await $.turn.start({ text: 'hello', turnId: 't1' })
  expect(await has('pcatch')).toBe(true)
  await $.tool.call({ tool: 'WebSearch' } as never)
  expect(await has('pglide')).toBe(true)
  await clock.advance(5600)
  await $.tool.call({ tool: 'Read' } as never)
  expect(await has('pwaddle')).toBe(true)
  await clock.advance(8000)
  await $.turn.complete({ turnId: 't1', text: 'done', reason: 'answer' } as never)
  expect(await has('psway')).toBe(true)
  await ui.unmount()
})

test('the yak grazes, trots off with a magnifying glass, and brings home a scroll', async ($, on) => {
  const clock = mock.clock(on)
  on('turn.start', (_, e) => ({ turnId: e.turnId }))
  on('turn.complete', () => ({ text: '' }))
  on('tool.call', () => ({ result: 'ok' }))
  const ui = await $.ui.mount({
    plugin: 'forest-gold',
    component: 'Backdrop',
    requestId: 'backdrop',
    surface: 'desktop',
    props: { scene: 'yak', plugin: 'forest-gold', glass: { blur: 16, opacity: 0.6 } },
  })
  const has = async (name: string) => JSON.stringify(await ui.find({ type: 'Svg' }) ?? '').includes(`@keyframes ${name} `)

  expect(await has('qtilt')).toBe(true)
  await $.turn.start({ text: 'hello', turnId: 't1' })
  expect(await has('qgraze')).toBe(true)
  await $.tool.call({ tool: 'WebSearch' } as never)
  expect(await has('qleave')).toBe(true)
  await clock.advance(5600)
  await $.tool.call({ tool: 'Read' } as never)
  expect(await has('qhome')).toBe(true)
  expect(await has('qgraze')).toBe(true)
  await clock.advance(8000)
  await $.turn.complete({ turnId: 't1', text: 'done', reason: 'answer' } as never)
  expect(await has('qtilt')).toBe(true)
  await ui.unmount()
})

test('the owl reads while a turn runs, flies off to search, and lands', async ($, on) => {
  const clock = mock.clock(on)
  on('turn.start', (_, e) => ({ turnId: e.turnId }))
  on('turn.complete', () => ({ text: '' }))
  on('tool.call', () => ({ result: 'ok' }))
  const ui = await $.ui.mount({
    plugin: 'forest-gold',
    component: 'Backdrop',
    requestId: 'backdrop',
    surface: 'desktop',
    props: { scene: 'owl', plugin: 'forest-gold', glass: { blur: 16, opacity: 0.6 } },
  })
  const drawn = async () => {
    const tree = JSON.stringify(await ui.find({ type: 'Svg' }))
    const landing = tree.includes('@keyframes glide') ? 'lands, ' : ''

    return landing + (tree.includes('@keyframes soar') ? 'leaves' : tree.includes('@keyframes drowse') ? 'reads' : 'looks up')
  }
  const use = (tool: string, agentId?: string) => $.tool.call({ tool, ...(agentId === undefined ? {} : { agentId }) } as never)

  expect(await drawn()).toBe('looks up')
  await $.turn.start({ text: 'hello', turnId: 't1' })
  expect(await drawn()).toBe('reads')
  await use('mcp__claude-in-chrome__navigate')
  expect(await drawn()).toBe('leaves')
  // A quick search: the owl is out of sight before it turns round.
  await use('Read')
  expect(await drawn()).toBe('leaves')
  await clock.advance(5600)
  expect(await drawn()).toBe('lands, reads')
  // Sent off again while it lands, it finishes landing first.
  await use('WebSearch')
  await clock.advance(7000)
  expect(await drawn()).toBe('lands, reads')
  await clock.advance(1000)
  expect(await drawn()).toBe('leaves')
  // A long search keeps it away, and bookkeeping does not call it home.
  await clock.advance(60000)
  await use('mcp__ccd_turn__update_plan')
  expect(await drawn()).toBe('leaves')
  await $.turn.complete({ turnId: 't1', text: 'done', reason: 'answer' } as never)
  expect(await drawn()).toBe('lands, looks up')
  await clock.advance(8000)
  expect(await drawn()).toBe('lands, looks up')
  await $.turn.start({ text: 'again', turnId: 't2' })
  expect(await drawn()).toBe('reads')
  await ui.unmount()
})
