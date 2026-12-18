// Home View
// Manages the main reporting form view

const HomeView = {
  view: null,
  form: null,
  locationData: null,
  photoData: null,
  
  init() {
    this.view = document.getElementById('home-view');
    if (this.view) {
      this.form = document.getElementById('issue-form');
      this.setupEventListeners();
    }
  },
  
  setupEventListeners() {
    // Add location button listener
    const locationBtn = document.getElementById('get-location-btn');
    if (locationBtn) {
      locationBtn.addEventListener('click', () => this.getCurrentLocation());
    }
    
    // Add photo input listener
    const photoInput = document.getElementById('photo-upload');
    if (photoInput) {
      photoInput.addEventListener('change', (e) => this.handlePhotoUpload(e));
    }
    
    // Add clear photo button listener
    const clearPhotoBtn = document.getElementById('clear-photo-btn');
    if (clearPhotoBtn) {
      clearPhotoBtn.addEventListener('click', () => this.clearPhoto());
    }
  },

  getCurrentLocation() {
    const statusElement = document.getElementById('location-status');
    const latElement = document.getElementById('latitude');
    const lngElement = document.getElementById('longitude');
    const mapPreviewContainer = document.getElementById('map-preview-container');
    
    if (!statusElement || !latElement || !lngElement || !mapPreviewContainer) return;
    
    statusElement.textContent = 'Getting location...';
    
    if (!navigator.geolocation) {
      statusElement.textContent = 'Geolocation is not supported by your browser';
      return;
    }
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        
        this.locationData = { lat, lng };
        latElement.value = lat;
        lngElement.value = lng;
        statusElement.textContent = `Location pinned: ${lat.toFixed(6)}, ${lng.toFixed(6)}`;
        
        // Create map preview link
        this.createMapPreview(lat, lng);
      },
      (error) => {
        statusElement.textContent = `Error: ${error.message}`;
      }
    );
  },
  
  createMapPreview(lat, lng) {
    const mapPreviewContainer = document.getElementById('map-preview-container');
    if (!mapPreviewContainer) return;
    
    // Create a simple link preview (degrades gracefully offline)
    const mapLink = document.createElement('a');
    mapLink.href = `https://maps.google.com/?q=${lat},${lng}`;
    mapLink.target = '_blank';
    mapLink.textContent = 'View on Google Maps';
    mapLink.className = 'map-link';
    
    // Clear container and add the link
    mapPreviewContainer.innerHTML = '';
    mapPreviewContainer.appendChild(mapLink);
  },
  
  handlePhotoUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        // Compress image using canvas
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        // Calculate new dimensions (max width 600px)
        const maxWidth = 600;
        const scale = maxWidth / img.width;
        canvas.width = maxWidth;
        canvas.height = img.height * scale;
        
        // Draw and compress
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.6);
        
        this.photoData = dataUrl;
        
        // Update hidden input
        const photoDataInput = document.getElementById('photo-data');
        if (photoDataInput) {
          photoDataInput.value = dataUrl;
        }
        
        // Show preview
        this.showPhotoPreview(dataUrl);
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  },
  
  showPhotoPreview(dataUrl) {
    const previewContainer = document.getElementById('photo-preview-container');
    const clearPhotoBtn = document.getElementById('clear-photo-btn');
    
    if (previewContainer && clearPhotoBtn) {
      previewContainer.innerHTML = `<img src="${dataUrl}" alt="Photo preview" style="max-width: 200px; max-height: 200px; margin-top: 10px;">`;
      clearPhotoBtn.style.display = 'block';
    }
  },
  
  show() {
    if (this.view) {
      this.view.classList.remove('hidden');
      this.view.classList.add('active');
    }
  },
  
  hide() {
    if (this.view) {
      this.view.classList.add('hidden');
      this.view.classList.remove('active');
    }
  },
  
  resetForm() {
    if (this.form) {
      this.form.reset();
      this.locationData = null;
      this.photoData = null;
      
      // Reset location status
      const statusElement = document.getElementById('location-status');
      if (statusElement) {
        statusElement.textContent = 'No location pinned';
      }
      
      // Clear hidden inputs
      const latElement = document.getElementById('latitude');
      const lngElement = document.getElementById('longitude');
      const photoDataInput = document.getElementById('photo-data');
      
      if (latElement) latElement.value = '';
      if (lngElement) lngElement.value = '';
      if (photoDataInput) photoDataInput.value = '';
      
      // Clear map preview
      const mapPreviewContainer = document.getElementById('map-preview-container');
      if (mapPreviewContainer) mapPreviewContainer.innerHTML = '';
      
      // Clear photo preview
      const previewContainer = document.getElementById('photo-preview-container');
      const clearPhotoBtn = document.getElementById('clear-photo-btn');
      
      if (previewContainer) previewContainer.innerHTML = '';
      if (clearPhotoBtn) clearPhotoBtn.style.display = 'none';
    }
  }
};

// Initialize home view when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  HomeView.init();
});

// Make HomeView available globally
window.HomeView = HomeView;