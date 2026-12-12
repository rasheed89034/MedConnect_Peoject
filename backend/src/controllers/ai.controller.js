exports.chatWithGroq = async (req, res) => {
    try {
        const { messages } = req.body;
        if (!Array.isArray(messages) || messages.length === 0) {
            return res.status(400).json({ message: 'Messages array is required.' });
        }

        if (!process.env.GROQ_API_KEY) {
            return res.status(500).json({ message: 'GROQ_API_KEY is not configured in backend/.env' });
        }

        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${process.env.GROQ_API_KEY}`
            },
            body: JSON.stringify({
                model: process.env.GROQ_MODEL || 'openai/gpt-oss-20b',
                messages: [
                    {
                        role: 'system',
                        content:
                            'You are MedConnect AI, a helpful and concise health information assistant. Explain medical terms, lab results, and help patients prepare questions for their doctor. Never diagnose or prescribe medication; always advise consulting a qualified doctor for personal medical decisions or emergencies.'
                    },
                    ...messages
                ],
                temperature: 0.4
            })
        });

        const data = await response.json();
        if (!response.ok) {
            return res.status(response.status).json({ message: data.error?.message || 'Groq API error' });
        }

        const reply = data.choices?.[0]?.message?.content || 'I could not generate a response.';
        res.json({ reply });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};