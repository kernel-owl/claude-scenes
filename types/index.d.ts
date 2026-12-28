/** What the animal is doing. Each names the drawing of a scene that shows it. */
export type Mood = 'svg' | 'working' | 'away' | 'back' | 'workingBack'

declare module 'claude-code' {
  interface PluginState {
    'forest-gold': { mood: Mood }
  }
}
