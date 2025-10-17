import { useState } from 'react';
import { Pill, Search, MapPin, CheckCircle, XCircle, Package } from 'lucide-react';
import { toast } from 'sonner';

const Remedios = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMedicine, setSelectedMedicine] = useState<number | null>(null);

  const medicines = [
    {
      id: 1,
      name: 'Losartana Potássica 50mg',
      genericName: 'Losartana',
      category: 'Anti-hipertensivo',
      available: true,
      locations: ['Farmácia Popular Centro', 'UBS Norte', 'Policlínica Sul'],
    },
    {
      id: 2,
      name: 'Metformina 850mg',
      genericName: 'Metformina',
      category: 'Antidiabético',
      available: true,
      locations: ['Farmácia Popular Centro', 'UBS Centro', 'Hospital Municipal'],
    },
    {
      id: 3,
      name: 'Dipirona Sódica 500mg',
      genericName: 'Dipirona',
      category: 'Analgésico',
      available: true,
      locations: ['Todas as unidades'],
    },
    {
      id: 4,
      name: 'Omeprazol 20mg',
      genericName: 'Omeprazol',
      category: 'Antiulceroso',
      available: true,
      locations: ['Farmácia Popular Centro', 'UBS Sul'],
    },
    {
      id: 5,
      name: 'Sinvastatina 40mg',
      genericName: 'Sinvastatina',
      category: 'Hipolipemiante',
      available: false,
      locations: [],
    },
    {
      id: 6,
      name: 'Amoxicilina 500mg',
      genericName: 'Amoxicilina',
      category: 'Antibiótico',
      available: true,
      locations: ['Farmácia Popular Centro', 'Hospital Municipal'],
    },
  ];

  const filteredMedicines = medicines.filter(
    (med) =>
      med.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      med.genericName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      med.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleRequestMedicine = (medicineId: number) => {
    toast.success('Solicitação enviada com sucesso! Você será notificado quando disponível.');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
          Buscar Medicamentos
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
          Encontre medicamentos disponíveis nas farmácias populares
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
            placeholder="Buscar por nome do medicamento, princípio ativo ou categoria..."
            className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent outline-none text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500"
          />
        </div>
      </div>

      {/* Info Banner */}
      <div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Package className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
          <div className="text-sm text-blue-800 dark:text-blue-300">
            <p className="font-semibold mb-1">Programa Farmácia Popular</p>
            <p>
              Apresente seu documento com foto e receita médica válida para retirar os medicamentos
              gratuitamente nas unidades listadas.
            </p>
          </div>
        </div>
      </div>

      {/* Medicines List */}
      <div className="grid gap-4">
        {filteredMedicines.map((medicine) => (
          <div
            key={medicine.id}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-all p-6 border border-gray-100 dark:border-gray-700"
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between space-y-4 md:space-y-0">
              <div className="flex-1 space-y-3">
                {/* Medicine Name */}
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-lg ${
                    medicine.available 
                      ? 'bg-green-100 dark:bg-green-900/30' 
                      : 'bg-red-100 dark:bg-red-900/30'
                  }`}>
                    <Pill className={`w-6 h-6 ${
                      medicine.available 
                        ? 'text-green-600 dark:text-green-400' 
                        : 'text-red-600 dark:text-red-400'
                    }`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 dark:text-gray-200">
                      {medicine.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Princípio ativo: {medicine.genericName}
                    </p>
                    <span className="inline-block mt-1 px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-full">
                      {medicine.category}
                    </span>
                  </div>
                </div>

                {/* Availability */}
                <div className="flex items-center space-x-2 text-sm">
                  {medicine.available ? (
                    <>
                      <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
                      <span className="text-green-600 dark:text-green-400 font-semibold">
                        Disponível
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-red-600 dark:text-red-400" />
                      <span className="text-red-600 dark:text-red-400 font-semibold">
                        Indisponível no momento
                      </span>
                    </>
                  )}
                </div>

                {/* Locations */}
                {medicine.available && medicine.locations.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                      <MapPin className="w-4 h-4" />
                      <span className="font-medium">Locais de retirada:</span>
                    </div>
                    <ul className="ml-6 space-y-1">
                      {medicine.locations.map((location, index) => (
                        <li
                          key={index}
                          className="text-sm text-gray-700 dark:text-gray-300 flex items-center space-x-2"
                        >
                          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                          <span>{location}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-col space-y-2 md:ml-4">
                {medicine.available ? (
                  <button
                    onClick={() => toast.info('Funcionalidade em desenvolvimento')}
                    className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium whitespace-nowrap"
                  >
                    Ver no Mapa
                  </button>
                ) : (
                  <button
                    onClick={() => handleRequestMedicine(medicine.id)}
                    className="px-6 py-2 bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 hover:bg-orange-100 dark:hover:bg-orange-900/50 rounded-lg transition-colors font-medium whitespace-nowrap"
                  >
                    Solicitar Aviso
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredMedicines.length === 0 && (
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl shadow-md">
          <Search className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Nenhum medicamento encontrado
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            Tente buscar por outro nome ou categoria
          </p>
        </div>
      )}
    </div>
  );
};

export default Remedios;
