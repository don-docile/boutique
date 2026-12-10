import { useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";


export const SupprimerProduit = ({ callback }) => {

    const { id } = useParams();
   
    const navigate = useNavigate();
   
    const execute = useRef(false);

    useEffect(() => {

        if (execute.current) return;
        execute.current = true;

        if (!id) {
            navigate("/listeProduits", {
                replace: true,
                state : { msg: "Produit non sélectionné" }
            });
            return;
        }


        navigate("/listeProduits", {
            replace: true,
            state : { msg: "Suppression en cours..." }
        });

    
        Promise.resolve()
            .then(() => callback( id ))
            .then(() => {
                navigate("/listeProduits", {
                    replace: true,
                    state : { msg: "Suppression reussie" }
                });
            })
            .catch((err) => {
                navigate("/listeProduits", {
                    replace: true,
                    recu : true ,
                    state : {
                        msg: "Erreur de suppression"
                    }
                });
            });

    }, [id , callback , navigate]);

    return null;
};