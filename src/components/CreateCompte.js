import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { SAVE_COMPTE } from '../graphql/mutations';
import { GET_ALL_COMPTES, GET_TOTAL_SOLDE } from '../graphql/queries';
import { TypeCompte } from '../graphql/types';
import { PlusCircle } from 'lucide-react';
import { CreditCard } from 'lucide-react';


function CreateCompte() {
    const [solde, setSolde] = useState('');
    const [type, setType] = useState(TypeCompte.COURANT);

    const [saveCompte, { loading }] = useMutation(SAVE_COMPTE, {
        refetchQueries: [
            { query: GET_ALL_COMPTES },
            { query: GET_TOTAL_SOLDE }
        ],
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!solde || parseFloat(solde) < 0) {
            alert('Veuillez entrer un solde valide (supérieur ou égal à 0)');
            return;
        }

        try {
            await saveCompte({
                variables: {
                    compte: {
                        solde: parseFloat(solde),
                        type: type,
                    },
                },
            });

            setSolde('');
            setType(TypeCompte.COURANT);
            alert('Compte créé avec succès!');
        } catch (error) {
            console.error('Erreur lors de la création du compte:', error);
            alert('Erreur lors de la création du compte: ' + error.message);
        }
    };

    return (
        <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 rounded-2xl shadow-xl p-8 mb-8 border border-blue-100/50">
            <header className="flex items-center mb-6">
                <div className="p-3 bg-blue-600 rounded-2xl shadow-lg -mr-4">
                    <PlusCircle className="w-8 h-8 text-white drop-shadow-md" />
                </div>
                <h2 className="text-3xl font-black bg-gradient-to-r from-blue-800 to-indigo-900 bg-clip-text text-transparent">
                    Créer un Nouveau Compte
                </h2>
            </header>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="relative">
                    <label htmlFor="solde" className="block text-sm font-semibold text-gray-700 mb-3 tracking-wide">
                        💰 Solde Initial (DH)
                    </label>
                    <div className="relative">
                        <input
                            id="solde"
                            type="number"
                            step="0.01"
                            min="0"
                            value={solde}
                            onChange={(e) => setSolde(e.target.value)}
                            className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100/50 transition-all duration-300 bg-white/80 backdrop-blur-sm shadow-inner"
                            placeholder="0.00"
                            required
                        />
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-gray-500">DH</span>
                    </div>
                </div>

                <fieldset className="space-y-3">
                    <legend className="block text-sm font-bold text-gray-700 mb-4 tracking-wide">Type de Compte</legend>
                    <div className="grid grid-cols-2 gap-3">
                        <label className="relative">
                            <input
                                type="radio"
                                name="type"
                                value={TypeCompte.COURANT}
                                checked={type === TypeCompte.COURANT}
                                onChange={(e) => setType(e.target.value)}
                                className="sr-only peer"
                            />
                            <div className="peer-checked:bg-gradient-to-br peer-checked:from-blue-500 peer-checked:to-blue-600 peer-checked:text-white peer-checked:border-blue-500 peer-checked:shadow-lg peer-checked:shadow-blue-200 group rounded-xl border-2 border-gray-200 p-5 text-center transition-all duration-300 hover:border-blue-300 hover:shadow-md cursor-pointer bg-white/70 backdrop-blur-sm">
                                <CreditCard className="w-10 h-10 mx-auto mb-3 text-blue-600 peer-checked:text-white group-hover:scale-110 transition-transform duration-200" />
                                <div>
                                    <p className="font-bold text-lg">Courant</p>
                                    <p className="text-xs text-gray-500 peer-checked:text-blue-100">Transactions quotidiennes</p>
                                </div>
                            </div>
                        </label>

                        <label className="relative">
                            <input
                                type="radio"
                                name="type"
                                value={TypeCompte.EPARGNE}
                                checked={type === TypeCompte.EPARGNE}
                                onChange={(e) => setType(e.target.value)}
                                className="sr-only peer"
                            />
                            <div className="peer-checked:bg-gradient-to-br peer-checked:from-emerald-500 peer-checked:to-emerald-600 peer-checked:text-white peer-checked:border-emerald-500 peer-checked:shadow-lg peer-checked:shadow-emerald-200 group rounded-xl border-2 border-gray-200 p-5 text-center transition-all duration-300 hover:border-emerald-300 hover:shadow-md cursor-pointer bg-white/70 backdrop-blur-sm">
                                <CreditCard className="w-10 h-10 mx-auto mb-3 text-emerald-600 peer-checked:text-white group-hover:scale-110 transition-transform duration-200" />
                                <div>
                                    <p className="font-bold text-lg">Épargne</p>
                                    <p className="text-xs text-gray-500 peer-checked:text-emerald-100">Économies sécurisées</p>
                                </div>
                            </div>
                        </label>
                    </div>
                </fieldset>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-black py-5 px-8 rounded-2xl shadow-2xl hover:shadow-3xl active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-3 text-lg group"
                >
                    <PlusCircle className="w-6 h-6 group-hover:scale-110 transition-transform duration-200" />
                    {loading ? (
                        <>
                            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Création en cours...
                        </>
                    ) : (
                        'Créer le Compte'
                    )}
                </button>
            </form>
        </section>
    );
}

export default CreateCompte;