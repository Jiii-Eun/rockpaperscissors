import { useNavigate } from "react-router-dom";
import rule from "../assets/rule.png";
import Table from "../components/Table";
import Button from "../components/Button";

const Home = ({
  rounds,
  setRounds,
  setPlayer2,
}: {
  rounds: number;
  setRounds: (rounds: number) => void;
  setPlayer2: (player: "computer" | "2p") => void;
}) => {
  const navigate = useNavigate();

  const PRESETS = [3, 5, 7];
  const isCustom = !PRESETS.includes(rounds);

  const handleSetRounds = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    if (Number(e.target.value) > 30) {
      setRounds(30);
    } else {
      setRounds(Number(e.target.value));
    }
  };

  return (
    <>
      <div className="center-container">
        <div className="inner-container bg-white" style={{ maxWidth: "600px" }}>
          <h1>확장 가위바위보</h1>
          <div>
            <div>
              <h2>플레이어 선택</h2>
              <Button onClick={() => setPlayer2("computer")} className="w-100">
                혼자서
              </Button>
              <Button onClick={() => setPlayer2("2p")} className="w-100">
                둘이서
              </Button>
            </div>
            <div>
              <h2>판수 선택</h2>
              <select
                value={isCustom ? "custom" : String(rounds)}
                onChange={(e) => handleSetRounds(e)}
                className="select flex-container"
              >
                <option value="3">3</option>
                <option value="5">5</option>
                <option value="7">7</option>
                <option value="custom">직접 입력</option>
              </select>
              {isCustom && (
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={rounds}
                  onChange={(e) => handleSetRounds(e)}
                  className="input flex-container"
                />
              )}
            </div>

            <div>
              <h2>게임 룰</h2>
              <img src={rule} alt="게임 룰" width={400} height={400} />
              <Table
                rows={[
                  { td: "가위 → 보", desc: "가위는 보를 자른다.[기존]" },
                  { td: "보 → 바위", desc: "보는 바위를 덮는다.[기존]" },
                  { td: "바위 → 도마뱀", desc: "바위는 도마뱀을 깔아뭉갠다." },
                  {
                    td: "도마뱀 → 스팍",
                    desc: "도마뱀은 스팍을 독에 감염시킨다.",
                  },
                  { td: "스팍 → 가위", desc: "스팍은 가위를 박살낸다." },
                  { td: "가위 → 도마뱀", desc: "가위는 도마뱀의 목을 자른다." },
                  { td: "도마뱀 → 보", desc: "도마뱀은 종이를 먹는다." },
                  {
                    td: "보 → 스팍",
                    desc: "종이는 스팍이 틀렸다는 것을 입증한다",
                  },
                  { td: "스팍 → 바위", desc: "스팍은 바위를 증발시킨다." },
                  { td: "바위 → 가위", desc: "바위는 가위를 부순다.[기존]" },
                ]}
              />
            </div>

            <Button onClick={() => navigate("/game")} className="w-100">
              게임 시작
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
