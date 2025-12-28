import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post('/chat', async (req, res) => {
  try {
    const { messages } = req.body;

    if (!Array.isArray(messages)) {
      return res.status(400).json({ error: 'messages debe ser un array' });
    }

    const completion = await openai.chat.completions.create({
      model: 'gpt-4.1-mini',
      messages: [
        {
          role: 'system',
          content: `
Eres un asistente comercial para eventos.
Haz preguntas claras y ordenadas.
Recoge: tipo de evento, ubicación, presupuesto y servicios.
No inventes precios ni servicios.
`
        },
        ...messages
      ]
    });

    res.json({
      reply: completion.choices[0].message.content
    });

} catch (error) {
  console.error('ERROR COMPLETO:', error);
  console.error('ERROR MESSAGE:', error.message);
  console.error('ERROR RESPONSE:', error.response?.data);
  res.status(500).json({
    error: error.message || 'Error interno del servidor'
  });
}

});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor activo en puerto ${PORT}`);
});
