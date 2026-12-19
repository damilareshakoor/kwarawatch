// Dashboard View
// Manages the governance dashboard view

const DashboardView = {
  view: null,
  
  init() {
    this.view = document.getElementById('dashboard-view');
    
    if (this.view) {
      // Listen for when this view becomes active
      document.addEventListener('viewChanged', (e) => {
        if (e.detail.view === 'dashboard') {
          this.renderDashboard();
        }
      });
    }
  },
  
  show() {
    if (this.view) {
      this.view.classList.remove('hidden');
      this.view.classList.add('active');
      this.renderDashboard();
    }
  },
  
  hide() {
    if (this.view) {
      this.view.classList.add('hidden');
      this.view.classList.remove('active');
    }
  },
  
  renderDashboard() {
    this.renderStats();
    this.renderLgaChart();
    this.renderRecentReports();
  },
  
  renderStats() {
    const stats = DashboardData.getStats();
    
    document.getElementById('total-issues').textContent = stats.totalIssues;
    document.getElementById('pending-issues').textContent = stats.pending;
    document.getElementById('progress-issues').textContent = stats.inProgress;
    document.getElementById('resolved-issues').textContent = stats.resolved;
  },
  
  renderLgaChart() {
    const lgaData = DashboardData.getLgaData();
    const chartContainer = document.getElementById('lga-chart');
    
    if (!chartContainer) return;
    
    // Clear existing chart
    chartContainer.innerHTML = '';
    
    // Find max value for scaling
    const maxValue = Math.max(...lgaData.map(item => item.issues));
    
    // Create chart bars
    lgaData.forEach(item => {
      const barHeight = maxValue > 0 ? (item.issues / maxValue) * 100 : 0;
      
      const barDiv = document.createElement('div');
      barDiv.className = 'chart-bar';
      
      barDiv.innerHTML = `
        <div class="bar-container">
          <div class="bar" style="height: ${barHeight}%; background-color: ${item.color};"></div>
        </div>
        <div class="bar-label">${item.name}<br>${item.issues} issues</div>
      `;
      
      chartContainer.appendChild(barDiv);
    });
  },
  
  renderRecentReports() {
    const reports = DashboardData.getRecentReports();
    const tableBody = document.querySelector('#recent-reports-table tbody');
    
    if (!tableBody) return;
    
    // Clear existing rows
    tableBody.innerHTML = '';
    
    // Add each report as a row
    reports.forEach(report => {
      const row = document.createElement('tr');
      // Add department info if available
      const departmentInfo = report.department ? `<br><small>${report.department}</small>` : '';
      row.innerHTML = `
        <td>${report.id}</td>
        <td>${report.category}${departmentInfo}</td>
        <td>${report.lga}</td>
        <td>${report.date}</td>
        <td><span class="status-badge ${DashboardData.getStatusClass(report.status)}">${report.status}</span></td>
      `;
      tableBody.appendChild(row);
    });
  }
};

// Initialize dashboard view when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  DashboardView.init();
});

// Make DashboardView available globally
window.DashboardView = DashboardView;