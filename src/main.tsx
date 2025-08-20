import { createRoot } from "@packages/react-dom/client";
import App from "./App.tsx";

console.log("APP", App());
createRoot(document.getElementById("root")!).render(<App />);
