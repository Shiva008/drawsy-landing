"use client";

import { useState, type ReactNode } from "react";

// Keep full posts and their images server-rendered. Only the selected topic is interactive.
export function StoryFilter({ stories }: {
  stories: { category: string; card: ReactNode }[];
}) {
  const [topic, setTopic] = useState("All");
  const topics = ["All", ...new Set(stories.map(item => item.category))];
  const visible = stories.filter(item => topic === "All" || item.category === topic);
  return <>
    <div className="topics" role="group" aria-label="Filter articles by topic">
      {topics.map(label => <button key={label} type="button" aria-pressed={topic === label}
        onClick={() => setTopic(label)}>{label}</button>)}
    </div>
    <span className="sr-only" role="status">{visible.length} articles</span>
    <div className="stories">{visible.map(item => item.card)}</div>
  </>;
}
