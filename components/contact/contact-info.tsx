"use client";

import type { Route } from "next";
import {
  EMAIL,
  GITHUB_URL,
  GITHUB_USERNAME,
  LOCATION,
  NAME,
  PORTFOLIO_URL
} from "@/lib/constants";
import { CopyButton } from "@/components/docs/copy-button";
import { cn } from "@/lib/utils";
import { withUTM } from "@/utils/link";
import { IconGitHub } from "@/components/icons";
import {
  IconMail,
  IconMapPin,
  IconSitemap,
  IconUser
} from "@tabler/icons-react";
import { Link1 } from "@/components/ui/animated-links";

// akkal dhami

export const CONTACT_INFO = [
  {
    label: "Name",
    value: NAME,
    icon: IconUser
  },
  {
    label: "Github",
    value: `github.com/${GITHUB_USERNAME}`,
    icon: IconGitHub,
    href: GITHUB_URL
  },
  {
    label: "Email",
    value: EMAIL,
    icon: IconMail,
    href: `mailto:${EMAIL}`
  },
  {
    label: "Location",
    value: LOCATION,
    icon: IconMapPin
  },
  {
    label: "dsfg",
    value: new URL(PORTFOLIO_URL).hostname,
    href: PORTFOLIO_URL,
    icon: IconSitemap
  }
];

export function ContactInfo() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="mb-4 text-xl font-normal">Contact Information</h3>
      </div>
      <div className="grid grid-cols-1 space-y-4">
        {CONTACT_INFO.map(item => (
          <div key={item.label} className="group relative">
            <div className="flex items-center gap-3">
              <div className="relative">
                <item.icon className="primary-ring rounded-primary text-muted-primary border-edge from-background to-muted size-9 border bg-linear-to-b p-1.5" />
              </div>
              <div className="text-accent-foreground flex flex-col space-y-1">
                <span className="text-muted-foreground text-xs font-normal tracking-widest uppercase">
                  {item.label}
                </span>
                {item.href ? (
                  <div className="flex w-full items-center justify-between">
                    <Link1
                      href={withUTM(item.href) as Route}
                      className="text-accent-foreground text-sm">
                      {item.value}
                    </Link1>
                    <CopyButton
                      text={item.value}
                      docs={false}
                      className={cn(
                        "hover:bg-muted text-muted-foreground py-1.75 opacity-0",
                        "duration-200 ease-in-out group-hover:opacity-100"
                      )}
                    />
                  </div>
                ) : (
                  <span className="text-sm font-normal">{item.value}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
