import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_TOTAL_SOLDE, GET_TRANSACTION_STATS } from '../graphql/queries';
import { DollarSign, TrendingUp, TrendingDown } from 'lucide-react';


function Dashboard() {
    const { data: statsData, loading: statsLoading } = useQuery(GET_TOTAL_SOLDE);
    const { data: transStatsData, loading: transLoading } = useQuery(GET_TRANSACTION_STATS);

    if (statsLoading || transLoading) {
        return (
            <section aria-busy="true" aria-live="polite" className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {[...Array(3)].map((_, i) => (
                    <div key={i} className="bg-gray-300 rounded-xl h-32 animate-pulse" />
                ))}
            </section>
        );
    }

    return (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8" aria-label="Statistiques de compte">
            <article className="bg-gradient-to-tr from-blue-600 to-blue-700 rounded-xl p-6 text-white shadow-xl flex flex-col justify-between">
                <div>
                    <h4 className="text-sm font-semibold tracking-wide text-blue-200 mb-1">Solde Total</h4>
                    <p className="text-4xl font-extrabold">{statsData?.totalSolde?.sum?.toFixed(2) ?? '0.00'} DH</p>
                    <p className="text-xs text-blue-300 mt-1">{statsData?.totalSolde?.count ?? 0} compte(s)</p>
                </div>
                <DollarSign className="w-14 h-14 text-blue-300 self-end mt-4" aria-hidden="true" />
            </article>

            <article className="bg-gradient-to-tr from-green-600 to-green-700 rounded-xl p-6 text-white shadow-xl flex flex-col justify-between">
                <div>
                    <h4 className="text-sm font-semibold tracking-wide text-green-200 mb-1">Total Dépôts</h4>
                    <p className="text-4xl font-extrabold">{transStatsData?.transactionStats?.sumDepots?.toFixed(2) ?? '0.00'} DH</p>
                    <p className="text-xs text-green-300 mt-1">{transStatsData?.transactionStats?.count ?? 0} transaction(s)</p>
                </div>
                <TrendingUp className="w-14 h-14 text-green-300 self-end mt-4" aria-hidden="true" />
            </article>

            <article className="bg-gradient-to-tr from-red-600 to-red-700 rounded-xl p-6 text-white shadow-xl flex flex-col justify-between">
                <div>
                    <h4 className="text-sm font-semibold tracking-wide text-red-200 mb-1">Total Retraits</h4>
                    <p className="text-4xl font-extrabold">{transStatsData?.transactionStats?.sumRetraits?.toFixed(2) ?? '0.00'} DH</p>
                    <p className="text-xs text-red-300 mt-1">
                        Solde moyen : {statsData?.totalSolde?.average?.toFixed(2) ?? '0.00'} DH
                    </p>
                </div>
                <TrendingDown className="w-14 h-14 text-red-300 self-end mt-4" aria-hidden="true" />
            </article>
        </section>
    );
}

export default Dashboard;