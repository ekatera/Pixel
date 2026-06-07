import { ChevronDown, ChevronRight, ArrowRight } from 'lucide-react';
const Navbar = () => {
    return (
        <div className="font-sans  text-[14px] font-medium h-[60px] flex items-center justify-between py-4 max-w-6xl mx-auto  pr-10  hover:bg-white  hover:shadow-md hover:rounded-md">
            <div className="flex items-center gap-5 pl-5 bg-transparent ">
                <img src="stripe.jpg" alt="Logo" className="h-8 w-auto" />
                <span className="flex items-center gap-0.5">Produkter<ChevronDown className="w-4 h-4" /></span>
                <span className="flex items-center gap-0.5">Lösningar<ChevronDown className="w-4 h-4" /></span>
                <span className="flex items-center gap-0.5">Utvecklare<ChevronDown className="w-4 h-4" /></span>
                <span className="flex items-center gap-0.5">Resurser<ChevronDown className="w-4 h-4" /></span>
                <span className="flex items-center gap-0.5">Priser</span>
            </div>

             <div className="flex items-center gap-3">
                <button className="px-4 py-2 bg-white text-orange-400 rounded-md hover:text-violet-900 hover:border-1">
                    Logga in
                </button>
            <button className="group flex items-center gap-0.5 px-4 py-2 bg-[#635bff] text-white rounded hover:bg-[#5147e6]">
                Kontakta säljteamet
            <span className="relative w-4 h-4">
                <ChevronRight className="w-4 h-4 absolute transition-opacity group-hover:opacity-0" />
                <ArrowRight className="w-4 h-4 absolute opacity-0 transition-opacity group-hover:opacity-100" />
            </span>
            </button>
            </div>
        </div>
    )
}

export default Navbar;