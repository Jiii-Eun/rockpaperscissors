import "./App.css";
import { useState } from "react";
import Game from "./pages/Game";
import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";

// 0. 첫 화면( 게임 시작 버튼, 캐릭터 선택, 1p/2p 선택 / 판수 선택 ) -> 1p일 때는 버튼 클릭 가능, 2p일 때는 키보드 클릭
// 1. 게임 화면( 선택박스 VS 컴퓨터 선택 박스(이미지가 계속 돌아감) -> 테두리 결과 / 가위바위보 버튼 / 결과 표시 / 결과 표시 초기화 버튼 / 처음 화면 버튼 )
// 2. 게임 창 아래 결과 보기
// 3. 결과 화면( 최종 우승자 표시 / 기록 표시 / 처음 화면 버튼 / 게임 다시 시작 버튼 )

function App() {
  const [player1, setPlayer1] = useState<string>("");
  const [player2, setPlayer2] = useState<string>("");
  const [rounds, setRounds] = useState<number>(1);
  const [result, setResult] = useState<string>("");
  const [p1win, setP1win] = useState<number>(0);
  const [p2win, setP2win] = useState<number>(0);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Home
            setPlayer1={setPlayer1}
            setPlayer2={setPlayer2}
            setRounds={setRounds}
            rounds={rounds}
          />
        }
      />
      <Route
        path="/game"
        element={
          <Game
            player1={player1}
            player2={player2}
            result={result}
            p1win={p1win}
            p2win={p2win}
            setResult={setResult}
            setP1win={setP1win}
            setP2win={setP2win}
            rounds={rounds}
          />
        }
      />
    </Routes>
  );
}

export default App;
