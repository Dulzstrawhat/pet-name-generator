# Pet Name Generator

Open `index.html` in your browser to run the Pet Name Generator.

Features:
- Three tabs: Dogs, Cats, Other (choose via tabs or the Species field)
- Describe the pet: `Species`, `Breed`, `Size / Weight`, `Color / Pattern`, `Personality`, `Gender` — the generator uses these hints to craft cute, funny, and contextual names.
- Copy generated names to clipboard
- Favorite names (saved to `localStorage`) and view/remove them

Visuals:
- The background now uses a soft, pastel illustration pattern (embedded SVG) to give a cute, "anime-inspired" vibe without photos. If you prefer to use your own anime-style pet images, add them to an `assets/` folder and update the `body::before` CSS in `styles.css` to point to your files or change the background rules.

Usage:
- Double-click `index.html` or serve the folder with a static server.

Example (PowerShell) to serve quickly with Python 3 installed:

```powershell
# in project folder
python -m http.server 8000; # then open http://localhost:8000/
```

If you want tweaks (more name lists, different UI styles, or server-side export), tell me which direction you'd like.

Notes:
- I expanded the name dictionaries and breed hints to produce more diverse, funny, and cute names.
- Colors were updated to a mint / peach pastel palette and the layout now fits the page better with larger, friendlier type.