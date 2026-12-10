import { ajouter , vider , ajouterOffline,viderOffline , recuperer, supprimerProduit } from "./serviceFirestoreProduits" ;

export const stocker = async (donne) => {

      try {

      if(donne.isOnline) {

      const data = await ajouter(donne) ;
      return data ;
      }
    
      const m = await ajouterOffline(donne) ;
      return m ;
      
      } catch (err){

        throw err ;
    }
}


export const retrait = async (donne) => {

      try {

      if(donne.isOnline) {

      const data = await vider(donne) ;
      return data ;
      }
    
      const m = await viderOffline(donne) ;
      return m ;
      
      } catch (err){

        throw err ;
    }
}


export const effacerProduit = async ( id ) => {

    try {

        const data = await supprimerProduit(id) ;
        console.log(data)

    } catch (err) {

        throw err 
    }
}

export const recupererProduits = (callback) => {

    const unsubscribe = recuperer(callback) ;

    return unsubscribe ;
}