
import { useState, useContext } from "react";
import { networkContext } from "../NetworkContext";
import { useNavigate, Link } from "react-router-dom";
import { logout } from "../services/serviceAuth";
import { Menu } from "../pages/Menu";

import {
    Store,
    Wifi,
    WifiOff,
    LogOut,
    ShieldCheck,
    AlertTriangle,
    ArrowLeft,
    Package,
    ArrowLeftRight,
    Users
} from "lucide-react";

export const Logout = () => {

    const [message, setMessage] = useState("");
    const [option, setOption] = useState(false);

    const { isOnline } = useContext(networkContext);

    const navigate = useNavigate();

    const handleDeconnexion = async () => {

        try {

            if (!isOnline) {
                setMessage("Vous êtes offline, déconnexion impossible");
                return;
            }

            await logout();
            navigate(`/login`);

        } catch (err) {
            setMessage(err.message);
        }
    };

    return (

        <div className="min-h-screen bg-slate-100">

            {/* HEADER */}

            <header className="fixed left-0 right-0 top-0 z-50 min-h-16 bg-blue-600 shadow-lg sm:min-h-20">

                <div className="flex min-h-16 items-center justify-between gap-2 px-3 sm:min-h-20 sm:px-6 md:px-10">

                    <div className="flex min-w-0 items-center gap-2 text-white sm:gap-3">

                        <div className="shrink-0 rounded-xl bg-white/20 p-2">
                            <Store size={24} className="sm:h-7 sm:w-7" />
                        </div>

                        <div className="min-w-0">
                            <h1 className="truncate text-base font-bold sm:text-xl">
                                Ma Boutique
                            </h1>

                            <p className="text-[10px] text-blue-100 sm:text-xs">
                                Gestion commerciale
                            </p>
                        </div>

                    </div>

                    {isOnline ? (

                        <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-green-500 px-2.5 py-2 text-xs font-semibold text-white sm:gap-2 sm:px-4 sm:text-sm">
                            <Wifi size={15} />
                            En ligne
                        </span>

                    ) : (

                        <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-red-500 px-2.5 py-2 text-xs font-semibold text-white sm:gap-2 sm:px-4 sm:text-sm">
                            <WifiOff size={15} />
                            Hors ligne
                        </span>

                    )}

                </div>

            </header>

            {/* MENU LATERAL */}

            <Menu />

            {/* CONTENU PRINCIPAL */}

            <main className="min-h-screen px-3 pb-8 pt-24 sm:px-5 sm:pb-10 sm:pt-28 md:ml-64">

                <div className="mx-auto w-full max-w-2xl">

                    {/* TITRE */}

                    <div className="mb-5 sm:mb-7">

                        <div className="flex items-center gap-3">

                            <div className="shrink-0 rounded-xl bg-red-100 p-2.5 text-red-600 sm:p-3">
                                <LogOut size={24} className="sm:h-[27px] sm:w-[27px]" />
                            </div>

                            <div className="min-w-0">
                                <h2 className="text-xl font-bold text-slate-800 sm:text-2xl">
                                    Déconnexion
                                </h2>

                                <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                                    Quitter votre espace de gestion
                                </p>
                            </div>

                        </div>

                    </div>

                    {/* CARTE DE DECONNEXION */}

                    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md sm:rounded-2xl">

                        <div className="bg-blue-600 px-4 py-6 text-center text-white sm:px-6 sm:py-7">

                            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-white/20 sm:h-16 sm:w-16">
                                <ShieldCheck size={30} className="sm:h-[34px] sm:w-[34px]" />
                            </div>

                            <h3 className="text-xl font-bold sm:text-2xl">
                                Sécurité du compte
                            </h3>

                            <p className="mt-2 text-xs text-blue-100 sm:text-sm">
                                Gérez votre session en toute sécurité
                            </p>

                        </div>

                        <div className="space-y-5 p-4 sm:space-y-6 sm:p-6 md:p-8">

                            {/* QUESTION */}

                            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center sm:p-6">

                                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600 sm:h-14 sm:w-14">
                                    <LogOut size={25} className="sm:h-7 sm:w-7" />
                                </div>

                                <h3 className="text-lg font-bold text-slate-800 sm:text-xl">
                                    Veux-tu te déconnecter ?
                                </h3>

                                <p className="mt-2 text-xs leading-relaxed text-slate-500 sm:text-sm">
                                    Tu vas quitter ton compte et retourner à la page de connexion.
                                </p>

                            </div>

                            {/* MESSAGE */}

                            {message && (

                                <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-700 sm:p-4">

                                    <AlertTriangle size={20} className="mt-0.5 shrink-0" />

                                    <span className="break-words">
                                        {message}
                                    </span>

                                </div>

                            )}

                            {/* BOUTON PRINCIPAL */}

                            <div className="flex justify-center">

                                <button
                                    onClick={() => setOption(true)}
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-red-700 active:scale-[0.99] sm:px-6 sm:text-base"
                                >
                                    <LogOut size={19} />
                                    Se déconnecter
                                </button>

                            </div>

                            {/* CONFIRMATION */}

                            {option && (

                                <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 sm:p-5">

                                    <h4 className="mb-2 text-center font-bold text-slate-800">
                                        Confirmation
                                    </h4>

                                    <p className="mb-5 text-center text-xs leading-relaxed text-slate-600 sm:text-sm">
                                        Es-tu sûr de vouloir te déconnecter ?
                                    </p>

                                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                                        <button
                                            onClick={handleDeconnexion}
                                            className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700 sm:text-base"
                                        >
                                            <LogOut size={18} />
                                            Oui, déconnecter
                                        </button>

                                        <button
                                            onClick={() => navigate("/listeProduits")}
                                            className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:text-base"
                                        >
                                            <ArrowLeft size={18} />
                                            Retour
                                        </button>

                                    </div>

                                </div>

                            )}

                        </div>

                    </div>

                </div>

            </main>

        </div>
    );
};
