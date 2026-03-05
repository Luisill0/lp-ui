import { motion } from "framer-motion";

import CloseIcon from "@mui/icons-material/Close";
import Email from "@mui/icons-material/Email";
import HomeIcon from "@mui/icons-material/Home";
import StarIcon from "@mui/icons-material/Star";
import WorkIcon from "@mui/icons-material/Work";

import { useKeyboardListener } from "../../hook/useKeyboardListener";
import { useContext } from "react";
import { GlobalContext } from "../../context/global";
import type { SidebarItem, SidebarProps } from "./interface";

const Sidebar: React.FC<SidebarProps> = ({ visible, onHide }) => {
  const { view, setView } = useContext(GlobalContext);

  useKeyboardListener("Escape", onHide);

  const textVariants = {
    open: { opacity: 1, x: 0, display: "block" },
    closed: { opacity: 0, x: 0, transitionEnd: { display: "none" } },
  };

  const items: Array<SidebarItem> = [
    {
      icon: HomeIcon,
      label: "Home",
      view: "home",
    },
    {
      icon: StarIcon,
      label: "About",
      view: "about",
    },
    {
      icon: WorkIcon,
      label: "Projects",
      view: "projects",
    },
    {
      icon: Email,
      label: "Contact",
      view: "contact",
    },
  ];

  return (
    <>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.85 }}
          exit={{ opacity: 0 }}
          onClick={onHide}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
        />
      )}

      <motion.aside
        initial={{ x: "-100%" }}
        animate={visible ? { x: 0 } : { x: "-100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed top-0 left-0 h-screen w-72 bg-midnight border-r border-vivid-violet/10 z-50 p-6 shadow-2xl"
      >
        <div className="flex justify-between items-center mb-10">
          <div className="flex items-center gap-3 select-none">
            <div className="w-8 h-8 rounded bg-vivid-amethyst" />
            <span className="font-bold text-ghost text-xl">Luis N</span>
          </div>
          <button
            onClick={onHide}
            className="p-2 hover:bg-white/5 rounded-full text-mist"
          >
            <CloseIcon />
          </button>
        </div>

        <nav className="flex-1 space-y-2">
          {items.map(({ icon: Icon, label, view: itemView }) => (
            <button
              key={itemView}
              className="
                p-3 w-full
                flex items-center
                rounded-xl group 
                cursor-pointer hover:bg-vivid-violet/10 active:bg-vivid-violet/20
                transition-all 
                relative
              "
              style={{
                background:
                  view === itemView
                    ? "linear-gradient(90deg, #8B5CF6, #A78BFA)"
                    : undefined,
              }}
              onClick={() => setView(itemView)}
            >
              <Icon />
              {visible && (
                <motion.span
                  variants={textVariants}
                  initial="closed"
                  animate="open"
                  exit="closed"
                  className="ml-4 text-ghost font-medium"
                >
                  {label}
                </motion.span>
              )}
            </button>
          ))}
        </nav>
      </motion.aside>
    </>
  );
};

export default Sidebar;
