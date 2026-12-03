const Body: React.FC = () => {
    return (
        <section id="home" className="min-h-screen px-5 text-center">
            <div className="flex flex-col items-center justify-center">
                <h1 className="Neue w-full max-w-[745px] pt-20 pb-12 text-4xl leading-tight sm:pt-28 sm:pb-16 sm:text-6xl lg:text-7xl">We only <span className="text-[#24CFA6]">teach </span><br /> what we are really really <span className="italic">good</span> at.</h1>
                <a href="#courses" className="Helvetica rounded bg-[#24CFA6] px-6 py-3 text-base text-black sm:text-xl">Check Courses-Make an Impact</a>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-8 pt-24 sm:gap-28 sm:pt-36">
                <div><h2 className="Helvetica text-3xl font-semibold">250k+</h2><p className="Neue text-base sm:text-xl">Students taught</p></div>
                <div><h2 className="Helvetica text-3xl font-semibold">20+</h2><p className="Neue text-base sm:text-xl">Instructors</p></div>
                <div><h2 className="Helvetica text-3xl font-semibold">595k+</h2><p className="Neue text-base sm:text-xl">Youtube Subs.</p></div>
            </div>
            <h2 className="Neue pt-28 text-3xl sm:pt-46 sm:text-5xl">we do whatever it takes to help you <br /><span className="text-[#24CFA6]">understand the concepts.</span></h2>
            <div className="flex justify-center py-12 sm:py-16">
                <iframe className="aspect-video w-full max-w-[996px] rounded-2xl sm:rounded-4xl" src="https://www.youtube.com/embed/3LRZRSIh_KE" title="ReactJS Full Course | ReactJS - Learn Everything | Sheryians Coding School" referrerPolicy="strict-origin-when-cross-origin" loading="lazy" allowFullScreen />
            </div>
            <a href="https://www.youtube.com/@sheryians" target="_blank" rel="noopener noreferrer" className="Helvetica inline-block rounded-lg bg-[#24CFA6] px-8 py-3 text-lg text-black">Explore free learning</a>
        </section>
    )
}

export default Body
