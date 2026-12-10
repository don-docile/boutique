
import { useContext, useState } from "react";
import { Link } from "react-router-dom";

import { networkContext } from "../NetworkContext";

import {
    Store,
    Wifi,
    WifiOff,
    User,
    UserRound,
    Mail,
    Lock,
    ShieldCheck,
    UserPlus,
    Package,
    ArrowLeftRight,
    Users
} from "lucide-react";

const emailRegex =
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const nomRegex = /^[a-zA-ZÀ-ÿ\s]+$/;

const initial = {
    nom: "",
    prenom: "",
    email: "",
    password: "",
    role: ""
};

export const AuthFormulaire = ({ callback }) => {

    const [donne, setDonne] = useState(initial);
    const [message, setMessage] = useState("");
    const [typeMessage, setTypeMessage] = useState("error");

    const { isOnline } = useContext(networkContext);

    const handleChange = (e) => {
        setDonne(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const afficherMessage = (texte, type = "error") => {
        setMessage(texte);
        setTypeMessage(type);

        setTimeout(() => {
            setMessage("");
        }, 5000);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        const data = {
            nom: donne.nom.trim().toUpperCase(),
            prenom: donne.prenom.trim().toLowerCase(),
            email: donne.email.trim().toLowerCase(),
            password: donne.password,
            role: donne.role
        };

        if (!nomRegex.test(data.nom)) {
            afficherMessage("Nom invalide");
            return;
        }

        if (!nomRegex.test(data.prenom)) {
            afficherMessage("Prénom invalide");
            return;
        }

        if (!emailRegex.test(data.email)) {
            afficherMessage("Email invalide");
            return;
        }

        if (data.password.length < 6) {
            afficherMessage("Votre mot de passe est faible");
            return;
        }

        try {
            if (!isOnline) {
                afficherMessage(
                    "Vous êtes hors ligne, veuillez vous connecter"
                );
                return;
            }

            await callback(data);

            afficherMessage(
                "Votre compte a été créé avec succès",
                "success"
            );

            setDonne(initial);

        } catch (err) {
            afficherMessage(err.message);
        }
    };

    const champsRemplis =
        donne.nom.trim() !== "" &&
        donne.prenom.trim() !== "" &&
        donne.email.trim() !== "" &&
        donne.password !== "" &&
        donne.role !== "";

    return (
        <div className="min-h-screen w-full overflow-x-hidden bg-slate-100">

            <header className="fixed top-0 left-0 right-0 z-50 min-h-16 sm:min-h-20 bg-blue-600 shadow-lg">

                <div className="flex min-h-16 sm:min-h-20 w-full items-center justify-between gap-2 px-3 sm:px-5 md:px-10">

                    <div className="flex min-w-0 items-center gap-2 sm:gap-3 text-white">

                        <div className="shrink-0 rounded-xl bg-white/20 p-1.5 sm:p-2">
                            <Store size={24} className="sm:w-7 sm:h-7" />
                        </div>

                        <div className="min-w-0">
                            <h1 className="truncate text-base sm:text-xl font-bold">
                                Ma Boutique
                            </h1>

                            <p className="text-[10px] sm:text-xs text-blue-100">
                                Gestion commerciale
                            </p>
                        </div>

                    </div>

                    <div className="shrink-0">

                        {isOnline ? (
                            <span className="flex items-center gap-1.5 sm:gap-2 rounded-full bg-green-500 px-2 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white">
                                <Wifi size={15} />
                                <span>En ligne</span>
                            </span>
                        ) : (
                            <span className="flex items-center gap-1.5 sm:gap-2 rounded-full bg-red-500 px-2 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white">
                                <WifiOff size={15} />
                                <span>Hors ligne</span>
                            </span>
                        )}

                    </div>

                </div>

            </header>

            <main className="min-h-screen w-full px-3 sm:px-5 md:px-8 pb-8 sm:pb-10 pt-24 sm:pt-28">

                <div className="mx-auto w-full max-w-2xl">

                    <div className="overflow-hidden rounded-xl sm:rounded-2xl border border-slate-200 bg-white shadow-xl">

                        <div className="bg-blue-600 px-3 sm:px-6 py-6 sm:py-7 text-center text-white">

                            <div className="mx-auto mb-3 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-white/20">
                                <UserPlus size={26} className="sm:w-[30px] sm:h-[30px]" />
                            </div>

                            <h2 className="text-xl sm:text-2xl font-bold">
                                Créer votre compte
                            </h2>

                            <p className="mt-2 text-xs sm:text-sm text-blue-100">
                                Remplissez les informations pour vous inscrire
                            </p>

                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-4 sm:space-y-5 p-3 sm:p-6 md:p-8"
                        >

                            <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">

                                <div className="min-w-0">
                                    <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                                        <User size={17} className="text-blue-600 shrink-0" />
                                        Nom
                                    </label>

                                    <input
                                        type="text"
                                        name="nom"
                                        value={donne.nom}
                                        onChange={handleChange}
                                        placeholder="Votre nom"
                                        className="w-full min-w-0 rounded-xl border border-slate-300 px-3 sm:px-4 py-3 text-sm sm:text-base outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>

                                <div className="min-w-0">
                                    <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                                        <UserRound size={17} className="text-blue-600 shrink-0" />
                                        Prénom
                                    </label>

                                    <input
                                        type="text"
                                        name="prenom"
                                        value={donne.prenom}
                                        onChange={handleChange}
                                        placeholder="Votre prénom"
                                        className="w-full min-w-0 rounded-xl border border-slate-300 px-3 sm:px-4 py-3 text-sm sm:text-base outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>

                            </div>

                            <div className="min-w-0">
                                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                                    <Mail size={17} className="text-blue-600 shrink-0" />
                                    Adresse email
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={donne.email}
                                    onChange={handleChange}
                                    placeholder="exemple@email.com"
                                    className="w-full min-w-0 rounded-xl border border-slate-300 px-3 sm:px-4 py-3 text-sm sm:text-base outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />
                            </div>

                            <div className="min-w-0">
                                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                                    <Lock size={17} className="text-blue-600 shrink-0" />
                                    Mot de passe
                                </label>

                                <input
                                    type="password"
                                    name="password"
                                    value={donne.password}
                                    onChange={handleChange}
                                    placeholder="Minimum 6 caractères"
                                    className="w-full min-w-0 rounded-xl border border-slate-300 px-3 sm:px-4 py-3 text-sm sm:text-base outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />
                            </div>

                            {/* ROLE */}

                            <div className="min-w-0">
                                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                                    <ShieldCheck size={17} className="text-blue-600 shrink-0" />
                                    Rôle
                                </label>

                                <select
                                    name="role"
                                    value={donne.role}
                                    onChange={handleChange}
                                    className="w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3 sm:px-4 py-3 text-sm sm:text-base outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                >
                                    <option value="">
                                        Sélectionner un rôle
                                    </option>

                                    <option value="admin">
                                        Administrateur
                                    </option>

                                    <option value="coequipier">
                                        Coéquipier
                                    </option>
                                </select>
                            </div>

                            {message && (
                                <div
                                    className={`rounded-xl border p-3 sm:p-4 text-sm font-medium break-words ${
                                        typeMessage === "success"
                                            ? "border-green-200 bg-green-50 text-green-700"
                                            : "border-red-200 bg-red-50 text-red-700"
                                    }`}
                                >
                                    {message}
                                </div>
                            )}

                            {/* BOUTON */}

                            <button
                                type="submit"
                                disabled={!champsRemplis}
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 sm:px-5 py-3 sm:py-3.5 text-sm sm:text-base font-semibold text-white shadow-md transition hover:bg-blue-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-400"
                            >
                                <UserPlus size={19} />
                                Créer mon compte
                            </button>

                        </form>

                    </div>

                    <div className="mt-5 sm:mt-6 rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-3 sm:p-5 shadow-md">

                        <h3 className="mb-4 text-center text-sm sm:text-base font-bold text-slate-700">
                            Navigation
                        </h3>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">

                            <Link
                                to="/listeProduits"
                                className="flex min-w-0 items-center justify-center gap-2 rounded-xl bg-slate-100 px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-blue-100 hover:text-blue-700 active:scale-[0.98]"
                            >
                                <Package size={18} className="shrink-0" />
                                Produits
                            </Link>

                            <Link
                                to="/listeTransactions"
                                className="flex min-w-0 items-center justify-center gap-2 rounded-xl bg-slate-100 px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-blue-100 hover:text-blue-700 active:scale-[0.98]"
                            >
                                <ArrowLeftRight size={18} className="shrink-0" />
                                Transactions
                            </Link>

                            <Link
                                to="/listeCoequipiers"
                                className="flex min-w-0 items-center justify-center gap-2 rounded-xl bg-slate-100 px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-blue-100 hover:text-blue-700 active:scale-[0.98]"
                            >
                                <Users size={18} className="shrink-0" />
                                Coéquipiers
                            </Link>

                        </div>

                    </div>

                </div>

            </main>

        </div>
    );
};
