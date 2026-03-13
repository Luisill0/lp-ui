import { createContext } from "react";

export const GlobalContext = createContext<GlobalContextType>({
    view: "home",
    setView: () => {},
    getVisits: async () => 0,
});