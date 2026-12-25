"use client";

import {
  IconBrowser,
  IconDatabase,
  IconFingerprint,
  IconShieldCheck
} from "@tabler/icons-react";

import { StepFlow } from "./step-flow";

const PARTS = [
  {
    id: "client",
    name: "Client",
    role: "Sends the request",
    icon: IconBrowser
  },
  {
    id: "authn",
    name: "Authentication",
    role: "Who are you?",
    icon: IconFingerprint
  },
  {
    id: "authz",
    name: "Authorization",
    role: "Are you allowed?",
    icon: IconShieldCheck
  },
  {
    id: "data",
    name: "Resource",
    role: "The protected data",
    icon: IconDatabase
  }
];

const SCENARIOS = [
  {
    label: "Allowed",
    steps: [
      ["client", "Asha requests GET /invoices/10 with her session cookie."],
      ["authn", "The session is valid, so the server knows this is Asha."],
      ["authz", "Invoice 10 belongs to Asha, so she is allowed."],
      ["data", "200: the invoice is returned."]
    ]
  },
  {
    label: "Not signed in",
    steps: [
      ["client", "A request arrives with no session cookie."],
      ["authn", "401: the server does not know who is asking. It stops here."]
    ]
  },
  {
    label: "Not permitted",
    steps: [
      ["client", "Asha, a member, requests DELETE /users/7."],
      ["authn", "The session is valid, so the server knows this is Asha."],
      ["authz", "403: only admins can delete users. It stops here."]
    ]
  }
] as const;

export function AuthRequestFlow() {
  return <StepFlow parts={PARTS} scenarios={SCENARIOS} />;
}
