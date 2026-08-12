import type { ChoiceType } from "./choices";

const BEATS: Record<ChoiceType, ChoiceType[]> = {
  가위: ["보", "도마뱀"],
  바위: ["가위", "도마뱀"],
  보: ["바위", "스팍"],
  도마뱀: ["스팍", "보"],
  스팍: ["가위", "바위"],
};

export type ResultType = "win" | "lose" | "draw" | null;

export function judge(
  choice1: ChoiceType,
  choice2: ChoiceType,
): "win" | "lose" | "draw" {
  if (choice1 === choice2) return "draw";
  if (BEATS[choice1].includes(choice2)) return "win";
  return "lose";
}
