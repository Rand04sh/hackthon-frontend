
import { useEffect } from 'react';
import AppRoutes from './routes/AppRoutes';
import FloatingAssistant from './components/common/FloatingAssistant';
import { refreshSession } from './services/propertyStore';

export default function App() {
  useEffect(() => {
    void refreshSession();
  }, []);

  return (
    <>
      <AppRoutes />
      <FloatingAssistant />
    </>
  );
}
