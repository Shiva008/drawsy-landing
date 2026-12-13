"use client";

import { NavArrow } from "@/components/NavArrow";
import { ChevronDown, Search } from "lucide-react";
import { useState, type ReactNode } from "react";

type Story = {
  category: string;
  title: string;
  description: string;
  minutes: number;
  card: ReactNode;
};

export function StoryFilter({ stories }: { stories: Story[] }) {
  const [topic, setTopic] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const topics = ["All", ...new Set(stories.map(item => item.category))];
  const search = query.trim().toLowerCase();
  const visible = stories.filter(item => (topic === "All" || item.category === topic) &&
    [item.title, item.description, item.category].some(value => value.toLowerCase().includes(search)));
  if (sort === "short") visible.sort((a,b) => a.minutes - b.minutes);
  if (sort === "title") visible.sort((a,b) => a.title.localeCompare(b.title, "en"));

  return <section id="archive" aria-labelledby="archive-title">
    <a className="back-globe drawsy-action-light" href="#globe"><NavArrow direction="back" /> Back to globe</a>
    <div className="archive-tools">
      <h2 id="archive-title">All stories <sup>{visible.length}</sup></h2>
      <label className="archive-search drawsy-action-light">
        <Search size={18} aria-hidden="true" />
        <input type="search" placeholder="Search stories…" aria-label="Search stories" value={query}
          onChange={event => setQuery(event.target.value)} />
      </label>
      <label className="archive-sort drawsy-action-light">
        <select aria-label="Sort stories" value={sort} onChange={event => setSort(event.target.value)}>
          <option value="featured">Featured first</option>
          <option value="short">Shortest read</option>
          <option value="title">Title A–Z</option>
        </select>
        <ChevronDown size={18} aria-hidden="true" />
      </label>
    </div>
    <div className="topics" role="group" aria-label="Filter articles by topic">
      {topics.map(label => <button key={label} className={topic === label ? "drawsy-action" : "drawsy-action-light"} type="button" aria-pressed={topic === label}
        onClick={() => setTopic(label)}>{label}</button>)}
    </div>
    <span className="sr-only" role="status">{visible.length} articles</span>
    <div className="stories">{visible.map(item => item.card)}</div>
    {!visible.length && <p>No matching stories. <button type="button" className="clear-filters drawsy-action-light" onClick={() => {
      setQuery(""); setTopic("All");
    }}>Clear filters</button></p>}
  </section>;
}
