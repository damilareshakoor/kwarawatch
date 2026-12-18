// WhatsApp Chat Component
// Simulates a WhatsApp chat interface for testing

class WhatsAppChat {
  constructor() {
    this.chatMessages = document.getElementById('chat-messages');
    this.chatInput = document.getElementById('chat-input');
    this.sendButton = document.getElementById('send-message-btn');
    
    if (this.chatMessages && this.chatInput && this.sendButton) {
      this.init();
    }
  }
  
  init() {
    // Add event listeners
    this.sendButton.addEventListener('click', () => this.sendMessage());
    this.chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        this.sendMessage();
      }
    });
  }
  
  sendMessage() {
    const message = this.chatInput.value.trim();
    if (message) {
      // Add user message to chat
      this.addMessage(message, 'sent');
      
      // Clear input
      this.chatInput.value = '';
      
      // Simulate bot response after a delay
      setTimeout(() => {
        this.handleBotResponse(message);
      }, 1000);
    }
  }
  
  addMessage(content, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = content;
    
    const timeDiv = document.createElement('div');
    timeDiv.className = 'message-time';
    timeDiv.textContent = this.getCurrentTime();
    
    messageDiv.appendChild(contentDiv);
    messageDiv.appendChild(timeDiv);
    
    this.chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
  }
  
  getCurrentTime() {
    const now = new Date();
    return now.getHours().toString().padStart(2, '0') + ':' + 
           now.getMinutes().toString().padStart(2, '0');
  }
  
  handleBotResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    let response = '';
    
    if (lowerMessage.includes('report')) {
      response = 'Sure! Please provide the details of the issue you want to report.';
    } else if (lowerMessage.includes('status')) {
      response = 'Please provide the ticket ID to check its status.';
    } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      response = 'Hello! How can I help you today?';
    } else {
      // Default responses based on keywords
      if (lowerMessage.includes('road') || lowerMessage.includes('street')) {
        response = 'I can help you report road issues. Please describe the problem in detail.';
      } else if (lowerMessage.includes('water')) {
        response = 'Water supply issues are important. Please describe the problem.';
      } else if (lowerMessage.includes('electric') || lowerMessage.includes('power')) {
        response = 'Power outages affect everyone. Please provide more details.';
      } else {
        response = 'Thank you for your message. Our team will review your report shortly.';
      }
    }
    
    this.addMessage(response, 'received');
  }
}

// Initialize WhatsApp chat when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.whatsAppChat = new WhatsAppChat();
});