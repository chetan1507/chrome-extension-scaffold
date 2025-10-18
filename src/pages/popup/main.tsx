
import { createRoot } from "react-dom/client";
import "../../styles/tailwind.css";
import "@/App.css";
import Popup from "./Popup";

createRoot(document.getElementById("root")!).render(<Popup />);
