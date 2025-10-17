import { useState, useEffect } from 'react';
import { toast } from 'sonner';

const LoginScreen = () => {
  const [cpfOrCns, setCpfOrCns] = useState('');
  const [password, setPassword] = useState('');
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    setTimeout(() => setFadeIn(true), 100);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!cpfOrCns || !password) {
      toast.error('Por favor, preencha todos os campos');
      return;
    }

    // Credenciais válidas: CPF/CNS: 123, Senha: technosus2025
    if (cpfOrCns === '123' && password === 'technosus2025') {
      toast.success('Login realizado com sucesso!');
      setTimeout(() => {
        // Salvar estado de autenticação
        localStorage.setItem('technosus_authenticated', 'true');
        localStorage.setItem('technosus_user', cpfOrCns);
        window.location.reload(); // Recarregar para ir ao dashboard
      }, 1000);
    } else {
      toast.error('CPF/CNS ou senha incorretos');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 animate-gradient">
      <div className={`flex-1 flex items-center justify-center px-4 py-12 transition-opacity duration-700 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
        <div className="w-full max-w-md">
          {/* Logo and Title */}
          <div className="text-center mb-8">
            <img
              src="https://img.freepik.com/vetores-premium/design-de-logotipo-de-saude-moderna-com-cruz-medica-e-saude_375081-2244.jpg"
              alt="TechnoSUS Logo"
              className="w-20 h-20 mx-auto mb-4 drop-shadow-xl rounded-xl"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                const fallback = document.createElement('div');
                fallback.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" class="w-20 h-20 mx-auto mb-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-1.99.9-1.99 2L3 19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 11h-4v4h-4v-4H6v-4h4V6h4v4h4v4z"/></svg>';
                e.currentTarget.parentNode?.appendChild(fallback.firstChild!);
              }}
            />
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              TECHNOSUS
            </h1>
            <p className="text-white/80 text-sm md:text-base">
              Acesse sua conta
            </p>
          </div>

          {/* Login Form */}
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="cpfOrCns"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  CPF ou Cartão SUS (CNS)
                </label>
                <input
                  type="text"
                  id="cpfOrCns"
                  value={cpfOrCns}
                  onChange={(e) => setCpfOrCns(e.target.value)}
                  placeholder="000.000.000-00"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Senha
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Digite sua senha"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="ml-2 text-gray-600">Lembrar-me</span>
                </label>
                <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
                  Esqueceu a senha?
                </a>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
              >
                Entrar
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Não tem uma conta?{' '}
                <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
                  Cadastre-se
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-6 text-center">
        <p className="text-white/90 text-sm">
          © 2025 TechnoSUS | Tecnologia a serviço do cidadão.
        </p>
      </footer>
    </div>
  );
};

export default LoginScreen;
