// Storage Manager Module
// Handles localStorage operations for saving and retrieving reports

const StorageManager = {
  STORAGE_KEY: 'kwarawatch_reports',
  
  // Save a report to localStorage
  saveReport(report) {
    try {
      const reports = this.getReports();
      report.id = this.generateId();
      report.timestamp = new Date().toISOString();
      reports.push(report);
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(reports));
      return report.id;
    } catch (error) {
      console.error('Error saving report:', error);
      return null;
    }
  },
  
  // Get all reports from localStorage
  getReports() {
    try {
      const reports = localStorage.getItem(this.STORAGE_KEY);
      return reports ? JSON.parse(reports) : [];
    } catch (error) {
      console.error('Error retrieving reports:', error);
      return [];
    }
  },
  
  // Delete a report by ID
  deleteReport(id) {
    try {
      const reports = this.getReports();
      const filteredReports = reports.filter(report => report.id !== id);
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(filteredReports));
      return true;
    } catch (error) {
      console.error('Error deleting report:', error);
      return false;
    }
  },
  
  // Clear all reports
  clearAllReports() {
    try {
      localStorage.removeItem(this.STORAGE_KEY);
      return true;
    } catch (error) {
      console.error('Error clearing reports:', error);
      return false;
    }
  },
  
  // Generate a unique ID for reports
  generateId() {
    return 'report_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  },
  
  // Get report count
  getReportCount() {
    return this.getReports().length;
  }
};

// Make StorageManager available globally
window.StorageManager = StorageManager;