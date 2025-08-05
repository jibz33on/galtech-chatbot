function sendMessage() {
    const input = document.getElementById('user-input');
    const message = input.value;
    if (!message) return;

    showMessage(message, 'user');
    input.value = '';

    showTyping(); // 👀 Show typing message

    fetch('/api/galtech-chatbot/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message })
    })
    .then(res => res.json())
    .then(data => {
        console.log("API Response:", data);
    
        // Calculate delay based on message length
        const wordCount = data.response.split(' ').length;
        let delay = 2000; // minimum 2 sec
    
        if (wordCount > 20) delay = 3000;
        if (wordCount > 40) delay = 4000;
    
        setTimeout(() => {
            removeTyping(); // ⏱️ Remove typing after delay
            showMessage(data.response, 'bot');
        }, delay);
    })
    .catch(error => {
        console.error("API Error:", error);
        removeTyping(); // ✅ Also remove typing if something goes wrong
        showMessage("Oops! Something went wrong.", 'bot');
    });
}

function getCurrentTime() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';

    hours = hours % 12 || 12; // Convert to 12-hour format
    return `${hours}:${minutes} ${ampm}`;
}

function showMessage(message, sender) {
    const chatBox = document.getElementById('chat-box');

    const messageWrapper = document.createElement('div');
    messageWrapper.className = `message ${sender}`;

    const msgText = document.createElement('span');
    msgText.className = 'msg-text';
    msgText.innerText = message;

    const timeStamp = document.createElement('span');
    timeStamp.className = 'timestamp';
    timeStamp.innerText = getCurrentTime(); // 🕒 add current time

    messageWrapper.appendChild(msgText);
    messageWrapper.appendChild(timeStamp);
    chatBox.appendChild(messageWrapper);
    chatBox.scrollTop = chatBox.scrollHeight;
}

let typingInterval;  // Declare this at the top of your script.js

function showTyping() {
    const chatBox = document.getElementById('chat-box');

    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot typing';
    typingDiv.id = 'typing-indicator';

    const dotSpan = document.createElement('span');
    dotSpan.id = 'typing-dots';
    dotSpan.innerText = '🤖 Bot is typing';

    typingDiv.appendChild(dotSpan);
    chatBox.appendChild(typingDiv);
    chatBox.scrollTop = chatBox.scrollHeight;

    // Animate the dots (...) every 500ms
    let dotCount = 0;
    typingInterval = setInterval(() => {
        dotCount = (dotCount + 1) % 4;
        let dots = '.'.repeat(dotCount);
        dotSpan.innerText = `🤖 Bot is typing${dots}`;
    }, 500);
}

function removeTyping() {
    clearInterval(typingInterval); 
    const typingDiv = document.getElementById('typing-indicator');
    if (typingDiv) {
        typingDiv.remove();
    }
}