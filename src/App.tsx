import { BrowserRouter } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { AppRoutes } from '@/routes/AppRoutes';
import { ScrollToHash } from '@/components/ScrollToHash';

function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <AppShell>
        <AppRoutes />
      </AppShell>
    </BrowserRouter>
  );
}

export default App;
