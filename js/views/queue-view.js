// Queue View
// Manages the saved reports view

const QueueView = {
  view: null,
  reportsList: null,
  
  init() {
    this.view = document.getElementById('queue-view');
    this.reportsList = document.getElementById('saved-reports-list');
    
    if (this.view && this.reportsList) {
      this.setupEventListeners();
    }
  },
  
  setupEventListeners() {
    // Listen for when this view becomes active
    document.addEventListener('viewChanged', (e) => {
      if (e.detail.view === 'queue') {
        this.renderReports();
      }
    });
  },
  
  show() {
    if (this.view) {
      this.view.classList.remove('hidden');
      this.view.classList.add('active');
      this.renderReports();
    }
  },
  
  hide() {
    if (this.view) {
      this.view.classList.add('hidden');
      this.view.classList.remove('active');
    }
  },
  
  renderReports() {
    const reports = StorageManager.getReports();
    
    if (reports.length === 0) {
      this.reportsList.innerHTML = '<p class="empty-message">No saved reports. Reports you save while offline will appear here.</p>';
      return;
    }
    
    // Clear the list
    this.reportsList.innerHTML = '';
    
    // Add each report to the list
    reports.forEach(report => {
      const reportElement = this.createReportElement(report);
      this.reportsList.appendChild(reportElement);
    });
  },
  
  createReportElement(report) {
    const reportDiv = document.createElement('div');
    reportDiv.className = 'report-item';
    
    const date = report.timestamp ? new Date(report.timestamp).toLocaleDateString() : 'Unknown';
    
    // Create location link if coordinates exist
    let locationHtml = '';
    if (report.latitude && report.longitude) {
      locationHtml = `<a href="https://maps.google.com/?q=${report.latitude},${report.longitude}" target="_blank">View on Map</a>`;
    }
    
    // Get department info if available
    const departmentInfo = report.department ? `<span>Department: ${report.department}</span>` : '';
    const statusInfo = report.status ? `<span>Status: ${report.status}</span>` : '';
    
    reportDiv.innerHTML = `
      <div class="report-header">
        <span class="report-category">${report.category}</span>
        <span class="report-lga">${report.lga}</span>
      </div>
      ${report.photoData ? `<div class="report-photo"><img src="${report.photoData}" alt="Report photo" style="max-width: 200px; max-height: 200px;"></div>` : ''}
      <div class="report-description">${report.description}</div>
      <div class="report-meta">
        <span>Urgency: ${report.urgency}</span>
        <span>${date}</span>
        <span>${locationHtml}</span>
        ${departmentInfo}
        ${statusInfo}
      </div>
      <div class="report-actions">
        <button class="btn btn-primary send-whatsapp" data-id="${report.id}">
          Escalate via WhatsApp
        </button>
        <button class="btn btn-secondary delete-report" data-id="${report.id}">
          Delete
        </button>
      </div>
    `;
    
    // Add event listeners to buttons
    const sendButton = reportDiv.querySelector('.send-whatsapp');
    const deleteButton = reportDiv.querySelector('.delete-report');
    
    sendButton.addEventListener('click', () => {
      WhatsAppSender.sendReport(report);
    });
    
    deleteButton.addEventListener('click', () => {
      if (confirm('Are you sure you want to delete this report?')) {
        StorageManager.deleteReport(report.id);
        this.renderReports();
      }
    });
    
    return reportDiv;
  }
};

// Initialize queue view when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  QueueView.init();
});

// Make QueueView available globally
window.QueueView = QueueView;