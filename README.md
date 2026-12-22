# The Clockmaker's Study

A complete, original escape room game in one room, playable offline in a desktop
browser from static files. No network requests, no dependencies.

**Play:** open `game/index.html`, or run `node main.ts` (Node 22.18+) and open `out/index.html`.

**The room:** one frame, three locks — a desk drawer with a 3-digit keypad, a safe
with a turning dial, and the door itself. A clue hides in plain sight in the
painting's signature; the stopped clock confirms it. Inventory bar tracks what
you find; timer, hints, keyboard play (1–7), and WebAudio sounds included.

**Solution:** painting "7·4·2" → keypad 742 → brass key + note → turn safe dial
3× → iron key → door.

Entry prepared for the make.fun bounty "Make the best escape room game"
(best-escape-room-game-20261221-1600). MIT licensed.
