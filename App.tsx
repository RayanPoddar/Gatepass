import { RouterProvider } from 'react-router';
import { router } from './routes';
import { GatePassProvider } from './context/GatePassContext';
import { Toaster } from 'sonner';

function App() {
  return (
    <GatePassProvider>
      <RouterProvider router={router} />
      <Toaster position="top-right" richColors />
    </GatePassProvider>
  );
}

export default App;
