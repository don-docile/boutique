
import {
    useState,
    useEffect,
    useMemo,
    useContext,
    useRef,
    useCallback
} from "react";

import { transactionsContext } from "../contexts/TransactionsContext";
import { authContext } from "../contexts/AuthContext";
import { networkContext } from "../NetworkContext";
import { Menu } from "../pages/Menu";

import { rechargerStats } from "../services/serviceFirestoreTransactions";

import {
    getFirstPage,
    getNextPage
} from "../services/serviceFirestoreProduits";

import {
    ShoppingBag,
    TrendingUp,
    TrendingDown,
    Wallet,
    Receipt,
    Wifi,
    WifiOff,
    UserRound,
    ShieldCheck,
    Package,
    LoaderCircle,
    AlertCircle,
    ChartNoAxesColumnIncreasing
} from "lucide-react";


export const Statistique = () => {

    const { donne = [], dispatch } = useContext(transactionsContext);
    const { auth } = useContext(authContext);
    const { isOnline } = useContext(networkContext);

    const [lastDoc, setLastDoc] = useState(null);
    const [hasMore, setHasMore] = useState(true);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [stats, setStats] = useState({});

    const bottomRef = useRef(null);

    useEffect(() => {

        const unsubscribe = rechargerStats((m) => {
            setStats(m || {});
        });

        return () => unsubscribe();

    }, []);


    const data = useMemo(() => {

        return donne.filter((m) => m.type === "sortie");

    }, [donne]);


    useEffect(() => {

        const loadFirstPage = async () => {

            setLoading(true);

            try {

                const result = await getFirstPage();

                if (!result || result.data.length === 0) {
                    setHasMore(false);
                    return;
                }

                dispatch({
                    type: "SET_PAGES",
                    payload: result.data
                });

                setLastDoc(result.lastDoc);
                setHasMore(result.hasMore);

            } catch (err) {

                setMessage(err.message);

            } finally {

                setLoading(false);

            }

        };

        loadFirstPage();

    }, []);


    const loadNextPage = useCallback(async () => {

        if (loading || !lastDoc || !hasMore) return;

        setLoading(true);

        try {

            const result = await getNextPage(hasMore, lastDoc);

            if (!result || result.data.length === 0) {
                setHasMore(false);
                return;
            }

            dispatch({
                type: "SET_PAGES",
                payload: result.data
            });

            setLastDoc(result.lastDoc);
            setHasMore(result.hasMore);

        } catch (err) {

            setMessage(err.message);

        } finally {

            setLoading(false);

        }

    }, [loading, lastDoc, hasMore, dispatch]);


    useEffect(() => {

        const observer = new IntersectionObserver(
            ([entry]) => {

                if (
                    entry.isIntersecting &&
                    !loading &&
                    hasMore &&
                    lastDoc
                ) {

                    loadNextPage();

                }

            },
            {
                root: null,
                rootMargin: "100px",
                threshold: 0
            }
        );

        if (bottomRef.current) {
            observer.observe(bottomRef.current);
        }

        return () => observer.disconnect();

    }, [loading, hasMore, lastDoc, loadNextPage]);


    return (

        <div className="min-h-screen bg-slate-100">

            {/* HEADER FIXE */}

            <header className="
                fixed
                left-0
                right-0
                top-0
                z-50
                min-h-16
                border-b
                border-blue-700
                bg-blue-600
                px-3
                shadow-md
                sm:min-h-20
                sm:px-6
            ">

                <div className="flex min-h-16 items-center justify-between gap-2 sm:min-h-20 sm:gap-4">

                    {/* TITRE */}

                    <div className="flex min-w-0 items-center gap-2 sm:gap-3">

                        <div className="shrink-0 rounded-xl bg-white/15 p-2 text-white sm:p-3">
                            <ShoppingBag size={22} className="sm:h-[25px] sm:w-[25px]" />
                        </div>

                        <div className="min-w-0">

                            <h1 className="truncate text-sm font-bold text-white sm:text-2xl">
                                Gestion de la boutique
                            </h1>

                            <p className="hidden text-sm text-blue-100 sm:block">
                                Statistiques et performances commerciales
                            </p>

                        </div>

                    </div>

                    <div className="flex shrink-0 items-center gap-2 sm:gap-3">

                        <div className={`flex items-center gap-1.5 rounded-full px-2.5 py-2 text-xs font-semibold sm:gap-2 sm:px-4 sm:text-sm ${
                            isOnline
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                        }`}>

                            {isOnline
                                ? <Wifi size={15} />
                                : <WifiOff size={15} />
                            }

                            <span className="hidden sm:inline">
                                {isOnline ? "En ligne" : "Hors ligne"}
                            </span>

                        </div>


                        <div className="flex items-center gap-2 rounded-xl bg-white/10 px-2 py-2 sm:gap-3 sm:px-4">

                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-blue-700 sm:h-9 sm:w-9">
                                <UserRound size={19} className="sm:h-[21px] sm:w-[21px]" />
                            </div>

                            <div className="hidden sm:block">

                                <p className="text-sm font-bold text-white">
                                    {auth.user?.nom} {auth.user?.prenom}
                                </p>

                                <p className="flex items-center gap-1 text-xs text-blue-100">
                                    <ShieldCheck size={13} />
                                    {auth.user?.role}
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </header>

            <Menu />

            <main className="ml-0 min-h-screen pt-16 md:ml-64 sm:pt-20">

                <div className="min-w-0 p-3 sm:p-5 lg:p-8">

                    <div className="mb-6 flex items-center gap-3 sm:mb-8">

                        <div className="shrink-0 rounded-xl bg-blue-600 p-2.5 text-white shadow-md sm:p-3">
                            <ChartNoAxesColumnIncreasing size={23} className="sm:h-[27px] sm:w-[27px]" />
                        </div>

                        <div className="min-w-0">

                            <h2 className="text-xl font-bold text-slate-800 sm:text-3xl">
                                Statistiques de la boutique
                            </h2>

                            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                                Suivez les performances et les résultats de votre activité.
                            </p>

                        </div>

                    </div>

                    {message && (

                        <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 sm:p-4">

                            <AlertCircle size={20} className="mt-0.5 shrink-0" />

                            <span className="break-words">
                                {message}
                            </span>

                        </div>

                    )}


                    <div className="mb-6 grid grid-cols-1 gap-3 sm:mb-8 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">

                        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:rounded-2xl sm:p-5">

                            <div className="flex items-center justify-between gap-3">

                                <div className="min-w-0">

                                    <p className="text-xs font-medium text-slate-500 sm:text-sm">
                                        Nombre de transactions
                                    </p>

                                    <h3 className="mt-2 text-xl font-bold text-slate-800 sm:text-2xl">
                                        {stats.nombreTransactions ?? 0}
                                    </h3>

                                </div>

                                <div className="shrink-0 rounded-xl bg-blue-100 p-2.5 text-blue-700 sm:p-3">
                                    <Receipt size={22} className="sm:h-[25px] sm:w-[25px]" />
                                </div>

                            </div>

                            <p className="mt-4 text-xs text-slate-400">
                                Transactions enregistrées
                            </p>

                        </div>

                        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:rounded-2xl sm:p-5">

                            <div className="flex items-center justify-between gap-3">

                                <div className="min-w-0">

                                    <p className="text-xs font-medium text-slate-500 sm:text-sm">
                                        Total des achats
                                    </p>

                                    <h3 className="mt-2 text-xl font-bold text-slate-800 sm:text-2xl">
                                        {stats.achatTotal ?? 0}$
                                    </h3>

                                </div>

                                <div className="shrink-0 rounded-xl bg-orange-100 p-2.5 text-orange-600 sm:p-3">
                                    <TrendingDown size={22} className="sm:h-[25px] sm:w-[25px]" />
                                </div>

                            </div>

                            <p className="mt-4 text-xs text-slate-400">
                                Montant total investi
                            </p>

                        </div>

                        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:rounded-2xl sm:p-5">

                            <div className="flex items-center justify-between gap-3">

                                <div className="min-w-0">

                                    <p className="text-xs font-medium text-slate-500 sm:text-sm">
                                        Total des ventes
                                    </p>

                                    <h3 className="mt-2 text-xl font-bold text-slate-800 sm:text-2xl">
                                        {stats.venteTotal ?? 0}$
                                    </h3>

                                </div>

                                <div className="shrink-0 rounded-xl bg-green-100 p-2.5 text-green-700 sm:p-3">
                                    <TrendingUp size={22} className="sm:h-[25px] sm:w-[25px]" />
                                </div>

                            </div>

                            <p className="mt-4 text-xs text-slate-400">
                                Valeur totale des ventes
                            </p>

                        </div>

                        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:rounded-2xl sm:p-5">

                            <div className="flex items-center justify-between gap-3">

                                <div className="min-w-0">

                                    <p className="text-xs font-medium text-slate-500 sm:text-sm">
                                        Recette totale
                                    </p>

                                    <h3 className="mt-2 text-xl font-bold text-slate-800 sm:text-2xl">
                                        {stats.recetteTotal ?? 0}$
                                    </h3>

                                </div>

                                <div className="shrink-0 rounded-xl bg-purple-100 p-2.5 text-purple-700 sm:p-3">
                                    <Wallet size={22} className="sm:h-[25px] sm:w-[25px]" />
                                </div>

                            </div>

                            <p className="mt-4 text-xs text-slate-400">
                                Résultat des ventes
                            </p>

                        </div>

                    </div>

                    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm sm:rounded-2xl">

                        <div className="relative flex min-h-20 flex-col items-center justify-center gap-3 border-b border-slate-200 bg-white px-3 py-4 sm:px-5">

                            <div className="text-center">

                                <h3 className="text-base font-bold text-slate-800 sm:text-lg">
                                    Transactions de sortie
                                </h3>

                                <p className="mt-1 text-xs text-slate-500">
                                    Historique des produits vendus
                                </p>

                            </div>

                            <span className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 sm:absolute sm:right-5 sm:top-1/2 sm:-translate-y-1/2">

                                {data.length} transaction(s)

                            </span>

                        </div>


                        {data.length > 0 ? (

                            <div className="w-full overflow-x-auto">

                                <table className="w-full min-w-[700px] border-collapse text-left sm:min-w-[850px]">

                                    <thead>

                                        <tr className="bg-blue-600 text-xs uppercase tracking-wider text-white">

                                            <th className="whitespace-nowrap border-b border-blue-500 px-4 py-4 font-bold sm:px-6 sm:py-5">
                                                Produit
                                            </th>

                                            <th className="whitespace-nowrap border-b border-blue-500 px-4 py-4 font-bold sm:px-6 sm:py-5">
                                                Quantité
                                            </th>

                                            <th className="whitespace-nowrap border-b border-blue-500 px-4 py-4 font-bold sm:px-6 sm:py-5">
                                                Prix d'achat
                                            </th>

                                            <th className="whitespace-nowrap border-b border-blue-500 px-4 py-4 font-bold sm:px-6 sm:py-5">
                                                Prix de vente
                                            </th>

                                            <th className="whitespace-nowrap border-b border-blue-500 px-4 py-4 font-bold sm:px-6 sm:py-5">
                                                Recette
                                            </th>

                                        </tr>

                                    </thead>


                                    {/* CORPS */}

                                    <tbody className="divide-y divide-slate-100">

                                        {data.map((m) => (

                                            <tr
                                                key={m.id}
                                                className="transition hover:bg-blue-50/50"
                                            >

                                                {/* PRODUIT */}

                                                <td className="whitespace-nowrap px-4 py-4 sm:px-6 sm:py-5">

                                                    <div className="flex items-center gap-3">

                                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700 sm:h-10 sm:w-10">
                                                            <Package size={20} />
                                                        </div>

                                                        <span className="font-semibold text-slate-800">
                                                            {m.nom}
                                                        </span>

                                                    </div>

                                                </td>


                                                {/* QUANTITE */}

                                                <td className="whitespace-nowrap px-4 py-4 sm:px-6 sm:py-5">

                                                    <span className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700">
                                                        {m.quantite}
                                                    </span>

                                                </td>

                                                <td className="whitespace-nowrap px-4 py-4 text-sm font-medium text-slate-600 sm:px-6 sm:py-5">
                                                    {m.prixAchat}$
                                                </td>

                                                <td className="whitespace-nowrap px-4 py-4 text-sm font-medium text-slate-600 sm:px-6 sm:py-5">
                                                    {m.prixVente}$
                                                </td>


                                                {/* RECETTE */}

                                                <td className="whitespace-nowrap px-4 py-4 sm:px-6 sm:py-5">

                                                    <span className="font-bold text-green-700">
                                                        {m.recette}$
                                                    </span>

                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>

                        ) : (

                            !loading && (

                                <div className="px-4 py-12 text-center sm:px-5 sm:py-16">

                                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400 sm:h-16 sm:w-16">
                                        <Receipt size={28} className="sm:h-8 sm:w-8" />
                                    </div>

                                    <h3 className="mb-2 text-base font-bold text-slate-700 sm:text-lg">
                                        Aucune transaction trouvée
                                    </h3>

                                    <p className="text-xs text-slate-500 sm:text-sm">
                                        Aucune transaction de sortie n'est actuellement enregistrée.
                                    </p>

                                </div>

                            )

                        )}

                    </div>


                    {/* CHARGEMENT */}

                    {loading && (

                        <div className="flex items-center justify-center gap-3 py-8 text-blue-600">

                            <LoaderCircle size={22} className="animate-spin" />

                            <span className="text-sm font-medium">
                                Chargement des transactions...
                            </span>

                        </div>

                    )}


                    {/* FIN PAGINATION */}

                    {!hasMore && data.length > 0 && (

                        <p className="py-6 text-center text-xs text-slate-400 sm:text-sm">
                            Toutes les transactions ont été chargées.
                        </p>

                    )}


                    <div
                        ref={bottomRef}
                        className="h-5"
                    />

                </div>

            </main>

        </div>

    );

};
