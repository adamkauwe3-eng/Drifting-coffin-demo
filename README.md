# Drifting Coffin demo

A survival horror text adventure. You type what you do in your own words, the game's code decides what happens, and an AI model writes it.

This demo covers two parts of the ship, Crew Habitation and Command. Every door off those two decks is sealed.

## Play

Online: https://adamkauwe3-eng.github.io/Drifting-coffin-demo/

On a phone, open that address and choose Add to Home Screen. On a computer, choose Install in Chrome or Edge. It then opens as its own app. To keep a copy, use Code, then Download ZIP on this page. Play from the online address where you can: some model providers refuse calls from a page opened off disk.

Rules and credits: see `CREDITS.md`, [how it works](https://claude.ai/artifact/Q4ao4KQfyQgbmRzuXo2Kmq) and the [declaration of original rules and systems](https://claude.ai/artifact/HhsNtWkuLRjeiyH6H6dcm5).

Open the page, pick Connection, and bring a model. The Manual in the menu explains the rest.

## Put it on GitHub Pages

1. Add the three files listed in `MEDIA-TO-ADD.txt` to the `media` folder if you want the opening video and music.
2. Put everything in this folder at the top of the repository.
3. In the repository's Settings, under Pages, publish from the main branch.
4. Open the address GitHub gives you. On a phone, use "Add to Home Screen" to install it.

## Links and credits

The Links and credits page on the main menu shows the credits and whatever `media.js` lists under `links`. The two documents are already there. Add the demo's own address once GitHub gives it to you. `CREDITS.md` says who decided what.

## The code is readable

Anything a browser runs can be read. To make it harder, run the five .js files through a minifier before publishing, for example:

    npx terser ship.js game.js story.js connect.js engine.js -c -m -o app.min.js

and replace the five script tags in index.html with one for app.min.js. That slows a reader down and does not stop one.

## Rights

See LICENSE.txt. All rights reserved.
