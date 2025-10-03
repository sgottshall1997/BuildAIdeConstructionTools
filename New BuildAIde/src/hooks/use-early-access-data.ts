import earlyAccessData from '../data/early-access-data.json';

export const useEarlyAccessData = () => {
  // Get current path from window.location
  const currentPath = window.location.pathname;
  
  // Get data for current path, fallback to default if not found
  const data = earlyAccessData[currentPath as keyof typeof earlyAccessData] || earlyAccessData.default;
  
  return data;
};
