import { Calendar, Clock, MapPin, User, Plus } from 'lucide-react';
import { toast } from 'sonner';

const Agendamentos = () => {
  const appointments = [
    {
      id: 1,
      date: '28/01/2025',
      time: '14:30',
      doctor: 'Dr. João Silva',
      specialty: 'Clínico Geral',
      location: 'UBS Centro - Sala 3',
      status: 'confirmado',
    },
    {
      id: 2,
      date: '05/02/2025',
      time: '09:00',
      doctor: 'Dra. Maria Santos',
      specialty: 'Cardiologia',
      location: 'Hospital Municipal - Consultório 12',
      status: 'pendente',
    },
    {
      id: 3,
      date: '15/02/2025',
      time: '16:00',
      doctor: 'Dr. Pedro Costa',
      specialty: 'Ortopedia',
      location: 'Policlínica Norte - 2º andar',
      status: 'confirmado',
    },
  ];

  const handleNewAppointment = () => {
    toast.info('Funcionalidade de novo agendamento em desenvolvimento');
  };

  const handleCancelAppointment = (id: number) => {
    toast.success('Consulta cancelada com sucesso!');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmado':
        return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400';
      case 'pendente':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400';
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
            Meus Agendamentos
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
            Gerencie suas consultas e exames agendados
          </p>
        </div>
        <button
          onClick={handleNewAppointment}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors shadow-lg hover:shadow-xl"
        >
          <Plus className="w-5 h-5" />
          <span className="hidden md:inline">Nova Consulta</span>
        </button>
      </div>

      {/* Appointments List */}
      <div className="grid gap-4">
        {appointments.map((appointment) => (
          <div
            key={appointment.id}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-all p-6 border border-gray-100 dark:border-gray-700"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
              <div className="flex-1 space-y-3">
                {/* Date and Time */}
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2 text-blue-600 dark:text-blue-400">
                    <Calendar className="w-5 h-5" />
                    <span className="font-semibold">{appointment.date}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                    <Clock className="w-5 h-5" />
                    <span>{appointment.time}</span>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                      appointment.status
                    )}`}
                  >
                    {appointment.status === 'confirmado' ? 'Confirmado' : 'Pendente'}
                  </span>
                </div>

                {/* Doctor and Specialty */}
                <div className="flex items-center space-x-2 text-gray-800 dark:text-gray-200">
                  <User className="w-5 h-5 text-gray-500" />
                  <span className="font-medium">{appointment.doctor}</span>
                  <span className="text-gray-400 dark:text-gray-500">•</span>
                  <span className="text-gray-600 dark:text-gray-400">{appointment.specialty}</span>
                </div>

                {/* Location */}
                <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                  <MapPin className="w-5 h-5" />
                  <span className="text-sm">{appointment.location}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col space-y-2 md:ml-4">
                <button
                  onClick={() => toast.info('Funcionalidade em desenvolvimento')}
                  className="px-4 py-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50 rounded-lg transition-colors text-sm font-medium"
                >
                  Detalhes
                </button>
                <button
                  onClick={() => handleCancelAppointment(appointment.id)}
                  className="px-4 py-2 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/50 rounded-lg transition-colors text-sm font-medium"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {appointments.length === 0 && (
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl shadow-md">
          <Calendar className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Nenhum agendamento encontrado
          </h3>
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            Você ainda não possui consultas agendadas
          </p>
          <button
            onClick={handleNewAppointment}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors"
          >
            Agendar Primeira Consulta
          </button>
        </div>
      )}
    </div>
  );
};

export default Agendamentos;
