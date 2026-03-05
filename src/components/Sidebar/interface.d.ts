import type React from "react";

export type SidebarProps = {
    visible: boolean;
    onHide: () => void;
}

export type SidebarItem = {
    icon: React.ElementType;
    label: string;
    view: View;
}
