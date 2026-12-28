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
    id: "worm",
    title: "Spreading alone",
    prompt:
      "Which malware spreads across a network without a user opening a file?",
    options: toOptions("Trojan", "Worm", "Spyware", "Adware"),
    answer: "Worm",
    explanation: "A worm copies itself to other machines on its own.",
    takeaway: "Worms self-spread."
  },
  {
    id: "spray",
    title: "One password, many users",
    prompt:
      "An attacker tries one common password on 500 accounts. What is this?",
    options: toOptions(
      "Brute force",
      "Credential stuffing",
      "Password spraying",
      "Phishing"
    ),
    answer: "Password spraying",
    explanation:
      "Spraying stays under per-account limits by trying few passwords on many accounts.",
    takeaway: "Watch failures across accounts."
  },
  {
    id: "stuffing",
    title: "Leaked passwords",
    prompt:
      "Passwords leaked from another site are tried on your login. What is this?",
    options: toOptions(
      "Credential stuffing",
      "Pretexting",
      "DDoS",
      "Password spraying"
    ),
    answer: "Credential stuffing",
    explanation: "It relies on people reusing passwords.",
    takeaway: "MFA limits the damage of reuse."
  },
  {
    id: "phishing",
    title: "Urgent email",
    prompt:
      "An email says your account closes in one hour unless you sign in through its link. What should you do?",
    options: toOptions(
      "Click quickly",
      "Reply with your password",
      "Open the site the way you normally do",
      "Forward it to friends"
    ),
    answer: "Open the site the way you normally do",
    explanation: "Using your own trusted route avoids the fake link.",
    takeaway: "Verify urgent requests."
  },
  {
    id: "insider",
    title: "Public repository",
    prompt:
      "A developer commits an API key to a public repository by accident. What should happen first?",
    options: toOptions(
      "Delete the commit only",
      "Revoke and replace the key",
      "Wait and watch",
      "Rename the repository"
    ),
    answer: "Revoke and replace the key",
    explanation: "The key may already be copied, so it must stop working.",
    takeaway: "Rotate exposed secrets."
  },
  {
    id: "ddos",
    title: "Flooded service",
    prompt:
      "Thousands of machines flood a website until it stops responding. What is mainly affected?",
    options: toOptions(
      "Confidentiality",
      "Integrity",
      "Availability",
      "Authentication"
    ),
    answer: "Availability",
    explanation: "Real users cannot reach the service.",
    takeaway: "DDoS targets availability."
  }
];

const right =
  "border-emerald-600 bg-emerald-600/10 data-checked:border-emerald-600 data-checked:bg-emerald-600/10 dark:data-checked:bg-emerald-600/10";
const wrong =
  "border-destructive bg-destructive/10 data-checked:border-destructive data-checked:bg-destructive/10 dark:data-checked:bg-destructive/10";

export function ThreatsQuiz() {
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
