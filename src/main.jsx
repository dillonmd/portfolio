// The entry point of the app — the very first JavaScript that runs.
// Its only job: find the empty <div id="root"> in index.html and
// render our <App> component inside it.
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css"; // load all of our styling

// React.StrictMode is a development-only helper that warns about
// common mistakes. It has no effect on the final built site.
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
