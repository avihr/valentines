import React from "react";
import Confetti from "react-confetti";

const Accept = () => {
    return (
        <div className="w-screen h-screen flex items-center justify-center bg-green-100">
            <Confetti />
            <div>
                <h1 className="text-4xl font-bold text-center">
                    Upgrade Successful 🎉
                </h1>
                <h2 className="text-3xl font-bold mt-10">
                    Successfully upgraded from Bestfriend to Girlfriend 😉
                </h2>
            </div>
        </div>
    );
};

export default Accept;
