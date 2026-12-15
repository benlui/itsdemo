# itsdemo
ITS DEMO


## `lucky_draw/` Features

1. **Dual Draw Modes (`lucky_draw/index.html`, `public/js/script.js`)**
   - **Participant Lucky Draw (Default)**: Draws from `data_players` (`public/js/data/players.js`) with a default batch size of `12` winners per round.
   - **Table / Seat Draw (`?type=seat`)**: Switches to `data_tables` (`public/js/data/tables.js`) with a table icon and default batch size of `1` per round.
   - Filters out configured `excludeList` keys, sorts remaining entries by `key`, and supports optional `?max=<int>` query parameter.

2. **Animated Multi-Round Draw**
   - Configurable winners-per-round input (`#total_draw`) and automatic round counter (`#round`).
   - Cycles random candidate numbers in `#drawBox` before locking each winner into `#result_boxes`, removing drawn entries from the pool to prevent duplicate wins.
   - Disables the **Draw** button during active draws and guards against accidental tab close/refresh via `beforeunload`.

3. **Results History & Festive UI**
   - Appends per-round winner summaries below the draw controls (`#show_results`).
   - Toggleable **Results** drawer (`#lucky_results`) showing a live table of Round (`R#`), `Draw No.`, and `Name`, plus total drawn count.
   - Toggleable **Info** popup (`#info`) with PolyU GenAI image attribution, styled in a mobile-responsive dark-winter theme with ambient snowfall.

4. **Table Prize Wheel (`lucky_draw/wheel.html`)**
   - Dedicated D3.js spinning wheel page (`public/js/wheel.js`) for table prize draws.


## `xmas/` Seek & Find Game Features

1. **Code-Gated Landing Page (`xmas/index.html`)**
   - Festive landing page with a 4-character game code input (`maxlength="4"`) and **Go** button.
   - Performs case-insensitive validation against `QUESTION_MAP`, showing inline error messages for empty or invalid codes.
   - Navigates to `question-template.html?q=<hash>` on match and forwards optional query parameters (such as `?hint=y`).

2. **Hash-Mapped Question Assets (`xmas/js/question-map.js`, `xmas/js/`, `xmas/images/`)**
   - `QUESTION_MAP` maps each short input code to a hashed question ID.
   - Each hashed ID resolves to its corresponding target definition script (`js/<hash>.js` exporting `TARGETS` and optional `STAGE_SIZE`) and scene image (`images/<hash>.png`).

3. **Interactive Question Template (`xmas/question-template.html`)**
   - **Live HUD Counters**: Tracks and displays **Found** progress (`found / total`), **Opened** count (persisted per question in `localStorage`, incremented on page open and **Play Again**), and a `MM:SS.d` **Time** timer.
   - **Optional Hints (`?hint=y`)**: Keeps the target checklist hidden by default and only renders item clues when `hint=y` is provided.
   - **SVG Seek & Find Stage**: Supports rotated elliptical target hit areas (`TARGETS`), animated green reveal rings with numbered badges and sparkles on hits, miss markers, and toast notifications.
   - **Start & Completion Modals**: Shows saved personal **Best Time** before starting; on completion, displays **Completion Time**, **New Personal Best** status, **Opened** count, **Items**, and **Accuracy**, with **Inspect Circled Image** and **Play Again** actions.
   - **Mobile-Responsive Viewport Fitting**: Dynamically scales the stage to keep the entire scene visible on mobile portrait, landscape, and desktop screens while preserving exact SVG tap/click coordinates.
