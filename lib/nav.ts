// The nine sections of the page, grouped into four. Used by the top bar,
// the phone tab bar and the Cmd/Ctrl+K palette.
export type NavItem = { id: string; label: string };
export type NavGroup = {
  id: "arrive" | "dubrovnik" | "split" | "prepare";
  label: string;
  short: string;
  items: NavItem[];
};

export const navGroups: NavGroup[] = [
  {
    id: "arrive",
    label: "Getting there",
    short: "Arrive",
    items: [
      { id: "transfer", label: "Airport transfer" },
      { id: "stay", label: "Where we're staying" },
      { id: "travel", label: "Travel & flights" },
    ],
  },
  {
    id: "dubrovnik",
    label: "Dubrovnik",
    short: "Dubrovnik",
    items: [
      { id: "days", label: "Day by day" },
      { id: "food", label: "Food guide" },
      { id: "map", label: "Must eat & see map" },
    ],
  },
  {
    id: "split",
    label: "Split & Ultra",
    short: "Split",
    items: [{ id: "split", label: "Split, day by day" }],
  },
  {
    id: "prepare",
    label: "Before you go",
    short: "Prepare",
    items: [
      { id: "faq", label: "Trip questions" },
      { id: "packing", label: "Packing list" },
    ],
  },
];

export const allSections: NavItem[] = navGroups.flatMap((g) => g.items);
