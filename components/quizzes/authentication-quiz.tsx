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
    id: "authn-vs-authz",
    title: "Reading another page",
    prompt:
      "A user signs in successfully, then the app checks whether they may open the billing page. What is this second check?",
    options: toOptions(
      "Authentication",
      "Authorization",
      "Identification",
      "Accounting"
    ),
    answer: "Authorization",
    explanation:
      "Signing in proved who the user is. Deciding what they may open is authorization.",
    takeaway: "Authentication is who; authorization is what."
  },
  {
    id: "mfa",
    title: "Choosing MFA",
    prompt: "Which login combination is true multi-factor authentication?",
    options: toOptions(
      "Password and PIN",
      "Password and security question",
      "Password and security key",
      "PIN and security question"
    ),
    answer: "Password and security key",
    explanation:
      "A password is something you know and a security key is something you have.",
    takeaway: "MFA needs different categories of factor."
  },
  {
    id: "status",
    title: "A member on an admin page",
    prompt:
      "A signed-in member requests an admin-only endpoint. Which status fits best?",
    options: toOptions(
      "200 OK",
      "401 Unauthorized",
      "403 Forbidden",
      "500 Internal Server Error"
    ),
    answer: "403 Forbidden",
    explanation: "The server knows who the user is, but they are not allowed.",
    takeaway: "401 means unknown; 403 means not allowed."
  },
  {
    id: "idor",
    title: "Changing the ID",
    prompt:
      "Changing /orders/10 to /orders/11 shows another customer's order. What is wrong?",
    options: toOptions(
      "Weak password hashing",
      "Missing object-level authorization",
      "Expired session",
      "Missing MFA"
    ),
    answer: "Missing object-level authorization",
    explanation:
      "The server did not check who owns the order. This is IDOR, or BOLA in APIs.",
    takeaway: "Check ownership for every object."
  },
  {
    id: "jwt",
    title: "Trusting a token",
    prompt:
      "An API decodes a JWT and reads the role, but never checks the signature. What can go wrong?",
    options: toOptions(
      "Users can forge their role",
      "Tokens expire too early",
      "Passwords become plain text",
      "Cookies stop working"
    ),
    answer: "Users can forge their role",
    explanation:
      "Without verification, anyone can edit the payload and claim to be an admin.",
    takeaway: "Verify a token before trusting it."
  },
  {
    id: "hashing",
    title: "Storing passwords",
    prompt: "How should an application store passwords?",
    options: toOptions(
      "Plain text",
      "Encrypted with one shared key",
      "Salted Argon2id hashes",
      "Base64 encoded"
    ),
    answer: "Salted Argon2id hashes",
    explanation:
      "A slow, salted password hash makes stolen data much harder to crack.",
    takeaway: "Hash passwords; never store them readably."
  }
];

const right =
  "border-emerald-600 bg-emerald-600/10 data-checked:border-emerald-600 data-checked:bg-emerald-600/10 dark:data-checked:bg-emerald-600/10";
const wrong =
  "border-destructive bg-destructive/10 data-checked:border-destructive data-checked:bg-destructive/10 dark:data-checked:bg-destructive/10";

export function AuthenticationQuiz() {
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
