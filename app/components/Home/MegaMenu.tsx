"use client"
import { MegaMenuItem, MenuData } from "../Ui/MegaMenuitem";

export default function MegaMenu() {
  return (
    <div className="bg-white border-b border-gray-200 flex justify-center gap-10 list-none py-0">
      {MenuData.map((item, index) => (
        <MegaMenuItem 
          key={index}
          item={item}
          index={index}
          total={MenuData.length}
        />
      ))}
    </div>
  );
}