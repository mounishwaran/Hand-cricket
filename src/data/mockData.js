import { TEAM_COLORS } from './constants';

export const mockPlayers = [
  { id: 'player_1', name: 'Krishna', isHost: true },
  { id: 'player_2', name: 'Arun', isHost: false },
  { id: 'player_3', name: 'Ravi', isHost: false },
  { id: 'player_4', name: 'Sam', isHost: false },
  { id: 'player_5', name: 'Alex', isHost: false },
  { id: 'player_6', name: 'Priya', isHost: false },
  { id: 'player_7', name: 'Neha', isHost: false },
  { id: 'player_8', name: 'Vikram', isHost: false },
];

export const mockTeams = [
  {
    id: 'team_1',
    name: 'Team 1',
    color: TEAM_COLORS[0].emoji,
    players: [mockPlayers[0], mockPlayers[1], mockPlayers[2], mockPlayers[3]],
    captain: mockPlayers[0],
  },
  {
    id: 'team_2',
    name: 'Team 2',
    color: TEAM_COLORS[1].emoji,
    players: [mockPlayers[4], mockPlayers[5], mockPlayers[6], mockPlayers[7]],
    captain: mockPlayers[4],
  },
];

export const mockRoom = {
  roomId: 'HCR482',
  roomName: 'Cricket Champions',
  host: mockPlayers[0],
  players: mockPlayers,
  teams: mockTeams,
  settings: {
    matchType: 'team',
    balls: 12,
    wickets: 2,
    timer: 5,
    numberRange: { min: 1, max: 6 },
    substitution: false,
    matchMode: 'rotation',
    teamCount: 2,
    distributionMode: 'auto',
  },
};

export const mockSettings = {
  matchType: 'team',
  balls: 12,
  wickets: 2,
  timer: 5,
  numberRange: { min: 1, max: 6 },
  substitution: false,
  matchMode: 'rotation',
  teamCount: 2,
  distributionMode: 'auto',
};

export const mockMatchState = {
  currentInnings: 0,
  battingTeam: 'team_1',
  bowlingTeam: 'team_2',
  currentBatsman: 'player_1',
  currentBowler: 'player_4',
  scores: {
    team_1: 45,
    team_2: 32,
  },
  wickets: {
    team_1: 1,
    team_2: 2,
  },
  ballsBowled: {
    team_1: 8,
    team_2: 10,
  },
  target: 46,
  timer: 5,
  ballHistory: [
    { batsman: 4, bowler: 2, result: 'runs' },
    { batsman: 6, bowler: 3, result: 'runs' },
    { batsman: 3, bowler: 3, result: 'wicket' },
    { batsman: 2, bowler: 1, result: 'runs' },
    { batsman: 1, bowler: 4, result: 'runs' },
  ],
  matchResult: null,
  isMatchActive: true,
  tossWinner: 'team_1',
  tossChoice: 'bat',
};
