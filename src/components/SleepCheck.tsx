"use client";

import { useState } from "react";
import { saveSleep, useSleep } from "@/lib/store";

/** 양 끝 값은 '이하'·'이상'을 뜻한다. */
const HOURS = [2, 3, 4, 5, 6, 7, 8] as const;

/** 이 시간 이하면 잠이 모자란 날로 본다. */
export const SHORT_SLEEP_HOURS = 4;

export function sleepLabel(hours: number) {
  if (hours === HOURS[0]) return `${hours}시간 이하`;
  if (hours === HOURS[HOURS.length - 1]) return `${hours}시간 이상`;
  return `${hours}시간`;
}

/** 루틴을 시작하기 전에 한 번 묻고, 고르고 나면 한 줄로 접힌다. */
export function SleepCheck({ today }: { today: string }) {
  const sleep = useSleep();
  const [editing, setEditing] = useState(false);
  const [touched, setTouched] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!sleep) return <div className="skeleton h-28" />;

  const hours = sleep[today];

  if (hours !== undefined && !editing) {
    return (
      <section aria-label="어젯밤 수면" aria-live="polite">
        <div className="flex items-center justify-between gap-3 border-y border-line py-1">
          <p>
            <span className="text-muted">어젯밤 수면</span>{" "}
            <span className="font-semibold tabular-nums">{sleepLabel(hours)}</span>
          </p>
          <button
            type="button"
            autoFocus={touched}
            onClick={() => {
              setTouched(true);
              setEditing(true);
            }}
            className="min-h-11 flex-none cursor-pointer rounded-lg px-2 text-sm font-medium text-primary underline underline-offset-4 hover:text-primary-strong"
          >
            바꾸기
          </button>
        </div>
        {hours <= SHORT_SLEEP_HOURS && (
          <p className="mt-3 rounded-[var(--radius-control)] bg-sage-soft px-4 py-3 text-[0.9375rem] text-sage-strong">
            잠이 모자란 날이에요. 다 못 해도 괜찮으니 호흡부터 천천히 해요.
          </p>
        )}
      </section>
    );
  }

  return (
    <section aria-labelledby="sleep-title">
      <h2 id="sleep-title" className="display text-xl">
        어젯밤 몇 시간 잤어요?
      </h2>
      <p className="text-sm text-muted">나눠 잔 시간은 모두 더해 주세요.</p>
      <div className="mt-3 grid grid-cols-7 gap-1">
        {HOURS.map((value, index) => (
          <button
            key={value}
            type="button"
            aria-label={sleepLabel(value)}
            aria-pressed={hours === value}
            autoFocus={editing && hours === value}
            onClick={() => {
              const saved = saveSleep(today, value);
              setFailed(!saved);
              setTouched(true);
              if (saved) setEditing(false);
            }}
            className="min-h-12 cursor-pointer rounded-[var(--radius-control)] border-[1.5px] border-line bg-surface tabular-nums transition-colors hover:border-muted aria-pressed:border-primary aria-pressed:bg-tint-soft"
          >
            <span className="block leading-tight">{value}</span>
            {(index === 0 || index === HOURS.length - 1) && (
              <span className="block text-xs leading-tight text-muted">
                {index === 0 ? "이하" : "이상"}
              </span>
            )}
          </button>
        ))}
      </div>
      {failed && (
        <p role="alert" className="mt-2 text-[0.9375rem] font-medium text-danger">
          저장하지 못했어요. 브라우저의 저장 공간 설정을 확인해 주세요.
        </p>
      )}
    </section>
  );
}
