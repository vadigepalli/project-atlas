/** Reader prompts for the operating lab. These are hypotheses and exercises, not findings. */
export interface OperatingPaperCard {
  id: 'restore' | 'redesign' | 'invest';
  title: string;
  proposition: string;
  setup: string;
  predictionPrompt: string;
  inspect: string[];
  counterexample: string;
  revisePrompt: string;
  transferPrompt: string;
}

export const operatingPaperIntro = {
  title: 'Work through the enterprise with me.',
  text: 'We will restore service, change how the next incident is handled, and decide what deserves investment. Keep your first prediction. Then look at what actually changes in this fictional business, including work and cost that move to another team.',
  evidenceLabel: 'Executable argument · Synthetic operating assumptions',
  limits: 'These three operating designs are simulated alternatives, not measured AI performance or the procurement study’s A/B/C conditions. No live model runs here. A result follows from the stated inputs and rules; it does not validate an operating model in a real company.',
  comparison: 'Give each design the same external conditions and inspect its different work, authority, preparation and recurring costs. Keep service, cash, human effort and unresolved work visible separately.',
};

export const operatingPaperCards: OperatingPaperCard[] = [
  {
    id: 'restore',
    title: '1. Restore service, then examine what helped.',
    proposition: 'An earlier decision creates operating value only when it changes the path to restored service.',
    setup: 'The team needs a legitimate purchase and a usable part. A faster recommendation still leaves qualification, authority, delivery and the remaining repair to be dealt with. Choose the route you can defend under the facts in front of you.',
    predictionPrompt: 'Which route will restore service sooner, what will it cost, and which dependency could make that prediction wrong?',
    inspect: [
      'Follow the event times from the decision to delivery, the remaining repair and restoration. Where did the business actually wait?',
      'Separate the purchase commitment from the conditional contract consequence. Which amount is an outflow, and which depends on the modeled restoration time?',
      'Check the evidence and authority behind the accepted action. Does the cheaper or faster route remain legitimate?',
    ],
    counterexample: 'If a separate repair determines restoration, an earlier purchase can leave service unchanged. Repeat the decision under that condition before paying for speed.',
    revisePrompt: 'My first prediction depended on ___. The trace shows ___. I would now choose ___ because ___.',
    transferPrompt: 'Name one decision in your business where faster completion matters only if a downstream dependency also changes. Who can verify that dependency?',
  },
  {
    id: 'redesign',
    title: '2. Change the work before the next incident.',
    proposition: 'Removing a delay is useful when the new arrangement can carry the work, evidence and responsibility it receives.',
    setup: 'We have dealt with the immediate problem. Now decide what should happen differently next time. A changed handoff, delegated decision or prepared spare may help, but each requires resources and creates obligations. Follow those obligations into the next event.',
    predictionPrompt: 'What will your redesign change in the next incident, where will work move, and what new cost or failure would make you reverse it?',
    inspect: [
      'Find the preparation or transition cost. What must be in place before the new arrangement can help?',
      'Follow the next incident using the stock, cash and unresolved work left by the first. Do not silently give the redesign a fresh company.',
      'Inspect who may decide, which evidence is still required and where exceptions go. A shorter route does not remove those responsibilities.',
    ],
    counterexample: 'A design prepared for repeated incidents can cost more when work is infrequent. A spare can tie up cash; a shorter handoff can move unresolved work to a scarce specialist. Test the condition relevant to your change.',
    revisePrompt: 'The work I removed was ___. The work or obligation I introduced was ___. I would retain this design only while ___.',
    transferPrompt: 'Choose a handoff you would remove or change. Name the person who would receive its evidence, authority and exceptions, and the capacity they would need.',
  },
  {
    id: 'invest',
    title: '3. Fund the next capability on its own merits.',
    proposition: 'A successful operating decision does not establish that the technology or redesign deserves further investment.',
    setup: 'We now have a history and a limited amount of money. Compare what another investment would change with what the company could do without it. The attractive project may be conventional automation, physical capacity, a different arrangement of work, AI assistance or no new commitment.',
    predictionPrompt: 'What should receive the next investment, which alternative are you comparing it with, and what evidence would make you keep the money instead?',
    inspect: [
      'Reconcile the available cash with earlier commitments. Funding the new project must not erase the cost of getting here.',
      'Separate setup, recurring expense, conditional service value and human capacity. Do not count the same benefit in two projects.',
      'Compare the current, assisted and redesigned arrangements under the same external conditions. Identify which assumptions, rather than the design label, explain their differences.',
    ],
    counterexample: 'When capable rules already reach the same outcome, assistance must earn its added expense elsewhere. If the useful time released has no identified use, valuing it at a wage rate does not create cash.',
    revisePrompt: 'I would fund ___ to change ___. The case depends on ___. Before committing outside this simulation, I need ___; I would stop or revise if ___.',
    transferPrompt: 'Take one live investment proposal. Write the best conventional alternative, the extra work the proposal creates and the specific evidence needed for the next decision.',
  },
];
