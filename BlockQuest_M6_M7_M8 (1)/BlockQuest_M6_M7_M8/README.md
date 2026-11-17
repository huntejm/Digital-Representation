# BlockQuest 3D: Realm Raiders

A first-person, Minecraft-inspired review adventure for Computer Science and Applications, Modules 6–8. This replaces the earlier click-to-answer isometric version with exploration, mining, ranged combat, jumping, block placement, supply drops, and twelve mission checkpoints.

## Start locally — no installation needed
1. Extract the entire ZIP using Extract All.
2. Open the `BlockQuest_M6_M7_M8` folder.
3. Double-click `index.html` and open it in Chrome, Edge, or Firefox.
4. Enter a name, choose a review length and difficulty, and enter the realm.

Keep all files and the vendor folder together. Unlike a JavaScript-module-only game, this build uses local classic scripts so it can run from an extracted folder without a web server or Internet connection. The ZIP preview itself is not a playable folder.

Desktop/laptop with keyboard and mouse is required. Trackpads can use F to attack. Touchscreen movement controls are not included.

## Actual gameplay loop
Each region has four shrines. At each shrine:
1. Explore toward the gold diamond on the minimap.
2. Mine three glowing crystal blocks with the pickaxe. Each block takes three hits.
3. Defeat two block sentinels with the bolt staff or pickaxe. Staff shots are unlimited; aim and dodge the enemy's visible projectiles.
4. Build wood-block cover to stop enemy projectiles. Sentinels can damage that cover. Mine tree trunks for more building blocks, or recover cover with the pickaxe.
5. Walk within range of the gold shrine and press E. A short review checkpoint opens only after mining and combat are complete.
6. Answer correctly to restore the shrine, heal, earn blocks, and unlock the next set of objectives.

After all four shrines, return to the cyan portal in the middle and press E. Restore all three regions and use the final portal to light the realm's beacon. Enemies, movement, and active play time pause during questions and menus. There are no random mid-fight question popups.

## Review modes
| Mode | Questions at each shrine | Mission concepts | Suggested time |
|---|---|---|---|
| Full expedition | M6: 3, M7: 4, M8: 3 | All 40 concepts | 35–50 minutes |
| Quick expedition | 2 in each region | 24 unique concepts, 8 per module | 20–35 minutes |

Times are estimates and depend on game familiarity and reading pace. Full expedition matches the assessment's topic distribution: 12 presentations, 16 networking, and 12 hardware/storage concepts. Quick expedition samples questions and will not cover every concept in one run. Q provides additional optional review for healing and can cover concepts outside the quick run's selection. Previously solved optional-review questions are skipped if encountered at a later checkpoint.

Questions use the previously supplied, rewritten review bank. Wording/scenarios differ from the assessment, while the concepts remain aligned. Answer choices and question order shuffle. On a wrong answer, an explanation is shown, that option is disabled, and the student must select the correct answer to continue. Completion and first-try accuracy are recorded separately.

## Controls
| Action | Key / mouse |
|---|---|
| Move | W A S D |
| Look | Captured mouse; arrow keys also turn/look |
| Sprint | Shift |
| Jump | Space |
| Pickaxe | 1 |
| Bolt staff | 2 |
| Mine / attack | Hold left click or F |
| Build cover block | B or right click |
| Use shrine / portal | E nearby |
| Optional healing review | Q |
| Pause / help | Esc or P; on-screen Pause button |

Click Capture mouse if aiming is not captured. If capture is blocked by the browser or an embedded page, hold the mouse button and drag to look, or use the arrow keys, and press F to attack. This is drag-to-look, not cursor-edge auto-turn. Sensitivity and optional sound effects are in Pause. Sound is off initially.

Casual is the default: slower enemies, slower shots, and lower incoming damage. Standard is more challenging. When health runs out, the player respawns at camp with restored health; mined crystals, defeated sentinels, and review progress are retained. There is no game-over barrier to learning.

## Reports and saving
Pause → Progress & report → Download report creates a named text file with:
- Mission and shrine completion, combat/mining/building totals, and active time.
- Concepts completed and first-try correct counts.
- Each attempted question, selected answers, correct answer, and explanation.
- Unattempted concepts clearly identified.

Students submit the downloaded report in Google Classroom or your LMS. Nothing is submitted automatically. This is a local practice record, not a tamper-resistant test score.

Progress saves in the same browser when local storage is available. Continue with Resume expedition. Keep the same folder location or hosting URL. On resume, the current world is rebuilt from mission progress: temporary cover, loose pickups, damaged-but-undefeated enemies, and partially mined blocks reset. Completed mining, victories, question answers, inventory, health, and shrine progress persist. Previous-version saves do not carry into this rebuilt game. Shared-computer users should start a new expedition for each student.

## Add to your existing game website
1. Extract the ZIP on your computer.
2. Create a **separate** folder in your website repository named `blockquest-m678`.
3. Upload the contents of the extracted `BlockQuest_M6_M7_M8` folder into that repository folder. Include every JS/CSS file and the entire `vendor` folder.
4. Keep your Fortnite and Pokémon folders as they are. Each game can have its own `index.html` because it is in a different folder.
5. Commit the files and let your existing website deployment finish.
6. Link to `blockquest-m678/index.html` from your homepage, or open that path under your existing site address.
7. Test movement, aiming, and downloading a report on a school computer before assigning.

For example, if your site is `https://example.com/`, this game would be at `https://example.com/blockquest-m678/index.html`. Do not upload only index.html, upload the ZIP as the webpage, or replace the site's root index.html unless you intend to replace your homepage.

## Game folder
- `index.html` — game screens and menus
- `style.css` — interface and HUD
- `game.js` — movement, aiming, combat, review checkpoints, saves and reports
- `world.js` — world geometry, resources, shrines, enemies and building
- `textures.js` — original procedural pixel textures
- `questions.js` — editable 40-question bank
- `software-renderer.js` — compatibility rendering when WebGL is unavailable
- `vendor/three.bundle.js` — offline bundled Three.js engine
- `vendor/THREE-LICENSE.txt` — engine license
- `TEACHER_GUIDE.md` — coverage and classroom suggestions

All graphics are created by code. There are no remote assets, accounts, API keys, subscription requirements, or analytics. This is an original Minecraft-inspired game, not Minecraft or an official Mojang/Microsoft product.

## Verification
Automated checks exercised movement, jumping, actual mining and combat raycasts, block placement, respawning, locked mission gates, all twelve checkpoints and forty questions, incorrect-answer retries, saving/resuming, completion, report generation, and the 24-question selection. The game scene was rendered and visually inspected using the included compatibility renderer. A full interactive browser/WebGL playtest was not available in the creation environment; browser-specific mouse capture and performance should be checked on a school device.
