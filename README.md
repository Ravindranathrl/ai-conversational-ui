# 🤖 AI Conversational UI Lab

A modern, interactive chatbot interface powered by **Groq's LLaMA 3.3** model. Built with React, TypeScript, and Express, this project demonstrates how to create a beautiful conversational UI with AI integration, role-based prompts, and retrieval-augmented generation (RAG).

![Chat Interface](screenshots/tutor.png)

## ✨ Features

### 🎨 Modern UI Design
- **Vibrant gradient theme** with smooth animations
- **Responsive chat interface** with message bubbles
- **Custom scrollbar** styling
- **Loading states** and visual feedback
- **Mobile-friendly** design

### 🧠 AI-Powered Conversations
- **Groq API Integration** using LLaMA 3.3 70B Versatile model
- **Multiple role modes**: Tutor, Critic, Coach
- **5 preset prompt styles**:
  - 🧒 **ELI5** - Explain Like I'm 5
  - 📝 **Summarize** - Get concise bullet points
  - 📋 **Step-by-Step** - Detailed instructions
  - 💡 **Examples** - Learn with examples
  - ⚖️ **Pros & Cons** - Compare advantages and disadvantages

### 🔍 RAG (Retrieval-Augmented Generation)
- **Local knowledge base** for grounded responses
- **Source citations** displayed with each response
- **Prevents hallucination** for known facts (e.g., "Who founded SJSU?")

![SJSU Knowledge Base Example](screenshots/sjsu_chat.png)

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- A Groq API key ([Get one free here](https://console.groq.com))

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd week14_starter
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```bash
   GROQ_API_KEY=your_groq_api_key_here
   MOCK_MODE=false
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to `http://localhost:5173`

## 🏗️ Project Structure

```
week14_starter/
├── src/
│   ├── App.tsx           # Main React component
│   ├── main.tsx          # React entry point
│   └── index.css         # Styling
├── server/
│   ├── index.ts          # Express server & API routes
│   └── kb.ts             # Local knowledge base
├── screenshots/          # UI screenshots
├── .env                  # Environment variables (not in git)
├── package.json          # Dependencies
└── README.md            # This file
```

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Backend**: Express, Node.js
- **AI**: Groq API (LLaMA 3.3 70B)
- **Validation**: Zod schemas
- **Styling**: Custom CSS with CSS variables

## 💡 How It Works

1. **User Input**: Type a message or click a preset button
2. **Role Selection**: Choose between Tutor, Critic, or Coach modes
3. **Knowledge Base Check**: Server checks local KB for known facts
4. **AI Processing**: If not in KB, query is sent to Groq API
5. **Response Display**: AI response shown with sources (if available)

## 🎯 Use Cases

- **Educational Assistant**: Get step-by-step explanations
- **Critical Thinking**: Challenge ideas with the Critic role
- **Guided Learning**: Use Coach mode for Socratic questioning
- **Quick Summaries**: Condense complex topics into bullet points

## 🔐 Security Features

- API key stored in `.env` (never committed to git)
- Server-side API calls (key never exposed to client)
- CORS enabled for development
- Input validation with Zod schemas

## 🧪 Development

### Available Scripts

- `npm run dev` - Start both Vite and Express servers
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Environment Variables

- `GROQ_API_KEY` - Your Groq API key
- `MOCK_MODE` - Set to `true` to disable API calls (for testing)
- `PORT` - Server port (default: 8787)

## 🤝 Contributing

Feel free to fork this project and submit pull requests! Some ideas for improvements:

- Add conversation history/memory
- Implement user authentication
- Add more knowledge base entries
- Create additional role modes
- Add voice input/output

## 📝 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Built for CMPE 280 - Web UI Design & Development
- Powered by [Groq](https://groq.com) for fast AI inference
- Inspired by modern chat interfaces

---

**Made with ❤️ for learning conversational AI**
