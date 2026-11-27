# STILLFORM Motion

A visual CSS animation editor built with vanilla HTML, CSS, and JavaScript. No backend, package installation, build step, external fonts, APIs, or runtime dependencies.

## Open the app

Open [index.html](./index.html) in a current version of Chrome, Edge, Firefox, or Safari. All features run locally, including CSS generation and downloads. The browser may restrict clipboard access for local files; a copy fallback is included.

For GitHub Pages, commit the files to a repository and select **Settings → Pages → Deploy from a branch → main → / (root)**. All asset paths are relative, so project sites work without configuration.

## Create an animation

1. Choose one of 30 presets across 10 categories. Search by name, category, or description, and star favorites.
2. Preview a shape, card, button, or your own text. Choose a canvas background and toggle its grid.
3. Adjust timing, delay, iterations, direction, translations, scale, rotation, and transform intensity. Enter precise numbers or use the sliders. A custom cubic Bézier editor supports overshoot.
4. Play, pause, restart, or scrub the timeline. Change preview speed to inspect the motion. Speed affects the preview only.
5. Copy or download the generated stylesheet. Add the exported `sf-motion` class to your own element and load the stylesheet:

```html
<link rel="stylesheet" href="stillform-float.css">
<div class="sf-motion">Your content</div>
```

The stylesheet exports animation keyframes, chosen colors, timing settings, and a `prefers-reduced-motion` rule. It leaves component layout to your project. Text previews export transparent backgrounds with the chosen object color as the text color. Each export uses the same keyframes and per-segment easing as the live preview.

Hover presets export `:hover` and `:focus-visible` triggers. Use a naturally focusable element such as a button or link for keyboard access. The preview repeats forward and backward to demonstrate the interaction; iteration and direction settings are retained in the export.

For finite animations, the timeline includes all iterations and the initial delay. For infinite animations, it shows one iteration and the initial delay. Scrubbing pauses playback. Reset restores the selected preset's timing and transforms.

## Preferences and accessibility

Favorites, individual preset edits, preview content, colors, backgrounds, grid visibility, playback speed, and reduced-motion preference save to browser local storage. If storage is unavailable, the app continues in session-only mode. Data stays on your device. Browsers may store preferences separately for local files and hosted pages.

The app initially respects the system reduced-motion preference. With reduced motion enabled, new animations start paused; Play still allows an intentional preview. Exported CSS always respects the receiving user's reduced-motion preference.

Controls have accessible names, visible keyboard focus, and keyboard-operable native inputs. The workspace adapts from three desktop panels to a stacked mobile editor.

| Shortcut | Action |
| --- | --- |
| Space | Play / pause |
| R | Restart |
| / | Search presets |
| Ctrl / Command + Shift + C | Copy CSS |
| Escape | Close the shortcuts dialog |

Shortcuts do not intercept typing in inputs. When a button has focus, Space uses its native action.

## Files

- [index.html](./index.html): semantic application structure.
- [styles.css](./styles.css): responsive workspace and preview components.
- [app.js](./app.js): presets, animation engine, editing, storage, and export.

The Web Animations API powers playback and scrubbing. Exported animations use standard CSS keyframes and need no JavaScript.
