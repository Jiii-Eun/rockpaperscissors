export const CHOICES = ["가위", "바위", "보", "도마뱀", "스팍"] as const;
export type ChoiceType = (typeof CHOICES)[number];

export const KEYBOARD_1P_CHOICES: Record<string, ChoiceType> = {
  q: "가위",
  w: "바위",
  e: "보",
  r: "도마뱀",
  t: "스팍",
};

export const KEYBOARD_2P_CHOICES: Record<string, ChoiceType> = {
  n: "가위",
  m: "바위",
  ",": "보",
  ".": "도마뱀",
  "/": "스팍",
};
