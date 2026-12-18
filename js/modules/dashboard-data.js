// Dashboard Data Module
// Provides sample data for the governance dashboard
// Focused on Ilorin LGAs: Ilorin West, Ilorin East, Ilorin South, Asa, Moro

const DashboardData = {
  // Sample statistics for the dashboard
  stats: {
    totalIssues: 142,
    pending: 58,
    inProgress: 32,
    resolved: 52
  },
  
  // Sample data by LGA
  lgaData: [
    { name: 'Ilorin West', issues: 42, color: '#2E7D32' },
    { name: 'Ilorin East', issues: 38, color: '#4CAF50' },
    { name: 'Ilorin South', issues: 26, color: '#81C784' },
    { name: 'Asa', issues: 21, color: '#A5D6A7' },
    { name: 'Moro', issues: 15, color: '#C8E6C9' }
  ],
  
  // Sample recent reports
  recentReports: [
    {
      id: 'KW-2026-001',
      category: 'Roads',
      lga: 'Ilorin West',
      date: '2026-03-15',
      status: 'Resolved'
    },
    {
      id: 'KW-2026-002',
      category: 'Drainage',
      lga: 'Ilorin East',
      date: '2026-03-14',
      status: 'In Progress'
    },
    {
      id: 'KW-2026-003',
      category: 'Electricity',
      lga: 'Ilorin South',
      date: '2026-03-14',
      status: 'Pending'
    },
    {
      id: 'KW-2026-004',
      category: 'Water Supply',
      lga: 'Asa',
      date: '2026-03-13',
      status: 'Resolved'
    },
    {
      id: 'KW-2026-005',
      category: 'Waste Management',
      lga: 'Moro',
      date: '2026-03-12',
      status: 'In Progress'
    },
    {
      id: 'KW-2026-006',
      category: 'Roads',
      lga: 'Ilorin West',
      date: '2026-03-12',
      status: 'Pending'
    },
    {
      id: 'KW-2026-007',
      category: 'Health Facility',
      lga: 'Ilorin East',
      date: '2026-03-11',
      status: 'Resolved'
    },
    {
      id: 'KW-2026-008',
      category: 'Education Facility',
      lga: 'Ilorin South',
      date: '2026-03-10',
      status: 'In Progress'
    }
  ],
  
  // Get dashboard statistics
  getStats() {
    return this.stats;
  },
  
  // Get data by LGA
  getLgaData() {
    return this.lgaData;
  },
  
  // Get recent reports
  getRecentReports() {
    return this.recentReports;
  },
  
  // Get status class for styling
  getStatusClass(status) {
    switch (status) {
      case 'Pending':
        return 'status-pending';
      case 'In Progress':
        return 'status-progress';
      case 'Resolved':
        return 'status-resolved';
      default:
        return '';
    }
  }
};

// Make DashboardData available globally
window.DashboardData = DashboardData;