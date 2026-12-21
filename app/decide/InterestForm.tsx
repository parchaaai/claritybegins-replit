"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { careerById } from "@/lib/data";
import { update, useClarity, today } from "@/lib/store";

export function InterestForm() {
  const s = useClarity();
  const pre = useSearchParams().get("career") || s.shortlist[0] || "";
  const [career, setCareer] = useState(pre);
  const [who, setWho] = useState("student-18");
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);
  const options = Array.from(new Set([pre, ...s.shortlist].filter(Boolean)));

  if (sent)
    return (
      <div className="plate" style={{ padding: 28 }}>
        <p className="label">Saved to My Clarity</p>
        <p className="d3">Your request is noted on this device.</p>
        <p className="muted">This preview doesn&rsquo;t send requests yet. In the live product, we&rsquo;d confirm by email.</p>
      </div>
    );

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        update((x) => ({ ...x, requests: [...x.requests, { kind: "career-strategist", career, note: `${who}: ${note}`, at: today() }] }));
        setSent(true);
      }}
    >
      <div className="field">
        <label htmlFor="career">Which career do you want to talk about?</label>
        <select id="career" value={career} onChange={(e) => setCareer(e.target.value)}>
          <option value="">I&rsquo;m not sure yet</option>
          {options.map((id) => (
            <option key={id} value={id}>{careerById(id)?.name}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="who">I am</label>
        <select id="who" value={who} onChange={(e) => setWho(e.target.value)}>
          <option value="student-18">A student aged 18 or over</option>
          <option value="student-u18">A student under 18 (we&rsquo;ll go through a parent)</option>
          <option value="parent">A parent</option>
          <option value="professional">A working professional</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="note">What are you weighing up?</label>
        <textarea id="note" rows={4} value={note} onChange={(e) => setNote(e.target.value)} placeholder="For example: architecture or design, and whether I can switch later." />
      </div>
      <button className="btn btn--primary" type="submit">Request a conversation</button>
    </form>
  );
}
