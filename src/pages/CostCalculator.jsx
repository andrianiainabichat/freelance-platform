// ========================================
// FICHIER: src/pages/CostCalculator.jsx
// ========================================
import React, { useState } from 'react';
import { Calculator } from 'lucide-react';

function CostCalculator() {
  const [hours, setHours] = useState(40);
  const [rate, setRate] = useState(50);

  const monthlyRevenue = hours * rate * 4;
  const platformFee = monthlyRevenue * 0.1;
  const netRevenue = monthlyRevenue - platformFee;

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-cyan-600 to-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <Calculator size={64} className="mx-auto mb-6" />
          <h1 className="text-6xl font-bold mb-6">Calculateur de Coût</h1>
          <p className="text-xl">Estimez vos revenus mensuels en tant que freelance</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-white rounded-3xl p-12 shadow-2xl">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold mb-8">Paramètres</h3>
                
                <div className="space-y-8">
                  <div>
                    <label className="block text-lg font-semibold mb-4">
                      Heures par semaine: {hours}h
                    </label>
                    <input
                      type="range"
                      min="10"
                      max="60"
                      value={hours}
                      onChange={(e) => setHours(e.target.value)}
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-lg font-semibold mb-4">
                      Taux horaire: {rate}€
                    </label>
                    <input
                      type="range"
                      min="20"
                      max="150"
                      value={rate}
                      onChange={(e) => setRate(e.target.value)}
                      className="w-full"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-8">Estimation Mensuelle</h3>
                
                <div className="space-y-6">
                  <div className="flex justify-between items-center pb-4 border-b">
                    <span className="text-gray-600">Revenu brut</span>
                    <span className="text-2xl font-bold">{monthlyRevenue.toFixed(0)}€</span>
                  </div>

                  <div className="flex justify-between items-center pb-4 border-b">
                    <span className="text-gray-600">Frais plateforme (10%)</span>
                    <span className="text-xl text-red-600">-{platformFee.toFixed(0)}€</span>
                  </div>

                  <div className="flex justify-between items-center pt-4">
                    <span className="text-xl font-bold">Revenu net</span>
                    <span className="text-3xl font-bold text-cyan-600">{netRevenue.toFixed(0)}€</span>
                  </div>
                </div>

                <p className="text-sm text-gray-500 mt-8">
                  * Estimation basée sur 4 semaines par mois. Les montants réels peuvent varier.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default CostCalculator;
