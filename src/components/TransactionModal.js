import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_COMPTE_TRANSACTIONS } from '../graphql/queries';
import AddTransaction from './AddTransaction';
import { X, ArrowDownCircle, ArrowUpCircle, Clock } from 'lucide-react';


function TransactionModal({ compte, onClose }) {
    const { loading, error, data, refetch } = useQuery(GET_COMPTE_TRANSACTIONS, {
        variables: { id: compte.id },
    });

    return (
        <dialog open className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col">
                {/* Header */}
                <header className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold">
                            Compte {compte.type === 'COURANT' ? 'Courant' : 'Épargne'}
                        </h2>
                        <p className="text-blue-200 text-sm mt-1">ID: {compte.id}</p>
                        <p className="text-3xl font-extrabold mt-2">{compte.solde.toFixed(2)} DH</p>
                    </div>
                    <button
                        onClick={onClose}
                        aria-label="Fermer la fenêtre"
                        className="text-white hover:bg-blue-500 p-2 rounded-lg transition"
                    >
                        <X className="w-6 h-6" aria-hidden="true" />
                    </button>
                </header>

                {/* Body */}
                <main className="p-6 overflow-y-auto flex-1 flex flex-col gap-6 max-h-[calc(90vh-160px)]">
                    <AddTransaction compteId={compte.id} onSuccess={() => refetch()} />

                    <section aria-labelledby="historique-title" className="flex flex-col gap-4">
                        <h3
                            id="historique-title"
                            className="text-lg font-semibold text-gray-800 flex items-center gap-2"
                        >
                            <Clock className="w-5 h-5 text-gray-600" aria-hidden="true" />
                            Historique des Transactions
                        </h3>

                        {loading && (
                            <div className="space-y-3">
                                {[1, 2, 3].map((i) => (
                                    <div
                                        key={i}
                                        className="bg-gray-200 animate-pulse rounded-lg h-20"
                                        aria-busy="true"
                                        aria-label="Chargement de la transaction"
                                    />
                                ))}
                            </div>
                        )}

                        {error && (
                            <div
                                role="alert"
                                className="bg-red-50 border border-red-200 rounded-lg p-4"
                            >
                                <p className="text-red-800 font-medium">❌ Erreur: {error.message}</p>
                            </div>
                        )}

                        {data?.compteTransactions?.length === 0 && (
                            <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                                <Clock className="w-12 h-12 text-gray-400 mx-auto mb-3" aria-hidden="true" />
                                <p className="text-gray-600">Aucune transaction pour ce compte</p>
                            </div>
                        )}

                        {data?.compteTransactions?.length > 0 && (
                            <ul className="space-y-4">
                                {data.compteTransactions
                                    .slice()
                                    .sort((a, b) => new Date(b.date) - new Date(a.date))
                                    .map((transaction) => (
                                        <li
                                            key={transaction.id}
                                            className={`border-l-4 ${
                                                transaction.type === 'DEPOT'
                                                    ? 'border-green-500 bg-green-50'
                                                    : 'border-red-500 bg-red-50'
                                            } rounded-lg p-4 hover:shadow-md transition`}
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-4">
                                                    {transaction.type === 'DEPOT' ? (
                                                        <ArrowDownCircle
                                                            className="w-8 h-8 text-green-600"
                                                            aria-hidden="true"
                                                        />
                                                    ) : (
                                                        <ArrowUpCircle
                                                            className="w-8 h-8 text-red-600"
                                                            aria-hidden="true"
                                                        />
                                                    )}
                                                    <div>
                                                        <p className="font-semibold text-gray-800">
                                                            {transaction.type === 'DEPOT' ? 'Dépôt' : 'Retrait'}
                                                        </p>
                                                        <time
                                                            dateTime={new Date(transaction.date).toISOString()}
                                                            className="text-xs text-gray-500"
                                                        >
                                                            {new Date(transaction.date).toLocaleDateString('fr-FR', {
                                                                day: '2-digit',
                                                                month: 'long',
                                                                year: 'numeric',
                                                                hour: '2-digit',
                                                                minute: '2-digit',
                                                            })}
                                                        </time>
                                                    </div>
                                                </div>
                                                <p
                                                    className={`text-2xl font-bold ${
                                                        transaction.type === 'DEPOT' ? 'text-green-600' : 'text-red-600'
                                                    }`}
                                                    aria-label={`${transaction.type === 'DEPOT' ? 'Ajouté' : 'Retiré'} ${transaction.montant.toFixed(
                                                        2
                                                    )} dirhams`}
                                                >
                                                    {transaction.type === 'DEPOT' ? '+' : '-'}
                                                    {transaction.montant.toFixed(2)} DH
                                                </p>
                                            </div>
                                        </li>
                                    ))}
                            </ul>
                        )}
                    </section>
                </main>
            </div>
        </dialog>
    );
}

export default TransactionModal;