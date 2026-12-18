// WhatsApp Bot Server
// Handles incoming WhatsApp messages via Twilio Sandbox webhook

require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Generate tracking ID
function generateTrackingId() {
  const prefix = 'KW';
  const year = new Date().getFullYear().toString().substr(2);
  const randomNum = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `${prefix}-${year}-${randomNum}`;
}

// Parse incoming WhatsApp message
function parseMessage(body) {
  const message = body.Body || '';
  const from = body.From || '';
  
  // Handle HELP command
  if (message.toUpperCase() === 'HELP') {
    return { command: 'HELP' };
  }
  
  // Parse "LGA | Category | Description" format
  const parts = message.split('|').map(part => part.trim());
  
  if (parts.length >= 3) {
    return {
      command: 'REPORT',
      lga: parts[0],
      category: parts[1],
      description: parts.slice(2).join(' | ')
    };
  }
  
  // If not in expected format, treat as general message
  return {
    command: 'GENERAL',
    message: message
  };
}

// Validate report data
function validateReport(data) {
  const kwaraLgas = [
    'Asa', 'Baruten', 'Edu', 'Ekiti', 'Ifelodun', 'Ilorin East', 
    'Ilorin South', 'Ilorin West', 'Irepodun', 'Isin', 'Kaiama', 
    'Moro', 'Offa', 'Oke-Ero', 'Oyun', 'Patigi'
  ];
  
  if (!data.lga || !kwaraLgas.includes(data.lga)) {
    return { valid: false, error: `Invalid LGA. Please use one of: ${kwaraLgas.join(', ')}` };
  }
  
  if (!data.category) {
    return { valid: false, error: 'Category is required' };
  }
  
  if (!data.description || data.description.length < 10) {
    return { valid: false, error: 'Description must be at least 10 characters' };
  }
  
  return { valid: true };
}

// Generate help message
function generateHelpMessage() {
  const kwaraLgas = [
    'Asa', 'Baruten', 'Edu', 'Ekiti', 'Ifelodun', 'Ilorin East', 
    'Ilorin South', 'Ilorin West', 'Irepodun', 'Isin', 'Kaiama', 
    'Moro', 'Offa', 'Oke-Ero', 'Oyun', 'Patigi'
  ];
  
  return `KwaraWatch WhatsApp Bot Help:\n\n` +
    `To report an issue, send a message in this format:\n` +
    `LGA | Category | Description\n\n` +
    `Example: Ilorin West | Roads | Potholes on Main Street\n\n` +
    `Available LGAs:\n${kwaraLgas.join(', ')}\n\n` +
    `Categories: Roads, Drainage, Electricity, Water Supply, Waste Management, Health Facility, Education Facility, Security, Other\n\n` +
    `Send HELP to see this message again.`;
}

// Webhook endpoint for Twilio WhatsApp Sandbox
app.post('/whatsapp', async (req, res) => {
  try {
    const parsedMessage = parseMessage(req.body);
    
    let responseMessage = '';
    
    switch (parsedMessage.command) {
      case 'HELP':
        responseMessage = generateHelpMessage();
        break;
        
      case 'REPORT':
        // Validate the report
        const validation = validateReport(parsedMessage);
        
        if (!validation.valid) {
          responseMessage = `Error: ${validation.error}\n\nSend HELP for instructions.`;
        } else {
          // In a real implementation, we would save to Firestore here
          const trackingId = generateTrackingId();
          
          responseMessage = `Thank you for your report!\n\n` +
            `Tracking ID: ${trackingId}\n` +
            `LGA: ${parsedMessage.lga}\n` +
            `Category: ${parsedMessage.category}\n\n` +
            `Your report has been submitted and will be reviewed by the appropriate authorities.`;
        }
        break;
        
      case 'GENERAL':
      default:
        responseMessage = `Welcome to KwaraWatch!\n\n` +
          `To report an issue, send a message in this format:\n` +
          `LGA | Category | Description\n\n` +
          `Example: Ilorin West | Roads | Potholes on Main Street\n\n` +
          `Send HELP for detailed instructions.`;
        break;
    }
    
    // Respond to Twilio
    res.writeHead(200, { 'Content-Type': 'text/xml' });
    res.end(`<Response><Message>${responseMessage}</Message></Response>`);
    
  } catch (error) {
    console.error('Error processing webhook:', error);
    
    // Respond with error message
    res.writeHead(200, { 'Content-Type': 'text/xml' });
    res.end(`<Response><Message>Sorry, there was an error processing your message. Please try again later.</Message></Response>`);
  }
});

// Start server
app.listen(port, () => {
  console.log(`KwaraWatch WhatsApp bot server running on port ${port}`);
});

module.exports = app;