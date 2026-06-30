export const TEAM_COLORS = [
  { id: 'blue', emoji: '🔵', color: '#3B82F6' },
  { id: 'red', emoji: '🔴', color: '#EF4444' },
  { id: 'green', emoji: '🟢', color: '#22C55E' },
  { id: 'yellow', emoji: '🟡', color: '#EAB308' },
  { id: 'purple', emoji: '🟣', color: '#A855F7' },
  { id: 'orange', emoji: '🟠', color: '#F97316' },
  { id: 'white', emoji: '⚪', color: '#FFFFFF' },
  { id: 'black', emoji: '⚫', color: '#000000' },
];

export const MATCH_TYPES = [
  { id: '1v1', label: '1 vs 1', description: 'Two players compete directly' },
  { id: 'team', label: 'Team Match', description: 'Players form teams and compete' },
];

export const BALLS_OPTIONS = [
  { id: 6, label: '6 Balls (1 Over)' },
  { id: 12, label: '12 Balls (2 Overs)' },
  { id: 30, label: '30 Balls (5 Overs)' },
  { id: 'unlimited', label: 'Unlimited' },
  { id: 'custom', label: 'Custom' },
];

export const WICKETS_OPTIONS = [
  { id: 1, label: '1 Wicket' },
  { id: 2, label: '2 Wickets' },
  { id: 5, label: '5 Wickets' },
  { id: 'custom', label: 'Custom' },
];

export const TIMER_OPTIONS = [
  { id: 3, label: '3 Seconds' },
  { id: 5, label: '5 Seconds' },
  { id: 10, label: '10 Seconds' },
];

export const MATCH_MODES = [
  { id: 'rotation', label: 'Rotation Mode', description: 'Each team bats once' },
  { id: 'knockout', label: 'Knockout Tournament', description: 'Single elimination bracket' },
  { id: 'league', label: 'League Mode', description: 'Round robin format' },
];
