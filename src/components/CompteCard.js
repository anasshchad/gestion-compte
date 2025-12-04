import React from 'react';
import { useMutation } from '@apollo/client';
import { DELETE_COMPTE } from '../graphql/mutations';
import { GET_ALL_COMPTES, GET_TOTAL_SOLDE } from '../graphql/queries';
import { CreditCard, Trash2, Eye } from 'lucide-react';


function CompteCard({ compte, onViewTransactions }) {
    const [deleteCompte, { loading }] = useMutation(DELETE_COMPTE, {
        refetchQueries: [
            { query: GET_ALL_COMPTES },
            { query: GET_TOTAL_SOLDE }
        ],
    });

    const handleDelete = async () => {
        if (window.confirm('⚠️ Êtes-vous sûr de vouloir supprimer ce compte?')) {
            try {
                await deleteCompte({
                    variables: { id: compte.id }
                });
                alert('Compte supprimé avec succès!');
            } catch (error) {
                console.error('Erreur lors de la suppression:', error);
                alert('Erreur lors de la suppression du compte: ' + error.message);
            }
        }
    };

    const getTypeColor = (type) => {
        return type === 'COURANT' ? 'text-blue-600' : 'text-green-600';
    };

    const getTypeBgColor = (type) => {
        return type === 'COURANT' ? 'bg-blue-50' : 'bg-green-50';
    };

    return (
        <article className="group bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-gray-200 p-6 transition-all duration-300 overflow-hidden">
            <div className="flex items-start justify-between mb-5">
                <div className="flex items-center">
                    <div className={`${getTypeBgColor(compte.type)} p-3 rounded-xl shadow-sm ring-1 ring-white/20`}>
                        <CreditCard className={`w-9 h-9 ${getTypeColor(compte.type)} drop-shadow-sm`} />
                    </div>
                    <div className="ml-4">
                        <h3 className="text-base font-bold text-gray-900 leading-tight">
                            Compte {compte.type === 'COURANT' ? 'Courant' : 'Épargne'}
                        </h3>
                        <p className="text-xs font-mono text-gray-500 bg-gray-100 px-2 py-1 rounded-full inline-block mt-1">
                            {compte.id}
                        </p>
                    </div>
                </div>
                <button
                    onClick={handleDelete}
                    disabled={loading}
                    className="text-red-400 hover:text-red-600 hover:bg-red-50/50 p-2.5 rounded-xl transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
                    aria-label="Supprimer ce compte"
                >
                    <Trash2 className="w-5 h-5" />
                </button>
            </div>

            <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 to-indigo-50/50 -skew-x-3 -rotate-1" />
                <div className="relative z-10 mb-6 py-5 px-1">
                    <p className="text-sm text-gray-600 font-medium mb-2 tracking-wide">Solde disponible</p>
                    <p className="text-4xl font-black bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent leading-tight">
                        {compte.solde.toFixed(2)}
                    </p>
                    <p className="text-lg font-semibold text-gray-500 ml-1">DH</p>
                    <p className="text-xs text-gray-500 mt-3 font-medium">
                        • Créé le {new Date(compte.dateCreation).toLocaleDateString('fr-FR', {
                        day: '2-digit',
                        month: 'long',
                        year: 'numeric'
                    })}
                    </p>
                </div>
            </div>

            <button
                onClick={() => onViewTransactions(compte)}
                className="w-full bg-gradient-to-r from-indigo-500 via-blue-500 to-purple-600 hover:from-indigo-600 hover:via-blue-600 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl active:scale-[0.98] flex items-center justify-center gap-2 group-hover:scale-[1.02]"
                aria-label="Voir les transactions de ce compte"
            >
                <Eye className="w-5 h-5" />
                <span>Voir les Transactions</span>
            </button>
        </article>
    );
}

export default CompteCard;