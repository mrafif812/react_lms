import { Minus } from "lucide-react";

export function DropDownItem() {
  return (
    <div className="flex items-center justify-around p-4 rounded-2xl">
        <img src="/images/nodejs.webp" alt="" className="w-1/3 rounded-2xl" />
        <div>
            <p className="text-[#1E293B] text-[13px] font-[500]">Node js</p>
            <p className="text-[#6E798A] text-[12px] font-[400]">By cool ninga</p>
            <span className="flex items-center mt-3">
            <span className="text-[#754ffe] text-[13px] font-[500]">$5</span>
            <span className="text-[#6e798a] text-[10px] font-[500] inline-block ml-2">
                $25
            </span>
            </span>
        </div>
        <button>
            <Minus />
        </button>
    </div>
  );
}
