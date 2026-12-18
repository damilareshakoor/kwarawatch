// Admin Dashboard Script
// Manages the admin interface for viewing and managing reports

const AdminDashboard = {
  currentUser: null,
  reports: [],
  filteredReports: [],
  
  init() {
    this.setupEventListeners();
    this.checkAuthState();
  },
  
  setupEventListeners() {
    // Login form
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
      loginForm.addEventListener('submit', (e) => this.handleLogin(e));
    }
    
    // Logout button
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => this.handleLogout());
    }
    
    // Filter buttons
    const applyFiltersBtn = document.getElementById('apply-filters');
    const clearFiltersBtn = document.getElementById('clear-filters');
    
    if (applyFiltersBtn) {
      applyFiltersBtn.addEventListener('click', () => this.applyFilters());
    }
    
    if (clearFiltersBtn) {
      clearFiltersBtn.addEventListener('click', () => this.clearFilters());
    }
  },
  
  checkAuthState() {
    // Check if user is already logged in
    const isLoggedIn = localStorage.getItem('admin_logged_in') === 'true';
    
    if (isLoggedIn) {
      this.showDashboard();
      this.loadReports();
    } else {
      this.showLoginScreen();
    }
  },
  
  handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Simple demo login
    if (email && password) {
      // Store login state
      localStorage.setItem('admin_logged_in', 'true');
      this.showDashboard();
      this.loadReports();
    } else {
      alert('Please enter both email and password');
    }
  },
  
  handleLogout() {
    // Clear login state
    localStorage.removeItem('admin_logged_in');
    this.showLoginScreen();
  },
  
  showLoginScreen() {
    document.getElementById('login-screen').classList.remove('hidden');
    document.getElementById('admin-dashboard').classList.add('hidden');
  },
  
  showDashboard() {
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('admin-dashboard').classList.remove('hidden');
  },
  
  async loadReports() {
    try {
      // Try to load from CloudSync (Firestore or localStorage)
      if (typeof CloudSync !== 'undefined') {
        this.reports = await CloudSync.getAllReports();
      } else {
        // Fallback to localStorage
        this.reports = StorageManager.getReports();
      }
      
      this.filteredReports = [...this.reports];
      this.renderReports();
    } catch (error) {
      console.error('Error loading reports:', error);
      // Fallback to localStorage
      this.reports = StorageManager.getReports();
      this.filteredReports = [...this.reports];
      this.renderReports();
    }
  },
  
  renderReports() {
    const container = document.getElementById('reports-container');
    if (!container) return;
    
    if (this.filteredReports.length === 0) {
      container.innerHTML = '<p class="empty-message">No reports found matching the current filters.</p>';
      return;
    }
    
    // Sort by timestamp (newest first)
    const sortedReports = [...this.filteredReports].sort((a, b) => 
      new Date(b.timestamp) - new Date(a.timestamp)
    );
    
    container.innerHTML = '';
    
    sortedReports.forEach(report => {
      const reportElement = this.createReportElement(report);
      container.appendChild(reportElement);
    });
  }
};

// Initialize admin dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  AdminDashboard.init();
});

// Make AdminDashboard available globally
window.AdminDashboard = AdminDashboard;