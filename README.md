# CodeSaathi — Powered by Unus Institute
Standalone static beta export of the existing CodeSaathi application (version 4).

## GitHub Pages
1. Create a repository named codesaathi-beta.
2. Copy all files from this archive into the repository root (index.html at root).
3. Commit to main. In Settings > Pages > Build and deployment, select Deploy from a branch, main, /(root), Save.
4. Open the Pages URL shown in Settings. No build step is required.

## Local test
Run `python3 -m http.server 8000` in this folder; navigate to http://localhost:8000.
Do not open index.html directly via file:// because Web Workers and fetch require HTTP.

## Beta testing checklist
- Dashboard, course navigation, sequential unlocking and mobile layout.
- Correct/incorrect MCQ and coding exercise submissions; verify output and retry.
- Python playground: print("Hello, CodeSaathi!").
- C++ playground: compile and run a hello-world example.
- Reload after completing a lesson; verify progress persists in that same browser.
- Verify certificate preview and printing after passing a complete level.
- Test with a fresh browser profile; progress should start empty.

## Known beta limitations
Python uses Pyodide 0.27.7 from jsDelivr; first run needs internet access.
C++ depends on the external Wandbox compile API and may be unavailable due to third-party
rate limits, network or CORS. Student code and stdin for C++ are sent to Wandbox.
Progress, name, drafts and certificates are browser-local, not synchronized with a database.
The learning checks and certificates are client-side and are not tamper-proof credentials.
Do not use real sensitive student data while testing. Progress from the existing site will
not migrate automatically to a different domain. This export contains no hosting account
configuration or credentials.
