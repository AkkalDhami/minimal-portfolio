"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSubmit,
  QuestionnaireTitle
} from "@/components/ui/questionnaire";
import { cn } from "@/lib/utils";

import { toOptions, type Question } from "./security-quiz";

const questions: Question[] = [
  {
    id: "encoding",
    title: "Reading Base64",
    prompt: "A config file stores a password as Base64. Is it protected?",
    options: toOptions(
      "Yes, it is encrypted",
      "No, anyone can decode it",
      "Yes, it is hashed",
      "Only over HTTPS"
    ),
    answer: "No, anyone can decode it",
    explanation: "Base64 needs no key, so anyone can reverse it.",
    takeaway: "Encoding is not security."
  },
  {
    id: "password",
    title: "Storing passwords",
    prompt: "Which is the right choice for storing passwords?",
    options: toOptions(
      "SHA-256",
      "AES with a shared key",
      "Argon2id",
      "Base64"
    ),
    answer: "Argon2id",
    explanation: "Argon2id is slow and salted, which makes guessing expensive.",
    takeaway: "Use a password hashing algorithm."
  },
  {
    id: "symmetric",
    title: "One shared key",
    prompt: "Which algorithm is symmetric?",
    options: toOptions("AES", "RSA", "ECDSA", "Ed25519"),
    answer: "AES",
    explanation: "AES uses the same key to encrypt and decrypt.",
    takeaway: "Symmetric means one shared key."
  },
  {
    id: "encrypt-to",
    title: "Sending a secret",
    prompt:
      "With public key encryption, which key encrypts a message for Ravi?",
    options: toOptions(
      "Your private key",
      "Ravi's private key",
      "Your public key",
      "Ravi's public key"
    ),
    answer: "Ravi's public key",
    explanation: "Only Ravi's private key can then decrypt it.",
    takeaway: "Encrypt with the receiver's public key."
  },
  {
    id: "signature",
    title: "Signing a release",
    prompt: "Which key creates a digital signature?",
    options: toOptions(
      "The receiver's public key",
      "The sender's private key",
      "A Base64 key",
      "The receiver's private key"
    ),
    answer: "The sender's private key",
    explanation:
      "Only the sender holds that private key, and anyone can verify with the public key.",
    takeaway: "Sign with private, verify with public."
  },
  {
    id: "tls",
    title: "Inside HTTPS",
    prompt: "What mainly encrypts the page data after the TLS handshake?",
    options: toOptions(
      "RSA signatures",
      "Password hashes",
      "Symmetric encryption",
      "Base64"
    ),
    answer: "Symmetric encryption",
    explanation:
      "The handshake sets up shared keys, and symmetric encryption is fast.",
    takeaway: "TLS combines both kinds of cryptography."
  }
];

const right =
  "border-emerald-600 bg-emerald-600/10 data-checked:border-emerald-600 data-checked:bg-emerald-600/10 dark:data-checked:bg-emerald-600/10";
const wrong =
  "border-destructive bg-destructive/10 data-checked:border-destructive data-checked:bg-destructive/10 dark:data-checked:bg-destructive/10";

export function CryptographyQuiz() {
  const items = questions.map(q => ({
    name: q.id,
    required: true,
    choices: q.options.map(({ value }) => ({ value }))
  }));

  const [current, setCurrent] = React.useState(questions[0].id);
  const [answers, setAnswers] = React.useState<Record<string, string>>({});
  const [checked, setChecked] = React.useState<Record<string, boolean>>({});
  const [finished, setFinished] = React.useState(false);

  const indexOf = (id: string) => questions.findIndex(q => q.id === id);
  const check = (id: string) => {
    if (answers[id]) setChecked(c => ({ ...c, [id]: true }));
  };

  function restart() {
    setAnswers({});
    setChecked({});
    setCurrent(questions[0].id);
    setFinished(false);
  }

  if (finished) {
    const score = questions.filter(q => answers[q.id] === q.answer).length;

    return (
      <section className="not-typeset mt-5 w-full space-y-6" aria-live="polite">
        <h2 className="mb-0 text-lg font-medium">
          You scored {score} of {questions.length}
        </h2>
        <ul className="divide-y">
          {questions.map(q => (
            <li key={q.id} className="space-y-1 py-3 text-sm">
              <p className="font-medium">{q.title}</p>
              <p
                className={
                  answers[q.id] === q.answer
                    ? "text-emerald-600"
                    : "text-destructive"
                }>
                Your answer: {answers[q.id]}
                {answers[q.id] === q.answer
                  ? " (correct)"
                  : ` (correct answer: ${q.answer})`}
              </p>
              <p className="text-muted-foreground">{q.takeaway}</p>
            </li>
          ))}
        </ul>
        <Button onClick={restart}>Retake quiz</Button>
      </section>
    );
  }

  return (
    <Questionnaire
      className="not-typeset mt-5 w-full"
      items={items}
      shortcuts="letters"
      item={current}
      onItemChange={next => {
        // Keyboard shortcuts can move forward, so check the answer first.
        if (indexOf(next) > indexOf(current) && !checked[current])
          check(current);
        else setCurrent(next);
      }}
      onSubmit={event => {
        event.preventDefault();
        if (questions.every(q => checked[q.id])) setFinished(true);
        else check(current);
      }}>
      <QuestionnaireProgress />

      {questions.map(q => {
        const answer = answers[q.id];
        const revealed = !!checked[q.id];

        return (
          <QuestionnaireItem key={q.id} name={q.id} required>
            <QuestionnaireTitle>{q.title}</QuestionnaireTitle>
            <QuestionnaireDescription>{q.prompt}</QuestionnaireDescription>

            <QuestionnaireChoices>
              {q.options.map(option => (
                <QuestionnaireChoice
                  key={option.value}
                  value={option.value}
                  checked={answer === option.value}
                  onChange={() => {
                    if (!revealed)
                      setAnswers(a => ({ ...a, [q.id]: option.value }));
                  }}
                  className={cn(
                    revealed && option.value === q.answer && right,
                    revealed &&
                      option.value === answer &&
                      answer !== q.answer &&
                      wrong
                  )}>
                  {option.label}
                </QuestionnaireChoice>
              ))}
            </QuestionnaireChoices>

            <div role="status">
              {revealed && (
                <div className="bg-muted space-y-2 rounded-lg p-4 text-sm">
                  <p className="font-medium">
                    {answer === q.answer
                      ? "Correct"
                      : `Not quite. The answer is ${q.answer}.`}
                  </p>
                  <p>{q.explanation}</p>
                  <p className="text-muted-foreground">
                    Key takeaway: {q.takeaway}
                  </p>
                </div>
              )}
            </div>
          </QuestionnaireItem>
        );
      })}

      <QuestionnaireActions>
        <QuestionnairePrevious />
        {checked[current] ? (
          <>
            <QuestionnaireNext>Next question</QuestionnaireNext>
            <QuestionnaireSubmit>See results</QuestionnaireSubmit>
          </>
        ) : (
          <Button
            type="button"
            className="col-start-3 row-start-1 min-h-11 justify-self-end sm:min-h-0"
            disabled={!answers[current]}
            onClick={() => check(current)}>
            Check answer
          </Button>
        )}
      </QuestionnaireActions>
    </Questionnaire>
  );
}
