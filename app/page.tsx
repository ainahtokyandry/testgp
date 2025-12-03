'use client';

import { useEffect, useState } from 'react';

interface GPRecord {
  id: string;
  buyRate: number;
  sellRate: number;
  weight: number;
  gp: number;
  gpPercentage: number;
  revenue: number;
  timestamp: string;
}

export default function Home() {
  const [buyRate, setBuyRate] = useState<string>('');
  const [sellRate, setSellRate] = useState<string>('');
  const [weight, setWeight] = useState<string>('');
  const [gp, setGp] = useState<number | null>(null);
  const [gpPercentage, setGpPercentage] = useState<number | null>(null);
  const [revenue, setRevenue] = useState<number | null>(null);
  const [records, setRecords] = useState<GPRecord[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  // Load records from localStorage on mount
  useEffect(() => {
    const savedRecords = localStorage.getItem('gpRecords');
    if (savedRecords) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRecords(JSON.parse(savedRecords));
    }
  }, []);

  // Save records to localStorage whenever they change
  useEffect(() => {
    if (records.length > 0) {
      localStorage.setItem('gpRecords', JSON.stringify(records));
    }
  }, [records]);

  const calculateGP = () => {
    const buy = parseFloat(buyRate);
    const sell = parseFloat(sellRate);
    const kg = parseFloat(weight);

    if (isNaN(buy) || isNaN(sell) || isNaN(kg) || buy < 0 || sell < 0 || kg <= 0) {
      alert('Veuillez entrer des valeurs valides');
      return;
    }

    const calculatedRevenue = sell * kg;
    const calculatedGP = (sell * kg) - (buy * kg);
    const calculatedGPPercentage = (calculatedGP / calculatedRevenue) * 100;

    setRevenue(calculatedRevenue);
    setGp(calculatedGP);
    setGpPercentage(calculatedGPPercentage);

    // Save to records
    const newRecord: GPRecord = {
      id: Date.now().toString(),
      buyRate: buy,
      sellRate: sell,
      weight: kg,
      gp: calculatedGP,
      gpPercentage: calculatedGPPercentage,
      revenue: calculatedRevenue,
      timestamp: new Date().toLocaleString('fr-FR'),
    };

    setRecords([newRecord, ...records]);
  };

  const clearForm = () => {
    setBuyRate('');
    setSellRate('');
    setWeight('');
    setGp(null);
    setGpPercentage(null);
    setRevenue(null);
  };

  const deleteRecord = (id: string) => {
    const updatedRecords = records.filter(record => record.id !== id);
    setRecords(updatedRecords);
    localStorage.setItem('gpRecords', JSON.stringify(updatedRecords));
  };

  const clearAllRecords = () => {
    if (confirm('Êtes-vous sûr de vouloir supprimer tout l\'historique ?')) {
      setRecords([]);
      localStorage.removeItem('gpRecords');
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-2">
            Calculateur de Gross Profit
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Calculez votre marge brute et votre pourcentage de profit
          </p>
        </div>

        {/* Main Calculator Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {/* Buy Rate Input */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                Buy Rate (Prix d&apos;achat)
              </label>
              <input
                type="number"
                step="0.01"
                value={buyRate}
                onChange={(e) => setBuyRate(e.target.value)}
                placeholder="0.00"
                className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all"
              />
            </div>

            {/* Sell Rate Input */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                Sell Rate (Prix de vente)
              </label>
              <input
                type="number"
                step="0.01"
                value={sellRate}
                onChange={(e) => setSellRate(e.target.value)}
                placeholder="0.00"
                className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all"
              />
            </div>

            {/* Weight Input */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                Poids (KG)
              </label>
              <input
                type="number"
                step="0.01"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="0.00"
                className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mb-6">
            <button
              onClick={calculateGP}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors shadow-md hover:shadow-lg"
            >
              Calculer GP
            </button>
            <button
              onClick={clearForm}
              className="bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors shadow-md hover:shadow-lg"
            >
              Réinitialiser
            </button>
          </div>

          {/* Results */}
          {gp !== null && gpPercentage !== null && (
            <div className="border-t-2 border-gray-200 dark:border-gray-600 pt-6">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
                Résultats
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border-2 border-green-200 dark:border-green-700">
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">Revenue</p>
                  <p className="text-2xl font-bold text-green-700 dark:text-green-400">
                    {revenue?.toFixed(2)} €
                  </p>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border-2 border-blue-200 dark:border-blue-700">
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">Gross Profit (GP)</p>
                  <p className="text-2xl font-bold text-blue-700 dark:text-blue-400">
                    {gp.toFixed(2)} €
                  </p>
                </div>
                <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg border-2 border-purple-200 dark:border-purple-700">
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">GP Pourcentage</p>
                  <p className="text-2xl font-bold text-purple-700 dark:text-purple-400">
                    {gpPercentage.toFixed(2)} %
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* History Section */}
        {records.length > 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                Historique des calculs ({records.length})
              </h2>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowHistory(!showHistory)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm"
                >
                  {showHistory ? 'Masquer' : 'Afficher'}
                </button>
                <button
                  onClick={clearAllRecords}
                  className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm"
                >
                  Tout supprimer
                </button>
              </div>
            </div>

            {showHistory && (
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {records.map((record) => (
                  <div
                    key={record.id}
                    className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border border-gray-200 dark:border-gray-600"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {record.timestamp}
                      </span>
                      <button
                        onClick={() => deleteRecord(record.id)}
                        className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 text-sm font-medium"
                      >
                        Supprimer
                      </button>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-6 gap-3 text-sm">
                      <div>
                        <p className="text-gray-600 dark:text-gray-400">Buy Rate</p>
                        <p className="font-semibold text-gray-800 dark:text-white">
                          {record.buyRate.toFixed(2)} €
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600 dark:text-gray-400">Sell Rate</p>
                        <p className="font-semibold text-gray-800 dark:text-white">
                          {record.sellRate.toFixed(2)} €
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600 dark:text-gray-400">Poids</p>
                        <p className="font-semibold text-gray-800 dark:text-white">
                          {record.weight.toFixed(2)} KG
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600 dark:text-gray-400">Revenue</p>
                        <p className="font-semibold text-green-600 dark:text-green-400">
                          {record.revenue.toFixed(2)} €
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600 dark:text-gray-400">GP</p>
                        <p className="font-semibold text-blue-600 dark:text-blue-400">
                          {record.gp.toFixed(2)} €
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600 dark:text-gray-400">GP %</p>
                        <p className="font-semibold text-purple-600 dark:text-purple-400">
                          {record.gpPercentage.toFixed(2)} %
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
