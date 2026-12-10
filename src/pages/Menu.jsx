
import {
    CircleUserRound,
    ChartNoAxesColumnIncreasing,
    Package,
    ArrowLeftRight,
    Store,
    LayoutDashboard,
    LogIn
} from "lucide-react";

import { useLocation, useNavigate } from "react-router-dom";

export const Menu = () => {

    const navigate = useNavigate();
    const location = useLocation();

    const menus = [
        {
            nom: "Produits",
            icon: Package,
            route: "/listeProduits"
        },
        {
            nom: "Transactions",
            icon: ArrowLeftRight,
            route: "/listeTransactions"
        },
        {
            nom: "Coéquipiers",
            icon: CircleUserRound,
            route: "/listeCoequipiers"
        },
        {
            nom: "Statistiques",
            icon: ChartNoAxesColumnIncreasing,
            route: "/statistique"
        },
        {
            nom: "Logout",
            icon: LogIn,
            route: "/logout"
        }
    ];

    return (

        <aside className="
            fixed
            left-0
            top-20
            z-40
            flex
            h-[calc(100vh-5rem)]
            w-64
            flex-col
            border-r
            border-slate-800
            bg-slate-900
            text-white
            shadow-xl
        ">

            {/* LOGO */}
            <div className="border-b border-slate-700 p-6">

                <div className="flex items-center gap-3">

                    <div className="rounded-xl bg-blue-600 p-3">
                        <Store size={25} />
                    </div>

                    <div>
                        <h2 className="text-xl font-bold">
                            Ma Boutique
                        </h2>

                        <p className="text-xs text-slate-400">
                            Gestion commerciale
                        </p>
                    </div>

                </div>

            </div>

            {/* NAVIGATION */}
            <nav className="flex-1 space-y-2 p-4">

                <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Menu principal
                </p>

                {menus.map((m, index) => {

                    const Icon = m.icon;

                    const actif = location.pathname === m.route;

                    return (

                        <button
                            key={index}
                            onClick={() => navigate(m.route)}
                            className={`
                                flex
                                w-full
                                items-center
                                gap-3
                                rounded-xl
                                px-4
                                py-3
                                text-left
                                transition-all
                                duration-200
                                ${
                                    actif
                                        ? "bg-blue-600 text-white shadow-md"
                                        : "text-slate-300 hover:bg-slate-800 hover:text-white"
                                }
                            `}
                        >

                            <Icon size={21} />

                            <span className="font-medium">
                                {m.nom}
                            </span>

                        </button>

                    );

                })}

            </nav>

            {/* FOOTER */}
            <div className="border-t border-slate-700 p-5">

                <div className="flex items-center gap-3">

                    <div className="rounded-lg bg-slate-800 p-2">
                        <LayoutDashboard size={20} />
                    </div>

                    <div>
                        <p className="text-sm font-semibold">
                            Espace gestion
                        </p>

                        <p className="text-xs text-slate-400">
                            Administration
                        </p>
                    </div>

                </div>

                <p className="mt-5 text-center text-xs text-slate-500">
                    © 2026 Ma Boutique
                </p>

            </div>

        </aside>

    );
};
