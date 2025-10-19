import './App.css';
import AppRoutes from './routes/AppRoutes';
import { AuthProvider } from './contexts/AuthContext';

function App() {
  return (
    <AuthProvider>
      <main className="flex-grow bg-gray-50">
        <AppRoutes />
      </main>
    </AuthProvider>
  );
}

export default App;
