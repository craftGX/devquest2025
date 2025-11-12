import { useState } from "react";
import { challenges } from "../data/challenges";

const levels = ["Tous", "Débutant", "Intermédiaire", "Difficile"];

type ChallengeListProps = {
  onSelect: (id: number) => void;
};

export default function ChallengeList({ onSelect }: ChallengeListProps) {
  const [filter, setFilter] = useState("Tous");

  const filtered = filter === "Tous" ? challenges : challenges.filter((c) => c.level === filter);

  return (
    <div>
      <h1 className="page-title">Défis de Code</h1>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: "1.5em" }}>
        {levels.map((lvl) => (
          <button
            key={lvl}
            className="btn btn-small"
            style={
              filter === lvl
                ? { background: "#2563eb", color: "white", boxShadow: "0 0 10px #3b82f6a0" }
                : {}
            }
            onClick={() => setFilter(lvl)}
          >
            {lvl}
          </button>
        ))}
      </div>
      <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
        {filtered.map((c) => (
          <li key={c.id}>
            <button onClick={() => onSelect(c.id)} className="challenge-list-item">
              <span className="challenge-list-title">{c.title}</span>
              <span
                className={`challenge-list-level ${
                  c.level === "Débutant"
                    ? "level-beginner"
                    : c.level === "Intermédiaire"
                    ? "level-inter"
                    : "level-hard"
                }`}
              >
                {c.level}
              </span>
              <div className="challenge-list-desc">{c.description}</div>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
