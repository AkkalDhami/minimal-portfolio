"use client";

import { useEffect, useState } from "react";

import { Input } from "@/components/ui/input";

export function HashDemo() {
  const [text, setText] = useState("hello");
  const [hash, setHash] = useState("");

  useEffect(() => {
    let cancelled = false;

    crypto.subtle
      .digest("SHA-256", new TextEncoder().encode(text))
      .then(buffer => {
        const hex = Array.from(new Uint8Array(buffer), byte =>
          byte.toString(16).padStart(2, "0")
        ).join("");
        if (!cancelled) setHash(hex);
      });

    return () => {
      cancelled = true;
    };
  }, [text]);

  return (
    <div className="not-typeset bg-card my-8 space-y-3 rounded-xl border p-4 sm:p-6">
      <label htmlFor="hash-input" className="text-sm font-medium">
        Change one letter and watch the hash
      </label>
      <Input
        id="hash-input"
        value={text}
        onChange={event => setText(event.target.value)}
      />
      <p className="text-muted-foreground text-sm">SHA-256</p>
      <p className="bg-muted rounded-lg p-3 font-mono text-sm break-all">
        {hash}
      </p>
    </div>
  );
}
