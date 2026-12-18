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
      description: formData.get('description')
    };
    
    // Validate form data
    if (!this.validateForm(report)) {
      return;
    }
    
    // Save report
    const reportId = StorageManager.saveReport(report);
    
    if (reportId) {
      // Show success message
      alert('Report saved successfully!');
      
      // Reset form
      this.form.reset();
    } else {
      // Show error message
      alert('Error saving report. Please try again.');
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
  }
};

// Initialize form handler when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  FormHandler.init();
});

// Make FormHandler available globally
window.FormHandler = FormHandler;