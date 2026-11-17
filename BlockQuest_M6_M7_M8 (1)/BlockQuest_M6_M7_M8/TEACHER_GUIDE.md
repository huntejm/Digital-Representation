# BlockQuest 3D — classroom guide

Post this student task:
> Launch BlockQuest, enter your name, and select the expedition length your teacher assigns. Mine crystals, defeat sentinels, and restore the shrines by answering review questions. Read every explanation after a missed answer. At the end, pause, open Progress & report, download your named report, and submit it.

For a first class use, start on Casual, demonstrate 1 / 2 to switch tools, F to attack, and E to use a shrine. Students can use the minimap and gold beam to find objectives. Building cover is useful but not required for mission completion. Questions and menus pause incoming attacks. Students who are defeated keep their learning progress.

Full expedition covers all 40 concepts. Quick expedition covers 24 sampled concepts; it is not a full-content substitute unless supplemented. Consider a short exit response naming one concept the student corrected after feedback. Awarding completion points is more appropriate than treating first-try accuracy as a secure test score.

## Question-bank coverage

| Bank ID | Module | Concept |
|---|---|---|
| 1 | M6 | Slide links |
| 2 | M6 | Layouts |
| 3 | M6 | Themes |
| 4 | M6 | Readability |
| 5 | M6 | Cropping |
| 6 | M6 | Concise text |
| 7 | M6 | Tables |
| 8 | M6 | Charts |
| 9 | M6 | Feedback permissions |
| 10 | M6 | Collaboration |
| 11 | M6 | Accessibility |
| 12 | M6 | Effects |
| 13 | M7 | Switches |
| 14 | M7 | Routers |
| 15 | M7 | LANs |
| 16 | M7 | Internet Protocol |
| 17 | M7 | IPv6 |
| 18 | M7 | DNS |
| 19 | M7 | Redundancy |
| 20 | M7 | Packet routes |
| 21 | M7 | Sequencing |
| 22 | M7 | TCP |
| 23 | M7 | UDP |
| 24 | M7 | Client and server |
| 25 | M7 | HTTPS |
| 26 | M7 | Digital divide |
| 27 | M7 | DDoS |
| 28 | M7 | Guest networks |
| 29 | M8 | CPU |
| 30 | M8 | Cooling |
| 31 | M8 | SATA connections |
| 32 | M8 | PSU |
| 33 | M8 | RAM |
| 34 | M8 | Input |
| 35 | M8 | Budget and capacity |
| 36 | M8 | Nonvolatile storage |
| 37 | M8 | SSD and HDD |
| 38 | M8 | Memory addresses |
| 39 | M8 | Virtual memory |
| 40 | M8 | Off-site backup |

Question order differs each new expedition. Bank IDs identify concepts, not the order students see them.

## Editing questions
Open questions.js in a text editor. Each record has prompt, answers, correct (zero-based answer index), and explanation. The shipped bank stores the correct answer at index 0, but the visible choices shuffle. Keep IDs 0–39 and module assignments if retaining the existing mission layout.
