import { createRoot } from "react-dom/client";
import "../src/styles.css";
import { Home } from "../src/home/home";

createRoot(document.getElementById("root")!).render(<Home />);
