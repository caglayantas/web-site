import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const container = document.getElementById("root")!;

// Pages add their own structured data once they mount; drop the copies that
// were written into the static HTML so nothing is listed twice.
document.querySelectorAll("script[data-prerendered-schema]").forEach((element) => element.remove());

if (container.hasAttribute("data-prerendered")) {
  hydrateRoot(container, <App />);
} else {
  createRoot(container).render(<App />);
}
