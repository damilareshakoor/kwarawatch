// Form Handler Module
// Manages the issue reporting form and validation

const FormHandler = {
  form: null,
  
  init() {
    this.form = document.getElementById('issue-form');
    if (this.form) {
      this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }
  },
  
  handleSubmit(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this.form);
    const report = {
      category: formData.get('category'),
      lga: formData.get('lga'),
      urgency: formData.get('urgency'),
      description: formData.get('description'),
      latitude: formData.get('latitude'),
      longitude: formData.get('longitude'),
      photoData: formData.get('photoData')
    };
    
    // Validate form data
    if (!this.validateForm(report)) {
      return;
    }
    
    // Generate tracking ID and assign department
    const trackingId = DepartmentRouting.generateTrackingId();
    const department = DepartmentRouting.getDepartment(report.category);
    const status = navigator.onLine ? "Dispatched" : "Queued (Offline)";
    
    // Add tracking info to report
    report.trackingId = trackingId;
    report.department = department;
    report.status = status;
    report.timestamp = new Date().toISOString();
    
    if (navigator.onLine) {
      // Online - show confirmation receipt
      this.showOnlineConfirmation(report, department, trackingId);
    } else {
      // Offline - save to queue
      const reportId = StorageManager.saveReport(report);
      this.showOfflineConfirmation(department);
    }
  },
  
  validateForm(report) {
    if (!report.category || !report.lga || !report.urgency || !report.description) {
      alert('Please fill in all fields.');
      return false;
    }
    
    if (report.description.length < 10) {
      alert('Description must be at least 10 characters long.');
      return false;
    }
    
    return true;
  },
  
  showOnlineConfirmation(report, department, trackingId) {
    // Create confirmation receipt
    const receiptHtml = `
      <div class="confirmation-receipt">
        <h3>Report Dispatched Successfully</h3>
        <div class="receipt-details">
          <p><strong>Tracking ID:</strong> ${trackingId}</p>
          <p><strong>Assigned Department:</strong> ${department}</p>
          <p><strong>LGA:</strong> ${report.lga}</p>
          <p><strong>Category:</strong> ${report.category}</p>
          <p><strong>Timestamp:</strong> ${new Date(report.timestamp).toLocaleString()}</p>
          <p><strong>Status:</strong> Dispatched — Escalation Notice Sent</p>
        </div>
        <div class="receipt-actions">
          <a href="https://wa.me/?text=${DepartmentRouting.formatWhatsAppMessage(report, department, trackingId)}" 
             target="_blank" class="btn btn-primary">
            Send Escalation via WhatsApp
          </a>
          <button type="button" class="btn btn-secondary" id="new-report-btn">
            Submit Another Report
          </button>
        </div>
      </div>
    `;
    
    // Replace form with confirmation
    const formContainer = this.form.closest('.container');
    formContainer.innerHTML = receiptHtml;
    
    // Add event listener for new report button
    document.getElementById('new-report-btn').addEventListener('click', () => {
      // Reload the page to show fresh form
      window.location.reload();
    });
  },
  
  showOfflineConfirmation(department) {
    // Show offline message
    const message = `You are offline. Report queued for ${department} and ready to send when connected.`;
    alert(message);
    
    // Reset form
    this.form.reset();
    if (typeof HomeView !== 'undefined' && HomeView.resetForm) {
      HomeView.resetForm();
    }
  }
};

// Initialize form handler when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  FormHandler.init();
});

// Make FormHandler available globally
window.FormHandler = FormHandler;