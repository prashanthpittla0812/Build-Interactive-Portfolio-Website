import type { Root } from "react-dom/client";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/figtree";
import App from "./app/App";
import "./styles/portfolio.css";

export const mount = (root: Root) => root.render(<App />);
