import { createContext , useEffect , useMemo, useReducer } from 'react' ;
import { observerAuth } from '../services/serviceAuth' ;
import { recupererCompte } from '../services/serviceFirestoreUser';
import { db } from "../firebase" ;
import { getDoc , doc } from "firebase/firestore" ;

export const authContext = createContext() ;

const initial = {

    coequipiers : [] ,
    user : null ,
    loading : true 

}

const authReducer = ( state , action ) => {

    switch(action.type) {

        case "LOGIN" : {

            return {

                ...state , user : action.payload , loading : false 
            }

        }

        case "LOGOUT" : {

            return {

                ...state , user : null , loading : false
            }
        }

        case "SET_COEQUIPIERS" : {

              const coequipiersMap = new Map();

            state.coequipiers.forEach((m) => {
                coequipiersMap.set(m.id, m);
            });

            action.payload.forEach((m) => {

                if (m.type === "added" || m.type === "modified") {

                    coequipiersMap.set(m.coequipier.id, {
                        ...m.coequipier,
                        status: m.coequipier.sync ? "non" : "oui"
                    });

                }

                if (m.type === "removed") {
                    coequipiersMap.delete(m.coequipier.id);
                }

            });

            return {
                ...state,
                coequipiers: Array.from(coequipiersMap.values())
            };
        }

      default : return state ;

    }
}

export const AuthProvider = ({children}) => {

    const [state , dispatch] = useReducer(authReducer , initial) ;

    useEffect(() => {

        
             const unsubscribe = observerAuth( async (user) => {

                if(user) {
                    
                    const id = doc(db,"utilisateurs",user.uid) ;

                    const info = await getDoc(id) ;

                    if (info.exists()) {

                    const real = info.data() ;

                       dispatch({type : "LOGIN" , payload : real}) ;

                    }

                }

                else {

                    dispatch({ type : "LOGOUT" }) ;
                    
                }

             })

             return () => {

                if(unsubscribe) unsubscribe()
             }

        },[])


    useEffect(() => {

        const subscribe = recupererCompte((data) => {
        
                    dispatch({
                        type: "SET_COEQUIPIERS",
                        payload: data
                    });
                    
                     console.log("3. Données reçues dans Provider :", data);
        
        
                });
        
                return () => { if(subscribe) subscribe(); }
        
            }, []);

        const auth  = useMemo(
        () => state ,
        [state]);


    return (
        <authContext.Provider value = {{ auth , dispatch}}>
                {children}
        </authContext.Provider>
    )
}
