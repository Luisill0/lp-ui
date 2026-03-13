import { useEffect } from "react";

export const useKeyboardListener = (key: string, callback: () => void) => {
  useEffect(() => {
    document.addEventListener(
      "keydown",
      (event) => {
        if (event.key === key) callback();
      },
      { capture: true },
    );

    return () =>
      document.removeEventListener("keydown", () => {}, { capture: true });
  }, []);
};
