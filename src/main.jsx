import React from "react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import Accept from "./Accept.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <Router>
            <div className="bg-gradient-to-b from-pink-300 to-pink-100 h-screen w-screen flex items-center justify-center font-pacifico">
                <Routes>
                    <Route path="/" element={<App />} />
                    <Route path="/accept" element={<Accept />} />
                </Routes>
            </div>
        </Router>
    </StrictMode>,
);
