// Main Application File
// Coordinates all views and handles navigation

const App = {
  currentView: 'home',
  navLinks: [],
  
  init() {
    this.navLinks = document.querySelectorAll('.nav-link');
    this.setupNavigation();
    this.setupServiceWorker();
  },
  
  setupNavigation() {
    this.navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const view = link.getAttribute('data-view');
        this.switchView(view);
      });
    });
  },
  
  switchView(viewName) {
    // Hide current view
    this.hideCurrentView();
    
    // Show new view
    this.showView(viewName);
    
    // Update navigation
    this.updateNavigation(viewName);
    
    // Update current view reference
    this.currentView = viewName;
    
    // Dispatch event for view change
    const event = new CustomEvent('viewChanged', {
      detail: { view: viewName }
    });
    document.dispatchEvent(event);
  },
  
  hideCurrentView() {
    const currentViewElement = document.getElementById(`${this.currentView}-view`);
    if (currentViewElement) {
      currentViewElement.classList.add('hidden');
      currentViewElement.classList.remove('active');
    }
  },
  
  showView(viewName) {
    const viewElement = document.getElementById(`${viewName}-view`);
    if (viewElement) {
      viewElement.classList.remove('hidden');
      viewElement.classList.add('active');
    }
  },
  
  updateNavigation(viewName) {
    this.navLinks.forEach(link => {
      if (link.getAttribute('data-view') === viewName) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  },
  
  setupServiceWorker() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
          .then(registration => {
            console.log('SW registered: ', registration);
          })
          .catch(registrationError => {
            console.log('SW registration failed: ', registrationError);
          });
      });
    }
  }
};

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});

// Make App available globally
window.App = App;