// Offline Indicator Component
// Shows when the app is offline and can't connect to the server

class OfflineIndicator {
  constructor() {
    this.indicator = document.getElementById('offline-indicator');
    this.init();
  }

  init() {
    // Check online status immediately
    this.updateIndicator();

    // Listen for online/offline events
    window.addEventListener('online', () => this.updateIndicator());
    window.addEventListener('offline', () => this.updateIndicator());
  }

  updateIndicator() {
    if (navigator.onLine) {
      this.hide();
    } else {
      this.show();
    }
  }

  show() {
    if (this.indicator) {
      this.indicator.classList.remove('hidden');
    }
  }

  hide() {
    if (this.indicator) {
      this.indicator.classList.add('hidden');
    }
  }
}

// Initialize the offline indicator when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.offlineIndicator = new OfflineIndicator();
});