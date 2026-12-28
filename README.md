# claude-scenes

**An owl that reads while Claude works, and flies off when Claude searches the web.**

Animated backgrounds for the Code tab of the Claude desktop app. A small animal lives in the corner of your chat and
reacts to what Claude is doing. There are 15 scenes, in a forest green and gold theme that turns ivory in light mode.

Want to try it first? Go to [Install](#install).

## The scenes

Each picture shows one scene. Once the plugin is installed, type the command under a picture in your chat to use that scene.

### Animals that react to Claude

| Kernel the owl | Pixel the penguin | Gluon the yak |
|:---:|:---:|:---:|
| ![Kernel the owl](previews/owl.svg) | ![Pixel the penguin](previews/penguin.svg) | ![Gluon the yak](previews/yak.svg) |
| `/scene owl`<br>Reads while Claude works.<br>Flies off when Claude<br>searches the web. | `/scene penguin`<br>Fishes for photons while<br>Claude works. Slides off on<br>his belly when Claude<br>searches. | `/scene yak`<br>Grazes while Claude works.<br>Trots off with a magnifying<br>glass when Claude searches. |

When the search is over, they come back.

### More animals and a tree

| Scatter the cat | Scatter at his desk | Hummingbird |
|:---:|:---:|:---:|
| ![Scatter the cat](previews/cat.svg) | ![Scatter at his desk](previews/cat-desk.svg) | ![Hummingbird](previews/hummingbird.svg) |
| `/scene cat`<br>Plans to take Kernel's book.<br>It always backfires. | `/scene cat-desk`<br>Draws a plan, then peeks over<br>it. | `/scene hummingbird`<br>Its wing feathers are the<br>paths of photons. |

| Barn owl | Jaguar | Ceiba tree |
|:---:|:---:|:---:|
| ![Barn owl](previews/barn.svg) | ![Jaguar](previews/jaguar.svg) | ![Ceiba tree](previews/tree.svg) |
| `/scene barn`<br>Glides with its wings spread. | `/scene jaguar`<br>Each spot is the pattern a<br>thin X-ray beam leaves as it<br>scatters. | `/scene tree`<br>Sparks drift up from its<br>crown. |

### X-ray physics

| CT scan | Sinogram | Clearing image |
|:---:|:---:|:---:|
| ![CT scan](previews/orbit.svg) | ![Sinogram](previews/sinogram.svg) | ![Clearing image](previews/clean.svg) |
| `/scene orbit`<br>An X-ray source and a<br>detector circle a head. | `/scene sinogram`<br>The waves a CT scan records<br>before they become an image. | `/scene clean`<br>A hazy image slowly clears. |

| Ripples | Photon tracks |
|:---:|:---:|
| ![Ripples](previews/ripples.svg) | ![Photon tracks](previews/tracks.svg) |
| `/scene ripples`<br>Thin beams land and spread<br>out. | `/scene tracks`<br>Photons bounce down both<br>sides. |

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

To report a security problem privately, see [SECURITY.md](SECURITY.md).

## Who made this

[kernel-owl](https://github.com/kernel-owl), who studies how X-rays scatter. That is why the penguin fishes for photons.

## License

The scenes and theme are free to use, change and share under the [MIT license](LICENSE), with two exceptions:

- **The ceiba logo**, in the `tree` scene and on Kernel's book, is the author's personal logo. You can share it as part of
  this project, but not use it for anything else. See [LOGO.md](LOGO.md).
- **`hooks/make-colors.js` and `hooks/make-colors.d.ts`** are Anthropic's theme helper, included unchanged.

This is an independent project, not an Anthropic product.
