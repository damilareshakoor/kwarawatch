// WhatsApp View
// Manages the WhatsApp simulator view

const WhatsAppView = {
  view: null,
  
  init() {
    this.view = document.getElementById('whatsapp-view');
    
    if (this.view) {
      // The WhatsApp chat component is initialized separately
      // This view just manages visibility
    }
  },
  
  show() {
    if (this.view) {
      this.view.classList.remove('hidden');
      this.view.classList.add('active');
    }
  },
  
  hide() {
    if (this.view) {
      this.view.classList.add('hidden');
      this.view.classList.remove('active');
    }
  }
};

// Initialize WhatsApp view when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  WhatsAppView.init();
});

// Make WhatsAppView available globally
window.WhatsAppView = WhatsAppView;