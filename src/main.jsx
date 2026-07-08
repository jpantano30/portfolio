import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// Undo the GitHub Pages 404.html redirect trick (see public/404.html) before
// React Router mounts, so a deep link like /projects/medmanager lands on the
// right route instead of always showing "/". No-op on Netlify/Vercel, where
// the server-level rewrites in public/_redirects and vercel.json handle this
// without ever hitting a 404 in the first place.
const redirect = new URLSearchParams(window.location.search).get("redirect");
if (redirect) {
  window.history.replaceState(null, "", redirect);
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
