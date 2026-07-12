import { createCliRenderer } from "@opentui/core";
import { createRoot } from "@opentui/react";
import { App } from "./App";

const renderer = await createCliRenderer({
  exitOnCtrlC: false,
  exitSignals: [],
  onDestroy: () => process.exit(0),
});

createRoot(renderer).render(<App />);
