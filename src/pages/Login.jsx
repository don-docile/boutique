
import { useContext, useState } from "react";
import { networkContext } from "../NetworkContext";
import { useNavigate, Link } from "react-router-dom";
import { Menu } from "../pages/Menu";

import {
    Store,
    Wifi,
    WifiOff,
    Mail,
    LockKeyhole,
    LogIn,
    Package,
    ArrowLeftRight,
    Users
} from "lucide-react";

const initial = {
    email: "",
    password: ""
};

const emailRegex =
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export const Login = ({ callback }) => {

    const navigate = useNavigate();

    const [message, setMessage] = useState("");
    const [donne, setDonne] = useState(initial);

    const { isOnline } = useContext(networkContext);

    const afficherMessage = (texte) => {
        setMessage(texte);

        setTimeout(() => {
            setMessage("");
        }, 10000);
    };

    const handleChange = (e) => {
        setDonne(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        if (!emailRegex.test(donne.email.trim())) {
            afficherMessage("Votre email est invalide");
            return;
        }

        if (donne.password.length < 6) {
            afficherMessage("Mot de passe invalide");
            return;
        }

        if (!isOnline) {
            afficherMessage(
                "Vous êtes hors ligne, veuillez vous connecter à Internet"
            );
            return;
        }

        const realEmail = donne.email.trim().toLowerCase();

        try {

            await callback({
                email: realEmail,
                password: donne.password
            });

            setDonne(initial);

            navigate("/listeProduits");

        } catch (err) {

            afficherMessage(err.message);

            navigate("/login");
        }
    };

    return (

        <div className="min-h-screen bg-slate-100">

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


            <main className="min-h-screen px-3 pb-8 pt-24 sm:px-5 sm:pb-10 sm:pt-28 md:ml-64">

                <div className="mx-auto w-full max-w-2xl">

                    <div className="mb-5 sm:mb-7">

                        <div className="flex items-center gap-3">

                            <div className="shrink-0 rounded-xl bg-blue-100 p-2.5 text-blue-600 sm:p-3">
                                <LogIn size={24} className="sm:h-[27px] sm:w-[27px]" />
                            </div>

                            <div className="min-w-0">
                                <h2 className="text-xl font-bold text-slate-800 sm:text-2xl">
                                    Connexion
                                </h2>

                                <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                                    Accédez à votre espace de gestion
                                </p>
                            </div>

                        </div>

                    </div>

                    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md sm:rounded-2xl">

                        <div className="bg-blue-600 px-4 py-6 text-center text-white sm:px-6 sm:py-7">

                            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/20 sm:h-14 sm:w-14">
                                <LogIn size={26} className="sm:h-[30px] sm:w-[30px]" />
                            </div>

                            <h3 className="text-lg font-bold sm:text-2xl">
                                Se connecter à votre compte
                            </h3>

                            <p className="mt-2 text-xs text-blue-100 sm:text-sm">
                                Entrez vos identifiants pour continuer
                            </p>

                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-5 p-4 sm:space-y-6 sm:p-6 md:p-8"
                        >

                            <div>

                                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                                    <Mail size={18} className="shrink-0 text-blue-600" />
                                    Adresse email
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={donne.email}
                                    placeholder="Entrez votre email"
                                    onChange={handleChange}
                                    required
                                    className="w-full min-w-0 rounded-xl border border-slate-300 px-3 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:px-4 sm:text-base"
                                />

                            </div>

                            <div>

                                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                                    <LockKeyhole size={18} className="shrink-0 text-blue-600" />
                                    Mot de passe
                                </label>

                                <input
                                    type="password"
                                    name="password"
                                    value={donne.password}
                                    placeholder="Entrez votre mot de passe"
                                    onChange={handleChange}
                                    required
                                    className="w-full min-w-0 rounded-xl border border-slate-300 px-3 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:px-4 sm:text-base"
                                />

                            </div>

                            {message && (

                                <div className="break-words rounded-xl border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-700 sm:p-4">
                                    {message}
                                </div>

                            )}

                            {donne.email && donne.password && (

                                <button
                                    type="submit"
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-blue-700 active:scale-[0.99] sm:text-base"
                                >
                                    <LogIn size={19} />
                                    Se connecter
                                </button>

                            )}

                        </form>

                    </div>

                </div>

            </main>

        </div>
    );
};
