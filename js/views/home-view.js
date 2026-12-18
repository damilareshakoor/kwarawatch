// Home View
// Manages the main reporting form view

const HomeView = {
  view: null,
  form: null,
  
  init() {
    this.view = document.getElementById('home-view');
    if (this.view) {
      this.form = document.getElementById('issue-form');
      this.setupEventListeners();
    }
  },
  
  setupEventListeners() {
    // The form submission is handled by FormHandler
    // This view just manages visibility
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

// Initialize home view when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  HomeView.init();
});

// Make HomeView available globally
window.HomeView = HomeView;