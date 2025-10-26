import { Button } from '@heroui/react'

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
        <div>
            <div className='bg-[#171717] h-[480px] rounded-2xl shadow-2xl'>
                <div className='block'>
                    <img className='overflow-hidden rounded-t-2xl top-0 w-full h-full' src={props.thumbnail} alt="" />
                </div>

                <div className='p-6 grid grid-rows-2 h-[296px]'>
                    <div className='row-span-2'>
                        <h1 className='text-2xl Helvetica'>{props.course}</h1>
                        <div className='flex gap-3 mt-3'>
                            {props.live === true ? (
                                <h3 className='text-md Helvetica bg-[#882727] px-2 py-1 rounded h-fit'>LIVE BATCH</h3>
                            ) : null}
                            <h3 className='text-md Helvetica bg-[#2C2C2C] px-2 py-1 rounded h-fit'>{props.language}</h3>
                        </div>
                    </div>
                    <div>
                        <h2 className='text-[#24CFA7] font-light'>{props.discount}</h2>
                        <div className='flex justify-between'>
                            <div className='flex gap-2'>
                                <h1 className='text-2xl Helvetica'>{props.discountedprice}</h1>
                                <h2 className='text-xl text-[#7C7C7C] line-through'>{props.originalprice}</h2>
                            </div>
                            <h2 className='text-black bg-white rounded px-2 py-1'>{props.discountpercentage}</h2>
                        </div>
                    </div>
                </div>
            </div>


            <div className='my-6 mb-16'>
                <Button className='w-full bg-[#24CFA7] text-black text-2xl Helvetica font-bold rounded-lg p-6 hover:cursor-pointer'>View Details</Button>
            </div>
        </div>
    )
}

export default Card