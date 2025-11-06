import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/components/ui/menubar";
import Link from "next/link";
export function MenubarDemo() {
  return (
    <Menubar className="flex items-center justify-center h-20 w-full bg-slate-600 text-white">
      <MenubarMenu>
        <MenubarTrigger className="">
          <Link href="/">Home</Link>
        </MenubarTrigger>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger className="">
          <Link href="about">About</Link>
        </MenubarTrigger>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger className="">
          <Link href="contact">Contact</Link>
        </MenubarTrigger>
      </MenubarMenu>
    </Menubar>
  );
}

export default MenubarDemo;