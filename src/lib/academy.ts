export type AcademyModule = {
  slug: string;
  n: string;
  title: string;
  summary: string;
  body: string[];
};

export const ACADEMY_MODULES: AcademyModule[] = [
  {
    slug: "how-a-quote-is-made",
    n: "01",
    title: "How a quote is made",
    summary: "Bid, offer, spread, and why a chart is not a dealing price.",
    body: [
      "A quote has two sides. The bid is the price a dealer will buy from you. The offer is the price a dealer will sell to you. The gap between them is the spread.",
      "The last price on a chart is usually a print that already happened, often the mid or a last trade. It is not a promise that you can deal at that figure. Size, time of day, and the venue all change the price you would actually be shown.",
      "On this site the board is indicative. It is there so a reader can see where the public market is, not so anyone can treat the number as an offer from D.BENJAMIN FX.",
      "If a page, a chat, or a person quotes a single “rate” with no bid, no offer, and no size, that is not a market. It is a slogan.",
    ],
  },
  {
    slug: "risk-before-return",
    n: "02",
    title: "Risk before return",
    summary: "Position size, gaps, and the difference between a view and a mandate.",
    body: [
      "A view is a reading of the market. A mandate is a written limit on what may be done with money. Confusing the two is how a research note becomes a loss.",
      "Size comes before conviction. A correct view with too much size can still end the account. A modest size with a written invalidation can survive being wrong.",
      "Gaps are part of the instrument. Foreign exchange can jump over a weekend or through a release. A stop is not a guarantee of the price you chose.",
      "D.BENJAMIN FX does not hold client funds or execute trades. Education on this page does not open a mandate.",
    ],
  },
  {
    slug: "reading-a-release",
    n: "03",
    title: "Reading a release",
    summary: "What CPI and payrolls measure, and what they do not.",
    body: [
      "CPI measures a basket of consumer prices. It does not measure wages, rents in every city, or the price you personally pay. The headline and the core figure answer different questions.",
      "Payrolls measure jobs added or lost in the survey month, with revisions that can rewrite the previous two months. The unemployment rate can move for reasons that have nothing to do with hiring, including people entering or leaving the labour force.",
      "The first print is not the last word. Markets often move on the surprise versus the expected figure, then move again when the details contradict the headline.",
      "A release is an input to a reading. It is not a signal, and it is not a reason to ignore the spread, the session, or the rest of the calendar.",
    ],
  },
  {
    slug: "keeping-a-journal",
    n: "04",
    title: "Keeping a journal",
    summary: "A written process so a good week does not become a method.",
    body: [
      "A journal is a record of what you thought before the fact, not a scrapbook of outcomes. Write the pair, the reason, the invalidation, and the size you would have used if this were a mandate.",
      "After the fact, write what actually happened and whether the invalidation was touched. A winning week with a broken process is not evidence that the process works.",
      "Keep the language plain. If you cannot explain the note to yourself a month later, the note was a mood.",
      "The academy stops here on purpose. Literacy is the product. There is no signal room behind the last page.",
    ],
  },
];

export function academyModule(slug: string): AcademyModule | undefined {
  return ACADEMY_MODULES.find((mod) => mod.slug === slug);
}
