import { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { toast } from 'sonner';

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: 'Olá! Sou o assistente virtual do TechnoSUS. Como posso ajudá-lo?',
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');

  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    // Respostas programadas baseadas em palavras-chave
    if (lowerMessage.includes('agendamento') || lowerMessage.includes('agendar') || lowerMessage.includes('consulta')) {
      return 'Para agendar consultas, acesse a seção "Agendamentos" no menu principal. Lá você pode marcar, visualizar e cancelar suas consultas.';
    }
    
    if (lowerMessage.includes('vacina') || lowerMessage.includes('vacinação')) {
      return 'Acesse a seção "Vacinação" para ver seu histórico de vacinas e campanhas disponíveis. Mantenha sua carteira de vacinação sempre atualizada!';
    }
    
    if (lowerMessage.includes('remédio') || lowerMessage.includes('medicamento') || lowerMessage.includes('farmácia')) {
      return 'Na seção "Remédios", você pode buscar medicamentos disponíveis nas farmácias populares e verificar a disponibilidade na sua região.';
    }
    
    if (lowerMessage.includes('unidade') || lowerMessage.includes('posto') || lowerMessage.includes('ubs')) {
      return 'Use a seção "Buscar Unidade" para encontrar postos de saúde, UBS e hospitais próximos à sua localização. Você pode ver horários e serviços disponíveis.';
    }
    
    if (lowerMessage.includes('exame') || lowerMessage.includes('resultado')) {
      return 'Seus exames e resultados estão disponíveis na aba "Exames" do painel principal. Você receberá notificações quando novos resultados estiverem disponíveis.';
    }
    
    if (lowerMessage.includes('cpf') || lowerMessage.includes('cns') || lowerMessage.includes('cartão sus')) {
      return 'Seu CPF ou Cartão SUS (CNS) é utilizado para identificação no sistema. Mantenha seus dados sempre atualizados no seu perfil.';
    }
    
    if (lowerMessage.includes('senha') || lowerMessage.includes('login') || lowerMessage.includes('acesso')) {
      return 'Para redefinir sua senha, clique em "Esqueceu a senha?" na tela de login. Um link de recuperação será enviado para seu e-mail cadastrado.';
    }
    
    if (lowerMessage.includes('horário') || lowerMessage.includes('funcionamento')) {
      return 'Os horários de atendimento variam por unidade. Use a função "Buscar Unidade" para verificar o horário de funcionamento de cada posto de saúde.';
    }
    
    if (lowerMessage.includes('olá') || lowerMessage.includes('oi') || lowerMessage.includes('bom dia') || lowerMessage.includes('boa tarde')) {
      return 'Olá! Estou aqui para ajudá-lo com informações sobre agendamentos, vacinas, medicamentos e muito mais. Como posso ajudá-lo hoje?';
    }
    
    if (lowerMessage.includes('obrigado') || lowerMessage.includes('obrigada') || lowerMessage.includes('valeu')) {
      return 'Por nada! Estou sempre aqui para ajudar. Se precisar de mais alguma coisa, é só chamar! 😊';
    }

    // Resposta padrão
    return 'Desculpe, não entendi sua pergunta. Posso ajudá-lo com informações sobre: Agendamentos, Vacinação, Remédios, Buscar Unidades, Exames e muito mais. O que você gostaria de saber?';
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    // Adicionar mensagem do usuário
    const userMessage: Message = {
      id: messages.length + 1,
      text: inputText,
      isBot: false,
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputText('');

    // Simular delay de resposta do bot
    setTimeout(() => {
      const botResponse: Message = {
        id: messages.length + 2,
        text: getAIResponse(inputText),
        isBot: true,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 800);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800 text-white p-4 rounded-full shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-110 ${
          isOpen ? 'rotate-0' : ''
        }`}
        title="Assistente Virtual"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 bg-red-500 w-3 h-3 rounded-full animate-pulse" />
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-96 max-w-[calc(100vw-3rem)] bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 flex flex-col overflow-hidden transition-all duration-300 animate-in slide-in-from-bottom-4">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800 text-white p-4 flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">Assistente TechnoSUS</h3>
              <p className="text-xs text-blue-100">Online agora</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-white/20 p-1 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-900 max-h-96">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    message.isBot
                      ? 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-tl-sm'
                      : 'bg-blue-600 text-white rounded-tr-sm'
                  } shadow-md`}
                >
                  <p className="text-sm leading-relaxed">{message.text}</p>
                  <span className={`text-xs mt-1 block ${
                    message.isBot ? 'text-gray-400' : 'text-blue-100'
                  }`}>
                    {message.timestamp.toLocaleTimeString('pt-BR', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Digite sua mensagem..."
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent outline-none bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputText.trim()}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 dark:disabled:bg-gray-600 text-white p-2 rounded-lg transition-colors disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;
