import React from 'react';
import './App.css';
import AppRoutes from './routes/AppRoutes';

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
