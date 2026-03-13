type View = "home" | "about" | "projects" | "contact";

type GlobalContextType = {
    view: View;
    setView: (view: View) => void;
    getVisits: (unique: boolean) => Promise<number>;
}