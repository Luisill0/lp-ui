import { useState, type FC } from "react";
import { GlobalContext } from "./GlobalContext";
import { useFetch, useLazyFetch } from "../../hook/useFetch";

export const GlobalContextProvider: FC<{children: React.ReactNode}> = ({children}) => {
    const [view, setView] = useState<View>("home");
    
    const {fetchData} = useLazyFetch();
    useFetch("/visit", "POST");


    const getVisits = async (unique: boolean) => {
        let visits = 0;
        const { data, error } = await fetchData(`/visit/all?count=true&unique=${unique}`, "GET");
        
        if (error) {
            console.error(error)
        }
        else {
            visits = data.count;
        }
        
        console.log(`Fetched ${unique ? "unique" : "total"} visits: ${visits}`);

        return visits;
    }

    const value = {
        view,
        setView,
        getVisits
    }

    return (
        <GlobalContext.Provider value={value}>
            {children}
        </GlobalContext.Provider>
    )
}