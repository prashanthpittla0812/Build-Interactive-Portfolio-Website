import { createRoot } from "react-dom/client";

const root = createRoot(document.getElementById("root")!);
const adminRoute = window.location.pathname.match(/^(.*)\/(login|admin)\/?$/);

if (adminRoute) {
  import("./admin").then(({ mount }) => mount(root, adminRoute[1] || "/"));
} else {
  import("./portfolio").then(({ mount }) => mount(root));
}
