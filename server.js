require('dotenv').config();
const express = require('express');
const axios = require('axios');
const app = express();
app.use(express.json());
const PORT = 3000;
const cors = require("cors");
app.use(cors());
const NICK_API_URL = 'https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent';
const NICK_API_KEY = process.env.GEMINI_API_KEY;


app.post('/nick', async (req, res) => {
    try {
        const { prompt } = req.body;

        const response = await axios.post(`${NICK_API_URL}?key=${NICK_API_KEY}`, {
            contents: [
                {
                    parts: [{ text: prompt }]
                }
            ]
        });

        res.json({ reply: response.data.candidates[0].content.parts[0].text });
    } catch (error) {
        console.error('Error:', error.response ? error.response.data : error.message);
        res.status(500).json({ error: error.response?.data || 'Something went wrong' });
    }
});


app.listen(PORT, () => {
    console.log(`Nick server running on http://localhost:${PORT}`);
});
