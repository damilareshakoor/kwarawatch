// Department Routing Module
// Maps issue categories to government departments

const DepartmentRouting = {
  // Category to department mapping
  departmentMap: {
    'Roads': 'Kwara State Ministry of Works & Transport',
    'Drainage': 'Kwara State Ministry of Environment',
    'Electricity': 'Kwara State Ministry of Energy / IBEDC Liaison Desk',
    'Water Supply': 'Kwara State Ministry of Water Resources / Water Corporation',
    'Waste Management': 'Kwara State Environmental Protection Agency (KWEPA)',
    'Health Facility': 'Kwara State Ministry of Health',
    'Education Facility': 'Kwara State Ministry of Education & Human Capital Development',
    'Security': 'Kwara State Security Operations Desk',
    'Other': 'Kwara State Civic Response Unit'
  },

  // Get department for a category
  getDepartment(category) {
    return this.departmentMap[category] || this.departmentMap['Other'];
  },

  // Generate tracking ID
  generateTrackingId() {
    const year = new Date().getFullYear();
    const randomId = Math.floor(1000 + Math.random() * 9000);
    return `KW-${year}-${randomId}`;
  },

  // Format WhatsApp message for a department
  formatWhatsAppMessage(report, department, trackingId) {
    const message = "ESCALATION NOTICE\n" +
      "Tracking ID: " + trackingId + "\n" +
      "Department: " + department + "\n" +
      "Category: " + report.category + "\n" +
      "LGA: " + report.lga + "\n" +
      "Urgency: " + report.urgency + "\n" +
      "Description: " + report.description + "\n" +
      "Timestamp: " + new Date().toLocaleString() + "\n\n" +
      "Location: " + (report.latitude && report.longitude ? 
        "https://maps.google.com/?q=" + report.latitude + "," + report.longitude : 
        "Not provided") + "\n\n" +
      "Please acknowledge receipt and advise on resolution timeline.";

    return encodeURIComponent(message);
  }
};

// Make DepartmentRouting available globally
window.DepartmentRouting = DepartmentRouting;