import { useState } from 'react';
import { MapPin, Search, Phone, Clock, Navigation, Star } from 'lucide-react';
import { toast } from 'sonner';

const BuscarUnidade = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const units = [
    {
      id: 1,
      name: 'UBS Centro',
      type: 'Unidade Básica de Saúde',
      address: 'Rua Principal, 123 - Centro',
      distance: '0.5 km',
      phone: '(11) 3000-0001',
      hours: 'Seg-Sex: 7h-17h',
      services: ['Clínico Geral', 'Pediatria', 'Vacinação', 'Farmácia'],
      rating: 4.5,
      available: true,
    },
    {
      id: 2,
      name: 'Hospital Municipal',
      type: 'Hospital',
      address: 'Av. São Paulo, 456 - Vila Nova',
      distance: '2.3 km',
      phone: '(11) 3000-0002',
      hours: '24 horas',
      services: ['Pronto Socorro', 'Internação', 'Cirurgias', 'Exames'],
      rating: 4.2,
      available: true,
    },
    {
      id: 3,
      name: 'Policlínica Sul',
      type: 'Policlínica',
      address: 'Rua das Flores, 789 - Jardim Sul',
      distance: '3.1 km',
      phone: '(11) 3000-0003',
      hours: 'Seg-Sex: 8h-18h',
      services: ['Especialidades', 'Exames', 'Fisioterapia', 'Psicologia'],
      rating: 4.7,
      available: true,
    },
    {
      id: 4,
      name: 'UBS Norte',
      type: 'Unidade Básica de Saúde',
      address: 'Rua do Norte, 321 - Bairro Norte',
      distance: '4.5 km',
      phone: '(11) 3000-0004',
      hours: 'Seg-Sex: 7h-17h',
      services: ['Clínico Geral', 'Ginecologia', 'Pré-natal', 'Vacinação'],
      rating: 4.3,
      available: true,
    },
    {
      id: 5,
      name: 'Farmácia Popular Centro',
      type: 'Farmácia Popular',
      address: 'Av. Central, 567 - Centro',
      distance: '0.8 km',
      phone: '(11) 3000-0005',
      hours: 'Seg-Sex: 8h-18h | Sáb: 8h-12h',
      services: ['Medicamentos Gratuitos', 'Medicamentos com Desconto'],
      rating: 4.6,
      available: true,
    },
  ];

  const filteredUnits = units.filter(
    (unit) =>
      unit.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      unit.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      unit.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      unit.services.some((service) =>
        service.toLowerCase().includes(searchQuery.toLowerCase())
      )
  );

  const handleGetDirections = (unitName: string) => {
    toast.success(`Abrindo navegação para ${unitName}`);
  };

  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
          Buscar Unidade de Saúde
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
          Encontre postos de saúde, hospitais e farmácias próximas
        </p>
      </div>

      {/* Search Bar */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por nome, tipo de unidade ou serviço..."
            className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent outline-none text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500"
          />
        </div>
      </div>

      {/* Quick Filters */}
      <div className="flex flex-wrap gap-2">
        {['Todas', 'UBS', 'Hospital', 'Policlínica', 'Farmácia'].map((filter) => (
          <button
            key={filter}
            onClick={() => toast.info(`Filtro: ${filter}`)}
            className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:border-blue-300 dark:hover:border-blue-700 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Units List */}
      <div className="grid gap-4">
        {filteredUnits.map((unit) => (
          <div
            key={unit.id}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-all p-6 border border-gray-100 dark:border-gray-700"
          >
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between space-y-4 lg:space-y-0">
              <div className="flex-1 space-y-3">
                {/* Header */}
                <div>
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                        {unit.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{unit.type}</p>
                    </div>
                    <div className="flex items-center space-x-1 bg-yellow-50 dark:bg-yellow-900/30 px-2 py-1 rounded-lg">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm font-semibold text-yellow-700 dark:text-yellow-400">
                        {unit.rating}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Address and Distance */}
                <div className="flex items-start space-x-2 text-sm text-gray-600 dark:text-gray-400">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <div>
                    <p>{unit.address}</p>
                    <p className="text-blue-600 dark:text-blue-400 font-medium mt-0.5">
                      {unit.distance} de distância
                    </p>
                  </div>
                </div>

                {/* Contact and Hours */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                    <Phone className="w-4 h-4" />
                    <span>{unit.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                    <Clock className="w-4 h-4" />
                    <span>{unit.hours}</span>
                  </div>
                </div>

                {/* Services */}
                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Serviços disponíveis:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {unit.services.map((service, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs rounded-full font-medium"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col space-y-2 lg:ml-4 w-full lg:w-auto">
                <button
                  onClick={() => handleGetDirections(unit.name)}
                  className="flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors font-medium"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Como Chegar</span>
                </button>
                <button
                  onClick={() => handleCall(unit.phone)}
                  className="flex items-center justify-center space-x-2 bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 hover:bg-green-100 dark:hover:bg-green-900/50 px-4 py-2 rounded-lg transition-colors font-medium"
                >
                  <Phone className="w-4 h-4" />
                  <span>Ligar</span>
                </button>
                <button
                  onClick={() => toast.info('Funcionalidade em desenvolvimento')}
                  className="bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600 px-4 py-2 rounded-lg transition-colors font-medium"
                >
                  Ver Detalhes
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredUnits.length === 0 && (
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl shadow-md">
          <MapPin className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Nenhuma unidade encontrada
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            Tente buscar por outro termo ou filtro
          </p>
        </div>
      )}
    </div>
  );
};

export default BuscarUnidade;
