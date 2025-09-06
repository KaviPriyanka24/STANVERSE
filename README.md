Eva - AI Conversational Companion

Eva is a lightweight, browser-based AI conversational companion designed to have empathetic, context-aware, and natural conversations. Built with HTML, CSS, and JavaScript, Eva simulates memory, detects mood, extracts topics, and provides dynamic quick-reply suggestions to make conversations engaging and human-like.

Features

Natural Conversation Flow – Generates empathetic responses with contextual understanding

Memory Simulation – Remembers name, mood, preferences, and previous topics in the session

Mood Detection – Identifies positive, negative, and neutral moods from user input

Dynamic Suggestions – Updates quick-reply chips based on mood and topics

Typing Indicator – Simulates real-time typing for a more natural feel

Responsive Design – Works smoothly on desktop and mobile

Architecture
Eva - AI Conversational Companion
├── index.html        # Chatbot interface structure
├── style.css         # Styling and responsive design
├── script.js         # Chat logic, memory, responses

Core Components:

HTML (index.html) – Layout for chat container, header, messages, suggestions, and input box

CSS (style.css) – Handles design, responsiveness, and typing animation

JavaScript (script.js) – Manages conversation flow, memory simulation, response logic, and topic extraction

Setup Instructions

Clone the repository

git clone https://github.com/your-username/eva-chatbot.git
cd eva-chatbot


Open in browser
Open index.html directly in your browser. No backend is required for basic functionality.

Optional: Run locally with server

npx live-server


or use the VSCode Live Server extension.

Usage

Type a message in the input box or click on a suggestion chip.

Eva responds with an empathetic message, remembering context such as name, mood, and preferences.

Suggestions update dynamically, allowing continuation of topic-based conversations.

Example Interactions

User: My name is Priya
Eva: Nice to meet you, Priya. That’s a beautiful name. What would you like to talk about today?

User: I love music
Eva: I’ll remember that you love music. Thanks for sharing.

User: I’m feeling sad today
Eva: I’m sorry to hear that, Priya. Would you like to talk about what’s bothering you?

Responsive Design

Desktop view: fixed chat window

Mobile view: full-screen chat interface

Typing animation for realism

Tech Stack

Frontend: HTML5, CSS3, JavaScript (Vanilla)

No Backend Required – Runs entirely in the browser

Optional Enhancements – Can be connected with APIs (OpenAI, Gemini, Llama, etc.) for advanced responses

License

This project is licensed under the MIT License – free to use, modify, and distribute.
