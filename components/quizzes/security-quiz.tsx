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

export type Question = {
  id: string;
  title: string;
  prompt: string;
  options: { value: string; label: string }[];
  answer: string;
  explanation: string;
  takeaway: string;
};

export const toOptions = (...labels: string[]) =>
  labels.map(label => ({ value: label, label }));

export const questions: Question[] = [
  {
    id: "bank-theft",
    title: "Customer data theft from a bank",
    prompt:
      "An attacker downloads 50,000 customers’ personal information from a bank’s database without permission. Which security principle is primarily affected?",
    options: toOptions(
      "Integrity",
      "Confidentiality",
      "Availability",
      "Non-repudiation"
    ),
    answer: "Confidentiality",
    explanation:
      "Confidentiality ensures that sensitive information is accessible only to authorized individuals. Since the attacker accessed and stole private customer information, confidentiality was compromised.",
    takeaway:
      "Unauthorized access or disclosure of sensitive information = confidentiality breach."
  },
  {
    id: "transaction",
    title: "Unauthorized modification of a bank transaction",
    prompt:
      "A customer transfers NPR 1,000, but an attacker changes the transaction amount to NPR 10,000 without authorization. Which security principle is affected?",
    options: toOptions(
      "Confidentiality",
      "Availability",
      "Integrity",
      "Authentication"
    ),
    answer: "Integrity",
    explanation:
      "Integrity ensures that information remains accurate, consistent, and unaltered without proper authorization. The attacker modified the transaction amount, making the information incorrect.",
    takeaway:
      "Unauthorized modification or tampering with data = integrity breach."
  },
  {
    id: "ddos",
    title: "DDoS attack on an e-commerce website",
    prompt:
      "An attacker launches a Distributed Denial-of-Service (DDoS) attack against an e-commerce website. The website becomes inaccessible to legitimate customers. Which security principle is affected?",
    options: toOptions(
      "Confidentiality",
      "Integrity",
      "Availability",
      "Authorization"
    ),
    answer: "Availability",
    explanation:
      "Availability ensures that systems, services, and information remain accessible to authorized users whenever needed. A DDoS attack overwhelms the website with traffic, preventing legitimate users from accessing it.",
    takeaway: "Making a system or service unavailable = availability breach."
  },
  {
    id: "ransomware",
    title: "Ransomware attack on a hospital",
    prompt:
      "A hospital experiences a ransomware attack. Patient records become encrypted, and doctors cannot access them during emergencies. Which security principle is primarily affected?",
    options: toOptions(
      "Confidentiality",
      "Integrity",
      "Availability",
      "Non-repudiation"
    ),
    answer: "Availability",
    explanation:
      "Doctors cannot access important patient records when they need them. Ransomware can also affect integrity (records modified, corrupted or destroyed) and confidentiality (records stolen and exposed).",
    takeaway:
      "When legitimate users cannot access necessary information, availability is compromised."
  },
  {
    id: "insider",
    title: "Insider threat: employee stealing customer data",
    prompt:
      "An employee with legitimate access to a bank’s database secretly reads customer records and sells them to an external organization. The employee does not modify or delete any information. Which security principle is primarily affected?",
    options: toOptions(
      "Integrity",
      "Availability",
      "Confidentiality",
      "Authentication"
    ),
    answer: "Confidentiality",
    explanation:
      "Although the employee has legitimate access, sharing confidential customer information with an unauthorized organization violates confidentiality. This is an insider threat: it comes from someone inside the organization with legitimate access or privileges.",
    takeaway:
      "Even authorized users can violate confidentiality by improperly disclosing information."
  }
];

const items = questions.map(q => ({
  name: q.id,
  required: true,
  choices: q.options.map(({ value }) => ({ value }))
}));

const right =
  "border-emerald-600 bg-emerald-600/10 data-checked:border-emerald-600 data-checked:bg-emerald-600/10 dark:data-checked:bg-emerald-600/10";
const wrong =
  "border-destructive bg-destructive/10 data-checked:border-destructive data-checked:bg-destructive/10 dark:data-checked:bg-destructive/10";

export function SecurityQuiz() {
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
