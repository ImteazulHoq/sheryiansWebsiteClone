import { Button } from "@heroui/react"

const Companies: React.FC = () => {
    return (
        <div className=' m-[84px] py-7 px-20'>
            <div className='flex justify-center'>
                <h1 className='Neue text-5xl w-[742px] text-center'>Top <span className='text-[#24CFA7]'>companies</span> our students working with</h1>
            </div>
            <div className='m-[84px] flex justify-center'>
                <img src="https://ik.imagekit.io/sheryians/companies-logo/companies_CcvVE6pUo.png" alt="" />
            </div>
            <div className='flex justify-center'>
                <Button className='Helvetica my-2.5 px-8 hover:cursor-pointer bg-[#24CFA6] text-black w-fit rounded-md text-2xl'>Explore Courses</Button>
            </div>
        </div>
    )
}

export default Companies