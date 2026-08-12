import "./App.css";
import { useState } from "react";
import Game from "./pages/Game";
import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";
import type { ResultType } from "./constants/rules";

// 0. 첫 화면( 게임 시작 버튼, 캐릭터 선택, 1p/2p 선택 / 판수 선택 ) -> 1p일 때는 버튼 클릭 가능, 2p일 때는 키보드 클릭
// 1. 게임 화면( 선택박스 VS 컴퓨터 선택 박스(이미지가 계속 돌아감) -> 테두리 결과 / 가위바위보 버튼 / 결과 표시 / 결과 표시 초기화 버튼 / 처음 화면 버튼 )
// 2. 게임 창 아래 결과 보기
// 3. 결과 화면( 최종 우승자 표시 / 기록 표시 / 처음 화면 버튼 / 게임 다시 시작 버튼 )

function App() {
  const player1 = "1p";
  const [player2, setPlayer2] = useState<"computer" | "2p">("computer");
  const [rounds, setRounds] = useState<number>(1);
  const [result, setResult] = useState<ResultType | null>(null);
  const [score1p, setScore1p] = useState<number>(0);
  const [score2p, setScore2p] = useState<number>(0);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Home rounds={rounds} setRounds={setRounds} setPlayer2={setPlayer2} />
        }
      />
      <Route
        path="/game"
        element={
          <Game
            player1={player1}
            player2={player2}
            result={result}
            score1p={score1p}
            score2p={score2p}
            rounds={rounds}
            setResult={setResult}
            setScore1p={setScore1p}
            setScore2p={setScore2p}
          />
        }
      />
    </Routes>
  );
}

export default App;
