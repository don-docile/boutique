import { db } from '../firebase' ;
import { doc , collection , setDoc , query , onSnapshot , orderBy , serverTimestamp } from 'firebase/firestore'


export const ajouterClient = async (donne , id) => {

        const refDoc = doc(db, "utilisateurs", id);

        await setDoc(refDoc, {

        id : id,
        nom : donne.nom ,
        email : donne.email ,
        role : donne.role ,
        prenom: donne.prenom ,

        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),


    });


    return donne.nom ;
    
};


export const recupererCompte = (callback) => {

    const q = query(
        collection(db, "utilisateurs"),
        orderBy("updatedAt", "asc") 
    );

    const unsubscribe = onSnapshot(
        q,
        (snap) => {

            const m = snap.docChanges().map((change) => ({

                type: change.type,

                coequipier: {
                    id: change.doc.id,
                    ...change.doc.data(),
                    sync: change.doc.metadata.hasPendingWrites
                }

            }));

             

            callback(m);
             console.log(m.length);

        },
        (error) => {
            console.error("Erreur Firestore :", error.code, error.message);
        }
    );
     
   
    return unsubscribe;
};  
