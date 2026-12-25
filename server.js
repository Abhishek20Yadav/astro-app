require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const { GoogleGenAI } = require('@google/genai');
const { zodiacSigns, compliments, victimCardCompliments, recommendations, details } = require('./data');

const app = express();
app.use(express.json());
app.use(express.static('public'));

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connected'))
    .catch((err) => console.log(err.message));

const Reading = mongoose.model('Reading', new mongoose.Schema(
    { name: String, sign: String },
    { timestamps: true }
));

app.post('/api/insights', async (req, res) => {
    const { name, surname, day, month, year } = req.body;
    const date = new Date(year, month - 1, day);

    if (!name || !surname || date.getDate() !== day || date.getMonth() !== month - 1) {
        return res.status(400).json({ error: 'Details sahi se bharo' });
    }

    const cutoff = [19, 18, 20, 19, 20, 20, 22, 22, 22, 22, 21, 21];
    const i = day <= cutoff[month - 1] ? month - 1 : month % 12;
    const [planet, element, nature] = details[i];

    // Gemini fail ho jaye to ye arrays wala result jayega
    let reading = `You are ${nature}.

🌟 Strength: ${compliments[day - 1]}

💭 Challenge: ${victimCardCompliments[year % 20]}

✅ Today's tip: ${recommendations[(day * month) % 30]}`;

    try {
        const response = await ai.models.generateContent({
            model: process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
            contents: `Write a fun, positive astrology reading for a person with first name "${String(name).slice(0, 30)}".
Zodiac sign: ${zodiacSigns[i]}. Traits: ${nature}.
Use simple English and plain text only (no markdown).
Give exactly 3 short lines starting with "🌟 Strength:", "💭 Challenge:" and "✅ Today's tip:".
Put a blank line between them. Do not make health, money or death predictions.`
        });
        if (response.text) {
            reading = response.text.trim();
            console.log('Gemini se result aaya');
        }
    } catch (err) {
        console.log('Gemini error:', err.message);
    }

    Reading.create({ name, sign: zodiacSigns[i] }).catch((err) => console.log(err.message));

    res.json({
        text: `✨ Hi ${name} ${surname}!

🔮 ${zodiacSigns[i]}
${element} sign, ruled by ${planet}

${reading}`
    });
});

app.get('/api/history', async (req, res) => {
    try {
        const readings = await Reading.find().sort({ createdAt: -1 }).limit(10);
        res.json(readings);
    } catch {
        res.status(500).json({ error: 'History load nahi hui' });
    }
});

app.listen(3000, () => console.log('http://localhost:3000'));