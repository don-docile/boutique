import { useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";


export const SupprimerTransaction = ({ callback }) => {

    const { id } = useParams();
   
    const navigate = useNavigate();
   
    const execute = useRef(false);

    useEffect(() => {

        if (execute.current) return;
        execute.current = true;

        if (!id) {
            navigate("/listeTransactions", {
                replace: true,
                state : { msg: "Transaction non sélectionnée" }
            });
            return;
        }


        navigate("/listeTransactions", {
            replace: true,
            state : { msg: "Suppression en cours..." }
        });

    
        Promise.resolve()
            .then(() => callback( id ))
            .then(() => {
                navigate("/listeTransactions", {
                    replace: true,
                    state : { msg: "Suppression reussie" }
                });
            })
            .catch((err) => {
                navigate("/listeTransactions", {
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