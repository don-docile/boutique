import { db } from "../firebase";

import {
    collection,
    runTransaction,
    serverTimestamp ,
    onSnapshot ,
    query ,
    limit , 
    getDocs ,
    startAfter ,
    orderBy ,
    doc ,
    deleteDoc 
    
} from "firebase/firestore";


export const supprimerTransaction = async ( id ) => {

    const refDoc = doc(db,"transactions", id) ;

    await deleteDoc(refDoc)
}

    
export const recuperer = (callback) => {

    const q = query(
        collection(db, "transactions"),
        orderBy("createddAt", "asc") 
    );

    const unsubscribe = onSnapshot(
        q,
        (snap) => {

            const m = snap.docChanges().map((change) => ({

                type: change.type,

                transaction : {
                    id: change.doc.id,
                    ...change.doc.data(),
                    sync: change.doc.metadata.hasPendingWrites
                }

               

            }));

            callback(m);

             console.log(m)
             console.log("ces derniers recuperer depuis firestore")
           

        },
        (error) => {
            console.error("Erreur Firestore :", error.code, error.message);
        }
    );

    return unsubscribe;
};


export const getFirstPage = async () => {

    const q = query(
        collection(db, "transactions"),
        orderBy("createdAt", "asc"),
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
        collection(db, "transactions"),
        orderBy("createdAt", "asc"),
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


    export const rechargerStats = (callback) => {

    const referenceStats = doc(db, "statistiques", "global");

    const unsubscribe = onSnapshot(referenceStats, (snap) => {

        if (!snap.exists()) {
            callback(null);
            return;
        }

        const data = snap.data();

        callback(data);

    });

    return unsubscribe;
    };