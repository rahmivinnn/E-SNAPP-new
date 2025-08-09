// Mobile utilities without Capacitor dependencies for now
// Will be enhanced after Capacitor plugins are properly installed

// Initialize Capacitor plugins (simplified version)
export const initializeCapacitor = async () => {
  try {
    // Check if running in Capacitor environment
    if ((window as any).Capacitor) {
      console.log('Running in Capacitor environment');
      // Capacitor-specific initialization will be added after plugins are installed
    } else {
      console.log('Running in web browser');
    }
    
    console.log('Mobile app initialized successfully');
  } catch (error) {
    console.error('Error initializing mobile app:', error);
  }
};

// Utility functions for mobile features (simplified version)
export const mobileUtils = {
  // Haptic feedback (placeholder)
  vibrate: async () => {
    try {
      if (navigator.vibrate) {
        navigator.vibrate(100);
      }
    } catch (error) {
      console.log('Haptics not available:', error);
    }
  },
  
  // Check if running on mobile
  isMobile: () => {
    return window.innerWidth <= 768 || /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  },
  
  // Check if running in Capacitor
  isCapacitor: () => {
    return !!(window as any).Capacitor;
  },
  
  // Get device info
  getDeviceInfo: () => {
    return {
      userAgent: navigator.userAgent,
      platform: navigator.platform,
      screenWidth: window.screen.width,
      screenHeight: window.screen.height,
      isMobile: mobileUtils.isMobile(),
      isCapacitor: mobileUtils.isCapacitor()
    };
  }
};