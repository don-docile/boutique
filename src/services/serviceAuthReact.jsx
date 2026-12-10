import { register , login  } from "./serviceAuth" ;
import { ajouterClient , recupererCompte  } from "./serviceFirestoreUser";

export const  creerCompter = async ( donnee )  => {


        try {

            const  data = await register (donnee) ;
            
            if (data) {

            const info = await ajouterClient( donnee , data.id) ;

            return info ;

            } else {

                return ;
            }
            

        } catch (err) {

            throw new Error(err.message);
            
        }
}

export const  seConnecter = async (donnee)  => {

        try {

            const  data = await login(donnee) ;

        } catch (err) {

            throw new Error(err.message);  

        }
}


export const recharger = (callback) => {

        const unsubscribe = recupererCompte(callback);

        return unsubscribe;

} ;