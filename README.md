# The Lantern Ferry of Marrow Bay

[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/bal-mond/pointclick-20261206-v2/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![score](https://make.fun/badge/best-point-and-click-game-20261206-2000/bal-mond/pointclick-20261206-v2/score.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![status](https://make.fun/badge/best-point-and-click-game-20261206-2000/bal-mond/pointclick-20261206-v2/status.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

A complete point-and-click adventure for the make.fun
best-point-and-click-game-20261206-2000 bounty. Wren, a young lantern-keeper,
must help Old Bulo's ferry leave Marrow Bay: light the last paper lantern and
ring the brass bell twice.

## The game

A painted night scene on a floating ferry: moon over the river, a lantern
rack, a ticket box, a brazier, a brass bell, and Old Bulo at the tiller. Six
hotspots, a dialogue bar, and an inventory strip with the objects Wren
carries. All art is drawn in canvas 2D code; sounds are WebAudio oscillator
notes. No network requests, no libraries.

## The puzzle chain (three steps, in story order)

1. **Talk to Bulo** — he explains the ferry leaves when the last lantern
   burns and the bell rings twice. Take the unlit **Paper Lantern** from the
   rack, and find the **Brass Key** under the seat cushion.
2. **Use the Brass Key on the Ticket Box** — inside: a box of **Matches**.
3. **Use the Matches on the Paper Lantern** — it blooms with light. Then
   **ring the Brass Bell twice** and the ferry sails.

Bulo remembers what you have done and answers differently after every step.

## Play

```sh
node serve.ts
# open http://localhost:8080
```

Click a hotspot to interact; click an inventory object to pick it up, then
click something else to use it there. `Esc` puts an item away.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/`
to the output directory and writes `dossier.json` with the vendored
`vendor/makefun-game.ts` library.

## License

MIT — see `LICENSE`.
