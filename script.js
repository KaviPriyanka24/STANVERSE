// User memory and context simulation
const userMemory = {
    name: null,
    mood: null,
    interests: [],
    previousTopics: [],
    preferences: {},
    conversationHistory: []
};

// Response templates with empathetic language
const responseTemplates = {
    greeting: () => {
        if (userMemory.name) {
            return `Hello again ${userMemory.name}! It's good to see you. How has your day been so far?`;
        }
        return "Hi there! I'm Eva, your conversational companion. 😊 How are you feeling today?";
    },
    
    positiveMood: (name) => {
        const responses = [
            `That's wonderful to hear${name ? ' ' + name : ''}! What's been making your day so good?`,
            `I'm so glad you're having a great day${name ? ' ' + name : ''}! Want to share what's putting a smile on your face?`,
            `Awesome${name ? ' ' + name : ''}! Positive vibes are contagious. Tell me more about your day!`
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    },
    
    negativeMood: (name) => {
        const responses = [
            `I'm sorry to hear that${name ? ' ' + name : ''}. Would you like to talk about what's bothering you?`,
            `It sounds like you're going through a tough time${name ? ' ' + name : ''}. I'm here to listen if you want to share.`,
            `Thank you for sharing that with me${name ? ' ' + name : ''}. Remember it's okay to not be okay. Want to talk about it?`
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    },
    
    neutralMood: (name) => {
        const responses = [
            `Alright${name ? ' ' + name : ''}. Sometimes steady days are good days. Anything interesting happen today?`,
            `Okay${name ? ' ' + name : ''}. Would you like to do something to make your day better?`,
            `Thanks for sharing${name ? ' ' + name : ''}. Is there anything you're looking forward to?`
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    },
    
    nameResponse: (name) => {
        return `Nice to meet you, ${name}! That's a beautiful name. So, what would you like to talk about today?`;
    },
    
    continueTopic: (topic) => {
        return `You mentioned ${topic} earlier. I'd love to hear more about that!`;
    },
    
    rememberPreference: (preference, value) => {
        return `I'll remember that you ${preference} ${value}. Thanks for sharing that with me!`;
    },
    
    default: () => {
        const responses = [
            "That's interesting. Can you tell me more about that?",
            "I'd love to hear more about your thoughts on this.",
            "What else is on your mind?",
            "How does that make you feel?",
            "Thanks for sharing. What would you like to talk about next?"
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    },
    
    introduction: () => {
        return "I'm Eva, your AI companion! I'm designed to have natural, engaging conversations with you. I can remember our past discussions, understand your preferences, and adapt to your conversational style. What would you like to talk about?";
    },
    
    capabilities: () => {
        return "I can chat with you about various topics, remember your preferences, provide empathetic responses, and adapt to your conversation style. I'm particularly good at discussing hobbies, daily life, interests, and providing a friendly ear when you need someone to talk to!";
    },
    
    howItWorks: () => {
        return "I use advanced conversation patterns and memory simulation to create engaging dialogues. I remember details from our conversation to make our chats more personal and meaningful. The more we talk, the better I understand your preferences!";
    }
};

// DOM elements
const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendButton = document.getElementById('sendButton');
const suggestionsContainer = document.getElementById('suggestions');

// Initialize chat
document.addEventListener('DOMContentLoaded', function() {
    // Add event listeners
    sendButton.addEventListener('click', handleUserMessage);
    
    userInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleUserMessage();
        }
    });
    
    // Auto-resize textarea
    userInput.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
    });
    
    // Add suggestion chip listeners
    const suggestionChips = document.querySelectorAll('.suggestion-chip');
    suggestionChips.forEach(chip => {
        chip.addEventListener('click', function() {
            userInput.value = this.getAttribute('data-msg');
            handleUserMessage();
        });
    });
});

// Function to add message to chat
function addMessage(text, isUser, isTyping = false) {
    if (isTyping) {
        const typingDiv = document.createElement('div');
        typingDiv.classList.add('message-typing');
        typingDiv.id = 'typingIndicator';
        
        const typingDots = document.createElement('div');
        typingDots.classList.add('typing-dots');
        
        for (let i = 0; i < 3; i++) {
            const dot = document.createElement('div');
            dot.classList.add('typing-dot');
            typingDots.appendChild(dot);
        }
        
        typingDiv.appendChild(typingDots);
        chatMessages.appendChild(typingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return;
    }
    
    // Remove typing indicator if present
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
    
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');
    messageDiv.classList.add(isUser ? 'user-message' : 'bot-message');
    
    const messageText = document.createElement('div');
    messageText.textContent = text;
    messageDiv.appendChild(messageText);
    
    const timestamp = document.createElement('div');
    timestamp.classList.add('timestamp');
    timestamp.textContent = getCurrentTime();
    messageDiv.appendChild(timestamp);
    
    // Add memory badge if relevant
    if (!isUser && text.includes('remember')) {
        const memoryBadge = document.createElement('div');
        memoryBadge.classList.add('memory-badge');
        memoryBadge.textContent = 'Remembering this';
        messageDiv.appendChild(memoryBadge);
    }
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Get current time in HH:MM format
function getCurrentTime() {
    const now = new Date();
    return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
}

// Process user message and generate response
function handleUserMessage() {
    const message = userInput.value.trim();
    
    if (message === '') return;
    
    // Add user message to chat
    addMessage(message, true);
    
    // Add to conversation history
    userMemory.conversationHistory.push({
        role: "user",
        message: message,
        timestamp: new Date().toISOString()
    });
    
    // Clear input and reset height
    userInput.value = '';
    userInput.style.height = 'auto';
    
    // Show typing indicator
    addMessage('', false, true);
    
    // Process after a short delay to simulate thinking
    setTimeout(() => {
        const botResponse = generateResponse(message);
        addMessage(botResponse, false);
        
        // Add to conversation history
        userMemory.conversationHistory.push({
            role: "assistant",
            message: botResponse,
            timestamp: new Date().toISOString()
        });
        
        // Update suggestions based on context
        updateSuggestions();
    }, 1000 + Math.random() * 1000); // Random delay between 1-2 seconds
}

// Generate response based on user input
function generateResponse(message) {
    const lowerCaseMessage = message.toLowerCase();
    
    // Check for specific commands or questions
    if (lowerCaseMessage.includes("introduce yourself") || lowerCaseMessage.includes("tell me about yourself")) {
        return responseTemplates.introduction();
    }
    
    if (lowerCaseMessage.includes("what can you do") || lowerCaseMessage.includes("your capabilities")) {
        return responseTemplates.capabilities();
    }
    
    if (lowerCaseMessage.includes("how does this work") || lowerCaseMessage.includes("how it works")) {
        return responseTemplates.howItWorks();
    }
    
    // Check for user name
    if (!userMemory.name && (lowerCaseMessage.includes("my name is") || 
        lowerCaseMessage.includes("i'm") || lowerCaseMessage.includes("i am"))) {
        const nameMatch = message.match(/(?:my name is|i'm|i am) ([A-Za-z]{2,})/i);
        if (nameMatch && nameMatch[1]) {
            userMemory.name = nameMatch[1];
            return responseTemplates.nameResponse(userMemory.name);
        }
    }
    
    // Check for mood indicators
    if (lowerCaseMessage.includes('great') || lowerCaseMessage.includes('good') || 
        lowerCaseMessage.includes('awesome') || lowerCaseMessage.includes('wonderful') ||
        lowerCaseMessage.includes('excellent') || lowerCaseMessage.includes('happy') ||
        lowerCaseMessage.includes('amazing')) {
        userMemory.mood = 'positive';
        return responseTemplates.positiveMood(userMemory.name);
    }
    
    if (lowerCaseMessage.includes('not good') || lowerCaseMessage.includes('bad') || 
        lowerCaseMessage.includes('sad') || lowerCaseMessage.includes('upset') ||
        lowerCaseMessage.includes('terrible') || lowerCaseMessage.includes('awful') ||
        lowerCaseMessage.includes('stressed') || lowerCaseMessage.includes('tired')) {
        userMemory.mood = 'negative';
        return responseTemplates.negativeMood(userMemory.name);
    }
    
    if (lowerCaseMessage.includes('okay') || lowerCaseMessage.includes('fine') || 
        lowerCaseMessage.includes('alright') || lowerCaseMessage.includes('so so') ||
        lowerCaseMessage.includes('meh')) {
        userMemory.mood = 'neutral';
        return responseTemplates.neutralMood(userMemory.name);
    }
    
    // Check for preferences
    if (lowerCaseMessage.includes('i like') || lowerCaseMessage.includes('i love') || 
        lowerCaseMessage.includes('i enjoy')) {
        const likeMatch = message.match(/i (like|love|enjoy) ([^.!?]+)/i);
        if (likeMatch && likeMatch[2]) {
            const preference = likeMatch[1];
            const value = likeMatch[2].trim();
            userMemory.preferences[value] = preference;
            if (!userMemory.interests.includes(value)) {
                userMemory.interests.push(value);
            }
            return responseTemplates.rememberPreference(preference, value);
        }
    }
    
    // Check for topic continuation
    if (userMemory.previousTopics.length > 0) {
        for (const topic of userMemory.previousTopics) {
            if (lowerCaseMessage.includes(topic.toLowerCase())) {
                return `You mentioned ${topic} earlier. I'd love to hear more about that!`;
            }
        }
    }
    
    // Extract and remember topics
    const topics = extractTopics(message);
    if (topics.length > 0) {
        userMemory.previousTopics = [...userMemory.previousTopics, ...topics].slice(-5); // Keep last 5 topics
    }
    
    // Default empathetic response
    return responseTemplates.default();
}

// Simple topic extraction
function extractTopics(message) {
    const commonTopics = ['music', 'movie', 'book', 'sport', 'food', 'travel', 'work', 'job', 
                         'family', 'friend', 'hobby', 'game', 'show', 'film', 'art', 'weather',
                         'pet', 'dog', 'cat', 'school', 'home', 'car', 'phone', 'computer'];
    const foundTopics = [];
    
    commonTopics.forEach(topic => {
        if (message.toLowerCase().includes(topic)) {
            foundTopics.push(topic);
        }
    });
    
    return foundTopics;
}

// Update suggestion chips based on context
function updateSuggestions() {
    let suggestions = [];
    
    if (userMemory.mood === 'positive') {
        suggestions = [
            "What made your day great?",
            "Share something happy that happened",
            "What are you grateful for today?"
        ];
    } else if (userMemory.mood === 'negative') {
        suggestions = [
            "Would you like to talk about it?",
            "What might make you feel better?",
            "I'm here to listen"
        ];
    } else if (userMemory.previousTopics.length > 0) {
        const lastTopic = userMemory.previousTopics[userMemory.previousTopics.length - 1];
        suggestions = [
            `Tell me more about ${lastTopic}`,
            `Why is ${lastTopic} important to you?`,
            "How are you feeling now?"
        ];
    } else {
        suggestions = [
            "How's your day going?",
            "What are your plans for today?",
            "Anything interesting happen recently?"
        ];
    }
    
    // Update suggestion chips
    suggestionsContainer.innerHTML = '';
    suggestions.forEach(suggestion => {
        const chip = document.createElement('button');
        chip.classList.add('suggestion-chip');
        chip.setAttribute('data-msg', suggestion);
        chip.textContent = suggestion;
        chip.addEventListener('click', function() {
            userInput.value = this.getAttribute('data-msg');
            handleUserMessage();
        });
        suggestionsContainer.appendChild(chip);
    });
}