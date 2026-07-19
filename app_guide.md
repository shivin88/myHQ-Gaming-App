# myHQ Arcade — Complete App Guide

## What Is This App?

This is a **Corporate Arcade and Event Hub** built for your team.
It lets you schedule gaming events, run live quizzes, and manage mini-game leaderboards — all in one place.

---

## The Two Types of Users

**1. Admin (You — goyalshivin@gmail.com)**

- Full access to all control panels
- Can create/delete events
- Can run live quizzes
- Can declare winners and manage leaderboards

**2. Players (Your Team)**

- Can register and log in
- Can play mini-games
- Can join live quiz sessions
- Can view the event calendar and winners

---

## The Pages of the App

### Player Pages (Public — Anyone Can Visit)

| Page | File | What It Does |
|------|------|-------------|
| Lobby | index.html | Home page — players register and see upcoming events |
| Mini Games | mini-games.html | Solo games with global leaderboards |
| Calendar | calendar.html | Shows upcoming events you have scheduled |
| Hall of Fame | hall-of-fame.html | Shows past event winners |
| Loot Room | loot-room.html | Shows prizes players can win |
| Player Profile | player.html | A player's personal stats and game history |

### Admin Pages (Restricted — Only You)

| Page | File | What It Does |
|------|------|-------------|
| Event Control Center | admin.html | Schedule events, declare winners, manage leaderboards |
| Live Quiz Host | quiz-admin.html | Run a live Kahoot-style quiz session in real-time |
| Live Quiz Player | quiz-player.html | The screen players use to join and answer live quizzes |

---

## How the Database Works

This app uses **Firebase** — a cloud database that works directly from the browser, no server needed.

### Firestore (The Filing Cabinet)
Used for permanent, structured data:

- **players** collection — everyone who has registered
- **events** collection — events you have scheduled
- **winners** collection — declared event winners
- **prizes** collection — prizes you have set up
- **mini_game_scores** collection — leaderboard entries

### Realtime Database (The Walkie-Talkie)
Used for live, instant data synchronization:

- When you run a live quiz, this syncs your admin screen with all the players in milliseconds
- Scores update in real-time as players answer questions

---

## Step-by-Step: How to Run a Live Quiz

1. **Before the event:** Go to `admin.html` and create a new event. It will appear on everyone's calendar automatically.

2. **On the day of the event:** Open `quiz-admin.html`. Click **"Create Room"**. A room code is generated.

3. **Tell your team:** Share the link `http://your-site/quiz-player.html`. They enter the room code to join.

4. **Run the quiz:** Click **"Next Slide"** on your admin panel. All player screens update instantly with the new question.

5. **End the game:** The leaderboard is shown automatically. You can then go to `admin.html` and officially declare the winner — they will appear on the Hall of Fame.

---

## Step-by-Step: Scheduling an Event

1. Open `admin.html` (sign in with `goyalshivin@gmail.com`)
2. In the **"1. Schedule New Event"** section, choose **Base Game** or **External Event**
3. Fill in the event title, date, time, and any rules
4. Click **"Create Event"**
5. The event immediately appears on the public `calendar.html` for your team

---

## Step-by-Step: Declaring a Winner

1. Open `admin.html`
2. Scroll down to the **"3. Declare Winners"** section
3. Select the completed event from the dropdown
4. Type the winner's name and select their prize
5. Click **"Publish Winners"**
6. The winner automatically appears on the **Hall of Fame** page

---

## Managing Mini-Game Leaderboards

Players who play solo games (Sudoku, Simon Says, etc.) on `mini-games.html` get their scores saved automatically.

As the admin, you can:

- View all scores per game in `admin.html` under **"5. Mini-Games Admin"**
- Delete fake or test scores
- Clear the entire leaderboard for a specific game or all games

---

## Running the App Locally

Because this is a static web app, you need a local server to run it (not just double-clicking the HTML file).

Open Terminal and run:

```
cd /Users/shivingoyal/Downloads/myHQ-Gaming-App-main
python3 -m http.server 8000
```

Then open your browser and go to: **http://localhost:8000**

Admin panel: **http://localhost:8000/admin.html**

---

## Important Files Reference

| File | Purpose |
|------|---------|
| js/firebase-config.js | Your Firebase credentials and game links |
| firestore.rules | Controls who can read/write to the database |
| css/style.css | All the visual styling for the app |
| js/navbar.js | The top navigation bar used on all pages |
| js/quiz.js | The live quiz engine logic |

---

## Your Firebase Project Details

| Setting | Value |
|---------|-------|
| Project ID | myhq-gaming-app |
| Admin Email | goyalshivin@gmail.com |
| Auth Domain | myhq-gaming-app.firebaseapp.com |
| Console | console.firebase.google.com |

---

## Quick Tips

- Always keep the Terminal window open while testing locally — closing it stops the server.
- If you see "No events found" in the admin panel, it just means no events have been created yet on your new database.
- If players report they cannot register, check that Firestore rules have been deployed in your Firebase console.
- The Vercel game links (Bingo, Word Trial, etc.) are external apps — they open in a new tab and are not part of this codebase.
