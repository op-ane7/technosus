import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { 
  Heart, 
  Calendar, 
  FileText, 
  User,
  Activity,
  Pill,
  ClipboardList,
  Search
} from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const userName = localStorage.getItem('technosus_user') || 'Usuário';

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800 rounded-2xl p-6 text-white shadow-xl">
          <div className="flex items-center space-x-3 mb-2">
            <User className="w-8 h-8" />
            <div>
              <h2 className="text-2xl font-bold">Bem-vindo(a)!</h2>
              <p className="text-blue-100 text-sm">CPF/CNS: {userName}</p>
            </div>
          </div>
          <p className="text-blue-50 mt-3">
            Gerencie sua saúde de forma simples e segura através do SUS
          </p>
      </div>

      {/* Search Bar */}
      <div>
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar agendamentos, médicos, exames..."
              className="w-full pl-12 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-md focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent outline-none text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500 transition-all"
            />
        </div>
      </div>

      {/* Quick Actions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <QuickActionCard
          icon={<Calendar className="w-6 h-6" />}
          title="Agendamentos"
          description="Consultas marcadas"
          color="bg-blue-500"
          onClick={() => navigate('/agendamentos')}
        />
        <QuickActionCard
          icon={<FileText className="w-6 h-6" />}
          title="Prontuário"
          description="Histórico médico"
          color="bg-green-500"
          onClick={() => toast.info('Funcionalidade em desenvolvimento')}
        />
        <QuickActionCard
          icon={<Pill className="w-6 h-6" />}
          title="Medicamentos"
          description="Receitas ativas"
          color="bg-purple-500"
          onClick={() => navigate('/remedios')}
        />
        <QuickActionCard
          icon={<Activity className="w-6 h-6" />}
          title="Exames"
          description="Resultados"
          color="bg-orange-500"
          onClick={() => toast.info('Funcionalidade em desenvolvimento')}
        />
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-300">
          <div className="flex items-center space-x-2 mb-4">
            <ClipboardList className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
              Atividades Recentes
            </h3>
          </div>
          <div className="space-y-3">
            <ActivityItem
              date="25/01/2025"
              title="Consulta Médico - Clínico Geral"
              status="Concluída"
              statusColor="text-green-600 dark:text-green-400"
            />
            <ActivityItem
              date="20/01/2025"
              title="Exame de Sangue - Resultado disponível"
              status="Disponível"
              statusColor="text-blue-600 dark:text-blue-400"
            />
            <ActivityItem
              date="15/01/2025"
              title="Vacinação - COVID-19 (Dose de reforço)"
              status="Aplicada"
              statusColor="text-green-600 dark:text-green-400"
            />
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InfoCard
            title="Próxima Consulta"
            content="28/01/2025 às 14:30"
            subtitle="Dr. João Silva"
            icon={<Heart className="w-6 h-6 text-red-500 dark:text-red-400" />}
          />
          <InfoCard
            title="Medicamento em Uso"
            content="Losartana 50mg"
            subtitle="Válido até 30/12/2025"
            icon={<Pill className="w-6 h-6 text-purple-500 dark:text-purple-400" />}
        />
      </div>
    </div>
  );
};

interface QuickActionCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  onClick: () => void;
}

const QuickActionCard = ({ icon, title, description, color, onClick }: QuickActionCardProps) => (
  <button
    onClick={onClick}
    className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 text-left group hover:-translate-y-1"
  >
    <div className={`${color} w-12 h-12 rounded-lg flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
      {icon}
    </div>
    <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-1">{title}</h3>
    <p className="text-sm text-gray-500 dark:text-gray-400">{description}</p>
  </button>
);

interface ActivityItemProps {
  date: string;
  title: string;
  status: string;
  statusColor: string;
}

const ActivityItem = ({ date, title, status, statusColor }: ActivityItemProps) => (
  <div className="flex items-start justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
    <div className="flex-1">
      <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{title}</p>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{date}</p>
    </div>
    <span className={`text-xs font-semibold ${statusColor}`}>{status}</span>
  </div>
);

interface InfoCardProps {
  title: string;
  content: string;
  subtitle: string;
  icon: React.ReactNode;
}

const InfoCard = ({ title, content, subtitle, icon }: InfoCardProps) => (
  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 transition-colors duration-300">
    <div className="flex items-center space-x-3 mb-4">
      {icon}
      <h3 className="font-semibold text-gray-700 dark:text-gray-300">{title}</h3>
    </div>
    <p className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">{content}</p>
    <p className="text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>
  </div>
);

export default Dashboard;
