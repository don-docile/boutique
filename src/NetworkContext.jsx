
import { createContext, useEffect, useState } from "react";

export const networkContext = createContext();

export const NetWorkProvider = ({ children }) => {

    const [isOnline, setIsOnline] = useState(navigator.onLine);

    const handleOnline = () => {
        setIsOnline(true);
    };

    const handleOffline = () => {
        setIsOnline(false);
    };

    useEffect(() => {

        window.addEventListener("online", handleOnline);
        window.addEventListener("offline", handleOffline);

        return () => {
            window.removeEventListener("online", handleOnline);
            window.removeEventListener("offline", handleOffline);
        };

    }, []);

    return (
        <networkContext.Provider value={{ isOnline }}>
            {children}
        </networkContext.Provider>
    );
};
