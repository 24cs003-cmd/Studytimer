import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import authRoutes from './routes/auth.js'
import sessionRoutes from './routes/sessions.js'
import axios from 'axios'
import auth from './middleware/auth.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/sessions', sessionRoutes)

// OpenAI Study Tips Route
app.get('/api/tips', auth, async (req, res) => {
  try {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: 'Give me a short, actionable study tip for maximum focus.' }],
        max_tokens: 50
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    )
    res.json({ tip: response.data.choices[0].message.content })
  } catch (err) {
    res.status(500).json({ tip: 'Stay focused and take deep breaths!' })
  }
})

// Quotes API
app.get('/api/quote', async (req, res) => {
  try {
    const response = await axios.get('https://api.quotable.io/random?tags=motivational')
    res.json(response.data)
  } catch (err) {
    res.json({ content: 'Believe in yourself and all that you are.', author: 'Christian D. Larson' })
  }
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
