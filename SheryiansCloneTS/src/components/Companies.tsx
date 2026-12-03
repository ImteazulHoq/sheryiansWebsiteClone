const Companies: React.FC = () => {
    return (
        <section className="px-5 py-24 sm:px-10 lg:px-20">
            <div className="flex justify-center">
                <h2 className="Neue max-w-[742px] text-center text-3xl sm:text-5xl">Top <span className="text-[#24CFA7]">companies</span> our students working with</h2>
            </div>
            <div className="flex justify-center py-12 sm:py-20">
                <img className="h-auto max-w-full" src="https://ik.imagekit.io/sheryians/companies-logo/companies_CcvVE6pUo.png" alt="Companies where Sheryians students work" loading="lazy" />
            </div>
            <div className="flex justify-center">
                <a href="#courses" className="Helvetica rounded-md bg-[#24CFA6] px-8 py-3 text-xl text-black">Explore Courses</a>
            </div>
        </section>
    )
}

export default Companies
