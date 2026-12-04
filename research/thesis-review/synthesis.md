# Synthesis of the thesis review

**Status: recommendation for the owner, 2026-12-04. Nothing here is decided. The spec, protocol and outline are unchanged until the owner chooses.**

## Verdict

The thesis as written does not survive. A narrower one does, and the experiment is still worth running, in a changed form.

| Part | Finding | Basis |
| --- | --- | --- |
| "The organisation is the agent's harness" as a new idea | Taken. "Organizational harness" was published in July 2026 by a technology consultancy as a governance layer; several large consultancies use neighbouring senses | Read in full by two agents |
| "It is the organisation, not the model" | Already the consensus of consultancy surveys. Stating it earns no attention | Survey press releases and reports, self-reported data |
| "Binding constraint" | Unsupported. With the organisation held fixed, model choice moves results enormously in the closest benchmark (top model 69.6% of workdays, 13 of 18 models under 20%) | Abstract, checked twice |
| Agents fail organisational requirements far more than technical ones | Supported, inside fixed simulated organisations | Abstract figures confirmed; body partly read |
| The technical layer around a model changes results a lot | Supported for coding tasks, small grids | One paper read in full |
| Varying how one business is represented, across several layers, with model and tools fixed, then taking the bundle apart | Not found by five agents. Single-layer effects have been shown by others. Confidence about 70%; the field moves weekly | Short searches; nobody read the closest paper to the end |
| The private dataset of public AI initiatives | Cannot support the thesis. It has no outcome measure and no organisational measure. Counts in the notes were also wrong: 73 initiatives carry 340 parts; 294 belongs to the 65 announced in 2023–24 | Re-derived by code twice |

## The objections that are not yet answered

1. **Circularity.** "An agent that can query the rule that generates the answer key will score higher." Every design proposed so far, including the alternatives, still has the author choosing the rules, the variants and the events.
2. **Fiction makes the hard part free.** Writing explicit rules costs nothing in a made-up company. In a real one, eliciting, agreeing and maintaining them is the project.
3. **The blockers operators name first are outside the five layers.** Data quality, legacy integration and adoption.
4. **"Never decided" is implemented as "text withheld".** As designed, an undecided authority question and a retrieval failure look identical, so the answer to "this is just context engineering" is only verbal.
5. **Power.** Twenty scenarios gives roughly ±20 points on a proportion.

## Recommended reshaping

### Thesis

Replace the claim with a question whose answer is not known in advance:

> As models get stronger, which kinds of organisational explicitness stop mattering and which do not?

Working hypothesis, stated so it can fail: gaps in knowledge and process (things that exist but are hard to find) close as models improve; gaps in authority and intent (things someone in the business must decide) do not. This turns the strongest objection, that better models retire structure, into the thing measured. Either outcome is useful to an operator: it says where to invest now and where to wait.

### Experiment

| Change | Answers |
| --- | --- |
| Model tiers move from stretch to core | The new headline needs them |
| An information-equalised control: the same facts dumped unstructured into context | Separates "organised" from "merely present" |
| Three kinds of gap, built separately: buried (exists, hard to find), stale or wrong (exists, misleading), undecided (the organisation has no answer; correct outcome is escalation) | Objections 1 and 4. The explicit configuration can now lose when its rule is stale |
| Messy records as a factor of their own | Objection 3, in part |
| Many more scenarios (they are generated, so cheap), repeats reported as "right every time", not only on average | Objection 5 |
| A person other than the author, or an agent briefed only to win, builds the baseline configurations; forecasts collected before results | Reduces objection 1; does not remove it |

What stays unanswered and must be said in the document: objection 2. A simulation cannot price the cost of getting a real organisation to decide and maintain its rules.

### Product

Ship the experiment as a small installable harness with a documented scenario format, built on an existing open evaluation framework instead of new plumbing. Someone brings their own model, and later their own scenario, and gets dollar scores per configuration against the rule-based baseline. The replay page is its front door, not the product. A checker for a company's own policy documents is a later release, only after its measure has been validated.

### Document

Lead with results, including where the rules program wins and where the explicit configuration loses. Keep the authority matrix and cost per successful outcome. Drop the 90-day plan and the readiness assessment. Credit the earlier users of the harness term. Length follows the findings.

## Decisions for the owner

1. Adopt the reshaped question, keep the original claim, or change direction.
2. Model tiers in the core experiment (needs model access and a budget).
3. What 18 December means: the reshaped work has not been priced, and the agents' own estimates had no stated basis.
4. Whether to add, later, a second test on a real published procedure. It needs a legal check first.
