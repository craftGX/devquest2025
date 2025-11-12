import { useState } from "react";
import { challenges, Challenge } from "../data/challenges";
import Editor from "./Editor";

type ChallengePageProps = {
  id: number;
  onBack: () => void;
};

export default function ChallengePage({ id, onBack }: ChallengePageProps) {
  const challenge: Challenge | undefined = challenges.find((c) => c.id === id);

  const [userCode, setUserCode] = useState<string>(challenge?.initialCode ?? "");
  const [result, setResult] = useState<null | boolean>(null);

  if (!challenge) {
    return (
      <div
        className="status-fail"
        style={{ marginTop: "4em", textAlign: "center", fontWeight: "bold", fontSize: "1.2em" }}
      >
        Challenge introuvable
      </div>
    );
  }

  const runTest = () => {
    setResult(challenge.solution(userCode));
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <button onClick={onBack} className="back-link">
        &larr; Retour
      </button>
      <div className="challenge-title">{challenge.title}</div>
      <span
        className={`challenge-list-level ${
          challenge.level === "Débutant"
            ? "level-beginner"
            : challenge.level === "Intermédiaire"
            ? "level-inter"
            : "level-hard"
        }`}
      >
        {challenge.level}
      </span>
      <div className="challenge-desc">{challenge.description}</div>
      <Editor code={userCode} setCode={setUserCode} />
      <button onClick={runTest} className="btn">
        Valider
      </button>
      {result !== null && (
        <div className={result ? "status-success" : "status-fail"}>
          {result ? "Succès, test réussi !" : "Désolé, le test a échoué."}
        </div>
      )}
    </div>
  );
}
