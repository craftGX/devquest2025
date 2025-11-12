import { useState } from "react";
import ChallengeList from "./components/ChallengeList";
import ChallengePage from "./components/ChallengePage";
import { challenges } from "./data/challenges";
import "./index.css";

export default function App() {
  const [challengeId, setChallengeId] = useState<number | null>(null);

  return (
    <div className="page-container">
      <div className="card">
        {!challengeId ? (
          <ChallengeList onSelect={setChallengeId} />
        ) : (
          <ChallengePage id={challengeId} onBack={() => setChallengeId(null)} />
        )}
      </div>
    </div>
  );
}
