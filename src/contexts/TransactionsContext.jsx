import { recupererTransactions  } from "../services/serviceReactTransactions"
import { createContext  , useEffect , useReducer , useMemo  } from "react";

export const transactionsContext = createContext();

export const initial = {
    transactions : [] ,
};

export const transactionsReducer = (state, action) => {

    switch (action.type) {

        case "SET_TRANSACTIONS": {

            const transactionsMap = new Map();

            state.transactions.forEach((m) => {
            transactionsMap.set(m.id, m);
            });

            action.payload.forEach((m) => {

                if (m.type === "added" || m.type === "modified") {

                    transactionsMap.set(m.transaction.id, {
                        ...m.transaction ,
                        status: m.transaction.sync ? "non" : "oui" 
                    });

                }

                if (m.type === "removed") {
                    transactionsMap.delete(m.transaction.id)
                }

            });

            return {
                ...state,
                transactions : Array.from(transactionsMap.values())
            };
        }


        case "SET_PAGES": {

            const transactionsMap = new Map();

            state.transactions.forEach((m) => {
                transactionsMap.set(m.id, m);
            });

            action.payload.forEach((m) => {

                transactionsMap.set(m.id, {
                    ...m ,
                    status: m.sync ? "non" : "oui"
                });

            });

            return {
                ...state,
                transactions : Array.from(transactionsMap.values())
            };
        }

    }  
} 

export const TransactionsProvider = ({ children }) => {

    const [state, dispatch] = useReducer(
        transactionsReducer ,
        initial
    );


    useEffect(() => {

        const unsubscribe = recupererTransactions((data) => {

            dispatch({
                type: "SET_TRANSACTIONS",
                payload: data
            });
            
        
        });

        return () => unsubscribe();

    }, []);


    const donne = useMemo(
        () => state.transactions,
        [state.transactions]
    );

    return (
        <transactionsContext.Provider value={{ donne , dispatch }}>
                   {children}
        </transactionsContext.Provider>
    );

};