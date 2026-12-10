
import {
    useState,
    useEffect,
    useContext
} from "react";

import { Link } from "react-router-dom";

import { networkContext } from "../NetworkContext";
import { Menu } from "../pages/Menu";

import {
    PackagePlus,
    Package,
    ArrowLeftRight,
    ShoppingCart,
    Wifi,
    WifiOff,
    Tag,
    Boxes,
    Banknote,
    AlertTriangle,
    FileText,
    CheckCircle2,
    Store
} from "lucide-react";

const chiffresRegex = /^[0-9]+$/;
const prixRegex = /^\d+(\.\d{1,2})?$/;

const initial = {
    nom: "",
    categorie: "",
    prixAchat: "",
    quantite: "",
    description: "",
    seuilAlerte: ""
};

export const FormulaireProduit = ({ callback }) => {

    const { isOnline } = useContext(networkContext);

    const [donne, setDonne] = useState(initial);
    const [message, setMessage] = useState("");
    const [keys, setKeys] = useState([]);

    const [typeMessage, setTypeMessage] = useState("error");

    const handleChange = (e) => {

        const { name, value } = e.target;

        setDonne(prev => ({
            ...prev,
            [name]: value,
            ...(name === "categorie" ? { nom: "" } : {})
        }));
    };

    const afficherMessage = (texte, type = "error") => {

        setMessage(texte);
        setTypeMessage(type);

        setTimeout(() => {
            setMessage("");
        }, 5000);
    };

    // GENERATION DES MOTS-CLES

    useEffect(() => {

        if (!donne.nom || !donne.categorie) {
            setKeys([]);
            return;
        }

        const texte = `${donne.nom} ${donne.categorie}`;

        const mots = texte
            .toLowerCase()
            .trim()
            .split(/\s+/)
            .filter(m => m.length >= 3);

        const prefixes = new Set();

        mots.forEach(m => {

            for (let i = 3; i <= m.length; i++) {
                prefixes.add(m.slice(0, i));
            }

        });

        setKeys(Array.from(prefixes));

    }, [donne.nom, donne.categorie]);

    // ENREGISTREMENT DU PRODUIT

    const handleSubmit = async (e) => {

        e.preventDefault();
        setMessage("");

        if (!donne.nom || !donne.categorie) {
            afficherMessage("Choisis le nom et la catégorie du produit");
            return;
        }

        if (!prixRegex.test(donne.prixAchat)) {
            afficherMessage("Le prix d'achat est invalide");
            return;
        }

        if (!chiffresRegex.test(donne.quantite)) {
            afficherMessage("La quantité doit être un entier");
            return;
        }

        if (
            donne.seuilAlerte !== "" &&
            !chiffresRegex.test(donne.seuilAlerte)
        ) {
            afficherMessage("Le seuil d'alerte doit être un entier");
            return;
        }

        const data = {

            nom: donne.nom,

            categorie: donne.categorie,

            prixAchat: Number(donne.prixAchat),

            quantite: Number(donne.quantite),

            seuilAlerte: donne.seuilAlerte === ""
                ? 0
                : Number(donne.seuilAlerte),

            description: donne.description.trim() === ""
                ? "Produit de bonne qualité"
                : donne.description,

            keywords: keys

        };

        const m = {
            ...data,
            isOnline
        };

        try {

            await callback(m);

            afficherMessage(
                "Votre produit a été ajouté avec succès",
                "success"
            );

            setDonne(initial);
            setKeys([]);

        } catch (err) {

            afficherMessage(err.message);

        }
    };

    return (

        <div className="min-h-screen bg-slate-100">

            {/* HEADER */}

            <header className="fixed left-0 right-0 top-0 z-50 h-20 bg-blue-600 shadow-lg">

                <div className="flex h-full items-center justify-between px-5 md:px-10">

                    <div className="flex items-center gap-3 text-white">

                        <div className="rounded-xl bg-white/20 p-2">
                            <Store size={28} />
                        </div>

                        <div>
                            <h1 className="text-xl font-bold">
                                Ma Boutique
                            </h1>

                            <p className="text-xs text-blue-100">
                                Gestion commerciale
                            </p>
                        </div>

                    </div>

                    {isOnline ? (

                        <span className="flex items-center gap-2 rounded-full bg-green-500 px-4 py-2 text-sm font-semibold text-white">
                            <Wifi size={17} />
                            En ligne
                        </span>

                    ) : (

                        <span className="flex items-center gap-2 rounded-full bg-red-500 px-4 py-2 text-sm font-semibold text-white">
                            <WifiOff size={17} />
                            Hors ligne
                        </span>

                    )}

                </div>

            </header>

            {/* MENU LATERAL */}

            <Menu />

            {/* CONTENU PRINCIPAL */}

            <main className="min-h-screen px-4 pb-10 pt-24 md:ml-64 sm:px-6 lg:px-8">

                <div className="mx-auto max-w-4xl">
                   

                    {/* TITRE */}

                    <div className="mb-7">

                        <div className="flex items-center gap-3">

                            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
                                <PackagePlus size={27} />
                            </div>

                            <div>
                                <h2 className="text-2xl font-bold text-slate-800">
                                    Ajouter un produit
                                </h2>

                                <p className="mt-1 text-sm text-slate-500">
                                    Enregistrer un nouveau produit dans votre boutique
                                </p>
                            </div>

                        </div>

                    </div>

                    {/* FORMULAIRE */}

                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">

                        <div className="border-b border-slate-200 bg-slate-50 px-6 py-5">

                            <h3 className="flex items-center gap-2 font-bold text-slate-700">
                                <Package size={20} className="text-blue-600" />
                                Informations du produit
                            </h3>

                            <p className="mt-1 text-sm text-slate-500">
                                Complétez les informations ci-dessous
                            </p>

                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-6 p-6"
                        >

                            {/* CATEGORIE ET NOM */}

                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                                <div>

                                    <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                                        <Tag size={17} className="text-blue-600" />
                                        Catégorie
                                    </label>

                                    <select
                                        name="categorie"
                                        value={donne.categorie}
                                        onChange={handleChange}
                                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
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

                                {/* NOM DU PRODUIT */}

                                <div>

                                    <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                                        <Package size={17} className="text-blue-600" />
                                        Nom du produit
                                    </label>

                                    {donne.categorie === "boisson" && (

                                        <select
                                            name="nom"
                                            value={donne.nom}
                                            onChange={handleChange}
                                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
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
                                            <option value="the vert">Thé vert</option>
                                            <option value="belle saveur">Belle saveur</option>
                                            <option value="bock">Bock</option>
                                            <option value="the">Thé</option>
                                            <option value="jus de citron">Jus de citron</option>
                                            <option value="jus d'ananas">Jus d'ananas</option>
                                            <option value="energy">Energy</option>
                                            <option value="caffe">Café</option>
                                            <option value="eau gazeuse">Eau gazeuse</option>
                                            <option value="eagle water">Eagle water</option>
                                            <option value="pepsi">Pepsi</option>

                                        </select>

                                    )}

                                    {donne.categorie === "vetements" && (

                                        <select
                                            name="nom"
                                            value={donne.nom}
                                            onChange={handleChange}
                                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                        >
                                            <option value="">
                                                Choisir un vêtement
                                            </option>

                                            <option value="t-shirt">T-shirt</option>
                                            <option value="short">Short</option>
                                            <option value="suit">Suit</option>
                                            <option value="pilover">Pilover</option>
                                            <option value="polo-shirt">Polo-shirt</option>
                                            <option value="pant">Pant</option>
                                            <option value="hat">Hat</option>
                                            <option value="belt">Belt</option>
                                            <option value="v-neck">V-neck</option>
                                            <option value="dress">Dress</option>

                                        </select>

                                    )}

                                    {donne.categorie === "alimentation" && (

                                        <select
                                            name="nom"
                                            value={donne.nom}
                                            onChange={handleChange}
                                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                        >
                                            <option value="">
                                                Choisir un aliment
                                            </option>

                                            <option value="bread">Pain</option>
                                            <option value="suger">Sucre</option>
                                            <option value="donut">Donut</option>
                                            <option value="chocolate">Chocolat</option>
                                            <option value="avocats">Avocats</option>
                                            <option value="arachides">Arachides</option>
                                            <option value="tomates">Tomates</option>
                                            <option value="pomme de terre">Pomme de terre</option>
                                            <option value="riz">Riz</option>
                                            <option value="haricots">Haricots</option>
                                            <option value="banane">Banane</option>
                                            <option value="lait">Lait</option>
                                            <option value="oeuf">Œuf</option>
                                            <option value="ananas">Ananas</option>
                                            <option value="mais">Maïs</option>
                                            <option value="cocombles">Concombres</option>
                                            <option value="poivrons">Poivrons</option>
                                            <option value="legumes">Légumes</option>
                                            <option value="viandes">Viandes</option>
                                            <option value="poids">Pois</option>
                                            <option value="spaghetti">Spaghetti</option>
                                            <option value="citron">Citron</option>
                                            <option value="oignons">Oignons</option>
                                            <option value="biscuits">Biscuits</option>

                                        </select>

                                    )}

                                    {!donne.categorie && (

                                        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-400">
                                            Sélectionnez d'abord une catégorie
                                        </div>

                                    )}

                                </div>

                            </div>

                            {/* PRIX ET QUANTITE */}

                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                                <div>

                                    <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                                        <Banknote size={17} className="text-blue-600" />
                                        Prix d'achat
                                    </label>

                                    <input
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        name="prixAchat"
                                        placeholder="Prix d'achat"
                                        value={donne.prixAchat}
                                        onChange={handleChange}
                                        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    />

                                </div>

                                <div>

                                    <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                                        <Boxes size={17} className="text-blue-600" />
                                        Quantité
                                    </label>

                                    <input
                                        type="number"
                                        min="0"
                                        step="1"
                                        name="quantite"
                                        placeholder="Quantité disponible"
                                        value={donne.quantite}
                                        onChange={handleChange}
                                        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    />

                                </div>

                            </div>

                            {/* SEUIL ET DESCRIPTION */}

                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                                <div>

                                    <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                                        <AlertTriangle size={17} className="text-blue-600" />
                                        Seuil d'alerte
                                    </label>

                                    <input
                                        type="number"
                                        min="0"
                                        step="1"
                                        name="seuilAlerte"
                                        placeholder="Seuil minimum"
                                        value={donne.seuilAlerte}
                                        onChange={handleChange}
                                        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    />

                                    <p className="mt-1 text-xs text-slate-400">
                                        Alerte lorsque le stock atteint ce seuil
                                    </p>

                                </div>

                                <div>

                                    <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                                        <FileText size={17} className="text-blue-600" />
                                        Description
                                    </label>

                                    <input
                                        type="text"
                                        name="description"
                                        placeholder="Description du produit"
                                        value={donne.description}
                                        onChange={handleChange}
                                        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    />

                                </div>

                            </div>

                            {/* MESSAGE */}

                            {message && (

                                <div className={`rounded-xl border p-4 text-sm font-medium ${
                                    typeMessage === "success"
                                        ? "border-green-200 bg-green-50 text-green-700"
                                        : "border-red-200 bg-red-50 text-red-700"
                                }`}>

                                    <div className="flex items-center gap-2">

                                        {typeMessage === "success" ? (
                                            <CheckCircle2 size={19} />
                                        ) : (
                                            <AlertTriangle size={19} />
                                        )}

                                        {message}

                                    </div>

                                </div>

                            )}

                            {/* BOUTON */}

                            <div className="border-t border-slate-200 pt-5">

                                <button
                                    type="submit"
                                    disabled={
                                        !donne.nom ||
                                        !donne.categorie ||
                                        !donne.prixAchat ||
                                        donne.quantite === ""
                                    }
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white shadow-md transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400"
                                >
                                    <PackagePlus size={20} />
                                    Ajouter le produit
                                </button>

                            </div>

                        </form>

                    </div>

                    {/* NAVIGATION */}

                    <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

                        <h3 className="mb-4 text-center font-bold text-slate-700">
                            Accès rapide
                        </h3>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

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
                                Transactions
                            </Link>

                            <Link
                                to="/vendreProduit"
                                className="flex items-center justify-center gap-2 rounded-xl bg-slate-100 px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-blue-100 hover:text-blue-700"
                            >
                                <ShoppingCart size={18} />
                                Vendre
                            </Link>

                        </div>

                    </div>

                </div>

            </main>

        </div>

    );
};
