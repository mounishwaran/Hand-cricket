export const splitTeams = (players, teamCount) => {
  const teams = Array.from({ length: teamCount }, () => []);
  players.forEach((player, index) => {
    const teamIndex = index % teamCount;
    teams[teamIndex].push(player);
  });
  return teams;
};
