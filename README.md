# StreamingElements

A small browser-side JavaScript prototype for running sequences of CSS class animations on HTML elements, with a demo page. It is unfinished: as of this commit the `src/` modules do not load (see [Status and limitations](#status-and-limitations)).

## What the code is meant to do

Plain ES modules, no dependencies and no build step. The pieces in `src/`:

- `Animator` (`animator.js`): takes an element and a list of `{ className, duration }` steps. `startAnimation()` adds each class in turn for its duration, then removes it; `pauseAnimation()`, `resumeAnimation()`, `resetAnimation()` and `setAnimationsSequence()` control playback.
- `configModule` (`configHandler.js`): two default sequences, `itemAddition` (`fadeIn`, `expand`, `settle`; speed 1.5) and `global` (`fadeInGlobal`, `expandGlobal`, `settleGlobal`; speed 1), plus the interaction types `click`, `mouseover` and `mouseout`.
- `AnimationEngine` (`animationEngine.js`), `AnimationController` (`animationManager.js`, default export) and `EventManager` (`eventManager.js`): wire animation steps to DOM events.
- `InteractionHandler` (`interactionHandler.js`): adds a CSS class named after the interaction (`click`, `mouseover`, ...) to an element and removes it after one second.
- `setupAnimationPackage(element, configType)` (`src/index.js`): the intended entry point. It returns `{ animator, start, configure }` for one element.

`index.html` and `index.js` are the demo: four boxes, three of which `index.js` wires to `setupAnimationPackage` with the `itemAddition` or `global` sequence and starts on an `interaction` event. `style.css` holds the page styles.

## Running the demo

The repository has no `package.json`. Serve the root with any static file server (the entry point is an ES module, so `file://` will not work) and open `index.html`:

```bash
python3 -m http.server 8000
```

The demo does not currently work; see below.

## Status and limitations

Early-stage prototype, tagged `v0.1.0`, with no automated tests. Checked by importing `src/index.js` in Node 26:

- `src/animationEngine.js` imports `EventManager` from `eventManager.js`, which declares the class but does not export it, so the module graph fails to load.
- `src/index.js` reads `configModule.animationConfigs`, but `configModule` exposes `defaultAnimationConfigs`, so `setupAnimationPackage` could not find a configuration even once the import is fixed.
- `configHandler.js` and `animationEngine.js` import each other.
- `src/animationEngine.js` uses `Animator` without importing it.
- `test/test.js` imports `./animation/animator.js/index.js`, which does not exist, and no test runner is configured.
- `index.html` has a fourth box (`anotherItem`) that `index.js` never wires up.

Treat the API as unstable.

## Repository map

- `index.html`, `style.css`, `index.js`: the demo page.
- `src/`: the animation modules listed above.
- `data.json`: data file (currently an empty array).
- `test/test.js`: an unrunnable demo script for `InteractiveElement`.

See [CONTRIBUTING.md](CONTRIBUTING.md) and [CHANGELOG.md](CHANGELOG.md).

## License

MIT. See [LICENSE](LICENSE).
