
import {
    useState,
    useMemo,
    useEffect,
    useContext
} from "react";

import { useNavigate } from "react-router-dom";

import { authContext } from "../contexts/AuthContext";
import { networkContext } from "../NetworkContext";
import { Menu } from "../pages/Menu";

import {
    Users,
    Mail,
    ShieldCheck,
    UserRound,
    ArrowDownAZ,
    Filter,
    Wifi,
    WifiOff,
    Trash2,
    UserCog,
    CircleUserRound,
    UserPlus
} from "lucide-react";

export const ListeCoequipiers = () => {

    const [ordre, setOrdre] = useState(() => {
        return localStorage.getItem("ordre") || "";
    });

    const [trie, setTrie] = useState("all");

    const navigate = useNavigate();

    const { auth } = useContext(authContext);
    const { isOnline } = useContext(networkContext);

    const data = useMemo(() => {

        const liste = (auth.coequipiers || []).filter((m) => {

            if (trie === "all") return true;

            return m.role === trie;

        });

        if (ordre) {

            return [...liste].sort((a, b) => {

                return String(a[ordre] || "").localeCompare(
                    String(b[ordre] || ""),
                    "fr"
                );

            });

        }

        return liste;

    }, [auth.coequipiers, trie, ordre]);

    useEffect(() => {
        localStorage.setItem("ordre", ordre);
    }, [ordre]);

    return (

        <div className="min-h-screen min-w-0 bg-slate-100">

            <header className="fixed left-0 right-0 top-0 z-50 min-h-16 border-b border-blue-700 bg-blue-600 px-3 shadow-md sm:min-h-20 sm:px-6">

                <div className="flex min-h-16 items-center justify-between gap-2 sm:min-h-20 sm:gap-4">

                    <div className="min-w-0">
                        <h1 className="break-words text-base font-bold text-white sm:text-2xl">
                            Gestion des utilisateurs
                        </h1>

                        <p className="hidden text-sm text-blue-100 sm:block">
                            Administration et gestion des membres de votre équipe.
                        </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2 sm:gap-3">

                        <div className={`flex items-center gap-2 rounded-xl px-2 py-2 text-xs font-semibold sm:px-4 sm:text-sm ${
                            isOnline
                                ? "bg-green-500 text-white"
                                : "bg-red-500 text-white"
                        }`}>

                            {isOnline
                                ? <Wifi size={18} />
                                : <WifiOff size={18} />
                            }

                            <span className="hidden sm:inline">
                                {isOnline ? "Online" : "Offline"}
                            </span>

                        </div>

                        <div className="flex items-center gap-2 rounded-xl bg-white/10 px-2 py-2 sm:gap-3 sm:px-4">

                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-blue-700 sm:h-9 sm:w-9">
                                <CircleUserRound size={23} />
                            </div>

                            <div className="hidden min-w-0 sm:block">

                                <p className="max-w-36 truncate text-sm font-bold text-white">
                                    {auth.user?.nom} {auth.user?.prenom}
                                </p>

                                <p className="text-xs text-blue-100">
                                    {auth.user?.role}
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </header>

            <Menu />

            <main className="ml-0 min-w-0 pt-32 sm:pt-36 md:ml-64">

                <div className="fixed left-0 right-0 top-16 z-40 flex min-h-16 items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 py-2 shadow-sm sm:top-20 sm:px-6 md:left-64">

                    <div className="flex min-w-0 items-center gap-2 text-xs font-semibold text-slate-700 sm:text-sm">
                        <Users size={19} className="shrink-0 text-blue-600" />
                        <span className="truncate">Gestion de l'équipe</span>
                    </div>

                    {auth.user?.role === "admin" && (
                        <button
                            onClick={() => navigate("/authFormulaire")}
                            className="flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-3 py-2 text-xs font-semibold text-white shadow-md transition hover:bg-blue-700 sm:px-4 sm:py-2.5 sm:text-sm"
                        >
                            <UserPlus size={17} />
                            <span>Créer compte</span>
                        </button>
                    )}

                </div>

                <div className="min-w-0 p-3 sm:p-6 lg:p-8">

                    <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">

                        <div className="flex min-w-0 items-center gap-3">

                            <div className="shrink-0 rounded-xl bg-blue-600 p-2.5 text-white shadow-md sm:p-3">
                                <Users size={26} />
                            </div>

                            <div className="min-w-0">

                                <h2 className="break-words text-xl font-bold text-slate-800 sm:text-3xl">
                                    Liste des coéquipiers
                                </h2>

                                <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                                    Consultez les informations de votre équipe.
                                </p>

                            </div>

                        </div>

                        <div className="flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm sm:w-auto sm:px-5">

                            <Users size={23} className="shrink-0 text-blue-600" />

                            <div>

                                <p className="text-xs text-slate-500">
                                    Total des membres
                                </p>

                                <p className="text-xl font-bold text-slate-800">
                                    {data.length}
                                </p>

                            </div>

                        </div>

                    </div>

                    <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:mb-7 sm:p-5">

                        <div className="mb-4 flex items-center gap-2">

                            <Filter size={19} className="shrink-0 text-blue-600" />

                            <h3 className="font-bold text-slate-800">
                                Recherche et classement
                            </h3>

                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">

                            <div className="min-w-0">

                                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">

                                    <UserCog size={17} className="shrink-0 text-blue-600" />

                                    Filtrer par rôle

                                </label>

                                <select
                                    value={trie}
                                    onChange={(e) => setTrie(e.target.value)}
                                    className="w-full min-w-0 rounded-xl border border-slate-300 bg-slate-50 px-3 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:px-4"
                                >

                                    <option value="all">Tous les rôles</option>
                                    <option value="admin">Administrateur</option>
                                    <option value="coequipier">Coéquipier</option>
                                    <option value="client">Client</option>

                                </select>

                            </div>

                            <div className="min-w-0">

                                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">

                                    <ArrowDownAZ size={17} className="shrink-0 text-blue-600" />

                                    Classer par

                                </label>

                                <select
                                    value={ordre}
                                    onChange={(e) => setOrdre(e.target.value)}
                                    className="w-full min-w-0 rounded-xl border border-slate-300 bg-slate-50 px-3 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:px-4"
                                >

                                    <option value="">Ordre par défaut</option>
                                    <option value="nom">Nom</option>
                                    <option value="prenom">Prénom</option>
                                    <option value="email">Email</option>
                                    <option value="role">Rôle</option>

                                </select>

                            </div>

                        </div>

                    </div>

                    <div className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                        <div className="flex min-h-20 items-center justify-between gap-3 border-b border-slate-200 bg-white px-3 py-4 sm:px-5">

                            <div className="min-w-0">

                                <h3 className="text-base font-bold text-slate-800 sm:text-lg">
                                    Membres de l'équipe
                                </h3>

                                <p className="mt-1 text-xs text-slate-500">
                                    Liste des utilisateurs enregistrés
                                </p>

                            </div>

                            <span className="shrink-0 rounded-lg bg-blue-50 px-2 py-2 text-xs font-semibold text-blue-700 sm:px-3">
                                {data.length} membre(s)
                            </span>

                        </div>

                        {data.length > 0 ? (

                            <div className="w-full overflow-x-auto">

                                <table className="w-full min-w-[750px] border-collapse text-left">

                                    <thead>

                                        <tr className="bg-blue-600 text-xs uppercase tracking-wider text-white">

                                            <th className="whitespace-nowrap border-b border-blue-500 px-4 py-4 font-bold sm:px-6 sm:py-5">
                                                Nom complet
                                            </th>

                                            <th className="whitespace-nowrap border-b border-blue-500 px-4 py-4 font-bold sm:px-6 sm:py-5">
                                                Email
                                            </th>

                                            <th className="whitespace-nowrap border-b border-blue-500 px-4 py-4 font-bold sm:px-6 sm:py-5">
                                                Rôle
                                            </th>

                                            {auth.user?.role === "admin" && (
                                                <th className="whitespace-nowrap border-b border-blue-500 px-4 py-4 text-center font-bold sm:px-6 sm:py-5">
                                                    Actions
                                                </th>
                                            )}

                                        </tr>

                                    </thead>

                                    <tbody className="divide-y divide-slate-100">

                                        {data.map((m) => (

                                            <tr
                                                key={m.id}
                                                className="transition hover:bg-blue-50/50"
                                            >

                                                <td className="whitespace-nowrap px-4 py-4 sm:px-6 sm:py-5">

                                                    <div className="flex items-center gap-3">

                                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                                                            <UserRound size={20} />
                                                        </div>

                                                        <span className="font-semibold text-slate-800">
                                                            {m.nom} {m.prenom}
                                                        </span>

                                                    </div>

                                                </td>

                                                <td className="whitespace-nowrap px-4 py-4 sm:px-6 sm:py-5">

                                                    <div className="flex items-center gap-2 text-sm text-slate-600">

                                                        <Mail size={17} className="shrink-0 text-slate-400" />

                                                        {m.email}

                                                    </div>

                                                </td>

                                                <td className="whitespace-nowrap px-4 py-4 sm:px-6 sm:py-5">

                                                    <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                                                        m.role === "admin"
                                                            ? "bg-purple-100 text-purple-700"
                                                            : m.role === "coequipier"
                                                            ? "bg-blue-100 text-blue-700"
                                                            : "bg-slate-100 text-slate-600"
                                                    }`}>

                                                        {m.role}

                                                    </span>

                                                </td>

                                                {auth.user?.role === "admin" && (
                                                    <td className="whitespace-nowrap px-4 py-4 text-center sm:px-6 sm:py-5">

                                                        <button
                                                            onClick={() => navigate("/supprimerUser")}
                                                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-50 px-3 py-2.5 text-xs font-semibold text-red-600 transition hover:bg-red-600 hover:text-white sm:px-4"
                                                        >

                                                            <Trash2 size={16} />

                                                            Supprimer

                                                        </button>

                                                    </td>
                                                )}

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>

                        ) : (

                            <div className="px-4 py-12 text-center sm:px-5 sm:py-16">

                                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-400">

                                    <Users size={32} />

                                </div>

                                <h3 className="mb-2 text-base font-bold text-slate-700 sm:text-lg">
                                    Aucun coéquipier trouvé
                                </h3>

                                <p className="text-sm text-slate-500">
                                    Aucun membre ne correspond à votre filtre.
                                </p>

                            </div>

                        )}

                    </div>

                </div>

            </main>

        </div>

    );

};
