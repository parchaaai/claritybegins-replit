"use client";

import Link from "next/link";
import { useState } from "react";
import { routes } from "../site";

type Task = {
  field: string;
  role: string;
  color: string;
  brief: string;
  options: string[];
  insight: string;
};

// Short, opinion-free scenarios. The insight describes how the role thinks, not a "correct" answer.
const tasks: Task[] = [
  {
    field: "Design",
    role: "UX Designer",
    color: "var(--sky)",
    brief: "People keep leaving a food-delivery app at checkout. You can change one thing this week. What do you look at first?",
    options: ["Watch five people try to check out", "Redesign the payment screen", "Add a discount pop-up"],
    insight:
      "Most designers start by watching real people use the product. You fix what you've seen go wrong, not what you guess is wrong.",
  },
  {
    field: "Healthcare",
    role: "Sports Physiotherapist",
    color: "var(--mint)",
    brief: "A college footballer says their knee hurts after sprints, but not when walking. Before any treatment, what do you do?",
    options: ["Ask how and when the pain started", "Suggest they rest for two weeks", "Book a scan straight away"],
    insight:
      "Physios spend a lot of the first session asking questions and watching movement. The story of the injury shapes everything that follows.",
  },
  {
    field: "Media",
    role: "Film Editor",
    color: "var(--butter)",
    brief: "You have two hours of footage and need a 30-second trailer that makes people want to watch. Where do you begin?",
    options: ["Find the single strongest moment", "Cut everything in order, then trim", "Pick the music first"],
    insight:
      "Editors make hundreds of small choices about what to leave out. Much of the job is protecting the feeling you want the audience to have.",
  },
  {
    field: "Cities",
    role: "Urban Planner",
    color: "var(--blush)",
    brief: "A new metro station is opening. Residents want parking, shop owners want footpaths, the city wants buses. What's your first step?",
    options: ["Talk to each group separately", "Count how people arrive today", "Copy what another city did"],
    insight:
      "Planners balance people who want different things. The work is part data, part listening, and a lot of explaining trade-offs.",
  },
];

export function TryTeaser() {
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const task = tasks[active];

  return (
    <div className="try">
      <div className="try__tabs" role="tablist" aria-label="Pick a field">
        {tasks.map((t, i) => (
          <button
            key={t.role}
            role="tab"
            aria-selected={i === active}
            className={`chip ${i === active ? "chip--active" : ""}`}
            onClick={() => {
              setActive(i);
              setPicked(null);
            }}
          >
            {t.field}
          </button>
        ))}
      </div>

      <div className="try__card" style={{ ["--card" as string]: task.color }} role="tabpanel">
        <p className="try__role">You are a {task.role}</p>
        <p className="try__brief">{task.brief}</p>
        <div className="try__options">
          {task.options.map((o, i) => (
            <button
              key={o}
              className={`try__option ${picked === i ? "is-picked" : ""}`}
              onClick={() => setPicked(i)}
              aria-pressed={picked === i}
            >
              {o}
            </button>
          ))}
        </div>
        <div className={`try__insight ${picked !== null ? "is-visible" : ""}`} aria-live="polite">
          {picked !== null && (
            <>
              <p className="try__insight-label">How a {task.role} thinks about it</p>
              <p>{task.insight}</p>
              <Link href={routes.tryCareer} className="link-arrow">
                Try the full task
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
