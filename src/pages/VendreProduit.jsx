
import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { networkContext } from "../NetworkContext";
import { Menu } from "../pages/Menu";

import {
    Store,
    Wifi,
    WifiOff,
    ShoppingCart,
    Package,
    ArrowLeftRight,
    Tag,
    Boxes,
    Banknote,
    AlertTriangle,
    CheckCircle2
} from "lucide-react";

const chiffresRegex = /^[0-9]+$/;

const initial = {
    nom: "",
    quantite: "",
    categorie: "",
    prixVente: ""
};

export const VendreProduit = ({ callback }) => {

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
        }, 3000);
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!chiffresRegex.test(donne.quantite)) {
            afficherMessage("La quantité doit être un chiffre entier");
            return;
        }

        if (Number(donne.quantite) <= 0) {
            afficherMessage("La quantité doit être supérieure à zéro");
            return;
        }

        if (Number(donne.prixVente) <= 0) {
            afficherMessage("Le prix doit être supérieur à zéro");
            return;
        }

        try {

            const data = {
                nom: donne.nom,
                quantite: Number(donne.quantite),
                prixVente: Number(donne.prixVente)
            };

            const m = {
                ...data,
                isOnline
            };

            await callback(m);

            afficherMessage("La transaction est réussie", "success");

            setDonne(initial);

        } catch (err) {

            afficherMessage(err.message);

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

            <main className="min-h-screen px-3 pb-8 pt-24 sm:px-6 sm:pb-10 sm:pt-28 lg:px-8 md:ml-64">

                <div className="mx-auto w-full max-w-4xl">

                    {/* TITRE */}

                    <div className="mb-5 sm:mb-7">

                        <div className="flex items-center gap-3">

                            <div className="shrink-0 rounded-xl bg-blue-100 p-2.5 text-blue-600 sm:p-3">
                                <ShoppingCart size={24} className="sm:h-[27px] sm:w-[27px]" />
                            </div>

                            <div className="min-w-0">
                                <h2 className="text-xl font-bold text-slate-800 sm:text-2xl">
                                    Vendre un produit
                                </h2>

                                <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                                    Enregistrer une nouvelle transaction de vente
                                </p>
                            </div>

                        </div>

                    </div>

                    {/* FORMULAIRE */}

                    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md sm:rounded-2xl">

                        <div className="border-b border-slate-200 bg-slate-50 px-4 py-4 sm:px-6 sm:py-5">

                            <h3 className="flex items-center gap-2 font-bold text-slate-700">
                                <ShoppingCart size={20} className="shrink-0 text-blue-600" />
                                Informations de la vente
                            </h3>

                            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                                Choisissez le produit et indiquez les détails de la vente
                            </p>

                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-5 p-4 sm:space-y-6 sm:p-6"
                        >

                            {/* CATEGORIE ET PRODUIT */}

                            <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">

                                <div className="min-w-0">

                                    <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                                        <Tag size={17} className="shrink-0 text-blue-600" />
                                        Catégorie
                                    </label>

                                    <select
                                        name="categorie"
                                        value={donne.categorie}
                                        onChange={handleChange}
                                        className="w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:px-4 sm:text-base"
                                    >
                                        <option value="">
                                            Choisir une catégorie
                                        </option>

                                        <option value="boisson">
                                            Boisson
                                        </option>

                                        <option value="alimentation">
                                            Alimentation
                                        </option>

                                        <option value="vetements">
                                            Vêtements
                                        </option>

                                    </select>

                                </div>

                                {/* PRODUIT */}

                                <div className="min-w-0">

                                    <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                                        <Package size={17} className="shrink-0 text-blue-600" />
                                        Produit
                                    </label>

                                    {donne.categorie === "boisson" && (

                                        <select
                                            name="nom"
                                            value={donne.nom}
                                            onChange={handleChange}
                                            className="w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:px-4 sm:text-base"
                                        >
                                            <option value="">
                                                Choisir une boisson
                                            </option>

                                            <option value="wine">Wine</option>
                                            <option value="orange">Orange</option>
                                            <option value="novaria">Novaria</option>
                                            <option value="nile">Nile</option>
                                            <option value="kinju">Kinju</option>
                                            <option value="amstel">Amstel</option>
                                            <option value="black">Black</option>
                                            <option value="coca cola">Coca Cola</option>
                                            <option value="fanta">Fanta</option>
                                            <option value="the vert">The vert</option>
                                            <option value="belle saveur">Belle saveur</option>
                                            <option value="bock">Bock</option>
                                            <option value="the">The</option>
                                            <option value="caffe">Caffe</option>
                                            <option value="jus de citron">Jus de citron</option>
                                            <option value="jus d'ananas">Jus d'ananas</option>
                                            <option value="energy">Energy</option>
                                            <option value="caffe"></option>
                                            <option value="eau gazeuse">Eau gezeuse</option>
                                            <option value="eagle water">Eagle water</option>
                                            <option value="pepsi">Pepsi</option>

                                        </select>

                                    )}

                                    {donne.categorie === "vetements" && (

                                        <select
                                            name="nom"
                                            value={donne.nom}
                                            onChange={handleChange}
                                            className="w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:px-4 sm:text-base"
                                        >
                                            <option value="">
                                                Choisir le vetement
                                            </option>

                                            <option value="t-shirt">T-shirt</option>
                                            <option value="short">Short</option>
                                            <option value="suit">Suit</option>
                                            <option value="pilover">Pilover</option>
                                            <option value="polp-shirt">Polo-shirt</option>
                                            <option value="pant">Pants</option>
                                            <option value="hat">Hat</option>
                                            <option value="belt">Belt</option>
                                            <option value="vest">V-neck</option>
                                            <option value="dress">Dress</option>

                                        </select>

                                    )}

                                    {donne.categorie === "alimentation" && (

                                        <select
                                            name="nom"
                                            value={donne.nom}
                                            onChange={handleChange}
                                            className="w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:px-4 sm:text-base"
                                        >
                                            <option value="">
                                                Choisir l'alimentation
                                            </option>

                                            <option value="bread">Bread</option>
                                            <option value="suger">Suger</option>
                                            <option value="donut">Donut</option>
                                            <option value="chocolate">Chocalate</option>
                                            <option value="kinju">avocats</option>
                                            <option value="amstel">Arachides</option>
                                            <option value="black">Tomates</option>
                                            <option value="coca cola">Pomme de terre</option>
                                            <option value="fanta">Riz</option>
                                            <option value="primus">Haricots</option>
                                            <option value="banane">Banane</option>
                                            <option value="lait">lait</option>
                                            <option value="oeuf">Oeuf</option>
                                            <option value="ananas">Ananas</option>
                                            <option value="mais">mais</option>
                                            <option value="kinju">avocats</option>
                                            <option value="cocombles">Cocombes</option>
                                            <option value="black">poivrons</option>
                                            <option value="legumes">Legumes</option>
                                            <option value="viandes">viandes</option>
                                            <option value="poids">poids</option>
                                            <option value="kinju">avocats</option>
                                            <option value="spaghetti">Spaghetti</option>
                                            <option value="black"></option>
                                            <option value="oignons">oignons</option>
                                            <option value="biscuits">Biscuits</option>
                                            <option value="pain">pain</option>

                                        </select>

                                    )}

                                    {!donne.categorie && (

                                        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3 py-3 text-xs text-slate-400 sm:px-4 sm:text-sm">
                                            Sélectionnez d'abord une catégorie
                                        </div>

                                    )}

                                </div>

                            </div>

                            {/* QUANTITE ET PRIX */}

                            <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">

                                <div className="min-w-0">

                                    <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                                        <Boxes size={17} className="shrink-0 text-blue-600" />
                                        Quantité à vendre
                                    </label>

                                    <input
                                        type="number"
                                        min="1"
                                        step="1"
                                        name="quantite"
                                        placeholder="Entrer la quantité à vendre"
                                        value={donne.quantite}
                                        onChange={handleChange}
                                        className="w-full min-w-0 rounded-xl border border-slate-300 px-3 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:px-4 sm:text-base"
                                    />

                                </div>

                                <div className="min-w-0">

                                    <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                                        <Banknote size={17} className="shrink-0 text-blue-600" />
                                        Prix de vente unitaire
                                    </label>

                                    <input
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        name="prixVente"
                                        placeholder="Entrer le prix de vente"
                                        value={donne.prixVente}
                                        onChange={handleChange}
                                        className="w-full min-w-0 rounded-xl border border-slate-300 px-3 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:px-4 sm:text-base"
                                    />

                                </div>

                            </div>

                            {/* MESSAGE */}

                            {message && (

                                <div className={`rounded-xl border p-3 text-sm font-medium sm:p-4 ${
                                    typeMessage === "success"
                                        ? "border-green-200 bg-green-50 text-green-700"
                                        : "border-red-200 bg-red-50 text-red-700"
                                }`}>

                                    <div className="flex items-start gap-2">

                                        {typeMessage === "success" ? (
                                            <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
                                        ) : (
                                            <AlertTriangle size={19} className="mt-0.5 shrink-0" />
                                        )}

                                        <span className="break-words">
                                            {message}
                                        </span>

                                    </div>

                                </div>

                            )}

                            {/* BOUTON */}

                            <div className="border-t border-slate-200 pt-5">

                                {donne.nom &&
                                    donne.categorie &&
                                    donne.quantite &&
                                    donne.prixVente && (

                                    <button
                                        type="submit"
                                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-blue-700 active:scale-[0.99] sm:px-6 sm:text-base"
                                    >
                                        <ShoppingCart size={20} />
                                        Vendre le produit
                                    </button>

                                )}

                            </div>

                        </form>

                    </div>


                    <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:mt-6 sm:rounded-2xl sm:p-5">

                        <h3 className="mb-4 text-center font-bold text-slate-700">
                            Accès rapide
                        </h3>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                            <Link
                                to="/listeProduits"
                                className="flex items-center justify-center gap-2 rounded-xl bg-slate-100 px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-blue-100 hover:text-blue-700"
                            >
                                <Package size={18} />
                                Les produits
                            </Link>

                            <Link
                                to="/listeTransactions"
                                className="flex items-center justify-center gap-2 rounded-xl bg-slate-100 px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-blue-100 hover:text-blue-700"
                            >
                                <ArrowLeftRight size={18} />
                                Les transactions
                            </Link>

                        </div>

                    </div>

                </div>

            </main>

        </div>
    );
};
