"use client";

import { IconWorld, IconUser, IconUserCheck } from "@tabler/icons-react";

import { StepFlow } from "./step-flow";

const PARTS = [
  { id: "asha", name: "Asha", role: "Sender", icon: IconUser },
  {
    id: "network",
    name: "Network",
    role: "Anyone here may be watching",
    icon: IconWorld
  },
  { id: "ravi", name: "Ravi", role: "Receiver", icon: IconUserCheck }
];

const SCENARIOS = [
  {
    label: "Symmetric",
    steps: [
      ["asha", "Asha and Ravi already share one secret key."],
      ["asha", "Asha encrypts the message with that key."],
      ["network", "Only ciphertext travels across the network."],
      ["ravi", "Ravi decrypts it with the same key."]
    ]
  },
  {
    label: "Asymmetric",
    steps: [
      ["ravi", "Ravi publishes his public key and keeps his private key."],
      ["asha", "Asha encrypts with Ravi's public key."],
      ["network", "The ciphertext travels. The public key cannot decrypt it."],
      ["ravi", "Ravi decrypts with his private key."]
    ]
  },
  {
    label: "Signature",
    steps: [
      ["asha", "Asha signs the message with her private key."],
      [
        "network",
        "The message and signature travel. The message is still readable."
      ],
      ["ravi", "Ravi verifies the signature with Asha's public key."],
      ["ravi", "If the message was changed, verification fails."]
    ]
  }
] as const;

export function CryptoFlow() {
  return <StepFlow parts={PARTS} scenarios={SCENARIOS} />;
}
