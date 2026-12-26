"use client";

import { Axe } from "lucide-react";
import Link from "next/link";
import { Profile } from "@/components/layouts/profile";
import { Route } from "next";
import { GITHUB_URL, NAME } from "@/lib/constants";
import { SocialLinks } from "@/components/home/social-link";
import { cn } from "@/lib/utils";
import { cardSlide5Sound } from "@/sounds/card-slide-5";
import { useSound } from "@/hooks/use-sound";
import { TextHoverEffect } from "@/components/ui/text-hover-effect";
import { menuItems } from "./navbar";
import { CurrentTime } from "@/components/shared/current-time";
import { Signature } from "@/components/ui/signature";
import { usePathname } from "next/navigation";

const footerLinks = [
  ...menuItems,
  {
    label: "OS",
    href: "/os"
  },
  {
    label: "Cybersecurity",
    href: "/cybersecurity"
  },
  {
    label: "SQL - MySQL",
    href: "/sql"
  },
  {
    label: "SQL Playground",
    href: "/playground/sql"
  }
  // {
  //   label: "System Design",
  //   href: "/system-design"
  // }
  // {
  //   label: "DSA",
  //   href: "/dsa"
  // }
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  const [play] = useSound(cardSlide5Sound);

  const pathname = usePathname();

  const isDocs = pathname.startsWith("/docs");

  return (
    <>
      <footer
        className={cn(
          "bg-background relative z-10 w-full max-w-svw overflow-x-hidden pt-0 pb-10",
          isDocs && "pb-22"
        )}>
        <div
          className={cn(
            "relative mx-auto w-full max-w-3xl px-4 py-2",
            "screen-line-after",
            "border-edge border-x"
          )}>
          <div className="screen-line-before flex flex-wrap justify-between gap-8 py-4">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Profile />
                <div className="flex flex-col gap-0">
                  <span className="text-base font-medium tracking-tighter">
                    {NAME}
                  </span>
                  <Link
                    href={"https://www.akkal.me"}
                    rel="noopener noreferrer"
                    target="_blank"
                    className="text-muted-foreground trim-both hover:text-primary text-sm">
                    akkal.me
                  </Link>
                </div>
              </div>

              <p className="text-muted-foreground max-w-xs text-sm leading-relaxed">
                Building modern web experiences with a focus on performance,
                scalability, and clean architecture.
              </p>

              <SocialLinks minimal />

              <div className="flex flex-col gap-3">
                <p className="text-muted-foreground text-sm">
                  &copy; {currentYear} | {NAME} | All rights reserved
                </p>

                <div className="text-muted-foreground flex items-center gap-2 text-sm font-medium">
                  <span>Built with</span>
                  <div className="text-primary relative flex items-center gap-1">
                    <Axe size={16} strokeWidth={2.5} />
                  </div>
                  by
                  <Link
                    href={GITHUB_URL}
                    onClick={() => play()}
                    target="_blank"
                    className="hover:text-primary underline underline-offset-2">
                    {NAME}
                  </Link>
                </div>

                <CurrentTime />
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-foreground mb-2 text-sm font-medium">
                Navigation
              </h4>
              <ul className="space-y-1">
                {footerLinks.map(item => (
                  <li key={item.href}>
                    <Link
                      href={item.href as Route}
                      onClick={() => play()}
                      className="text-muted-foreground hover:text-primary text-sm transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="hidden md:hidden">
            <TextHoverEffect text="AKKAL DHAMI" />
          </div>
          <div className="flex items-center justify-center mask-b-from-40%">
            <Signature
              text="Akkal Dhami."
              fontSize={16}
              color="var(--color-primary)"
            />
          </div>
        </div>
      </footer>
    </>
  );
}
