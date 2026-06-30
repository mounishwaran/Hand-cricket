# Hand Cricket Arena

A production-quality, mobile-first, real-time multiplayer web application for playing hand cricket. Built with React, Vite, Tailwind CSS, and Framer Motion.

## 🏏 Features

- **Real-time Multiplayer**: Create or join rooms instantly without authentication
- **Multiple Game Modes**: Support for 1v1 and team matches with multiple teams
- **Dynamic Team Formation**: Auto-split or captain-based team selection
- **Animated Coin Toss**: Interactive toss with bat/bowl choice
- **Live Match Gameplay**: Real-time scoreboard, timer, and ball-by-ball history
- **Substitution System**: Allow player substitutions during matches
- **Reconnection Support**: Seamless reconnection after page refresh
- **Responsive Design**: Mobile-first with glassmorphism UI
- **Esports Aesthetic**: Modern dark mode with neon accents

## 🚀 Tech Stack

- **React 19** - UI library
- **Vite 8** - Build tool
- **Tailwind CSS 4** - Styling
- **Framer Motion 12** - Animations
- **React Router 7** - Routing
- **Socket.IO Client 4** - Real-time communication (ready for backend integration)

## 📦 Installation

```bash
npm install
```

## 🏃 Running the App

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 🏗️ Project Structure

```
src/
├── assets/              # Static assets
├── components/          # Reusable components
│   ├── common/         # Button, Input, Card, Modal, etc.
│   ├── lobby/          # PlayerCard, TeamCard, MatchSettings, RoomInfo
│   ├── match/          # ScoreBoard, NumberPad, Timer, BallHistory, etc.
│   └── modals/         # TossModal, SubstituteModal, SettingsModal, etc.
├── context/            # Global state (RoomContext, MatchContext)
├── hooks/              # Custom React hooks
├── layouts/            # Layout wrappers (MainLayout, GameLayout)
├── pages/              # Route-level pages
├── routes/             # Route configuration
├── services/           # External services (Socket.IO)
├── utils/              # Utility functions
├── data/               # Mock data and constants
├── App.jsx
├── main.jsx
└── index.css
```

## 🎮 Application Flow

1. **Home** → Create Room / Join Room
2. **Lobby** → Wait for players, configure settings
3. **Team Formation** → Form teams (auto-split or captain pick)
4. **Toss** → Coin flip to decide bat/bowl
5. **Match** → Live gameplay with timer and number selection
6. **Result** → Display winner and rankings

## 🔧 Configuration

### Match Settings

- **Balls**: 6, 12, 30, Unlimited, or Custom
- **Wickets**: 1, 2, 5, or Custom
- **Timer**: 3, 5, or 10 seconds per ball
- **Number Range**: Customizable (default: 1-6)
- **Substitution**: Enable/disable player substitutions
- **Match Mode**: Rotation, Knockout, or League

### Team Formation

- **Team Count**: 2, 3, 4, or up to 8 teams
- **Formation Mode**: Auto-split or Captain-based
- **Distribution**: Automatic equal or manual

## 🔌 Socket.IO Integration

The application includes a complete Socket.IO service architecture ready for backend integration:

```javascript
import socketService from './services/socket';

// Connect to server
socketService.connect('http://your-server.com');

// Create room
socketService.createRoom(roomData);

// Join room
socketService.joinRoom(roomData);

// Submit ball
socketService.submitBall(ballData);
```

## 💾 Session Management

Player sessions are stored in localStorage for reconnection:

```javascript
import { saveSession, restoreSession, clearSession } from './utils/session';

// Save session
saveSession({ playerId, roomId, playerName });

// Restore session
const session = restoreSession();

// Clear session
clearSession();
```

## 🎨 UI Components

### Common Components

- **Button**: Multiple variants (primary, secondary, danger, outline, ghost)
- **Input**: With label, placeholder, error handling
- **Card**: Glassmorphism styled container
- **Modal**: Animated modal with backdrop
- **LoadingSpinner**: Animated loading indicator
- **EmptyState**: Empty state with icon and message

### Lobby Components

- **PlayerCard**: Display player with avatar and host indicator
- **TeamCard**: Display team with color and players
- **MatchSettings**: Configure match settings (host only)
- **RoomInfo**: Display room code and player count

### Match Components

- **ScoreBoard**: Live scoreboard with runs/wickets
- **NumberPad**: Interactive number selection
- **Timer**: Animated countdown timer
- **BallHistory**: Ball-by-ball history display
- **PlayerInfo**: Current batsman and bowler info
- **MatchControls**: Substitute and end match buttons

## 🌐 Routes

- `/` - Home
- `/create-room` - Create Room
- `/join-room` - Join Room
- `/lobby` - Lobby
- `/team-formation` - Team Formation
- `/toss` - Coin Toss
- `/match` - Match Gameplay
- `/result` - Match Result

## 🧪 Testing

The application includes mock data for development and testing:

```javascript
import { mockPlayers, mockTeams, mockRoom, mockMatchState } from './data/mockData';
```

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🔮 Future Enhancements

- Socket.IO backend integration
- Real-time multiplayer sync
- Voice chat integration
- Match history and statistics
- Player profiles and rankings
- Tournament mode
- Spectator mode

## 📄 License

MIT License
