import { recuperer, supprimerTransaction } from "./serviceFirestoreTransactions" ;

export const stocker = async (donne) => {

    try {

      const data = await ajouter(donne) ;

    } catch (err){
        throw err ;
    }
}


export const effacerTransaction = async ( id ) => {

    try {

        const data = await supprimerTransaction(id) ;
        console.log(data)

    } catch (err) {

        throw err 
    }
}


export const recupererTransactions = (callback) => {

    const unsubscribe = recuperer(callback) ;

    return unsubscribe ;
}