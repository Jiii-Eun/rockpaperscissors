import { useEffect } from "react";

import {
  KEYBOARD_1P_CHOICES,
  KEYBOARD_2P_CHOICES,
  type ChoiceType,
} from "../constants/choices";

const useKeyboard = (
  player2: string,
  setChoice1: (choice: ChoiceType) => void,
  setChoice2: (choice: ChoiceType) => void,
) => {
  useEffect(() => {
    if (player2 !== "2p") return;
    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const p1 = KEYBOARD_1P_CHOICES[key];
      const p2 = KEYBOARD_2P_CHOICES[key];

      if (p1) setChoice1(p1 as ChoiceType);
      if (p2) setChoice2(p2 as ChoiceType);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [player2, setChoice1, setChoice2]);
};

export default useKeyboard;
