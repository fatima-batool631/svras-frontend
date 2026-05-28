import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';

const ScanContext = createContext(null);

export const ScanProvider = ({ children }) => {
  const { token } = useAuth();
  const [lastScanId, setLastScanId] = useState(null);

  useEffect(() => {
    if (!token) {
      setLastScanId(null);
    }
  }, [token]);

  const setScan = useCallback((scanId) => {
    setLastScanId(scanId);
  }, []);

  const clearScan = useCallback(() => {
    setLastScanId(null);
  }, []);

  return (
    <ScanContext.Provider value={{ lastScanId, setScan, clearScan }}>
      {children}
    </ScanContext.Provider>
  );
};

export const useScan = () => {
  const context = useContext(ScanContext);
  if (!context) {
    throw new Error('useScan must be used within a ScanProvider');
  }
  return context;
};
