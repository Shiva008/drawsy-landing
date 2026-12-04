import { harnesses } from "./HarnessSection";

export function TogetherChooseAi() {
  return (
    <ul className="landing-together-ai-grid" aria-label="Available harnesses" role="list">
      {harnesses.map(({ name, icon }) => (
        <li key={name} className="landing-together-ai-tile">
          <span className="landing-together-ai-icon" aria-hidden="true">
            {icon}
          </span>
          <span className="landing-together-ai-name">{name}</span>
        </li>
      ))}
    </ul>
  );
}
