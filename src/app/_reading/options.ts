export const readingModes = [
    { mode: "paper", title: "Paper mode" },
    { mode: "expert", title: "Expert mode" },
] as const;

export type ReadingMode = (typeof readingModes)[number]["mode"];
