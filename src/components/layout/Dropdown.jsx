import { NavLink } from "react-router";
import { DropDownItem } from "./DropDownItem";

export function Dropdown({navlink, linkText}) {
    
    return (
        <div className='absolute left-1/2 top-full mt-1 -translate-x-1/2 opacity-0 invisible group-hover:opacity-100 group-hover:visible rounded-2xl bg-white w-[350px] z-50 shadow-lg border border-gray-200 transition-opacity duration-200'>
            <DropDownItem />
            <NavLink
                to={navlink}
                className='bg-[#754FFE] text-[14px] font-[600] p-6 rounded-2xl w-full inline-block text-white text-center mt-3'
            >
                {linkText}
            </NavLink>
        </div>
    )
}
