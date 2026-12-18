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
    
    // Save report using CloudSync if available, otherwise use StorageManager
    let savePromise;
    if (typeof CloudSync !== 'undefined') {
      savePromise = CloudSync.saveReport(report);
    } else {
      const reportId = StorageManager.saveReport(report);
      savePromise = Promise.resolve({ localId: reportId, firestoreId: null });
    }
    
    savePromise.then(result => {
      // Show success message
      alert('Report saved successfully!');
      
      // Reset form and HomeView
      this.form.reset();
      if (typeof HomeView !== 'undefined' && HomeView.resetForm) {
        HomeView.resetForm();
      }
    }).catch(error => {
      // Show error message
      alert('Error saving report. Please try again.');
      console.error('Error saving report:', error);
    });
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