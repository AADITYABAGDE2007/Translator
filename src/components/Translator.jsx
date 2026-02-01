import React, { useState } from "react";
import axios from "axios";

export default function Translator() {
    const [text, setText] = useState(""); // input text
    const [sourceLang, setSourceLang] = useState("en"); // default English
    const [targetLang, setTargetLang] = useState("hi"); // default Hindi
    const [translated, setTranslated] = useState(""); // output text
    const [loading, setLoading] = useState(false); // loader state
    const [error, setError] = useState(null); // error state

    const translateText = async () => {
        if (!text.trim()) {
            setError("Please enter some text to translate.");
            return;
        }
        setError(null);
        setLoading(true);

        const options = {
            method: "POST",
            url: "https://google-translator9.p.rapidapi.com/v2",
            headers: {
                "x-rapidapi-key": "ac7b05d53emsh82339cf319e45a3p12aa13jsn8a3eee26dc0b",
                "x-rapidapi-host": "google-translator9.p.rapidapi.com",
                "Content-Type": "application/json",
            },
            data: {
                q: `${text}`,
                source: `${sourceLang}`,
                target: `${targetLang}`,
                format: "text",
            },
        };

        try {
            const response = await axios.request(options);
            console.log(response.data);

            // API response structure: response.data.data.translations[0].translatedText
            if (response.data?.data?.translations?.[0]?.translatedText) {
                setTranslated(response.data.data.translations[0].translatedText);
            } else {
                setError("Unexpected response format.");
            }
        } catch (err) {
            setError("Translation failed. Please try again.");
            console.error("Translation error:", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
            <h1 className="text-2xl font-bold mb-6">🌐 Text Translator</h1>

            {/* Input */}
            <div className="w-full max-w-lg bg-white shadow-lg rounded-xl p-6 space-y-4">
                {/* Textarea */}
                <textarea
                    className="w-full p-3 rounded-lg border border-gray-300 
                     focus:border-blue-500 focus:ring-2 focus:ring-blue-500 
                     shadow-sm text-gray-700 placeholder-gray-400 
                     resize-none transition duration-200 ease-in-out"
                    rows="4"
                    placeholder="Enter text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />

                {/* Language Selectors */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">
                            Source Language
                        </label>
                        <select
                            className="w-full border border-gray-300 p-2 rounded-lg 
                         focus:border-blue-500 focus:ring-2 focus:ring-blue-500 
                         transition duration-200 ease-in-out"
                            value={sourceLang}
                            onChange={(e) => setSourceLang(e.target.value)}
                        >
                            <option value="en">English</option>
                            <option value="hi">Hindi</option>
                            <option value="fr">French</option>
                            <option value="es">Spanish</option>
                            <option value="de">German</option>
                            <option value="ja">Japanese</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">
                            Target Language
                        </label>
                        <select
                            className="w-full border border-gray-300 p-2 rounded-lg 
                         focus:border-blue-500 focus:ring-2 focus:ring-blue-500 
                         transition duration-200 ease-in-out"
                            value={targetLang}
                            onChange={(e) => setTargetLang(e.target.value)}
                        >
                            <option value="hi">Hindi</option>
                            <option value="fr">French</option>
                            <option value="es">Spanish</option>
                            <option value="de">German</option>
                            <option value="ja">Japanese</option>
                            <option value="en">English</option>
                        </select>
                    </div>
                </div>

                {/* Translate Button */}
                <button
                    onClick={translateText}
                    className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg 
                     hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 
                     transition-colors duration-300"
                >
                  {loading ? "Translating..." : "Translate"}
                </button>
            </div>

            {/* Error Message */}
            {error && <div className="mt-4 text-red-600 font-semibold">{error}</div>}

            {/* Output */}
            {translated && (
                <div className="mt-6 bg-white shadow-md rounded-xl p-4 w-full max-w-lg">
                    <h2 className="text-lg font-semibold mb-2">Translated Text:</h2>
                    <p className="text-gray-700">{translated}</p>
                </div>
            )}
        </div>
    );
}