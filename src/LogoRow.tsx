
const LogoRow = () => {
    const imgs = [
                "/uber-2.svg",
                "/openai-logo-1.svg",
                "/lightspeed.svg",
                "/logo-amazon.svg",
                "/nvidia-wordmark-1.svg",
                "/metlife-1.svg",
                "/coinbase-1.svg",
                "/shopify-2.svg",
                "/google-1-1.svg",
                "/vercel.svg"
    ];
    return (
        <div className="flex items-center justify-center  border-r border-t border-gray-200">
                    <div className="flex-1 w-12"></div> 

                    <div className="w-[1100px] overflow-hidden group py-5">
                        <div className="flex animate-marquee items-center gap-20 group-hover:[animation-play-state:paused]">
                            {[...imgs, ...imgs].map((img, index) => (
                                <img key={index} src={img} className="h-4 w-auto object-contain" alt={`Logo ${index}`} />
                            ))}
                        </div>
                    </div>

                    <div className="flex-1 w-12"></div>
        </div>

    )
}

export default LogoRow;


