"use client";

import { IconBrowser, IconDatabase, IconServer } from "@tabler/icons-react";

import { StepFlow } from "./step-flow";

const PARTS = [
  {
    id: "browser",
    name: "Browser",
    role: "Holds the cookie",
    icon: IconBrowser
  },
  {
    id: "server",
    name: "Server",
    role: "Verifies and decides",
    icon: IconServer
  },
  {
    id: "store",
    name: "Database",
    role: "Keeps password hashes and sessions",
    icon: IconDatabase
  }
];

const SCENARIOS = [
  {
    label: "Log in",
    steps: [
      ["browser", "You submit your email and password over HTTPS."],
      ["store", "The server looks up the stored password hash."],
      ["server", "It verifies the password against the hash."],
      ["store", "It creates a new session with an expiry."],
      [
        "browser",
        "The session ID arrives in an HttpOnly, Secure, SameSite cookie."
      ]
    ]
  },
  {
    label: "Next request",
    steps: [
      ["browser", "The browser sends the cookie automatically."],
      ["store", "The server looks up the session ID."],
      ["server", "The session is valid, so no password is needed."]
    ]
  },
  {
    label: "Log out",
    steps: [
      ["browser", "You click log out."],
      ["store", "The server deletes the session."],
      [
        "server",
        "The old session ID no longer works, even if someone copied it."
      ]
    ]
  }
] as const;

export function LoginSessionFlow() {
  return <StepFlow parts={PARTS} scenarios={SCENARIOS} />;
}
