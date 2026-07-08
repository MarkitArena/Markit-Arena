// -----------------------------------------------------------------------------
// MOCK DATA
// Everything in this file stands in for data that will eventually come from:
//  - Supabase (arena points, predictions, quiz scores, fan clubs, achievements)
//  - The official FPL / UCL Fantasy public APIs (division standings)
// Swap these arrays/functions out for real queries in Phase 2 without
// changing any component props.
// -----------------------------------------------------------------------------

export type Manager = {
  rank: number;
  previousRank: number;
  name: string;
  teamName: string;
  points: number;
  gwPoints: number;
};

export const division1Standings: Manager[] = [
  { rank: 1, previousRank: 2, name: "A. Karim", teamName: "Anfield Assassins", points: 812, gwPoints: 68 },
  { rank: 2, previousRank: 1, name: "S. Vance", teamName: "Vardy Party", points: 804, gwPoints: 54 },
  { rank: 3, previousRank: 3, name: "L. Moreau", teamName: "Kane and Able", points: 791, gwPoints: 71 },
  { rank: 4, previousRank: 5, name: "R. Okafor", teamName: "Salah-ry Cap", points: 778, gwPoints: 49 },
  { rank: 5, previousRank: 4, name: "M. Iqbal", teamName: "De Bruyne Tuesday", points: 770, gwPoints: 58 },
  { rank: 6, previousRank: 7, name: "H. Dean", teamName: "Havertz Broken My Heart", points: 754, gwPoints: 62 },
  { rank: 7, previousRank: 6, name: "T. Osei", teamName: "Palmer Reader", points: 749, gwPoints: 45 },
  { rank: 8, previousRank: 9, name: "P. Nilsson", teamName: "Bruno Mars Bar", points: 741, gwPoints: 51 },
  { rank: 9, previousRank: 8, name: "J. Alvarado", teamName: "Rice Rice Baby", points: 733, gwPoints: 39 },
  { rank: 10, previousRank: 10, name: "C. Baptiste", teamName: "Foden of Dreams", points: 728, gwPoints: 44 },
  { rank: 11, previousRank: 12, name: "E. Whitfield", teamName: "Watkins Down", points: 705, gwPoints: 41 },
  { rank: 12, previousRank: 11, name: "D. Marsh", teamName: "Isak of the Bay", points: 698, gwPoints: 37 },
];

export const division2Standings: Manager[] = [
  { rank: 1, previousRank: 1, name: "F. Adeyemi", teamName: "Solanke Business", points: 690, gwPoints: 66 },
  { rank: 2, previousRank: 3, name: "N. Kowalski", teamName: "Mbeumo Or Never", points: 682, gwPoints: 59 },
  { rank: 3, previousRank: 2, name: "G. Reyes", teamName: "Wood You Look At That", points: 675, gwPoints: 48 },
  { rank: 4, previousRank: 4, name: "B. Novak", teamName: "Cunha Believe It", points: 661, gwPoints: 53 },
  { rank: 5, previousRank: 6, name: "S. Farrell", teamName: "Mateta Fact", points: 654, gwPoints: 60 },
  { rank: 6, previousRank: 5, name: "I. Osman", teamName: "Semenyo What", points: 648, gwPoints: 42 },
  { rank: 7, previousRank: 8, name: "V. Thorne", teamName: "Wissa Doing", points: 631, gwPoints: 55 },
  { rank: 8, previousRank: 7, name: "K. Abara", teamName: "Amad About You", points: 624, gwPoints: 38 },
  { rank: 9, previousRank: 9, name: "R. Lindqvist", teamName: "Gordon Ramsay XI", points: 611, gwPoints: 40 },
  { rank: 10, previousRank: 10, name: "W. Dubois", teamName: "Eze Does It", points: 602, gwPoints: 36 },
];

export const uclQualifiers: Manager[] = [
  ...division1Standings.slice(0, 5),
  ...division2Standings.slice(0, 5),
]
  .sort((a, b) => b.points - a.points)
  .map((m, i) => ({ ...m, rank: i + 1 }));

export const currentGameweek = {
  number: 29,
  deadline: "2026-07-12T10:30:00Z",
  status: "In progress" as const,
};

export const predictionLeaderboard = [
  { rank: 1, name: "L. Moreau", correct: 42, points: 615 },
  { rank: 2, name: "A. Karim", correct: 39, points: 588 },
  { rank: 3, name: "F. Adeyemi", correct: 38, points: 574 },
  { rank: 4, name: "S. Vance", correct: 37, points: 561 },
  { rank: 5, name: "N. Kowalski", correct: 35, points: 540 },
];

export const quizLeaderboard = [
  { rank: 1, name: "T. Osei", score: 9840 },
  { rank: 2, name: "H. Dean", score: 9605 },
  { rank: 3, name: "G. Reyes", score: 9420 },
  { rank: 4, name: "P. Nilsson", score: 9110 },
  { rank: 5, name: "R. Okafor", score: 8975 },
];

export const arenaRankings = [
  { rank: 1, name: "A. Karim", arenaPoints: 14820, tier: "Diamond" },
  { rank: 2, name: "L. Moreau", arenaPoints: 14205, tier: "Diamond" },
  { rank: 3, name: "F. Adeyemi", arenaPoints: 13590, tier: "Platinum" },
  { rank: 4, name: "T. Osei", arenaPoints: 12988, tier: "Platinum" },
  { rank: 5, name: "S. Vance", arenaPoints: 12640, tier: "Platinum" },
];

export const announcements = [
  {
    id: 1,
    title: "Gameweek 29 predictions lock in 3 days",
    body: "Submit your scorelines before Saturday 10:30 to keep your streak alive.",
    date: "2026-07-09",
    tag: "Predictions",
  },
  {
    id: 2,
    title: "UCL Championship qualification tracker updated",
    body: "Top 10 combined managers across both divisions now qualify — check where you stand.",
    date: "2026-07-08",
    tag: "UCL Championship",
  },
  {
    id: 3,
    title: "New Quiz Arena category: Champions League Legends",
    body: "Ten new questions added, live now in Quiz Arena.",
    date: "2026-07-07",
    tag: "Quiz Arena",
  },
];

export const fixtures = [
  { id: 1, home: "Arsenal", away: "Man City", kickoff: "Sat 15:00", predicted: false },
  { id: 2, home: "Liverpool", away: "Chelsea", kickoff: "Sat 17:30", predicted: true, predictedScore: "2-1" },
  { id: 3, home: "Newcastle", away: "Tottenham", kickoff: "Sun 14:00", predicted: false },
  { id: 4, home: "Aston Villa", away: "Brighton", kickoff: "Sun 16:30", predicted: false },
];

export const quizCategories = [
  { id: 1, name: "Premier League History", questions: 40, difficulty: "Medium" },
  { id: 2, name: "Champions League Legends", questions: 10, difficulty: "Hard" },
  { id: 3, name: "Transfers & Records", questions: 25, difficulty: "Easy" },
  { id: 4, name: "Tactics & Formations", questions: 18, difficulty: "Hard" },
];

export const guessThePlayerRound = {
  clues: [
    "This player has scored 20+ goals in a single Premier League season twice.",
    "He has represented his country at two World Cups.",
    "He plays primarily as a false nine.",
  ],
  pointsRemaining: 300,
};

export const achievements = [
  { id: 1, name: "First Blood", description: "Submit your first prediction", unlocked: true },
  { id: 2, name: "Perfect Gameweek", description: "Predict every fixture correctly in one gameweek", unlocked: false },
  { id: 3, name: "Quiz Whiz", description: "Score 100% in a Quiz Arena category", unlocked: true },
  { id: 4, name: "Promotion Party", description: "Get promoted from Division 2", unlocked: false },
  { id: 5, name: "Century Club", description: "Reach 100 Arena Points in a single gameweek", unlocked: true },
  { id: 6, name: "Community Pillar", description: "Join 3 Fan Clubs", unlocked: false },
];

export const fanClubs = [
  { id: 1, name: "The Kop Collective", members: 3210, club: "Liverpool" },
  { id: 2, name: "Gunners United", members: 2870, club: "Arsenal" },
  { id: 3, name: "Sky Blue Faithful", members: 2440, club: "Man City" },
  { id: 4, name: "Red Devils Assembly", members: 3980, club: "Man United" },
];

export const notifications = [
  { id: 1, text: "Your prediction for Liverpool vs Chelsea scored 8 points.", time: "2h ago", read: false },
  { id: 2, text: "You've been overtaken in Division 1 — you're now rank 5.", time: "6h ago", read: false },
  { id: 3, text: "New achievement unlocked: Quiz Whiz.", time: "1d ago", read: true },
];

export const currentUser = {
  name: "Jordan Blake",
  teamName: "Blake to the Future",
  division: "Division 1",
  divisionRank: 5,
  arenaPoints: 12100,
  tier: "Platinum",
};
