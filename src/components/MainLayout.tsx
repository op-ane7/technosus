import { ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Home, 
  Calendar, 
  Syringe, 
  Pill, 
  MapPin, 
  LogOut,
  Moon,
  Sun,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { useTheme } from '../hooks/useTheme';
import ChatBot from './ChatBot';

interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isDarkMode, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const userName = localStorage.getItem('technosus_user') || 'Usuário';

  const handleLogout = () => {
    localStorage.removeItem('technosus_authenticated');
    localStorage.removeItem('technosus_user');
    toast.success('Logout realizado com sucesso!');
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  };

  const menuItems = [
    { path: '/', icon: Home, label: 'Início' },
    { path: '/agendamentos', icon: Calendar, label: 'Agendamentos' },
    { path: '/vacinacao', icon: Syringe, label: 'Vacinação' },
    { path: '/remedios', icon: Pill, label: 'Remédios' },
    { path: '/buscar-unidade', icon: MapPin, label: 'Buscar Unidade' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-40 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <img
              src="https://img.freepik.com/vetores-premium/design-de-logotipo-de-saude-moderna-com-cruz-medica-e-saude_375081-2244.jpg"
              alt="TechnoSUS"
              className="w-10 h-10 rounded-lg cursor-pointer"
              onClick={() => navigate('/')}
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                const fallback = document.createElement('div');
                fallback.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" class="w-10 h-10 text-blue-600 dark:text-blue-400" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-1.99.9-1.99 2L3 19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 11h-4v4h-4v-4H6v-4h4V6h4v4h4v4z"/></svg>';
                e.currentTarget.parentNode?.appendChild(fallback.firstChild!);
              }}
            />
            <div>
              <h1 className="text-xl font-bold text-blue-600 dark:text-blue-400 cursor-pointer" onClick={() => navigate('/')}>
                TECHNOSUS
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">CPF/CNS: {userName}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              title={isDarkMode ? 'Modo Claro' : 'Modo Escuro'}
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span className="hidden md:inline text-sm">Sair</span>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
            <nav className="px-4 py-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.path}
                    onClick={() => {
                      navigate(item.path);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive(item.path)
                        ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        )}
      </header>

      {/* Desktop Sidebar */}
      <div className="max-w-7xl mx-auto px-4 py-6 flex gap-6">
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <nav className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-4 sticky top-24">
            <div className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive(item.path)
                        ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          {children}
        </main>
      </div>

      {/* ChatBot */}
      <ChatBot />

      {/* Footer */}
      <footer className="mt-16 py-6 text-center bg-white dark:bg-gray-800 border-t dark:border-gray-700 transition-colors duration-300">
        <p className="text-gray-600 dark:text-gray-400 text-sm">
          © 2025 TechnoSUS | Tecnologia a serviço do cidadão.
        </p>
      </footer>
    </div>
  );
};

export default MainLayout;
