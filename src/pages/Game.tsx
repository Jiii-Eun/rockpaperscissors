import { useRef, useState } from "react";
import Box from "../components/Box";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import {
  CHOICES,
  KEYBOARD_1P_CHOICES,
  KEYBOARD_2P_CHOICES,
  type ChoiceType,
} from "../constants/choices";
import useKeyboard from "../hooks/useKeyboard.ts";
import { judge, type ResultType } from "../constants/rules.ts";
import FinishGame from "../components/FinishGame.tsx";

const computerRandomChoice = (): ChoiceType => {
  const randomChoice = CHOICES[Math.floor(Math.random() * CHOICES.length)];
  console.log("computerRandomChoice", randomChoice);
  return randomChoice;
};

const Game = ({
  player1,
  player2,
  result,
  setResult,
  rounds,
  score1p,
  score2p,
  setScore1p,
  setScore2p,
}: {
  player1: string;
  player2: string;
  result: ResultType;
  setResult: (result: ResultType) => void;
  rounds: number;
  score1p: number;
  score2p: number;
  setScore1p: (score1p: number) => void;
  setScore2p: (score2p: number) => void;
}) => {
  const navigate = useNavigate();

  const [choice1, setChoice1] = useState<ChoiceType | null>(null);
  const [choice2, setChoice2] = useState<ChoiceType | null>(null);
  const [currentRound, setCurrentRound] = useState<number>(0);
  const [openModal, setOpenModal] = useState<boolean>(false);

  const finishRound = (c1: ChoiceType, c2: ChoiceType) => {
    choice1Ref.current = null;
    choice2Ref.current = null;

    setChoice1(c1);
    setChoice2(c2);
    const win = judge(c1, c2);
    setResult(win);
    console.log("result", win);

    if (win !== "draw") {
      const nextRound = currentRound + 1;
      setCurrentRound(nextRound);
      if (nextRound >= rounds) {
        setOpenModal(true);
      }
    }

    if (win === "win") {
      setScore1p(score1p + 1);
    } else if (win === "lose") {
      setScore2p(score2p + 1);
    }
  };

  const handleChoice = (choice: ChoiceType) => {
    finishRound(choice, computerRandomChoice());
    console.log("choice1", choice);
  };

  const handleReset = () => {
    setChoice1(null);
    setChoice2(null);
    setResult(null);
    setScore1p(0);
    setScore2p(0);
    setCurrentRound(0);
    choice1Ref.current = null;
    choice2Ref.current = null;
  };

  const choice1Ref = useRef<ChoiceType | null>(null);
  const choice2Ref = useRef<ChoiceType | null>(null);

  useKeyboard(
    player2,
    (c1) => {
      choice1Ref.current = c1;
      setChoice1(c1);
      const c2 = choice2Ref.current;
      if (c2) finishRound(c1, c2);
    },
    (c2) => {
      choice2Ref.current = c2;
      setChoice2(c2);
      const c1 = choice1Ref.current;
      if (c1) finishRound(c1, c2);
    },
  );

  const keyOf = (map: Record<string, ChoiceType>, choice: ChoiceType) =>
    Object.keys(map).find((key) => map[key] === choice);

  const finalResult =
    score1p > score2p
      ? "1p 승리"
      : score1p < score2p
        ? `${player2} 승리`
        : "무승부";

  return (
    <>
      {openModal && (
        <FinishGame
          handleReset={handleReset}
          finalResult={finalResult}
          setOpenModal={setOpenModal}
        />
      )}
      <div className="center-container">
        <div className="inner-container bg-white" style={{ maxWidth: "840px" }}>
          <h2>총 판수: {rounds}</h2>
          <h2>현재 판수: {currentRound}</h2>
          <div className="flex-container">
            <Box
              player={player1}
              choice={choice1}
              score1p={score1p}
              result={result}
            />
            <Box
              player={player2}
              choice={choice2}
              score2p={score2p}
              result={result}
            />
          </div>

          <div>
            {player2 === "computer" ? (
              <div className="flex-container">
                {CHOICES.map((choice) => (
                  <Button key={choice} onClick={() => handleChoice(choice)}>
                    {choice}
                  </Button>
                ))}
              </div>
            ) : (
              <div>
                {CHOICES.map((choice) => (
                  <Button key={choice} className="max-w-100">
                    {choice}
                    <div className="keyboard-text">
                      <span>1p: {keyOf(KEYBOARD_1P_CHOICES, choice)}</span>
                      <span>2p: {keyOf(KEYBOARD_2P_CHOICES, choice)}</span>
                    </div>
                  </Button>
                ))}
              </div>
            )}
            <div className="flex-container">
              <Button
                onClick={() => {
                  handleReset();
                  navigate("/");
                }}
              >
                처음 화면
              </Button>
              <Button onClick={() => handleReset()}>초기화</Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Game;
