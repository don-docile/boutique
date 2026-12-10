
import {
    useState,
    useEffect,
    useContext,
    useRef,
    useCallback
} from "react";

import { produitsContext } from "../contexts/ProduitsContext";
import { useNavigate, useLocation } from "react-router-dom";
import { authContext } from "../contexts/AuthContext";
import { networkContext } from "../NetworkContext";
import { Menu } from "../pages/Menu";

import {
    getFirstPage,
    getNextPage
} from "../services/serviceFirestoreProduits";

import {
    Package,
    Boxes,
    Warehouse,
    LoaderCircle,
    AlertCircle,
    Wifi,
    WifiOff,
    Trash2,
    Pencil,
    UserRound,
    ShieldCheck,
    ShoppingBag,
    Plus
} from "lucide-react";


export const ListeProduits = () => {

    const navigate = useNavigate();

    const { donne = [], dispatch } = useContext(produitsContext);
    const { auth } = useContext(authContext);
    const { isOnline } = useContext(networkContext);

    const [lastDoc, setLastDoc] = useState(null);
    const [hasMore, setHasMore] = useState(true);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const { state } = useLocation();
    const msg = state?.msg;

    const bottomRef = useRef(null);


    const afficherMessage = (texte) => {
        setMessage(texte);

        setTimeout(() => {
            setMessage("");
        }, 3000);
    };


    useEffect(() => {

        if (!msg) return;

        if (msg === "Suppression en cours...") {
            afficherMessage("Suppression en cours...");
            return;
        }

        if (msg === "Suppression reussie") {
            afficherMessage("Suppression reussie");
        }

        if (msg === "Suppression réussie") {
            afficherMessage("Suppression réussie");

            if (msg === "Vous etes hors , connectez vous pour synchroniser") {
                afficherMessage("Vous etes hors , connectez vous pour synchroniser");
            }
        }

    }, [msg]);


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

        <div className="min-h-screen min-w-0 bg-slate-100">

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

                    <div className="flex min-w-0 items-center gap-2 sm:gap-3">

                        <div className="shrink-0 rounded-xl bg-white/15 p-2 text-white sm:p-3">
                            <ShoppingBag size={23} />
                        </div>

                        <div className="min-w-0">

                            <h1 className="break-words text-base font-bold text-white sm:text-2xl">
                                Gestion des produits
                            </h1>

                            <p className="hidden text-sm text-blue-100 sm:block">
                                Espace de gestion de votre boutique
                            </p>

                        </div>

                    </div>


                    <div className="flex shrink-0 items-center gap-2 sm:gap-3">

                        <div className={`flex items-center gap-2 rounded-full px-2 py-2 text-xs font-semibold sm:px-4 sm:text-sm ${
                            isOnline
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                        }`}>

                            {isOnline
                                ? <Wifi size={16} />
                                : <WifiOff size={16} />
                            }

                            <span className="hidden sm:inline">
                                {isOnline ? "En ligne" : "Hors ligne"}
                            </span>

                        </div>


                        <div className="flex items-center gap-2 rounded-xl bg-white/10 px-2 py-2 sm:gap-3 sm:px-4">

                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-blue-700 sm:h-9 sm:w-9">
                                <UserRound size={21} />
                            </div>

                            <div className="hidden min-w-0 sm:block">

                                <p className="max-w-36 truncate text-sm font-bold text-white">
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


            <div className="
                fixed
                left-0
                right-0
                top-16
                z-40
                flex
                min-h-16
                items-center
                justify-end
                border-b
                border-slate-200
                bg-white/95
                px-3
                py-2
                shadow-sm
                backdrop-blur
                sm:top-20
                sm:px-6
                md:left-64
            ">

                <button
                    onClick={() => navigate("/formulaireProduit")}
                    className="
                        flex
                        items-center
                        justify-center
                        gap-2
                        rounded-xl
                        bg-blue-600
                        px-3
                        py-2.5
                        text-xs
                        font-bold
                        text-white
                        shadow-md
                        transition-all
                        duration-200
                        hover:-translate-y-0.5
                        hover:bg-blue-700
                        hover:shadow-lg
                        active:translate-y-0
                        sm:px-5
                        sm:py-3
                        sm:text-sm
                    "
                >

                    <Plus size={19} />

                    Enregistrer le produit

                </button>

            </div>


            <main className="ml-0 min-w-0 pt-32 sm:pt-36 md:ml-64">

                <div className="min-w-0 p-3 sm:p-6 lg:p-8">

                    <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">

                        <div className="min-w-0">

                            <div className="mb-2 flex items-center gap-3">

                                <div className="shrink-0 rounded-xl bg-blue-600 p-2.5 text-white shadow-md sm:p-3">
                                    <Package size={26} />
                                </div>

                                <h2 className="break-words text-xl font-bold text-slate-800 sm:text-3xl">
                                    Liste des produits
                                </h2>

                            </div>

                            <p className="text-xs text-slate-500 sm:text-sm">
                                Consultez et gérez les produits de votre boutique.
                            </p>

                        </div>


                        <div className="flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm sm:w-auto sm:px-5">

                            <div className="shrink-0 rounded-lg bg-blue-100 p-2 text-blue-700">
                                <Boxes size={23} />
                            </div>

                            <div>

                                <p className="text-xs text-slate-500">
                                    Total des produits affichés
                                </p>

                                <p className="text-xl font-bold text-slate-800">
                                    {donne.length}
                                </p>

                            </div>

                        </div>

                    </div>


                    {message && (

                        <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 sm:p-4">

                            <AlertCircle size={20} className="shrink-0" />

                            <span className="break-words">{message}</span>

                        </div>

                    )}


                    <div className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                        <div className="relative flex min-h-20 items-center justify-center gap-2 border-b border-slate-200 bg-white px-3 py-4 sm:px-5">

                            <div className="min-w-0 text-center">

                                <h3 className="text-base font-bold text-slate-800 sm:text-lg">
                                    Produits enregistrés
                                </h3>

                                <p className="mt-1 text-xs text-slate-500">
                                    Consultez les informations de votre stock
                                </p>

                            </div>

                            <span className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg bg-blue-50 px-2 py-2 text-xs font-semibold text-blue-700 sm:right-5 sm:px-3">

                                {donne.length} produit(s)

                            </span>

                        </div>


                        {donne.length > 0 ? (

                            <div className="w-full overflow-x-auto">

                                <table className="w-full min-w-[750px] border-collapse text-left">

                                    <thead>

                                        <tr className="bg-blue-600 text-xs uppercase tracking-wider text-white">

                                            <th className="whitespace-nowrap border-b border-blue-500 px-4 py-4 font-bold sm:px-6 sm:py-5">
                                                Produit
                                            </th>

                                            <th className="whitespace-nowrap border-b border-blue-500 px-4 py-4 font-bold sm:px-6 sm:py-5">
                                                Disponibilité
                                            </th>

                                            <th className="whitespace-nowrap border-b border-blue-500 px-4 py-4 font-bold sm:px-6 sm:py-5">
                                                Quantité
                                            </th>

                                            {auth.user?.role === "admin" && (
                                                <th className="whitespace-nowrap border-b border-blue-500 px-4 py-4 text-center font-bold sm:px-6 sm:py-5">
                                                    Actions
                                                </th>
                                            )}

                                        </tr>

                                    </thead>


                                    <tbody className="divide-y divide-slate-100">

                                        {donne.map((m) => (

                                            <tr
                                                key={m.id}
                                                className="transition hover:bg-blue-50/50"
                                            >

                                                <td className="whitespace-nowrap px-4 py-4 sm:px-6 sm:py-5">

                                                    <div className="flex items-center gap-3">

                                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                                                            <Package size={20} />
                                                        </div>

                                                        <span className="font-semibold text-slate-800">
                                                            {m.nom}
                                                        </span>

                                                    </div>

                                                </td>


                                                <td className="whitespace-nowrap px-4 py-4 sm:px-6 sm:py-5">

                                                    <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                                                        m.dispo === "disponible"
                                                            ? "bg-green-100 text-green-700"
                                                            : "bg-red-100 text-red-700"
                                                    }`}>

                                                        {m.dispo || "Non renseigné"}

                                                    </span>

                                                </td>


                                                <td className="whitespace-nowrap px-4 py-4 sm:px-6 sm:py-5">

                                                    <div className="flex items-center gap-2 font-semibold text-slate-700">

                                                        <Warehouse
                                                            size={18}
                                                            className="shrink-0 text-slate-400"
                                                        />

                                                        {m.quantite}

                                                    </div>

                                                </td>

                                                {auth.user?.role === "admin" && (
                                                    <td className="whitespace-nowrap px-4 py-4 text-center sm:px-6 sm:py-5">

                                                        <div className="flex items-center justify-center gap-2">

                                                            <button
                                                                onClick={() => navigate(`/supprimerProduit/${m.produitId}`)}
                                                                className="flex items-center justify-center gap-2 rounded-lg bg-red-50 px-3 py-2.5 text-xs font-semibold text-red-600 transition hover:bg-red-600 hover:text-white sm:px-4"
                                                            >

                                                                <Trash2 size={16} />

                                                                Supprimer

                                                            </button>

                                                        </div>

                                                    </td>
                                                )}

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>

                        ) : (

                            !loading && (

                                <div className="px-4 py-12 text-center sm:px-5 sm:py-16">

                                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                                        <Package size={32} />
                                    </div>

                                    <h3 className="mb-2 text-base font-bold text-slate-700 sm:text-lg">
                                        Aucun produit trouvé
                                    </h3>

                                    <p className="text-sm text-slate-500">
                                        Aucun produit n'est actuellement enregistré.
                                    </p>

                                </div>

                            )

                        )}

                    </div>

                    {loading && (

                        <div className="flex items-center justify-center gap-3 py-8 text-blue-600">

                            <LoaderCircle size={22} className="animate-spin" />

                            <span className="text-sm font-medium">
                                Chargement des produits...
                            </span>

                        </div>

                    )}

                    {!hasMore && donne.length > 0 && (

                        <p className="py-6 text-center text-sm text-slate-400">
                            Tous les produits ont été chargés.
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
