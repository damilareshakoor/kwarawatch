// Cloud Sync Module
// Handles synchronization with Firebase Firestore and localStorage offline queue

const CloudSync = {
  db: null,
  isInitialized: false,
  
  // Placeholder firebaseConfig - to be replaced with actual config
  firebaseConfig: {
    apiKey: "AIzaSyCnwGjh1J-lTplMjpCM9pBDFpr_h1nyUJg",
    authDomain: "kwarawatch-94f2a.firebaseapp.com",
    projectId: "kwarawatch-94f2a",
    storageBucket: "kwarawatch-94f2a.firebasestorage.app",
    messagingSenderId: "760257374242",
    appId: "1:760257374242:web:934a5fe2272551014c027b",
    measurementId: "G-NNJ9FBGXZZ"
  },
  
  init() {
    // Try to initialize Firebase
    if (typeof firebase !== 'undefined' && firebase.initializeApp) {
      try {
        // Initialize Firebase
        firebase.initializeApp(this.firebaseConfig);
        this.db = firebase.firestore();
        this.isInitialized = true;
        console.log('Firebase initialized successfully');
      } catch (error) {
        console.warn('Firebase initialization failed:', error);
        this.isInitialized = false;
      }
    } else {
      console.warn('Firebase not available, using localStorage only');
    }
    
    // Set up online/offline event listeners
    window.addEventListener('online', () => {
      console.log('Browser is online, syncing queued reports');
      this.syncQueuedReports();
    });
  },
  
  // Save a report to localStorage and optionally to Firestore
  saveReport(report) {
    return new Promise((resolve, reject) => {
      try {
        // Always save to localStorage first (offline-first)
        const localId = StorageManager.saveReport(report);
        
        if (localId) {
          report.localId = localId;
          
          // Try to save to Firestore if online and initialized
          if (this.isInitialized && navigator.onLine) {
            this.saveToFirestore(report)
              .then(firestoreId => {
                // Update localStorage with Firestore ID
                const reports = StorageManager.getReports();
                const updatedReports = reports.map(r => 
                  r.id === localId ? {...r, firestoreId} : r
                );
                localStorage.setItem(StorageManager.STORAGE_KEY, JSON.stringify(updatedReports));
                
                resolve({ localId, firestoreId });
              })
              .catch(error => {
                console.warn('Failed to save to Firestore, keeping in localStorage:', error);
                resolve({ localId, firestoreId: null });
              });
          } else {
            resolve({ localId, firestoreId: null });
          }
        } else {
          reject(new Error('Failed to save report to localStorage'));
        }
      } catch (error) {
        reject(error);
      }
    });
  },
  
  // Save a report to Firestore
  async saveToFirestore(report) {
    if (!this.isInitialized) {
      throw new Error('Firebase not initialized');
    }
    
    try {
      const docRef = await this.db.collection('reports').add({
        ...report,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      });
      
      console.log('Report saved to Firestore with ID:', docRef.id);
      return docRef.id;
    } catch (error) {
      console.error('Error saving report to Firestore:', error);
      throw error;
    }
  },
  
  // Sync all queued reports from localStorage to Firestore
  async syncQueuedReports() {
    if (!this.isInitialized || !navigator.onLine) {
      return;
    }
    
    try {
      const reports = StorageManager.getReports();
      const unsyncedReports = reports.filter(report => !report.firestoreId);
      
      if (unsyncedReports.length === 0) {
        console.log('No reports to sync');
        return;
      }
      
      console.log(`Syncing ${unsyncedReports.length} reports to Firestore`);
      
      // Sync each report
      for (const report of unsyncedReports) {
        try {
          const firestoreId = await this.saveToFirestore(report);
          
          // Update localStorage with Firestore ID
          const updatedReports = StorageManager.getReports().map(r => 
            r.id === report.id ? {...r, firestoreId} : r
          );
          localStorage.setItem(StorageManager.STORAGE_KEY, JSON.stringify(updatedReports));
          
          console.log(`Report ${report.id} synced with Firestore ID: ${firestoreId}`);
        } catch (error) {
          console.warn(`Failed to sync report ${report.id}:`, error);
        }
      }
      
      console.log('Finished syncing reports');
    } catch (error) {
      console.error('Error syncing reports:', error);
    }
  },
  
  // Get all reports from Firestore (with localStorage fallback)
  async getAllReports() {
    if (this.isInitialized) {
      try {
        const snapshot = await this.db.collection('reports')
          .orderBy('createdAt', 'desc')
          .get();
        
        const reports = [];
        snapshot.forEach(doc => {
          reports.push({
            id: doc.id,
            ...doc.data()
          });
        });
        
        return reports;
      } catch (error) {
        console.warn('Failed to fetch reports from Firestore, falling back to localStorage:', error);
      }
    }
    
    // Fallback to localStorage
    return StorageManager.getReports();
  }
};

// Initialize CloudSync when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  CloudSync.init();
});

// Make CloudSync available globally
window.CloudSync = CloudSync;