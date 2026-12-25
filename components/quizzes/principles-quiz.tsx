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
    id: "least-privilege",
    title: "Reporting tool permissions",
    prompt:
      "A bank’s reporting tool only needs to read transaction data, but its database account can also delete records. Which principle is being violated?",
    options: toOptions(
      "Defense in depth",
      "Least privilege",
      "Zero trust",
      "Keep it simple"
    ),
    answer: "Least privilege",
    explanation:
      "The tool has more permissions than its task needs. If the account is compromised, the extra permissions increase the damage.",
    takeaway: "Give only the minimum permissions necessary."
  },
  {
    id: "defense-in-depth",
    title: "Layers in online banking",
    prompt:
      "An online banking app uses a firewall, authentication, encryption, monitoring and backups. Which principle does this show?",
    options: toOptions(
      "Keep it simple",
      "Defense in depth",
      "Fail-safe defaults",
      "Separation of duties"
    ),
    answer: "Defense in depth",
    explanation:
      "Several layers protect the system, so if one fails, the others can still protect it.",
    takeaway: "Never rely on a single security mechanism."
  },
  {
    id: "zero-trust",
    title: "Access from the office network",
    prompt:
      "An employee on the office network must still verify their identity before opening an internal application. Which principle is this?",
    options: toOptions(
      "Fail-safe defaults",
      "Least privilege",
      "Zero trust",
      "Security by design"
    ),
    answer: "Zero trust",
    explanation:
      "No user or device is trusted automatically just because it is inside the network.",
    takeaway: "Never trust automatically; always verify."
  },
  {
    id: "separation-of-duties",
    title: "Approving large transfers",
    prompt:
      "One bank employee initiates a large transfer and a different employee must approve it. Which principle is this?",
    options: toOptions(
      "Separation of duties",
      "Complete mediation",
      "Least privilege",
      "Defense in depth"
    ),
    answer: "Separation of duties",
    explanation:
      "Splitting a sensitive task between people reduces fraud, mistakes and misuse of authority.",
    takeaway: "Divide sensitive responsibilities."
  },
  {
    id: "fail-safe",
    title: "Unpermitted API request",
    prompt:
      "An API receives a request from a user who has not been granted any permission for the resource. It rejects the request. Which principle is this?",
    options: toOptions(
      "Security by design",
      "Fail-safe defaults",
      "Keep it simple",
      "Separation of duties"
    ),
    answer: "Fail-safe defaults",
    explanation: "Access is denied unless permission is explicitly granted.",
    takeaway: "Deny access by default."
  },
  {
    id: "kiss",
    title: "Choosing authentication",
    prompt:
      "A team uses a well-reviewed authentication library instead of building a complicated custom system. Which principle are they following?",
    options: toOptions(
      "Zero trust",
      "Security by design",
      "Keep it simple",
      "Complete mediation"
    ),
    answer: "Keep it simple",
    explanation:
      "Simple, established mechanisms reduce implementation mistakes and are easier to maintain and audit.",
    takeaway: "Avoid unnecessary complexity."
  },
  {
    id: "mediation",
    title: "Repeat API requests",
    prompt:
      "An app checks permission when a user first opens GET /api/users/101, then skips the check on later requests. Which principle is violated?",
    options: toOptions(
      "Complete mediation",
      "Separation of duties",
      "Defense in depth",
      "Zero trust"
    ),
    answer: "Complete mediation",
    explanation:
      "Authorization must be checked on every access. An earlier approval does not automatically apply to later requests.",
    takeaway: "Check authorization on every access."
  },
  {
    id: "by-design",
    title: "Planning a new application",
    prompt:
      "Before writing any code, a team plans password hashing, input validation, session management and logging. Which principle is this?",
    options: toOptions(
      "Least privilege",
      "Keep it simple",
      "Fail-safe defaults",
      "Security by design"
    ),
    answer: "Security by design",
    explanation:
      "Security is considered from the beginning instead of being added after vulnerabilities are found.",
    takeaway: "Include security from the start."
  }
];

const right =
  "border-emerald-600 bg-emerald-600/10 data-checked:border-emerald-600 data-checked:bg-emerald-600/10 dark:data-checked:bg-emerald-600/10";
const wrong =
  "border-destructive bg-destructive/10 data-checked:border-destructive data-checked:bg-destructive/10 dark:data-checked:bg-destructive/10";

export function SecurityPrinciplesQuiz() {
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
