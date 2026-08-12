import Button from "./Button";
import { useNavigate } from "react-router-dom";

const FinishGame = ({
  handleReset,
  finalResult,
  setOpenModal,
}: {
  handleReset: () => void;
  finalResult: string;
  setOpenModal: (openModal: boolean) => void;
}) => {
  const navigate = useNavigate();

  return (
    <>
      <div className="modal-container">
        <div className="modal-inner">
          <h2>게임 종료</h2>
          <h3 className="winner-text">{finalResult} 🎉</h3>

          <Button
            onClick={() => {
              setOpenModal(false);
              handleReset();
            }}
            className="modal-button close-button"
          >
            X
          </Button>

          <div className="flex-container w-full">
            <Button
              onClick={() => {
                setOpenModal(false);
                handleReset();
              }}
              className="modal-button"
            >
              초기화
            </Button>
            <Button
              onClick={() => {
                navigate("/");
                handleReset();
              }}
              className="modal-button"
            >
              처음 화면
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default FinishGame;
