import { recupererProduits } from "../services/serviceReactProduits"
import { createContext  , useEffect , useReducer , useMemo  } from "react";

export const produitsContext = createContext();

export const initial = {
    produits : [] ,
};

export const ProduitsReducer = (state, action) => {

    switch (action.type) {

        case "SET_PRODUITS": {

            const produitsMap = new Map();

            state.produits.forEach((m) => {
                produitsMap.set(m.id, m);
            });

            action.payload.forEach((m) => {

                if (m.type === "added" || m.type === "modified") {

                    produitsMap.set(m.produit.id, {
                        ...m.produit ,
                        status: m.produit.sync ? "non" : "oui" ,
                        dispo : m.produit.quantite > 0 ? "disponibles" : "non disponible"
                    });

                }

                if (m.type === "removed") {
                    produitsMap.delete(m.produit.id)
                }

            });

            return {
                ...state,
                produits : Array.from(produitsMap.values())
            };
        }


        case "SET_PAGES": {

            const produitsMap = new Map();

            state.produits.forEach((m) => {
                produitsMap.set(m.id, m);
            });

            action.payload.forEach((m) => {

                produitsMap.set(m.id, {
                    ...m ,
                    status: m.sync ? "non" : "oui" ,
                    dispo : m.quantite > 0 ? "disponibles" : "non disponibles"
                });

            });

            return {
                ...state,
                produits: Array.from(produitsMap.values())
            };
        }

    }  
} 

export const ProduitsProvider = ({ children }) => {

    const [state, dispatch] = useReducer(
        ProduitsReducer ,
        initial
    );


    useEffect(() => {

        const unsubscribe = recupererProduits((data) => {

            dispatch({
                type: "SET_PRODUITS",
                payload: data
            });
            
        
        });

        return () => unsubscribe();

    }, []);


    const donne = useMemo(
        () => state.produits,
        [state.produits]
    );


    return (
        <produitsContext.Provider value={{ donne , dispatch }}>
                   {children}
        </produitsContext.Provider>
    );

};