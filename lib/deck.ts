// The onboarding deck. Each card is written by ClarityBegins as an illustrative lens,
// to be reviewed by a Career Strategist before launch. No salaries, no statistics.
export type DeckCard = { id: string; name: string; field: string; work: string; tradeoff: string; lens: string; trial?: string };

export const deck: DeckCard[] = [
  {
    id: "CB-CAR-033",
    name: "UX Designer",
    field: "Design",
    work: "Find out why people get stuck in an app, then redesign it so they don't.",
    tradeoff: "Your work is judged by data and other people's opinions, and many of your ideas get cut.",
    lens: "You fall in love with the problem, not with your design.",
    trial: "ux-designer",
  },
  {
    id: "CB-CAR-013",
    name: "Commercial Pilot",
    field: "Aviation",
    work: "Plan, fly and hand over flights safely, often across time zones.",
    tradeoff: "Training is long and costly, schedules are irregular, and medical fitness is checked throughout your career.",
    lens: "Most of the job is preparation. The calm comes from doing the routine parts perfectly.",
  },
  {
    id: "CB-CAR-215",
    name: "Counselling Psychologist",
    field: "Psychology",
    work: "Help people make sense of what they're going through, one conversation at a time.",
    tradeoff: "The route is long, a master's is usually expected, and you carry other people's hard stories.",
    lens: "Listening is the skill. Fixing people quickly is not the job.",
    trial: "psychologist",
  },
  {
    id: "CB-CAR-258",
    name: "Chef",
    field: "Food",
    work: "Turn ingredients into dishes, at speed, the same way every time, for strangers.",
    tradeoff: "Long hours on your feet, and you work while others celebrate: evenings, weekends, festivals.",
    lens: "The creative part is a small slice. The rest is discipline and timing.",
    trial: "chef",
  },
  {
    id: "CB-CAR-003",
    name: "Data Scientist",
    field: "Data & tech",
    work: "Find patterns in messy data and turn them into decisions people can act on.",
    tradeoff: "Much of the day is cleaning data before anything interesting happens. Maths and code are daily tools.",
    lens: "The hard part isn't the model. It's asking the right question.",
    trial: "cricket-analyst",
  },
  {
    id: "CB-CAR-035",
    name: "Product Manager",
    field: "Business",
    work: "Decide what a product team builds next, and explain why.",
    tradeoff: "You have responsibility without authority: you persuade, you can't order. It's rarely a first job.",
    lens: "Saying no to good ideas is most of the work.",
    trial: "product-manager",
  },
  {
    id: "CB-CAR-012",
    name: "Architect",
    field: "Design & build",
    work: "Design buildings and spaces that people will live, learn and work in.",
    tradeoff: "A five-year degree, long studio nights, and years of experience before you lead your own projects.",
    lens: "Every line on a drawing is a decision someone will walk through.",
  },
  {
    id: "CB-CAR-017",
    name: "Physiotherapist",
    field: "Health",
    work: "Help people get their movement back after an injury, surgery or illness.",
    tradeoff: "Physical, people-heavy days, and progress with a patient can be slow.",
    lens: "You're part coach, part detective.",
  },
  {
    id: "CB-CAR-029",
    name: "Lawyer",
    field: "Law",
    work: "Read, argue and write to protect someone's interests.",
    tradeoff: "The early years are long and reading-heavy, and building a practice takes time.",
    lens: "Detail wins more often than speeches do.",
  },
  {
    id: "CB-CAR-032",
    name: "Policy Analyst",
    field: "Public policy",
    work: "Study a public problem and recommend what a government should do about it.",
    tradeoff: "Feedback is slow. Your report may shape a decision, or sit on a shelf.",
    lens: "You write for busy people who have to decide.",
    trial: "policy-analyst",
  },
  {
    id: "CB-CAR-054",
    name: "Game Designer",
    field: "Games",
    work: "Design the rules, levels and feelings of a game.",
    tradeoff: "Playing games isn't the job. Testing the same level fifty times is.",
    lens: "Fun is something you build, test and rebuild.",
  },
  {
    id: "CB-CAR-070",
    name: "Urban Planner",
    field: "Cities",
    work: "Shape how a city grows: roads, homes, parks and transport.",
    tradeoff: "Projects take years, run through government processes, and involve many opinions.",
    lens: "Half of it is data. The other half is listening to people who disagree.",
  },
];

export const stages = [
  { id: "9-10", label: "Class 9 or 10", note: "Stream choice is coming up" },
  { id: "11-12", label: "Class 11 or 12", note: "Courses and entrance exams ahead" },
  { id: "College", label: "In college", note: "Direction inside or after my degree" },
  { id: "Professionals", label: "Working", note: "Thinking about a change" },
  { id: "Parent", label: "A parent", note: "Helping my child decide" },
];

export const pressures = [
  { id: "family", label: "My family expects a certain path" },
  { id: "deadline", label: "A stream or course form is due soon" },
  { id: "no-idea", label: "I honestly don't know what I like" },
  { id: "marks", label: "My marks aren't where I wanted" },
  { id: "money", label: "I'm worried about money and jobs" },
  { id: "crowd", label: "Everyone around me is choosing the same thing" },
  { id: "wrong-pick", label: "I chose something and I'm not enjoying it" },
];

// Decision-moment pathway chapters to suggest for each pressure (ids from the pathways database).
export const pressurePathways: Record<string, string[]> = {
  deadline: ["P01", "P02", "P03", "P04"],
  family: ["P02", "P04"],
  marks: ["P05", "P04"],
  money: ["P05", "P09"],
  crowd: ["P04", "P18"],
  "no-idea": ["P04", "P05"],
  "wrong-pick": ["P05", "P28"],
};
