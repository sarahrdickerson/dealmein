export type Question = {
  id: string
  question: string
  answer: string
  /** Set only when the group’s rules give a different answer. */
  standardAnswer?: string
  /** True where groups commonly disagree and there is no setting for it. */
  varies?: boolean
}

export type QuestionSource<Rules> = {
  id: string
  question: string
  answer: string | ((rules: Rules) => string)
  varies?: boolean
}

export function resolveQuestions<Rules>(
  sources: QuestionSource<Rules>[],
  rules: Rules,
  standardRules: Rules
): Question[] {
  return sources.map(({ answer, ...rest }) => {
    if (typeof answer === "string") return { ...rest, answer }
    const ours = answer(rules)
    const standard = answer(standardRules)
    return {
      ...rest,
      answer: ours,
      standardAnswer: ours === standard ? undefined : standard,
    }
  })
}
