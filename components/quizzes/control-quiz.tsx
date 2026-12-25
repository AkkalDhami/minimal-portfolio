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
    id: "firewall",
    title: "Firewall blocking traffic",
    prompt:
      "A firewall blocks unauthorized incoming network traffic. What type of control is it?",
    options: toOptions(
      "Detective – Technical",
      "Preventive – Technical",
      "Corrective – Administrative",
      "Preventive – Physical"
    ),
    answer: "Preventive – Technical",
    explanation:
      "A firewall blocks unwanted traffic before it reaches the protected system. It is preventive and technical.",
    takeaway: "Stops an incident before it happens = preventive."
  },
  {
    id: "ids",
    title: "IDS alerts",
    prompt:
      "An IDS detects suspicious network activity and sends an alert. What is its function?",
    options: toOptions("Preventive", "Detective", "Corrective", "Physical"),
    answer: "Detective",
    explanation:
      "An IDS identifies suspicious activity and alerts defenders. That makes it detective.",
    takeaway: "Identifies and reports activity = detective."
  },
  {
    id: "backup",
    title: "Restoring from backup",
    prompt:
      "An organization restores its server from a clean backup after ransomware. What is this?",
    options: toOptions(
      "Preventive",
      "Detective",
      "Corrective",
      "Administrative"
    ),
    answer: "Corrective",
    explanation:
      "Restoring from a clean backup helps recover from an incident. It is corrective.",
    takeaway: "Recovers after an incident = corrective."
  },
  {
    id: "training",
    title: "Security awareness training",
    prompt:
      "Employees receive mandatory cybersecurity awareness training. Which implementation category is this?",
    options: toOptions("Physical", "Technical", "Administrative", "Detective"),
    answer: "Administrative",
    explanation:
      "Security awareness training is an organizational measure, so it is administrative.",
    takeaway: "Policies, procedures and training = administrative."
  },
  {
    id: "cctv",
    title: "CCTV in the server room",
    prompt:
      "CCTV cameras monitor a company’s server room. Which classification is correct?",
    options: toOptions(
      "Preventive – Technical",
      "Detective – Physical",
      "Corrective – Administrative",
      "Preventive – Administrative"
    ),
    answer: "Detective – Physical",
    explanation:
      "CCTV detects suspicious physical activity and is a physical control.",
    takeaway: "Monitoring a physical space = detective and physical."
  }
];

const right =
  "border-emerald-600 bg-emerald-600/10 data-checked:border-emerald-600 data-checked:bg-emerald-600/10 dark:data-checked:bg-emerald-600/10";
const wrong =
  "border-destructive bg-destructive/10 data-checked:border-destructive data-checked:bg-destructive/10 dark:data-checked:bg-destructive/10";

export function SecurityControlsQuiz() {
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
