import { useState, type FC } from "react";
import { GlobalContext } from "./GlobalContext";

export const GlobalContextProvider: FC<{children: React.ReactNode}> = ({children}) => {
    const [view, setView] = useState<View>("home");

    const value = {
        view,
        setView
    }

    return (
        <GlobalContext.Provider value={value}>
            {children}
        </GlobalContext.Provider>
    )
}