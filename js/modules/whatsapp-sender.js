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
    return `KWARAWATCH REPORT\n\n` +
           `ID: ${report.id}\n` +
           `Date: ${date}\n` +
           `Category: ${report.category}\n` +
           `LGA: ${report.lga}\n` +
           `Urgency: ${report.urgency}\n\n` +
           `Description:\n${report.description}\n\n` +
           `Submitted via KwaraWatch`;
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