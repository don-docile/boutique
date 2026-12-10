
import { auth } from '../firebase';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    updateProfile
} from 'firebase/auth';


export const register = async (donne) => {

    try{

    const utilisateur = await createUserWithEmailAndPassword(
        auth ,
        donne.email ,
        donne.password ) ;

        const info = utilisateur.user ;

        await updateProfile( info , { displayName : `${donne.nom} ${donne.prenom}`}) ;

        return {

            id : info.uid ,
            nom : donne.nom ,
            prenom : donne.prenom ,
            enail : donne.email 
        }
        
    } catch (err) {

        throw new Error(err.message);
        
    }   
}


export const login = async (donne) => {

    try {

        const utilisateur = await signInWithEmailAndPassword(
            auth,
            donne.email,
            donne.password
        );

        const info = utilisateur.user;

        console.log("Je suis dans auth")

        return {
            
        email : donne.email ,

        };

       

    } catch (err) {

        switch (err.code) {

            case "auth/invalid-credential":
                throw new Error("Email ou mot de passe incorrect");

            case "auth/user-disabled":
                throw new Error("Compte désactivé");

            case "auth/user-not-found":
                throw new Error("Utilisateur non trouvé");

             case "auth/network-request-failed":
                throw new Error("Utilisateur non trouvé");

            default:
                throw new Error(err.code);
        }
    }
};


export const logout = async () => {

    await signOut(auth);

};


export const observerAuth = (callback) => {

    const unsubscribe = onAuthStateChanged(auth, (user) => {

        callback(user);

    });

    return unsubscribe;
};
