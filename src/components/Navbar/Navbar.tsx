import { useState } from "react";
import { Menu } from "@mui/icons-material";
import Sidebar from "../Sidebar/Sidebar";
import type { BurgerButtonProps } from "./interface";

const BurgerButton = (props: BurgerButtonProps) => {
  return (
    <button
      {...props}
      className="
            p-1
            flex flex-col justify-between items-center
            border-2 border-mist rounded-lg
            cursor-pointer
            hover:bg-mist/10 active:bg-mist/20
            transition-colors duration-100 ease-in-out
        "
    >
      <Menu />
    </button>
  );
};

const Navbar = () => {
  const [sidebarVisible, setSidebarVisible] = useState<boolean>(false);
  const onHideSidebar = () => setSidebarVisible(false);

  return (
    <>
      <Sidebar visible={sidebarVisible} onHide={onHideSidebar} />
      <div className="p-3 pe-6 flex justify-between items-center w-full border-b-2 border-mist">
        <BurgerButton onClick={() => setSidebarVisible(true)} />
        <div className="flex items-center gap-1 text-3xl text-ghost font-mono select-none">
          <img
            draggable={false}
            className="w-10 h-10"
            src="/android-chrome-192x192.png"
          />
          <div>luis.dev</div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
