import rock from "../assets/rock.png";
import paper from "../assets/paper.png";
import scissors from "../assets/scissors.png";
import lizard from "../assets/lizard.png";
import spock from "../assets/spock.png";
import { CHOICES } from "../constants/choices";
import type { ResultType } from "../constants/rules";

const SPRITES = {
  [CHOICES[0]]: scissors,
  [CHOICES[1]]: rock,
  [CHOICES[2]]: paper,
  [CHOICES[3]]: lizard,
  [CHOICES[4]]: spock,
};

type Choice = keyof typeof SPRITES;

const Box = ({
  player,
  choice,
  result,
  score1p,
  score2p,
}: {
  player: string;
  choice?: Choice | null;
  result: ResultType | null;
  score1p?: number;
  score2p?: number;
}) => {
  const resultClass =
    result === null
      ? ""
      : result === "draw"
        ? "draw-box"
        : (player === "1p" && result === "win") ||
            (player !== "1p" && result === "lose")
          ? "win-box"
          : "lose-box";

  return (
    <div>
      <h2>
        {player}: {player === "1p" ? score1p : score2p}
      </h2>

      <div
        className={`box-container ${resultClass}`}
        style={{
          backgroundImage: choice ? `url(${SPRITES[choice]})` : "none",
        }}
      ></div>
    </div>
  );
};

export default Box;
