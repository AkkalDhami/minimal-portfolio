"use client";

import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger
} from "@/components/ui/tooltip";

import { useSound } from "@/hooks/use-sound";
import { click002Sound } from "@/sounds/click-002";
import { Kbd } from "@/components/ui/kbd";
import { Spin } from "@/components/ui/spin";
import { useSyncExternalStore } from "react";
import { MoonIcon, SunIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

const subscribe = () => () => {};
const getSnapshot = () => true;
const getServerSnapshot = () => false;

export function ThemeToggle({ className }: { className?: string }) {
  const { systemTheme, theme, setTheme } = useTheme();
  const [play] = useSound(click002Sound);
  const mounted = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const currentTheme = theme === "system" ? systemTheme : theme;
  const isDark = mounted && currentTheme === "dark";

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
    play();
  };

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            onClick={toggleTheme}
            variant="ghost"
            size={"icon"}
            nativeButton={false}
            className={cn(
              "relative hover:bg-transparent dark:hover:bg-transparent",
              className
            )}
            aria-label="Toggle theme">
            <AnimatePresence mode="wait" initial={false}>
              <div
                key={isDark ? "dark" : "light"}
                className="flex items-center justify-center">
                {isDark ? (
                  <SunIcon
                    size={20}
                    strokeWidth="2px"
                    className="text-foreground size-4"
                  />
                ) : (
                  <MoonIcon
                    size={20}
                    strokeWidth="2px"
                    className="text-foreground size-4"
                  />
                )}
              </div>
            </AnimatePresence>
          </Button>
        }></TooltipTrigger>
      <TooltipContent side="bottom">
        <p>Toggle Mode</p>
        <Kbd className="bg-muted-tertiary/20 text-accent">D</Kbd>
      </TooltipContent>
    </Tooltip>
  );
}

export const ThemeToggle2 = ({ className }: { className?: string }) => {
  const { systemTheme, theme, setTheme } = useTheme();
  const [play] = useSound(click002Sound);
  const mounted = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const currentTheme = theme === "system" ? systemTheme : theme;
  const isDark = mounted && currentTheme === "dark";

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
    play();
  };

  return (
    <>
      <button
        type="button"
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        className={cn(
          "hidden size-8 items-center justify-center rounded-full transition-all duration-300 active:scale-95",
          className
        )}
        onClick={toggleTheme}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          fill="currentColor"
          strokeLinecap="round"
          viewBox="0 0 32 32"
          className={cn(!isDark ? "size-7" : "size-5")}>
          <clipPath id="skiper-btn-2">
            <motion.path
              animate={{ y: !isDark ? 10 : 0, x: !isDark ? -12 : 0 }}
              transition={{ ease: "easeInOut", duration: 0.35 }}
              d="M0-5h30a1 1 0 0 0 9 13v24H0Z"
            />
          </clipPath>
          <g clipPath="url(#skiper-btn-2)">
            <motion.circle
              animate={{ r: !isDark ? 10 : 8 }}
              transition={{ ease: "easeInOut", duration: 0.35 }}
              cx="16"
              cy="16"
            />
            <motion.g
              animate={{
                rotate: !isDark ? -100 : 0,
                scale: !isDark ? 0.5 : 1,
                opacity: !isDark ? 0 : 1
              }}
              transition={{ ease: "easeInOut", duration: 0.35 }}
              stroke="currentColor"
              strokeWidth="1.5">
              <path d="M16 5.5v-4" />
              <path d="M16 30.5v-4" />
              <path d="M1.5 16h4" />
              <path d="M26.5 16h4" />
              <path d="m23.4 8.6 2.8-2.8" />
              <path d="m5.7 26.3 2.9-2.9" />
              <path d="m5.8 5.8 2.8 2.8" />
              <path d="m23.4 23.4 2.9 2.9" />
            </motion.g>
          </g>
        </svg>
      </button>
      <Spin toggled={!isDark} onClick={toggleTheme} className={className} />
    </>
  );
};
