// Try a Career trials. Scenarios are illustrative, written by ClarityBegins and to be reviewed by a
// practising Career Strategist before launch. They show how the work feels; they are not tests.
export type Choice = { label: string; consequence: string };
export type Step = { prompt: string; context?: string; choices: Choice[] };
export type Trial = {
  slug: string;
  title: string;
  role: string;
  field: string;
  minutes: number;
  careers: string[];
  setup: string;
  steps: Step[];
  lens: string;
  reveals: string;
  notProve: string;
  next: { similar: string; contrast: string };
};

export const trials: Trial[] = [
  {
    slug: "ux-designer",
    title: "The checkout nobody finishes",
    role: "UX Designer",
    field: "Design",
    minutes: 6,
    careers: ["CB-CAR-033", "CB-CAR-196"],
    setup:
      "You've joined a food-delivery app. People add food to their cart, reach checkout, and leave. Your lead gives you one week to make a difference.",
    steps: [
      {
        prompt: "Day one. Where do you start?",
        choices: [
          { label: "Watch five people try to order dinner", consequence: "By the third person you see it: the address form resets when they switch apps to copy a flat number. Nobody in the team had noticed." },
          { label: "Redesign the checkout screen to look cleaner", consequence: "It looks better in the review meeting. But nobody knows yet why people were leaving, so there's no way to know if this fixes it." },
          { label: "Read the analytics dashboard", consequence: "You learn exactly which step people quit on, the address step, but not why. You'll still need to see someone use it." },
        ],
      },
      {
        prompt: "You know the address form is the problem. Engineering says a proper fix takes three weeks. What now?",
        choices: [
          { label: "Ship a small fix: save what people type as they go", consequence: "A two-day change. It doesn't solve everything, but fewer people lose their address. You've bought time for the full fix." },
          { label: "Insist on the full redesign first", consequence: "The team respects the plan, but the week ends with nothing shipped and the same number of people leaving." },
          { label: "Add a pop-up: 'Don't leave! 10% off'", consequence: "A few more orders, and a lot of annoyed people. The real problem is still there." },
        ],
      },
      {
        prompt: "Your manager loves your fix. A senior designer thinks the new form is ugly. You…",
        choices: [
          { label: "Show what you saw: the recordings and the numbers", consequence: "The conversation moves from taste to evidence. You agree to polish the look in the next round." },
          { label: "Change it to match their taste", consequence: "Peace for now, but you've taught the team that the loudest opinion wins." },
          { label: "Ignore the feedback, it's shipped", consequence: "The fix stays, but you've lost an ally you'll need next month." },
        ],
      },
    ],
    lens: "Most of design is research and negotiation. The screens are the last step, and you rarely get to make them exactly how you'd like.",
    reveals: "Whether you enjoy watching people closely, finding the real problem, and defending decisions with evidence.",
    notProve: "Whether you'd enjoy the visual craft, or whether you have the skills yet. Those come with practice and a portfolio.",
    next: { similar: "product-manager", contrast: "chef" },
  },
  {
    slug: "cricket-analyst",
    title: "Six balls, eleven runs",
    role: "Sports Data Analyst",
    field: "Data and sport",
    minutes: 5,
    careers: ["CB-CAR-003", "CB-CAR-058", "CB-CAR-112"],
    setup:
      "Final over of a T20 match. Your team is bowling and the opposition needs eleven runs from six balls. The captain looks to the dugout. You're the analyst with the laptop.",
    steps: [
      {
        prompt: "The batter on strike scores most of their runs square of the wicket on the off side. What do you suggest?",
        context: "Illustrative data for this trial.",
        choices: [
          { label: "Bowl full and straight at the stumps", consequence: "It takes away the room the batter likes. They're forced to play a shot they're less comfortable with." },
          { label: "Bowl short and wide outside off", consequence: "That's exactly where the data says this batter is strongest. Four runs." },
          { label: "Leave it to the bowler's instinct", consequence: "Sometimes the right call. But the captain asked you because instinct alone wasn't enough today." },
        ],
      },
      {
        prompt: "Two balls left, five needed. Your numbers say one plan. The bowler, who has done this before, wants another.",
        choices: [
          { label: "Share your number clearly, then back the bowler's call", consequence: "The bowler commits fully to the plan they believe in. Analysts inform decisions; players make them." },
          { label: "Insist on your plan", consequence: "The bowler half-commits to a plan they don't trust. A wide." },
          { label: "Say nothing, you're unsure", consequence: "Your silence costs the team information it needed." },
        ],
      },
      {
        prompt: "The match is over. What's your job tonight?",
        choices: [
          { label: "Review every ball and update the batter profiles", consequence: "Unglamorous, careful work. It's what makes next week's call better." },
          { label: "Celebrate or sulk, it's done", consequence: "Human, but tomorrow's meeting will ask what you learned." },
          { label: "Post your hot take online", consequence: "Analysts work for the team. Public opinions can cost trust." },
        ],
      },
    ],
    lens: "The exciting moments are a few seconds. Most of the work is collecting, cleaning and reviewing data so those seconds go better.",
    reveals: "Whether you like thinking in numbers under pressure, and explaining them simply to people who decide.",
    notProve: "Whether you'd enjoy the daily statistics and coding behind it. A data trial on a quiet weekday would tell you more.",
    next: { similar: "product-manager", contrast: "psychologist" },
  },
  {
    slug: "chef",
    title: "Saturday night service",
    role: "Chef",
    field: "Food and hospitality",
    minutes: 5,
    careers: ["CB-CAR-258"],
    setup: "It's 8 pm on a Saturday at a busy restaurant. You're running the main-course station. Twelve orders are on the board.",
    steps: [
      {
        prompt: "You're short of one prepared sauce for tonight's special. Do you…",
        choices: [
          { label: "Tell the head chef now so the menu can change", consequence: "The special is quietly limited. No guest waits for something that won't come." },
          { label: "Stretch what's left by thinning it", consequence: "Six plates go out tasting different from the rest. A regular notices." },
          { label: "Start a fresh batch in the middle of service", consequence: "Your other orders slow down. The whole line feels it." },
        ],
      },
      {
        prompt: "A plate comes back: 'too salty'. You tasted it before it left. What do you do?",
        choices: [
          { label: "Remake it straight away, no argument", consequence: "The guest is happy. Taste is personal; service is about the person eating." },
          { label: "Send a message that it was seasoned correctly", consequence: "You may be right, but the guest still isn't eating." },
          { label: "Remake it and check your seasoning on the next three plates", consequence: "Fixed for the guest, and you've checked yourself too. That's the habit good kitchens run on." },
        ],
      },
      {
        prompt: "Service ends at midnight. What's left?",
        choices: [
          { label: "Clean down, label everything, prep notes for tomorrow", consequence: "The unseen half of the job. Tomorrow's team starts on time because of you." },
          { label: "Go home, you've earned it", consequence: "The morning cook finds your station half-done. Kitchens run on trust." },
          { label: "Start testing a new dish idea", consequence: "Creative, but the basics come first in a professional kitchen." },
        ],
      },
    ],
    lens: "Kitchens reward calm, speed and consistency. Creativity is real but it sits on top of discipline, not instead of it.",
    reveals: "How you feel about pace, physical work, and doing the same thing perfectly many times.",
    notProve: "Whether you'd enjoy designing menus or running your own place. Those are later chapters of the same career.",
    next: { similar: "product-manager", contrast: "policy-analyst" },
  },
  {
    slug: "psychologist",
    title: "The first session",
    role: "Counselling Psychologist",
    field: "Psychology",
    minutes: 6,
    careers: ["CB-CAR-215", "CB-CAR-038"],
    setup:
      "A college student has come in for their first counselling session. They say they 'just feel stuck' and aren't sure why they came. (A fictional client, written for this trial.)",
    steps: [
      {
        prompt: "They go quiet after a few minutes. What do you do?",
        choices: [
          { label: "Let the silence sit, then gently ask what's on their mind", consequence: "After a pause they say more than they planned to. Silence can be room, not awkwardness." },
          { label: "Fill the silence with advice about routines", consequence: "They nod politely. You've answered a question they never asked." },
          { label: "Tell them about a time you felt stuck", consequence: "Well meant, but now the session is about you." },
        ],
      },
      {
        prompt: "They mention pressure from home about their course. They ask, 'What should I do?'",
        choices: [
          { label: "Reflect it back: 'It sounds like you feel caught between two things'", consequence: "They feel understood, and start working out what they want themselves." },
          { label: "Tell them to switch courses", consequence: "Quick and confident, but it's your decision, not theirs." },
          { label: "Tell them their parents are probably right", consequence: "They close up. They came to be heard." },
        ],
      },
      {
        prompt: "The hour is nearly up. How do you end?",
        choices: [
          { label: "Summarise, agree one small thing to notice this week, and book the next session", consequence: "They leave with a little clarity and a reason to come back." },
          { label: "Run over by 30 minutes, they're opening up", consequence: "Kind, but boundaries keep sessions safe for both of you." },
          { label: "End on time with no plan", consequence: "They're unsure what happens next." },
        ],
      },
    ],
    lens: "Counselling is mostly careful listening and asking good questions. Practising it professionally needs supervised training; this trial only shows the shape of the work.",
    reveals: "Whether you have patience for slow progress and enjoy understanding people rather than fixing them.",
    notProve: "Whether you'd cope with difficult cases over years, or enjoy the study route. A Career Strategist can tell you about both.",
    next: { similar: "policy-analyst", contrast: "cricket-analyst" },
  },
  {
    slug: "product-manager",
    title: "Two features, one sprint",
    role: "Product Manager",
    field: "Technology and business",
    minutes: 6,
    careers: ["CB-CAR-035", "CB-CAR-098", "CB-CAR-222"],
    setup:
      "You're the product manager of a study app. Your team can build one thing in the next two weeks. Sales wants a parent dashboard. Students keep asking for offline mode.",
    steps: [
      {
        prompt: "How do you decide?",
        choices: [
          { label: "Talk to five students and two parents this week", consequence: "Students lose their streaks on buses and in low-network areas. Parents mostly want a weekly summary, not a dashboard." },
          { label: "Pick the parent dashboard, sales will be happy", consequence: "Sales is happy. Students still can't study on the bus." },
          { label: "Ask the team to build both quickly", consequence: "Two half-built features, neither good enough to release." },
        ],
      },
      {
        prompt: "You choose offline mode. The head of sales is upset. You…",
        choices: [
          { label: "Explain your evidence and offer a simple weekly parent email as a small first step", consequence: "Not everything they wanted, but they can see your reasoning and have something to offer parents." },
          { label: "Say it's your call and move on", consequence: "You're technically right. You'll need their support next quarter." },
          { label: "Switch to the dashboard to keep the peace", consequence: "The team learns that pressure beats evidence." },
        ],
      },
      {
        prompt: "Halfway through, an engineer says offline mode is harder than expected. What now?",
        choices: [
          { label: "Cut the scope: offline for saved lessons only, for now", consequence: "Something useful ships on time, and you learn from real use." },
          { label: "Keep the full scope and ask for weekend work", consequence: "Possible once. A habit of it burns the team out." },
          { label: "Delay the release without telling anyone", consequence: "Surprises hurt trust more than delays do." },
        ],
      },
    ],
    lens: "Product managers rarely build anything themselves. The job is choosing, explaining and cutting, with people who don't report to you.",
    reveals: "Whether you enjoy trade-offs, talking to users, and persuading people with reasons.",
    notProve: "Whether you'd like the technical or business depth the role needs. Most product managers come from another role first.",
    next: { similar: "ux-designer", contrast: "chef" },
  },
  {
    slug: "policy-analyst",
    title: "A city's heat plan",
    role: "Policy Analyst",
    field: "Public policy",
    minutes: 6,
    careers: ["CB-CAR-032", "CB-CAR-187", "CB-CAR-031"],
    setup:
      "A city expects a hard summer. The commissioner has asked your team for a one-page recommendation by Friday on how to protect people from heat. (A fictional brief for this trial.)",
    steps: [
      {
        prompt: "Where do you start?",
        choices: [
          { label: "Find who is most at risk: outdoor workers, the elderly, people without cooling", consequence: "Now the plan is about people, and you know where to focus first." },
          { label: "Copy another city's heat plan", consequence: "A fast start, but that city's climate, budget and neighbourhoods are different." },
          { label: "Write the recommendation from what seems sensible", consequence: "Confident, but the commissioner will ask what it's based on." },
        ],
      },
      {
        prompt: "You have budget for one big action. Which one?",
        choices: [
          { label: "Shift outdoor work hours and set up cooling and water points", consequence: "Practical and quick to roll out, and it reaches the people most exposed." },
          { label: "Plant trees across the city", consequence: "Valuable for the long term, but it won't help this summer." },
          { label: "Run an awareness campaign", consequence: "Cheaper, but awareness alone doesn't cool anyone down." },
        ],
      },
      {
        prompt: "The commissioner has two minutes to read it. What goes first?",
        choices: [
          { label: "The recommendation and what it costs, in two sentences", consequence: "They can decide in the meeting. Details sit underneath for anyone who asks." },
          { label: "The background on climate change", consequence: "Important, but the decision gets buried on page three." },
          { label: "All three options with no recommendation", consequence: "It looks balanced, but they asked you to recommend." },
        ],
      },
    ],
    lens: "Policy work is research for people who must decide quickly. Clear writing and honest trade-offs matter as much as the analysis.",
    reveals: "Whether you enjoy public problems, research, and writing short, clear recommendations.",
    notProve: "Whether you'd be patient with how slowly governments move. Talking to someone in the field helps with that.",
    next: { similar: "psychologist", contrast: "cricket-analyst" },
  },
];

export const trialBySlug = (s: string) => trials.find((t) => t.slug === s);
export const trialForCareer = (id: string) => trials.find((t) => t.careers.includes(id));
