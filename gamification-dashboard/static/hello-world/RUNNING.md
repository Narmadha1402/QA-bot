Local changes and run instructions

This folder contains the static React app used by the Jira gadget.

Local changes:
- Implemented a new leaderboard UI in `src/View.js` and styles in `src/styles.css` to render a gamification leaderboard (summary cards + agent list) similar to the provided mockup.

How to run locally:
1. cd into this folder
2. npm install --legacy-peer-deps
3. npm start

The dev server will open the app at http://localhost:3000 by default.

Notes:
- The leaderboard uses mocked data inside `View.js`. Replace or wire up the Forge resolver invoke calls to load real data.
- Dependencies were installed with `--legacy-peer-deps` to accommodate older Atlaskit peer requirements.
