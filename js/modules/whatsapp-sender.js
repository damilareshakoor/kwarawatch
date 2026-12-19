// WhatsApp Sender Module
// Handles sharing reports via WhatsApp

const WhatsAppSender = {
  // Send a report via WhatsApp
  sendReport(report) {
    const message = this.formatReportMessage(report);
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/?text=${encodedMessage}`;
    
    // Open WhatsApp in a new tab
    window.open(whatsappUrl, '_blank');
  },
  
  // Format the report message for WhatsApp
  formatReportMessage(report) {
    const date = new Date(report.timestamp).toLocaleDateString();
    
    // Build base message
    let message = `KWARAWATCH REPORT\n\n` +
                  `ID: ${report.id}\n` +
                  `Date: ${date}\n` +
                  `Category: ${report.category}\n` +
                  `LGA: ${report.lga}\n` +
                  `Urgency: ${report.urgency}\n`;
    
    // Add department info if available
    if (report.department) {
      message += `Department: ${report.department}\n`;
    }
    
    // Add tracking ID if available
    if (report.trackingId) {
      message += `Tracking ID: ${report.trackingId}\n`;
    }
    
    message += `\nDescription:\n${report.description}\n\n` +
               `Submitted via KwaraWatch`;
               
    return message;
  },
  
  // Send a test message via WhatsApp (for simulator)
  sendTestMessage(message) {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  }
};

// Make WhatsAppSender available globally
window.WhatsAppSender = WhatsAppSender;