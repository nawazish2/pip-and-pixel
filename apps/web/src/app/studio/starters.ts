import type { Settings } from "./render";

type Starter = {
  name: string;
  paper: string;
  ids: string[];
  look: Partial<Omit<Settings, "id">>;
};

export const starters: Starter[] = [
  {
    name: "Pocket pals",
    paper: "#fff1dc",
    ids: [
      "pocket-cat",
      "bunny",
      "snail",
      "little-whale",
      "sleepy-bear",
      "toast-pal",
      "paw",
      "jellyfish",
    ],
    look: { color: "#54324b", accent: "#ffb978", style: "Duotone", size: 32 },
  },
  {
    name: "Agent console",
    paper: "#e5ecff",
    ids: [
      "bot",
      "prompt",
      "workflow",
      "tool-call",
      "context",
      "memory",
      "tokens",
      "guardrails",
    ],
    look: { color: "#244ccc", size: 20, stroke: 1.5, animated: false },
  },
  {
    name: "Pocket money",
    paper: "#dcf6ec",
    ids: ["wallet", "bank", "piggy-bank", "cash", "calculator", "percent"],
    look: { color: "#125348", accent: "#77dfb2", style: "Duotone" },
  },
  {
    name: "Listening room",
    paper: "#f1e9ff",
    ids: ["vinyl", "cassette", "radio", "piano", "drum", "metronome"],
    look: { color: "#482961", accent: "#c19bff", style: "Duotone", size: 28 },
  },
  {
    name: "Field trip",
    paper: "#ffe7e4",
    ids: [
      "compass",
      "suitcase",
      "tent",
      "route",
      "train",
      "sailboat",
      "ticket",
      "signpost",
    ],
    look: { color: "#ac3836", stroke: 2, size: 24 },
  },
  {
    name: "Design desk",
    paper: "#fff4c9",
    ids: [
      "swatches",
      "paint-roller",
      "easel",
      "stamp",
      "eraser",
      "sticky-tape",
    ],
    look: {
      color: "#373249",
      accent: "#ffcf3d",
      style: "Duotone",
      size: 32,
      stroke: 1.5,
    },
  },
];
