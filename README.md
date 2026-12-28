# claude-scenes

**An owl that reads while Claude works, and flies off when Claude searches the web.**

Animated backgrounds for the Code tab of the Claude desktop app. A small animal lives in the corner of your chat and
reacts to what Claude is doing. There are 15 scenes, in a forest green and gold theme that turns ivory in light mode.

Want to try it first? Go to [Install](#install).

## The scenes

Each picture shows one scene. Once the plugin is installed, type the command under a picture in your chat to use that scene.

### Animals that react to Claude

<table>
<tr>
<td align="center" valign="top" width="33%"><img src="previews/owl.svg" width="220" alt="Kernel the owl"><br><b>Kernel the owl</b><br><code>/scene owl</code><br>Reads while Claude works. Flies off when Claude searches the web.</td>
<td align="center" valign="top" width="33%"><img src="previews/penguin.svg" width="220" alt="Pixel the penguin"><br><b>Pixel the penguin</b><br><code>/scene penguin</code><br>Fishes for photons while Claude works. Slides off on his belly when Claude searches.</td>
<td align="center" valign="top" width="33%"><img src="previews/yak.svg" width="220" alt="Gluon the yak"><br><b>Gluon the yak</b><br><code>/scene yak</code><br>Grazes while Claude works. Trots off with a magnifying glass when Claude searches.</td>
</tr>
</table>

When the search is over, they come back.

### More animals and a tree

<table>
<tr>
<td align="center" valign="top" width="33%"><img src="previews/cat.svg" width="220" alt="Scatter the cat"><br><b>Scatter the cat</b><br><code>/scene cat</code><br>Plans to take Kernel's book. It always backfires.</td>
<td align="center" valign="top" width="33%"><img src="previews/cat-desk.svg" width="220" alt="Scatter at his desk"><br><b>Scatter at his desk</b><br><code>/scene cat-desk</code><br>Draws a plan, then peeks over it.</td>
<td align="center" valign="top" width="33%"><img src="previews/hummingbird.svg" width="220" alt="Hummingbird"><br><b>Hummingbird</b><br><code>/scene hummingbird</code><br>Its wing feathers are the paths of photons.</td>
</tr>
<tr>
<td align="center" valign="top" width="33%"><img src="previews/barn.svg" width="220" alt="Barn owl"><br><b>Barn owl</b><br><code>/scene barn</code><br>Glides with its wings spread.</td>
<td align="center" valign="top" width="33%"><img src="previews/jaguar.svg" width="220" alt="Jaguar"><br><b>Jaguar</b><br><code>/scene jaguar</code><br>Each spot is the pattern a thin X-ray beam leaves as it scatters.</td>
<td align="center" valign="top" width="33%"><img src="previews/tree.svg" width="220" alt="Ceiba tree"><br><b>Ceiba tree</b><br><code>/scene tree</code><br>Sparks drift up from its crown.</td>
</tr>
</table>

### X-ray physics

<table>
<tr>
<td align="center" valign="top" width="33%"><img src="previews/orbit.svg" width="220" alt="CT scan"><br><b>CT scan</b><br><code>/scene orbit</code><br>An X-ray source and a detector circle a head.</td>
<td align="center" valign="top" width="33%"><img src="previews/sinogram.svg" width="220" alt="Sinogram"><br><b>Sinogram</b><br><code>/scene sinogram</code><br>The waves a CT scan records before they become an image.</td>
<td align="center" valign="top" width="33%"><img src="previews/clean.svg" width="220" alt="Clearing image"><br><b>Clearing image</b><br><code>/scene clean</code><br>A hazy image slowly clears.</td>
</tr>
<tr>
<td align="center" valign="top" width="33%"><img src="previews/ripples.svg" width="220" alt="Ripples"><br><b>Ripples</b><br><code>/scene ripples</code><br>Thin beams land and spread out.</td>
<td align="center" valign="top" width="33%"><img src="previews/tracks.svg" width="220" alt="Photon tracks"><br><b>Photon tracks</b><br><code>/scene tracks</code><br>Photons bounce down both sides.</td>
</tr>
</table>

One more: `/scene owl-plain` is Kernel without the moving waves at the side of the chat.

All scenes are drawings made by code, not real measurements or scans.

## Install

You need:

- the Claude desktop app, with a local session in the **Code** tab (scenes are not drawn in a terminal);
- Claude Code 2.1.319 or later. Type `/status` in a session to see your version;
- the `claude` command in your terminal, and [Git](https://git-scm.com/downloads).

**1.** Open a terminal (PowerShell on Windows, Terminal on macOS) and run:

```text
claude plugin install forest-gold --marketplace kernel-owl/claude-scenes
```

`claude-scenes` is this collection; `forest-gold` is the plugin in it that holds the theme and all the scenes.

**2.** In the desktop app, start a new local session in the **Code** tab. Kernel appears in the bottom right corner.

**3.** Type `/scene penguin` to meet the next one.

## Change the scene

| Type | What happens |
|---|---|
| `/scene` | lists the scenes by name |
| `/scene yak` | shows that scene, and remembers it for next time |
| `/scene next` | moves on to the next scene |
| `/scene off` | plain background, same colors |

## Update or remove

Run the one you need in a terminal, then start a new session.

To update:

```text
claude plugin update forest-gold@kernel-owl
```

To remove:

```text
claude plugin uninstall forest-gold@kernel-owl
```

## If something does not work

| You see | Try |
|---|---|
| No scene after installing | Start a new local session in the Code tab. Scenes do not appear in terminal, WSL or SSH sessions. |
| Colors but no animal | Type `/scene owl`. The background may be set to `off`. |
| `git` not found | Install [Git](https://git-scm.com/downloads), then open a new terminal. |
| `claude` not found | [Install Claude Code](https://code.claude.com/docs/en/setup) for the terminal, then try again. |

Still stuck? [Open an issue](https://github.com/kernel-owl/claude-scenes/issues) with your system and the version that
`/status` shows.

## What it can see

To know when to move, the plugin checks when Claude starts, stops or uses a tool, and the name of that tool. It does not
read your messages or files, and it sends nothing anywhere. It saves one thing: the name of the scene you picked.

## Who made this

[kernel-owl](https://github.com/kernel-owl), who studies how X-rays scatter. That is why the penguin fishes for photons.

## License

The scenes and theme are free to use, change and share under the [MIT license](LICENSE), with two exceptions:

- **The ceiba logo**, in the `tree` scene and on Kernel's book, is the author's personal logo. You can share it as part of
  this project, but not use it for anything else. See [LOGO.md](LOGO.md).
- **`hooks/make-colors.js` and `hooks/make-colors.d.ts`** are Anthropic's theme helper, included unchanged.

This is an independent project, not an Anthropic product.
