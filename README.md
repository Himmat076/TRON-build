# TRON-build
https://rhul-my.sharepoint.com/:p:/r/personal/zqep111_live_rhul_ac_uk/Documents/10112455-Himmat%20Jheeta%20Tron%20Presentation.pptx?d=w1105f2f09fbe47b794c19a115a1a4c28&csf=1&web=1&e=2r2UiG - Link to Presentation on My Idea
[text](https://github.com/Himmat076/TRON-build) - Link to GitHub Repository
[text](https://himmat076.github.io/TRON-build/Tron/) - Hosted Version of the Project

## Project Overview & Concept
This project is a two-player browser game built in **p5.js** that reimagines classic arcade mechanics as a competitive **Light Cycle** duel inspired by *Tron* (1982)[cite: 2, 9]. Rather than building a single-player score chaser, the game turns a familiar grid-based movement system into a head-to-head spatial contest where players cut off their opponent's path and manage territory on a shared grid. On a thematic level, the game plays with retro digital aesthetics and early arcade systems—turning a simple virtual grid into a high-stakes arena of containment, risk, and reaction speed[cite: 2, 7, 9].

## Functionality & Controls
- **Start Screen & Scoring:** Displays the start prompt and tracks scores for both players (**Blue** and **Orange**) across rounds.
- **Blue Light Cycle:** Starts near the top-middle of the grid and is controlled with **WASD**.
- **Orange Light Cycle:** Starts near the bottom-middle of the grid and is controlled with the **Arrow keys**.
- **Persistent Trails & Collision:** Unlike a standard Snake game where the tail shortens as the player moves, each Light Cycle leaves a lasting trail behind it; colliding with a trail or boundary ends the round and awards points accordingly.

## Inspiration & Adaptation (with Links)
My starting point was the **p5.js Snake** example, which shares core grid-based movement and directional turning mechanics with *Tron*'s Light Cycles. To adapt that mechanic into my own game, I set out to:
1. Remove the food/apple pickup mechanic so the focus shifts from collecting items to spatial survival and cutting off the other player.
2. Add a second player so two cycles compete simultaneously on the same grid.
3. Give each player a distinct colour (**Blue** and **Orange**) for immediate visual clarity during fast turns.
4. Keep trails persistent instead of trimming them as movement continues.
5. End the round when a cycle collides with a trail.

## Challenges Encountered & Development Reflection
Adapting a single-player grid loop into a real-time two-player game required careful thought around grid scaling, coordinate alignment, and collision rules so both players felt responsive without overlapping unintentionally. Balancing movement speed (`frameRate`) against turn timing was also an important part of testing, since too fast makes tight manoeuvres hard to read while too slow reduces tension. Working through these adjustments helped me better connect grid math, state handling (`gameStarted`, scores, and round resets), and visual feedback in `sketch.js`.