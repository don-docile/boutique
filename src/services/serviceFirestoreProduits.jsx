import { db } from "../firebase";

import {
    doc,
    collection,
    runTransaction,
    serverTimestamp ,
    onSnapshot ,
    query ,
    limit , 
    where ,
    getDocs,
    setDoc ,
    startAfter ,
    orderBy,
    increment ,
    updateDoc ,
    deleteDoc 
    
} from "firebase/firestore";


export const ajouterOffline = async (donne) => {

    try {

        const q = query(
            collection(db, "produits"),
            where("nom", "==", donne.nom)
        );

        const p = await getDocs(q);

        const mouvementRef = doc(collection(db, "transactions"));
        const referenceStats = doc(db, "statistiques", "global");
        let produitId ;
        let produitRef;
        let nouvelleQuantite;

        if (p.empty) {

            produitRef = doc(collection(db, "produits"));
            produitId = produitRef.id ;
            nouvelleQuantite = donne.quantite;

            await setDoc(produitRef, {
                ...donne,
                produitId: produitId,
                quantite: nouvelleQuantite,
                actif: true,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp()
            });

        } else {

            const produitDoc = p.docs[0];

            produitRef = produitDoc.ref;
            produitId = produitDoc.id ;
            const data = produitDoc.data();

            nouvelleQuantite = data.quantite + donne.quantite;

            await updateDoc(produitRef, {
                quantite: nouvelleQuantite,
                updatedAt: serverTimestamp()
            });
        }

           const achatTotal = donne.quantite * donne.prixAchat;

           await setDoc(mouvementRef, {

            produitId: mouvementRef.id ,
            nom: donne.nom,
            categorie: donne.categorie,
            type: "entree",
            quantite: donne.quantite,
            prixAchat: donne.prixAchat,
            prixAchatTotal: achatTotal,
            createdAt: serverTimestamp() 

        });

        await setDoc(referenceStats, {

            nombreTransactions: increment(1),
            achatTotal: increment(achatTotal)

        }, { merge: true });

        return {
            success: true,
            produitId: produitId ,
            nouvelleQuantite
        };

    } catch (err) {

        throw err;

    }
};

export const ajouter = async (donne) => {

    const q = query(
        collection(db, "produits"),
        where("nom", "==", donne.nom)
    );

    const p = await getDocs(q);

    const mouvementRef = doc(collection(db, "transactions"));
    const referenceStats = doc(db, "statistiques", "global");

    let produitRef;
    let produitIdentifiant;

    if (p.empty) {
        produitRef = doc(collection(db, "produits"));
    } else {
        produitRef = p.docs[0].ref;
    }

    produitIdentifiant = produitRef.id;

    const achatTotal = donne.quantite * donne.prixAchat;

    const resultat = await runTransaction(db, async (move) => {

        let nouvelleQuantite;

        if (p.empty) {

            nouvelleQuantite = donne.quantite;

            move.set(produitRef, {
                ...donne,
                produitId: produitIdentifiant,
                quantite: nouvelleQuantite,
                actif: true,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp()
            });

        } else {

            const produitDoc = await move.get(produitRef);

            if (!produitDoc.exists()) {
                throw new Error("Ce produit n'existe plus");
            }

            const produitData = produitDoc.data();

            nouvelleQuantite =
                produitData.quantite + donne.quantite;

            move.update(produitRef, {
                quantite: nouvelleQuantite,
                updatedAt: serverTimestamp()
            });
        }

        move.set(mouvementRef, {

            produitId: produitIdentifiant,
            nom: donne.nom,
            categorie: donne.categorie,
            type: "entree",
            quantite: donne.quantite,
            prixAchat: donne.prixAchat,
            prixAchatTotal: achatTotal,
            createdAt: serverTimestamp()

        });

        move.set(referenceStats, {

            nombreTransactions: increment(1),
            achatTotal: increment(achatTotal)

        }, { merge: true });

        return {
            success: true,
            produitIdentifiant,
            nouvelleQuantite
        };

    });

    return resultat;
};



 export const viderOffline = async (donne) => {


    const docRef = query(
        collection(db, "produits"),
        where("nom", "==", donne.nom)
    );

    const resultat = await getDocs(docRef);

    if (resultat.empty) {
        return {
            message: "Ce produit n'est pas disponible dans votre stock"
        };
    }

    const info = resultat.docs[0];
    const produitRef = info.ref;
    const produit = info.data() ;
    const mouvementRef = doc(collection(db, "transactions"));
    const referenceStats = doc(db, "statistiques", "global");
    let nouvelleQuantite ;
   
     
        nouvelleQuantite =  produit.quantite - donne.quantite;

        if (nouvelleQuantite < 0) {
            return {
                message: "Pas de produits suffisants"
            };
        }

        const prixAchatTotal =
            produit.prixAchat * donne.quantite;

        const prixVenteTotal =
            donne.prixVente * donne.quantite;

        const recette =
            prixVenteTotal - prixAchatTotal;

        await updateDoc(produitRef, {
            quantite: nouvelleQuantite,
            updatedAt: serverTimestamp()
        });

         await setDoc(mouvementRef, {

            produitId: info.id,
            nom: produit.nom,
            categorie: produit.categorie,
            prixAchat: produit.prixAchat,
            prixVente: donne.prixVente,
            prixAchatTotal : prixAchatTotal ,
            prixVenteTotal : prixVenteTotal ,
            recette : recette ,
            quantite: donne.quantite,
            type: "sortie",
            createdAt: serverTimestamp()

        });

        await updateDoc(referenceStats, {

            nombreTransactions: increment(1),
            venteTotal: increment(prixVenteTotal),
            recetteTotal: increment(recette)

        });

        return {
            success: true,
            message: "Vente effectuée avec succès",
            nouvelleQuantite
        };

};



 export const vider = async (donne) => {

    const docRef = query(
        collection(db, "produits"),
        where("nom", "==", donne.nom)
    );

    const resultat = await getDocs(docRef);

    if (resultat.empty) {
        return {
            message: "Ce produit n'est pas disponible dans votre stock"
        };
    }

    const info = resultat.docs[0];
    const produitRef = info.ref;

    const mouvementRef = doc(collection(db, "transactions"));
    const referenceStats = doc(db, "statistiques", "global");

    const retour = await runTransaction(db, async (move) => {

        const produitDoc = await move.get(produitRef);

        if (!produitDoc.exists()) {
            return {
                message: "Ce produit n'existe plus"
            };
        }

        const produit = produitDoc.data();

        const nouvelleQuantite =
            produit.quantite - donne.quantite;

        if (nouvelleQuantite < 0) {
            return {
                message: "Pas de produits suffisants"
            };
        }

        const prixAchatTotal =
            produit.prixAchat * donne.quantite;

        const prixVenteTotal =
            donne.prixVente * donne.quantite;

        const recette =
            prixVenteTotal - prixAchatTotal;

        move.update(produitRef, {
            quantite: nouvelleQuantite,
            updatedAt: serverTimestamp()
        });

        move.set(mouvementRef, {

            produitId: produitDoc.id,
            nom: produit.nom,
            categorie: produit.categorie,
            prixAchat: produit.prixAchat,
            prixVente: donne.prixVente,
            prixAchatTotal : prixAchatTotal ,
            prixVenteTotal : prixVenteTotal ,
            recette,
            quantite: donne.quantite,
            type: "sortie",
            createdAt: serverTimestamp()

        });

        move.set(referenceStats, {

            nombreTransactions: increment(1),
            venteTotal: increment(prixVenteTotal),
            recetteTotal: increment(recette)

        }, { merge: true });

        return {
            success: true,
            message: "Vente effectuée avec succès",
            nouvelleQuantite
        };

    });

    return retour;
};


export const supprimerProduit = async ( id ) => {

    const refDoc = doc(db,"produits", id) ;

    await deleteDoc(refDoc)
}


    export const recuperer = (callback) => {

      const q = query(
        collection(db, "produits"),
        orderBy("updatedAt", "asc") 
      );

      const unsubscribe = onSnapshot(
        q,
        (snap) => {

            const m = snap.docChanges().map((change) => ({

                type: change.type,

                produit : {
                    id: change.doc.id,
                    ...change.doc.data(),
                    sync: change.doc.metadata.hasPendingWrites
                }

            }));

            callback(m);
           

        },
        (error) => {
            console.error("Erreur Firestore :", error.code, error.message);
        }
    );

      return unsubscribe;
   };


export const getFirstPage = async () => {

    const q = query(
        collection(db, "produits"),
        orderBy("updatedAt", "asc"),
        limit(20)
    );

    try {

        const p = await getDocs(q);

        if (p.empty) {
            return {
                data: [],
                lastDoc: null,
                hasMore: false
            };
        }

        return {

            data: p.docs.map((m) => ({
                id: m.id,
                ...m.data(),
                sync: m.metadata.hasPendingWrites
            })),

            lastDoc: p.docs[p.docs.length - 1],

            hasMore: p.docs.length === 20
        };

    } catch (err) {

        throw new Error(
            `Erreur lors de la récupération : ${err.message}`
        );

    }
};

export const getNextPage = async ( hasMore , lastDoc ) => {

        if( hasMore === false || lastDoc === null ) return {

        data: [],
        lastDoc: null,
        hasMore: false

    } ;

    const q = query(
        collection(db, "produits"),
        orderBy("updatedAt", "asc"),
        startAfter(lastDoc) ,
        limit(20)
    );

    try {

        const p = await getDocs(q);

        if (p.empty) {
            return {
                data: [],
                lastDoc: null,
                hasMore: false
            };
        }

        return {

            data: p.docs.map((m) => ({
                id: m.id,
                ...m.data(),
                sync: m.metadata.hasPendingWrites
            })),

            lastDoc: p.docs[p.docs.length - 1],

            hasMore: p.docs.length === 20
        };

    } catch (err) {

        throw new Error(
            `Erreur lors de la pagination : ${err.message}`
        );
    }
};

export const rechercheProduitNextPages = async ( hasMore , lastDoc , terme ) => {
     
      if ( terme.length < 3 || terme === undefined ) return ;

      const q = query(
         collection(db, "produits"),
         where("keywords" , "array-contains" , terme.trim()) ,
        
         startAfter(lastDoc) ,
         limit(20)
       );

      try {

        const p = await getDocs(q);

        if (p.empty) {
            return {
                data: [],
                lastDoc: null,
                hasMore: false
            };
        }

        return {

            data: p.docs.map((m) => ({
                id: m.id,
                ...m.data(),
                sync: m.metadata.hasPendingWrites
            })),

            lastDoc: p.docs[p.docs.length - 1],

            hasMore: p.docs.length === 20
        };

      } catch (err) {

       throw new Error(
            `Erreur lors de la pagination : ${err.message}`
        );

    }

}

export const rechercheProduitFirstPage = async ( terme ) => {

      const q = query(
         collection(db, "produits"),
         where("keywords" , "array-contains" , terme.trim()) ,
        
         startAfter(lastDoc) ,
         limit(20)
        );

        try {

        const p = await getDocs(q);

        if (p.empty) {
            return {
                data: [],
                lastDoc: null,
                hasMore: false
            };
        }

        return {

            data: p.docs.map((m) => ({
                id: m.id,
                ...m.data(),
                sync: m.metadata.hasPendingWrites
            })),

            lastDoc: p.docs[p.docs.length - 1],

            hasMore: p.docs.length === 20
        };

        } catch (err) {

        throw new Error(
            `Erreur lors de la pagination : ${err.message}`
        );

    }

}