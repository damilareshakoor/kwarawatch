# KwaraWatch

KwaraWatch is a civic issue reporting platform designed for Ilorin, Kwara State, Nigeria. This prototype enables residents to report issues in their community, even when offline, and share them via WhatsApp.

## Features

- **Mobile-First Design**: Clean, responsive UI optimized for mobile devices
- **Offline-First**: Save reports locally when offline, sync when online
- **WhatsApp Integration**: One-tap sharing of reports via WhatsApp
- **WhatsApp Bot Simulator**: Test reporting workflow in a chat interface
- **Governance Dashboard**: View sample data on issue statistics by LGA
- **Progressive Web App**: Installable on mobile devices, works offline

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)

### Running Locally

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Start reporting issues!

### Deployment

This is a static site that can be deployed to:
- GitHub Pages
- Netlify
- Vercel
- Any static hosting provider

Simply upload all files to your hosting provider.

## Technical Overview

### Core Technologies

- **HTML5**: Semantic markup and PWA features
- **CSS3**: Responsive design and modern styling
- **Vanilla JavaScript**: No frameworks, lightweight and fast
- **localStorage**: Client-side data persistence
- **Service Worker**: Offline support and caching

### File Structure

```
kwarawatch/
├── index.html                 # Main entry point
├── manifest.json              # PWA manifest
├── sw.js                      # Service worker
├── assets/
│   └── icons/
│       └── icon.svg           # App icon
├── css/
│   └── styles.css             # All styling
├── js/
│   ├── app.js                 # Main application logic
│   ├── components/            # UI components
│   │   ├── offline-indicator.js
│   │   └── whatsapp-chat.js
│   ├── modules/              # Functional modules
│   │   ├── form-handler.js
│   │   ├── storage-manager.js
│   │   ├── whatsapp-sender.js
│   │   └── dashboard-data.js
│   └── views/                 # View controllers
│       ├── home-view.js
│       ├── queue-view.js
│       ├── whatsapp-view.js
│       └── dashboard-view.js
└── README.md                  # This file
```

### Sample Data

The dashboard includes sample data for Ilorin LGAs:
- Ilorin West
- Ilorin East
- Ilorin South
- Asa
- Moro

Issue categories include:
- Roads
- Drainage
- Electricity
- Water Supply
- Waste Management
- Health Facility
- Education Facility
- Security
- Other

## Usage

1. **Report an Issue**: Fill out the form with issue details and save
2. **View Saved Reports**: Check the "Queue" tab to see saved reports
3. **Share via WhatsApp**: Click "Send via WhatsApp" to share a report
4. **Test WhatsApp Bot**: Use the "WhatsApp Bot" tab to simulate WhatsApp interactions
5. **View Dashboard**: See sample governance data in the "Dashboard" tab

## Development

### Adding New Features

1. Follow the existing modular structure
2. Place UI components in `js/components/`
3. Place functional modules in `js/modules/`
4. Place view controllers in `js/views/`

### Customization

- Colors can be changed in `css/styles.css` (see `:root` variables)
- Sample data is in `js/modules/dashboard-data.js`
- Form options can be modified in `index.html`

## Browser Support

This application works in all modern browsers:
- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## Contributing

This is a solo hackathon prototype, but contributions are welcome!

## License

This project is open source and available under the MIT License.

## Acknowledgments

- Built with HTML, CSS, and vanilla JavaScript
- Uses localStorage for data persistence
- Implements a service worker for offline support
- Designed for Ilorin, Kwara State, Nigeria communities

## About

This prototype was built for a hackathon focused on Governance & Impact themes. It demonstrates how technology can empower citizens to participate in local governance and improve their communities.

---

Made with ❤️ for Ilorin, Kwara State