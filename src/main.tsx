import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Disable right-click context menu
document.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  
  // Remove existing popup if any
  const existing = document.getElementById("no-right-click-popup");
  if (existing) existing.remove();

  const popup = document.createElement("div");
  popup.id = "no-right-click-popup";
  popup.innerHTML = "Hey naughty 😏";
  popup.style.cssText = `position: fixed; top: ${e.clientY}px; left: ${e.clientX}px; background: linear-gradient(135deg, #1a1a2e, #16213e); color: #fff; padding: 16px 24px; border-radius: 16px; z-index: 99999; font-family: 'Hind Siliguri', sans-serif; font-size: 15px; line-height: 1.6; text-align: center; box-shadow: 0 10px 40px rgba(0,0,0,0.5); border: 1px solid rgba(255,255,255,0.1); animation: popIn 0.3s ease; cursor: pointer;`;
  popup.addEventListener("click", () => popup.remove());

  // Add animation keyframes if not exists
  if (!document.getElementById("popup-styles")) {
    const style = document.createElement("style");
    style.id = "popup-styles";
    style.textContent = `@keyframes popIn { from { opacity:0; transform:scale(0.5); } to { opacity:1; transform:scale(1); } }`;
    document.head.appendChild(style);
  }

  document.body.appendChild(popup);
  setTimeout(() => popup.remove(), 2500);
});

// Click anywhere to dismiss popup
document.addEventListener("click", () => {
  const popup = document.getElementById("no-right-click-popup");
  if (popup) popup.remove();
});

createRoot(document.getElementById("root")!).render(<App />);
