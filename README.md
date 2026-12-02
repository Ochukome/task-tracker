# Task Tracker (Week 1 Starter App)

A simple task tracker for the She Code Africa AI Software Engineering track. React frontend, Express backend, SQLite database.

## Get your own copy

1. Sign in to GitHub.
2. Click **Use this template** → **Create a new repository**.
3. Set the owner to **your own account**, name it `task-tracker`, choose **Public**, and click **Create repository**.
4. Clone **your** new repository to your computer.

## Run it

You need Node.js 18 or newer (20 recommended). Check with `node -v`.

```
npm install
npm run dev
```

Then open http://localhost:5173

## Week 1 assessment

Explore the app with AI and write up what you'd improve. Due by 12 noon on Saturday.

Read the full brief in [ASSESSMENT.md](ASSESSMENT.md).

## Week 2: Running and debugging the app with AI

### What I did
I took the task tracker app (React frontend, Express backend, SQLite database), fixed the errors that stopped it from running, and got it working in a GitHub Codespace. I then pushed my work to the `week-2` branch on GitHub.

### AI prompts I used
1. Asked the AI to find and correct the errors in my `App.jsx` code
2. Asked for the complete corrected file so I could paste it in
3. Asked how to launch the app in a GitHub Codespace
4. Shared my terminal output and screenshots when I got "Cannot GET" and other errors
5. Shared the browser error and my `index.html` file to fix the HTML parsing error
6. Asked how to push my work to GitHub and share the repository
7. Asked the AI to help me write this summary

### How I achieved it
- **Found the root cause of the errors:** the AI identified that some files contained curly quotes (`“ ”`) instead of straight quotes (`" "`), which JavaScript and HTML cannot read. I fixed them with Find & Replace (Ctrl+H) in `App.jsx` and `client/index.html`.
- **Understood the project structure:** the app has a `client` folder (React) and a `server` folder (Express), and both need to run.
- **Fixed "Cannot GET":** I had opened the backend's port instead of the frontend's. I opened port 5173 from the Ports tab instead.
- **Handled the port error:** `EADDRINUSE` on port 4000 meant the backend was already running, so I only needed to start the frontend.
- **Ran the frontend:** in a second terminal I ran `cd client`, `npm install` and `npm run dev`.
- **Submitted:** I committed and pushed my changes to the `week-2` branch and shared the repository link.

### What I learned
- Code copied from chats or documents can contain curly quotes that break it.
- A full-stack app needs two terminals: one for the backend and one for the frontend.
- Reading error messages carefully, and sharing them with the AI, is the fastest way to find the real cause.
