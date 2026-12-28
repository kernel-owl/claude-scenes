/**
 * Every scene by the name `/scene` takes: what the list says of it, and its SVG. A scene
 * can also have moods: `working` while a turn runs, `away` while Claude looks something up
 * online, and `back` and `workingBack`, the same two at rest just after a flight.
 */
export type Scene = { about: string; svg: string; working?: string; away?: string; back?: string; workingBack?: string }
export const SCENES: Record<string, Scene>
/** Stands in a drawing for how far its sinogram has slid, as a CSS delay. */
export const SINO_DELAY: string
