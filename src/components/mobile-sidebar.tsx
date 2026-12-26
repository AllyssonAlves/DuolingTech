import { Menu } from "lucide-react";
import React from "react";
import { SideBar } from "@/components/sidebar";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export const MobileSideBar = () => {
  return (
    <Sheet>
      <SheetTrigger aria-label="Abrir menu">
        <Menu className="text-white" />
      </SheetTrigger>
      <SheetContent className="z-[100] p-0" side="left">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <SideBar />
      </SheetContent>
    </Sheet>
  );
};
