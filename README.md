# bio112-module

## Exam focus switch

All exam-specific settings live in one file: `exam-focus.js`.

- `on: false` = the general deck (normal weights).
- `on: true` = exam focus. Exam material comes up first and most often in Microbe Collector, Mystery Microbe, Disease Typing, Microbe Match, Transmission, and Body Map. Material not on the exam becomes rare (it is never removed). Microbe Collector also adds exam-style question sets on repeat catches.

To switch, change the word after `on:` near the top of `exam-focus.js` and push.
To preview either mode without changing the file, add `?exam=on` or `?exam=off` to a game's URL.
