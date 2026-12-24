import { useEffect, useState, type CSSProperties } from "react";
import { useSessionStore } from "@entities/session";
import { Button } from "@shared/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@shared/ui/dialog";
import { isNewYear } from "./season";
import { Snowman } from "./snowman";
import { WinterScene } from "./winter-scene";
import { wishes } from "./wishes";

function randomFlight(): CSSProperties {
  const horizontal = 36 + Math.random() * 12;
  const vertical = 25 + Math.random() * 9;
  // Случайная фаза полного цикла задаёт и положение, и направление.
  const phase = (seconds: number) => `-${Math.random() * 2 * seconds}s`;
  return {
    animationDuration: `${horizontal}s, ${vertical}s`,
    animationDelay: `${phase(horizontal)}, ${phase(vertical)}`,
  };
}

function openedKey(userId: number) {
  return `new-year:gift:opened:${userId}`;
}

function getDailyGift(userId: number, today: Date) {
  const key = `new-year:gift:${userId}`;
  const day = today.toDateString();
  try {
    if (localStorage.getItem(openedKey(userId)) === day) return null;

    const saved = localStorage.getItem(key);
    const history = saved?.startsWith("{") ? JSON.parse(saved) : null;
    const used: number[] = Array.isArray(history?.used) ? history.used : [];
    // Последнее пожелание закреплено за текущим днём до открытия подарка.
    if (history?.day === day && used.length) {
      return {
        day,
        style: randomFlight(),
        wish: wishes[used[used.length - 1]],
      };
    }

    const available = wishes.map((_, i) => i).filter((i) => !used.includes(i));
    if (!available.length) return null;
    const index = available[Math.floor(Math.random() * available.length)];
    localStorage.setItem(key, JSON.stringify({ day, used: [...used, index] }));
    return { day, style: randomFlight(), wish: wishes[index] };
  } catch {
    // Без хранилища нельзя ограничить число показов после перезагрузки.
    return null;
  }
}

export function DailyGift() {
  const userId = useSessionStore((state) => state.session?.idUser);
  return (
    <>
      <Snowman />
      {userId != null && <Gift key={userId} userId={userId} />}
    </>
  );
}

function Gift({ userId }: { userId: number }) {
  const [gift, setGift] = useState<ReturnType<typeof getDailyGift>>(null);
  const [wish, setWish] = useState("");

  useEffect(() => {
    let timer: number;
    let shownDay = "";

    function schedule() {
      window.clearTimeout(timer);
      if (document.hidden) return;
      const today = new Date();
      const day = today.toDateString();
      if (day !== shownDay) {
        shownDay = day;
        setWish("");
        setGift(isNewYear(today) ? getDailyGift(userId, today) : null);
      }
      const midnight = new Date(today);
      midnight.setHours(24, 0, 0, 0);
      timer = window.setTimeout(schedule, midnight.getTime() - today.getTime());
    }

    function onVisibilityChange() {
      window.clearTimeout(timer);
      if (document.hidden) return;
      if (shownDay) schedule();
      else timer = window.setTimeout(schedule, 2500);
    }

    function onStorage(event: StorageEvent) {
      if (event.key === openedKey(userId) && event.newValue === shownDay) {
        setGift(null);
      }
    }

    onVisibilityChange();
    window.addEventListener("storage", onStorage);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("storage", onStorage);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [userId]);

  if (wish) {
    return (
      <Dialog open onOpenChange={(open) => !open && setWish("")}>
        <DialogContent
          hideCloseButton
          className="max-h-[90dvh] w-[calc(100%-2rem)] overflow-x-hidden overflow-y-auto rounded-3xl border-0 p-0 text-center shadow-2xl sm:max-w-[420px]"
        >
          <WinterScene />
          <div className="grid justify-items-center gap-4 px-6 pb-6">
            <DialogTitle className="text-xl font-bold tracking-wide uppercase sm:text-2xl">
              С Новым годом!
            </DialogTitle>
            <DialogDescription className="text-base leading-relaxed text-balance text-foreground/90 sm:text-lg">
              {wish}
            </DialogDescription>
            <DialogClose asChild>
              <Button className="w-full">Спасибо!</Button>
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  if (!gift) return null;

  return (
    <button
      style={gift.style}
      type="button"
      aria-label="Открыть новогодний подарок"
      title="Открыть новогодний подарок"
      className="new-year-gift fixed bottom-5 right-5 z-40 size-28 cursor-pointer rounded-xl text-[84px] leading-none drop-shadow-md"
      onClick={() => {
        try {
          localStorage.setItem(openedKey(userId), gift.day);
        } catch {
          // Если запись недоступна, всё равно показываем пожелание.
        }
        setWish(gift.wish);
        setGift(null);
      }}
    >
      <span aria-hidden="true">🎁</span>
    </button>
  );
}
