import { FcGoogle } from 'react-icons/fc';

const Hero = () => {
    return (
        <div className="flex font-sans">
            <div className="flex-1 w-12 border-r border-t border-gray-200"></div> 
            
            <div className="w-[1100px] min-h-[200px] flex flex-col items-start justify-center px-20 py-10 border-t border-gray-200">
                <p className="text-xs pb-8"><span className="text-[14px] font-medium">Global BNP körs på Stripe:</span><span className='text-gray-500'> 1,65794453 %</span></p>
                    <h1 className="text-[38px] font-semibold leading-[1.1] mb-10">
                    <span className="text-[#0a2540]">Finansiell infrastruktur som ger </span>
                    <span className="text-[#425466]">ökade intäkter. </span>
                    <span className="text-[#0a2540]">Ta emot betalningar, erbjud finansiella </span>
                    <span className="text-[#425466]">tjänster </span>
                    <span className="text-[#0a2540]">och </span>
                    <span className="text-[#425466]">implementera anpassade intäktsmodeller </span>
                    <span className="text-[#0a2540]">– </span>
                    <span className="text-[#425466]">oavsett om det här är din första transaktion </span>
                    <span className="text-[#0a2540]">eller om du hanterat en miljon.</span>
                    </h1>
                <div>
                    <div className="flex gap-3 text-[16px] font-medium">      
                        <button className="group flex items-center gap-0.5 px-4 py-2 bg-[#635bff] text-white rounded hover:bg-[#5147e6]">
                        Börja
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 bg-white rounded-md text-violet-900 border">
                        <FcGoogle className="w-5 h-5" /> Registrera dig hos Google
                        </button>
                    </div>
                </div>
            </div>
           
            <div className="flex-1 w-12 border-l border-t border-b border-gray-200" ></div>
        </div>
    )
}

export default Hero;