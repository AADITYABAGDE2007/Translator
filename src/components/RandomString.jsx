import React, { useState, useCallback, useEffect } from "react";

// src/components/RandomString.jsx
export default function RandomString() {
    const [randomString, setRandomString] = useState("");

    // Function to generate random string
    const generateString = useCallback(() => {
        const chars =
            "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        let str = "";
        for (let i = 0; i < 8; i++) {
            str += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        setRandomString(str);
    }, []);

    // Auto-generate string when component loads
    useEffect(() => {
        generateString();
    }, [generateString]);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <h1 className="text-3xl font-extrabold text-gray-800 mb-8 tracking-wide">
                <i class="fa-solid fa-dice"></i> Random String Generator
            </h1>

            <div className="bg-white shadow-xl rounded-2xl p-8 w-96 text-center border border-gray-200 hover:shadow-2xl transition-transform duration-300 hover:scale-105">
                <p className="text-xl font-mono text-gray-700 mb-6 border border-gray-300 rounded-lg p-4 bg-gray-50 shadow-inner">
                    {randomString}
                </p>

                <button
                    onClick={generateString}
                    className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg transition-all duration-300 ease-in-out"
                >
                      Generate New String <i class="fa-solid fa-arrows-rotate"></i>
                </button>
            </div>

            <p className="mt-6 text-sm text-gray-500">
                Built with <i class="fa-solid fa-heart"></i> using React & Tailwind
            </p>
        </div>
    );
}