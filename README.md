# Key Quest

A free typing adventure game that runs in the browser. Made for kids who are learning to type on a real keyboard.

**Play:** https://ruralraven.github.io/key-quest/

Key Quest is an original game. It is not affiliated with typing.com or any other typing site.

## What is inside
- **Quest Map:** 37 lessons in 9 worlds (home row, top row, bottom row, capitals, numbers, punctuation, common words, sentences, paragraphs). Pass a lesson (90% accuracy plus a WPM goal that grows) to unlock the next one. Earn 1 to 3 stars.
- **Word Rain:** words fall from the sky. Pop them before they land. Faster every level.
- **Ghost Race:** race a ghost car through 12 levels.
- **1-Minute Test:** Easy, Medium and Hard tests with an animal speed rank.
- On-screen keyboard coloured by finger, hand guide, live WPM and accuracy, combos, XP, player levels and ranks, 35 badges, daily streaks, confetti and WebAudio sounds.

## Tech
Plain HTML, CSS and JavaScript. No build step, no server, no accounts, no tracking. Progress is saved in the browser with `localStorage` (key `keyquest.v1`). Settings has a Reset button with a confirm step.

To run locally, serve the folder with any static server, for example `python3 -m http.server`.
