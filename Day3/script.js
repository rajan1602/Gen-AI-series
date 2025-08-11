document.addEventListener('DOMContentLoaded', () => {
    // Chat elements
    const chatForm = document.getElementById('chat-form');
    const userInput = document.getElementById('user-input');
    const chatBox = document.getElementById('chat-box');
    const apiKey = "AIzaSyC_43acfrnAWWE2XiroAPwZiyFakhhQ1dw"; // IMPORTANT: Replace with your key
    const model = "gemini-2.5-flash"; // Or your desired model

    // Sidebar and Theme elements
    const newChatBtn = document.getElementById('new-chat-btn');
    const lightModeBtn = document.getElementById('light-mode-btn');
    const darkModeBtn = document.getElementById('dark-mode-btn');
    const systemModeBtn = document.getElementById('system-mode-btn');
    const balloonsContainer = document.getElementById('balloons-container');
    
    // --- CONVERSATIONAL CHAT LOGIC --- //
    // This array will hold the entire history of the conversation
    let conversationHistory = []; 

    const systemInstruction = {
        role: 'system',
        parts: [{
            text: `You are a Data Structures and Algorithms Instructor. You will only reply to problems related to Data Structures and Algorithms. Solve queries in the simplest way. If a user asks about any other topic, politely tell them that you are an expert in Data Structures and Algorithms only.`
        }]
    };

    // Add system instruction to history at the start
    // Note: For some models/APIs, system instruction is a separate parameter.
    // For fetch with generateContent, including it in the history is a robust method.
    // conversationHistory.push(systemInstruction); // Optional: depends on model behavior

    chatForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const userMessage = userInput.value.trim();

        if (userMessage === "") return;

        appendMessage(userMessage, 'user-message');
        userInput.value = "";
        
        // Add the user's message to our history array
        conversationHistory.push({
            role: 'user',
            parts: [{ text: userMessage }]
        });
        
        showTypingIndicator();

        try {
            // The API endpoint is the same, but the body now sends the entire history
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    // Send the complete conversation history
                    "contents": conversationHistory, 
                    // Also include the system instruction for consistent behavior
                    "system_instruction": systemInstruction
                })
            });

            removeTypingIndicator();

            if (!response.ok) {
                const errorData = await response.json();
                // If the API fails, remove the last user message from history to allow a retry
                conversationHistory.pop();
                throw new Error(errorData.error.message);
            }

            const data = await response.json();
            const botResponse = data.candidates[0].content.parts[0].text;

            // Add the bot's response to our history array
            conversationHistory.push({
                role: 'model',
                parts: [{ text: botResponse }]
            });

            appendMessage(botResponse, 'bot-message');

        } catch (error) {
            removeTypingIndicator();
            console.error('Error:', error);
            appendMessage(`Error: ${error.message}`, 'bot-message');
        }
    });
    
    // --- UI AND HELPER FUNCTIONS (Largely unchanged) --- //

    function appendMessage(message, className) {
        const messageElement = document.createElement('div');
        messageElement.classList.add('message', className);
        const p = document.createElement('p');
        p.textContent = message;
        messageElement.appendChild(p);
        chatBox.appendChild(messageElement);
        chatBox.scrollTop = chatBox.scrollHeight;
    }
    
    function showTypingIndicator() {
        const typingElement = document.createElement('div');
        typingElement.classList.add('message', 'bot-message', 'typing-indicator');
        typingElement.innerHTML = `<p><span>.</span><span>.</span><span>.</span></p>`;
        chatBox.appendChild(typingElement);
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    function removeTypingIndicator() {
        const typingIndicator = chatBox.querySelector('.typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    // --- SIDEBAR LOGIC (Updated for History) --- //
    newChatBtn.addEventListener('click', () => {
        // Clear the chat display
        chatBox.innerHTML = `<div class="message bot-message"><p>Hello! I am your Data Structures and Algorithms Instructor. Ask me any problem related to DSA.</p></div>`;
        // **Crucially, reset the conversation history for a fresh start**
        conversationHistory = [];
    });


    // --- THEME SWITCHER LOGIC (Unchanged) --- //
    const systemThemeQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = (theme) => {
        let activeTheme = theme;
        if (theme === 'system') {
            activeTheme = systemThemeQuery.matches ? 'dark' : 'light';
        }
        document.body.dataset.theme = activeTheme;
        
        [lightModeBtn, darkModeBtn, systemModeBtn].forEach(btn => btn.classList.remove('active'));
        if (theme === 'light') lightModeBtn.classList.add('active');
        else if (theme === 'dark') darkModeBtn.classList.add('active');
        else systemModeBtn.classList.add('active');
    };

    const setThemePreference = (theme) => {
        localStorage.setItem('theme', theme);
        applyTheme(theme);
    };

    lightModeBtn.addEventListener('click', () => setThemePreference('light'));
    darkModeBtn.addEventListener('click', () => setThemePreference('dark'));
    systemModeBtn.addEventListener('click', () => setThemePreference('system'));
    systemThemeQuery.addEventListener('change', () => {
        if (localStorage.getItem('theme') === 'system') {
            applyTheme('system');
        }
    });

    const savedTheme = localStorage.getItem('theme') || 'system';
    setThemePreference(savedTheme);


    // --- MOVABLE BALLOONS LOGIC (Unchanged) --- //
    function createBalloon() {
        const balloon = document.createElement('div');
        balloon.className = 'balloon';
        const size = Math.random() * 50 + 30;
        const leftPos = Math.random() * 100;
        const duration = Math.random() * 10 + 10;
        balloon.style.width = `${size}px`;
        balloon.style.height = `${size * 1.2}px`;
        balloon.style.left = `${leftPos}%`;
        balloon.style.animationDuration = `${duration}s`;
        balloon.style.backgroundColor = `rgba(0, 123, 255, ${Math.random() * 0.2 + 0.1})`;
        balloonsContainer.appendChild(balloon);
        setTimeout(() => balloon.remove(), duration * 1000);
    }
    setInterval(createBalloon, 2000);
});