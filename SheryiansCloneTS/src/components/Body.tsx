import { Button } from '@heroui/react'

const Body: React.FC = () => {
    return (
        <div className='text-center min-h-screen'>
            <div className='flex flex-col justify-center items-center'>
                <h1 className='text-7xl Neue w-[745px] pt-28 pb-16'>We only <span className='text-[#24CFA6]'>teach </span> <br /> <span>what we are really really <span className='italic good'>good</span> at.</span>
                </h1>

                <Button className='Helvetica py-2.5 px-8 hover:cursor-pointer bg-[#24CFA6] text-black w-fit rounded text-xl'>Check Courses-Make an Impact</Button>
            </div>
            <div className='flex justify-center items-center gap-28 pt-36'>
                <div>
                    <h2 className='text-3xl font-semibold Helvetica'>250k+</h2>
                    <p className='Neue text-xl'>Students taught</p>
                </div>
                <div>
                    <h2 className='text-3xl font-semibold Helvetica'>20+</h2>
                    <p className='Neue text-xl'>Instructors</p>
                </div>
                <div>
                    <h2 className='text-3xl font-semibold Helvetica'>595k+</h2>
                    <p className='Neue text-xl'>Youtube Subs.</p>
                </div>
            </div>
            {/* style="width: 952px; height: 535px; left: 0px; top: 0px;"  */}
            <div>
                <h2 className='Neue text-5xl pt-46'>we do whatever it takes to help you <br /><span className='text-[#24CFA6] Neue'>understand the concepts.</span></h2>
            </div>
            <div className='py-16 flex justify-center'>
                <iframe className='rounded-4xl' width="996" height="560" src="https://www.youtube.com/embed/3LRZRSIh_KE" title="ReactJS Full Course | ReactJS - Learn Everything | Sheryians Coding School" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
            </div>
            <Button className='Helvetica py-2.5 px-8 hover:cursor-pointer bg-[#24CFA6] text-black w-fit rounded-lg text-xl'>Explore free learning</Button>
        </div>
    )
}

export default Body