const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/excuse', async (req, res) => {
  const { scenario } = req.body;

  if (!scenario) {
    return res.status(400).json({ error: 'scenario is required' });
  }

  if (!process.env.GROQ_API_KEY) {
    return res.status(500).json({ error: 'GROQ_API_KEY not set in .env' });
  }

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        max_tokens: 200,
        messages: [
          {
            role: 'system',
            content: `You are a helpful excuse generator. Generate a believable, realistic excuse that sounds genuine and relatable — the kind a real person might actually say. It should be slightly specific (mention a real-sounding reason like traffic, a family issue, not feeling well, a work emergency, etc.) but not over-the-top or silly. Keep it to 1-2 sentences. Sound sincere and human. Return ONLY the excuse — no quotes, no preamble.`
          },
          {
            role: 'user',
            content: `Generate a genuine excuse for: ${scenario}`
          }
        ]
      })
    });

    if (!response.ok) {
      const err = await response.json();
      return res.status(response.status).json({ error: err.error?.message || 'API error' });
    }

    const data = await response.json();
    const excuse = data.choices?.[0]?.message?.content?.trim();
    res.json({ excuse });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

app.listen(PORT, () => {
  console.log(`\n🚀 LazyReason running at http://localhost:${PORT}\n`);
});