import rock from "../assets/rock.png";
import paper from "../assets/paper.png";
import scissors from "../assets/scissors.png";
import lizard from "../assets/lizard.png";
import spock from "../assets/spock.png";

const SPRITES = {
  가위: scissors,
  바위: rock,
  보: paper,
  도마뱀: lizard,
  스팍: spock,
};

type Choice = keyof typeof SPRITES;

const Box = ({
  player,
  choice,
  result,
  p1win,
  p2win,
}: {
  player: string;
  choice?: Choice;
  result: string;
  p1win?: number;
  p2win?: number;
}) => {
  return (
    <div>
      <h2>
        {player}: {player === "1p" ? p1win : p2win}
      </h2>
      <div
        className="box-container"
        style={{ backgroundImage: choice ? `url(${SPRITES[choice]})` : "none" }}
      ></div>
      {result !== "" && result === player && <div> {player} 승리!</div>}
    </div>
  );
};

export default Box;
