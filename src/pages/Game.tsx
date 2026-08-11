import { useState } from "react";
import Box from "../components/Box";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

const Game = ({
  player1,
  player2,
  result,
  setResult,
  rounds,
  p1win,
  p2win,
}: {
  player1: string;
  player2: string;
  result: string;
  setResult: (result: string) => void;
  rounds: number;
  p1win: number;
  p2win: number;
  setP1win: (p1win: number) => void;
  setP2win: (p2win: number) => void;
}) => {
  const navigate = useNavigate();

  type ChoiceType = "가위" | "바위" | "보" | "도마뱀" | "스팍";

  const [choice, setChoice] = useState<ChoiceType | undefined>(undefined);
  const [choice2, setChoice2] = useState<ChoiceType | undefined>(undefined);
  const [currentRound, setCurrentRound] = useState<number>(0);

  const handleChoice = (choice: ChoiceType, player: string) => {
    if (player === player1) {
      setChoice(choice);
    } else {
      setChoice2(choice);
    }

    if (result !== "무승부" && result !== "") {
      setCurrentRound((currentRound) => currentRound + 1);
    }
  };

  const handleReset = () => {
    setChoice(undefined);
    setChoice2(undefined);
    setResult("");
  };

  return (
    <div className="center-container bg-white" style={{ maxWidth: "840px" }}>
      <h2>총 판수: {rounds}</h2>
      <h2>현재 판수: {currentRound}</h2>
      <div className="flex-container">
        <Box player={player1} choice={choice} p1win={p1win} result={result} />
        {player2 === "computer" ? (
          <Box player={player2} p2win={p2win} result={result} />
        ) : (
          <Box
            player={player2}
            choice={choice2}
            p2win={p2win}
            result={result}
          />
        )}
      </div>

      <div>
        {player2 === "computer" && (
          <div className="flex-container">
            <Button onClick={() => handleChoice("가위", player1)}>가위</Button>
            <Button onClick={() => handleChoice("바위", player1)}>바위</Button>
            <Button onClick={() => handleChoice("보", player1)}>보</Button>
            <Button onClick={() => handleChoice("도마뱀", player1)}>
              도마뱀
            </Button>
            <Button onClick={() => handleChoice("스팍", player1)}>스팍</Button>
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
  );
};

export default Game;
