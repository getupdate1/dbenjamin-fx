export type ResearchNote = {
  slug: string;
  kicker: string;
  title: string;
  summary: string;
  body: string[];
};

export const RESEARCH_NOTES: ResearchNote[] = [
  {
    slug: "week-ahead",
    kicker: "Monday note",
    title: "What the week’s data can actually move",
    summary: "Rates, labour, and the two pairs most exposed to the release order.",
    body: [
      "A week is not a forecast. It is a sequence of scheduled facts, and the useful work is to know which of those facts can reprice the book we actually follow.",
      "Labour and inflation still sit at the centre. A US employment print and a CPI print do not move every pair equally. EUR/USD and GBP/USD usually take the first impulse because they are the liquid expression of dollar rates. USD/JPY often follows through the rates channel rather than through the headline itself.",
      "Order matters. If labour lands before inflation, the market spends the middle of the week arguing about the second print with the first still in the price. If a central-bank speaker fills the gap, treat that as colour unless the language changes the path.",
      "Gold and the S&P 500 are context, not a second book. They tell you whether the dollar move is a rates story or a broader risk story. Bitcoin is a liquidity check, nothing more.",
      "What we will not do is publish a pip target for the week. The note is a map of exposure: which releases can move the pairs, which ones are noise, and what would make the map wrong.",
    ],
  },
  {
    slug: "levels-not-predictions",
    kicker: "Technical",
    title: "Levels, not predictions",
    summary: "Where liquidity sat last week, and what would invalidate the map.",
    body: [
      "A level is a place where business was done, not a promise that it will be done again. We mark the prices that held, the prices that failed, and the gaps that never traded.",
      "On EUR/USD, last week’s useful marks are the session extremes and the area where London and New York disagreed. A break that holds through a second session is information. A wick that is immediately reclaimed is not a new regime.",
      "USD/JPY needs a wider frame. The pair can travel a long way on a quiet rates day, so a level that would be decisive on a euro cross is often only a pause here. We write the invalidation first: the price that, if accepted, means the previous map is finished.",
      "Gold is marked the same way, with one extra caution. A round number is not a level unless the tape actually respected it. We would rather leave a blank than invent a line.",
      "None of this is a dealing instruction. It is a way to keep the next note honest. If price accepts the invalidation, the previous paragraph is withdrawn.",
    ],
  },
  {
    slug: "policy-path",
    kicker: "Macro",
    title: "The policy path in one page",
    summary: "Central-bank language translated into what it does to real yields.",
    body: [
      "Policy language is useful only after it is translated. “Data dependent” means the next two prints still matter. “Restrictive for longer” means the bank is not offering a date. “Patient” means the bank wants more evidence than the market has priced.",
      "The channel into FX is real yields, not the speech itself. If a statement lifts the expected path of real rates in one economy relative to another, the currency of the first economy has a reason to firm. If the statement only restates last month, the speech is not the trade.",
      "The Federal Reserve, the ECB, the Bank of England, and the Bank of Japan do not speak on the same calendar. A quiet Fed week can still be a live week for EUR or GBP if those banks are closer to a decision.",
      "We keep one page because a longer note usually becomes a scrapbook of quotes. The page should answer three questions: what changed in the expected path, which pair is most exposed, and what print would reverse that reading.",
      "This is research. It is not a recommendation to buy, sell, or hold any instrument.",
    ],
  },
];

export function researchNote(slug: string): ResearchNote | undefined {
  return RESEARCH_NOTES.find((note) => note.slug === slug);
}
