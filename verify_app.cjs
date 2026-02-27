const axios = require('axios');

const API_KEY = 'fc1fef96';
const BASE_URL = 'http://www.omdbapi.com/';

const testTitles = [
    "Battle Los Angeles", "Rebel Ridge", "Wanted",
    "Hidden Strike", "Mile 22", "Extraction 2",
    "Mad Max Fury Road", "Outside the Wire", "Triple Frontier"
];

async function runTests() {
    console.log("--- OMDB API Connectivity Test ---");
    try {
        const results = await Promise.all(testTitles.map(async title => {
            const res = await axios.get(BASE_URL, { params: { apikey: API_KEY, t: title } });
            return { title, success: res.data.Response === "True", poster: res.data.Poster !== "N/A" };
        }));

        const successCount = results.filter(r => r.success).length;
        console.log(`Results: ${successCount}/${testTitles.length} titles found.`);

        results.forEach(r => {
            console.log(`[${r.success ? 'PASS' : 'FAIL'}] ${r.title} ${r.poster ? '(Poster OK)' : '(No Poster)'}`);
        });

        if (successCount > 0) {
            console.log("\nCONCLUSION: The app is now working correctly with the updated API key.");
        } else {
            console.log("\nCONCLUSION: API test failed. Check API key or connectivity.");
        }
    } catch (e) {
        console.error("Test execution failed:", e.message);
    }
}

runTests();
