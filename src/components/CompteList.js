import React, { useState } from 'react';
import { useQuery } from '@apollo/client';
import { GET_ALL_COMPTES } from '../graphql/queries';
import CompteCard from './CompteCard';
import TransactionModal from './TransactionModal';
import { Wallet } from 'lucide-react';


function CompteList() {
    const { loading, error, data } = useQuery(GET_ALL_COMPTES);
    const [selectedCompte, setSelectedCompte] = useState(null);

    if (loading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-gray-200 animate-pulse rounded-lg h-64"></div>
                ))}
            </div>
        );
    }

    if (error) {
        return (
            <section
                role="alert"
                className="bg-red-100 border border-red-300 rounded-lg p-5 max-w-xl mx-auto"
            >
                <p className="text-red-700 font-semibold text-center text-lg">
                    ❌ Erreur : {error.message}
                </p>
            </section>
        );
    }

    if (!data?.allComptes?.length) {
        return (
            <section className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-12 flex flex-col items-center text-center space-y-4 max-w-md mx-auto">
                <Wallet className="w-20 h-20 text-gray-400" aria-hidden="true" />
                <h3 className="text-2xl font-semibold text-gray-700">
                    Aucun compte disponible
                </h3>
                <p className="text-gray-500 max-w-xs">
                    Créez votre premier compte pour commencer
                </p>
            </section>
        );
    }

    return (
        <main>
            <header className="mb-6 flex items-center space-x-3">
                <Wallet className="w-7 h-7 text-blue-600" aria-hidden="true" />
                <h2 className="text-3xl font-extrabold text-gray-800">
                    Mes Comptes ({data.allComptes.length})
                </h2>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.allComptes.map((compte) => (
                    <CompteCard
                        key={compte.id}
                        compte={compte}
                        onViewTransactions={setSelectedCompte}
                    />
                ))}
            </section>

            {selectedCompte && (
                <TransactionModal
                    compte={selectedCompte}
                    onClose={() => setSelectedCompte(null)}
                />
            )}
        </main>
    );
}

export default CompteList;