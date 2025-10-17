import { Syringe, Calendar, CheckCircle, AlertCircle, Download } from 'lucide-react';
import { toast } from 'sonner';

const Vacinacao = () => {
  const vaccines = [
    {
      id: 1,
      name: 'COVID-19 (Pfizer)',
      dose: 'Dose de Reforço',
      date: '15/01/2025',
      location: 'UBS Centro',
      batch: 'CV3849',
      status: 'aplicada',
    },
    {
      id: 2,
      name: 'Influenza (Gripe)',
      dose: 'Dose Anual',
      date: '20/04/2024',
      location: 'Policlínica Sul',
      batch: 'FLU2024',
      status: 'aplicada',
    },
    {
      id: 3,
      name: 'Hepatite B',
      dose: '3ª Dose',
      date: '10/08/2023',
      location: 'UBS Norte',
      batch: 'HB7432',
      status: 'aplicada',
    },
    {
      id: 4,
      name: 'Tétano',
      dose: 'Reforço',
      date: '05/06/2023',
      location: 'Hospital Municipal',
      batch: 'TET9012',
      status: 'aplicada',
    },
  ];

  const campaigns = [
    {
      id: 1,
      name: 'Campanha de Vacinação Contra a Gripe 2025',
      period: 'Março a Maio de 2025',
      priority: 'Idosos, gestantes e profissionais de saúde',
      status: 'disponível',
    },
    {
      id: 2,
      name: 'COVID-19 - Novas Doses de Reforço',
      period: 'Disponível durante todo o ano',
      priority: 'População em geral',
      status: 'disponível',
    },
  ];

  const handleDownloadCard = () => {
    toast.success('Carteira de vacinação baixada com sucesso!');
  };

  const handleScheduleVaccine = (campaignId: number) => {
    toast.info('Funcionalidade de agendamento em desenvolvimento');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
            Carteira de Vacinação
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
            Histórico de vacinas e campanhas disponíveis
          </p>
        </div>
        <button
          onClick={handleDownloadCard}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors shadow-lg hover:shadow-xl"
        >
          <Download className="w-5 h-5" />
          <span className="hidden md:inline">Baixar Carteira</span>
        </button>
      </div>

      {/* Vaccination History */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Syringe className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
            Histórico de Vacinas
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Vacina
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Dose
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Data
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Local
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Lote
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {vaccines.map((vaccine) => (
                <tr key={vaccine.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                  <td className="px-4 py-4 text-sm font-medium text-gray-800 dark:text-gray-200">
                    {vaccine.name}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600 dark:text-gray-400">
                    {vaccine.dose}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600 dark:text-gray-400">
                    {vaccine.date}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600 dark:text-gray-400">
                    {vaccine.location}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600 dark:text-gray-400 font-mono">
                    {vaccine.batch}
                  </td>
                  <td className="px-4 py-4">
                    <span className="flex items-center space-x-1 text-green-600 dark:text-green-400">
                      <CheckCircle className="w-4 h-4" />
                      <span className="text-xs font-semibold">Aplicada</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Active Campaigns */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
        <div className="flex items-center space-x-2 mb-6">
          <AlertCircle className="w-6 h-6 text-orange-600 dark:text-orange-400" />
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
            Campanhas Ativas
          </h2>
        </div>

        <div className="space-y-4">
          {campaigns.map((campaign) => (
            <div
              key={campaign.id}
              className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-blue-400 dark:hover:border-blue-600 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-3 md:space-y-0">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
                    {campaign.name}
                  </h3>
                  <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>Período: {campaign.period}</span>
                    </div>
                    <p className="ml-6">
                      <strong>Público prioritário:</strong> {campaign.priority}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleScheduleVaccine(campaign.id)}
                  className="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50 px-6 py-2 rounded-lg transition-colors font-medium whitespace-nowrap"
                >
                  Agendar Vacinação
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Vacinacao;
