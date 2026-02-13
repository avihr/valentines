import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

function App() {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const navigate = useNavigate();

    const handleHover = () => {
        const randomX = Math.floor(Math.random() * 400) - 200; // Random value between -200 and 200
        const randomY = Math.floor(Math.random() * 400) - 200; // Random value between -200 and 200
        setPosition({ x: randomX, y: randomY });
        console.log("Hovring");
    };

    const handleYesClick = () => {
        navigate("/accept");
    };

    return (
        <div className="w-3/4 h-1/2 max-w-2xl bg-white rounded-4xl flex flex-col items-center justify-start pt-35">
            <div className="text-3xl">Will you be my valentine??</div>
            <div className="mt-20 flex space-x-4">
                <button
                    className={`bg-pink-50 pt-3 pb-3 pl-17 pr-17 rounded-4xl transition-all duration-300`}
                    onClick={handleYesClick}
                >
                    Yes
                </button>
                <button
                    className="bg-pink-50 pt-3 pb-3 pl-17 pr-17 rounded-4xl transition-all duration-300 transform"
                    onMouseEnter={handleHover}
                    onClick={handleHover}
                    style={{
                        transform: `translate(${position.x}px, ${position.y}px)`,
                    }}
                >
                    No
                </button>
            </div>
        </div>
    );
}

export default App;
