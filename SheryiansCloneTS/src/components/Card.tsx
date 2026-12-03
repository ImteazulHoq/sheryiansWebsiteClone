interface CardProps {
    thumbnail: string;
    course: string;
    live: string | boolean;
    language: string;
    discount: string;
    discountedprice: string;
    originalprice: string;
    discountpercentage: string;
}

const Card: React.FC<CardProps> = (props) => {
    return (
        <article className="flex h-full flex-col gap-4">
            <div className="flex flex-1 flex-col overflow-hidden rounded-2xl bg-[#171717] shadow-2xl">
                <img className="aspect-video w-full object-cover" src={props.thumbnail} alt="" loading="lazy" />
                <div className="flex flex-1 flex-col gap-6 p-6">
                    <div className="flex-1">
                        <h3 className="Helvetica text-2xl">{props.course}</h3>
                        <div className="mt-3 flex flex-wrap gap-3">
                            {props.live === true && <span className="Helvetica rounded bg-[#882727] px-2 py-1 text-sm">LIVE BATCH</span>}
                            <span className="Helvetica rounded bg-[#2C2C2C] px-2 py-1 text-sm">{props.language}</span>
                        </div>
                    </div>
                    <div>
                        <p className="font-light text-[#24CFA7]">{props.discount}</p>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2"><span className="Helvetica text-2xl">{props.discountedprice}</span><span className="text-xl text-[#aaa] line-through">{props.originalprice}</span></div>
                            <span className="rounded bg-white px-2 py-1 text-black">{props.discountpercentage}</span>
                        </div>
                    </div>
                </div>
            </div>
            <a href="https://sheryians.com/courses" target="_blank" rel="noopener noreferrer" aria-label={`Browse current courses for ${props.course} on Sheryians`} className="Helvetica rounded-lg bg-[#24CFA7] p-4 text-center text-lg font-bold text-black">Browse current courses</a>
        </article>
    )
}

export default Card
