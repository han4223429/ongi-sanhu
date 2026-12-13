"use client";

import { useState } from "react";
import { saveSleep, useSleep } from "@/lib/store";

/** 양 끝 값은 '이하'·'이상'을 뜻한다. */
const HOURS = [2, 3, 4, 5, 6, 7, 8] as const;

function label(hours: number) {
  if (hours === HOURS[0]) return `${hours}시간 이하`;
  if (hours === HOURS[HOURS.length - 1]) return `${hours}시간 이상`;
  return `${hours}시간`;
}

export function SleepCheck({ today }: { today: string }) {
  const sleep = useSleep();
  const [failed, setFailed] = useState(false);

  return (
    <fieldset>
      <legend className="display text-xl">어젯밤 수면</legend>
      <p className="text-sm text-muted">
        나눠 잔 시간은 모두 더해서 골라 주세요.
      </p>
      <div className="mt-3 grid grid-cols-4 gap-2">
        {HOURS.map((hours) => (
          <label
            key={hours}
            className="option min-h-12 justify-center px-1 text-center text-[0.9375rem]"
          >
            <input
              type="radio"
              name="sleep"
              className="sr-only"
              disabled={!sleep}
              checked={sleep?.[today] === hours}
              onChange={() => setFailed(!saveSleep(today, hours))}
            />
            {label(hours)}
          </label>
        ))}
      </div>
      {failed && (
        <p role="alert" className="mt-2 text-[0.9375rem] font-medium text-danger">
          저장하지 못했어요. 브라우저의 저장 공간 설정을 확인해 주세요.
        </p>
      )}
    </fieldset>
  );
}
