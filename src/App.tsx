import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import SplashScreen from './components/SplashScreen';
import LoginScreen from './components/LoginScreen';
import Dashboard from './components/Dashboard';
import MainLayout from './components/MainLayout';
import Agendamentos from './pages/Agendamentos';
import Vacinacao from './pages/Vacinacao';
import Remedios from './pages/Remedios';
import BuscarUnidade from './pages/BuscarUnidade';

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Verificar se o usuário está autenticado
    const authenticated = localStorage.getItem('technosus_authenticated') === 'true';
    setIsAuthenticated(authenticated);

    // Timer para splash screen
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // Se ainda está no splash, mostrar splash
  if (showSplash) {
    return <SplashScreen />;
  }

  // Se não autenticado, mostrar login
  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  // Se autenticado, mostrar rotas com layout
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/agendamentos" element={<Agendamentos />} />
          <Route path="/vacinacao" element={<Vacinacao />} />
          <Route path="/remedios" element={<Remedios />} />
          <Route path="/buscar-unidade" element={<BuscarUnidade />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
