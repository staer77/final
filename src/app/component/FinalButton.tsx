"use client";

import { useState } from "react";
import styles from "FinalButton.module.css";

export default function FinalButton({
  initialNumber = 0,
}: {
  initialNumber?: number;
}) {
  const [number, setNumber] = useState(initialNumber);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [isOn, setIsOn] = useState(false);

  async function handleClick(simulateFailure: boolean) {
    // 낙관적 업데이트는 응답보다 먼저 숫자를 올린다. 처리 중에는 중복 요청을 막는다.
    setPending(true);
    setFailed(false);
    setNumber(number + 1);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    if (simulateFailure) {
      // 이벤트가 시작될 때의 number 값으로 복구한다.
      setNumber(number);
      setFailed(true);
    }
    setPending(false);
  }

  return (
    <div>
      <button disabled={pending} onClick={() => handleClick(false)}>
        숫자 {number}
      </button>
      <button type="button" onClick={() => setIsOn((prev) => !prev)}>
        {isOn ? "ON" : "OFF"}
      </button>
    </div>
  );
}
