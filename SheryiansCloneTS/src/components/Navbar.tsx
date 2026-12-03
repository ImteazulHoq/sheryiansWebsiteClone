import Logo from './Logo'

const Navbar: React.FC = () => {
  return (
    <nav aria-label="Main navigation" className="flex flex-wrap items-center justify-between gap-4">
      <a href="#home" aria-label="Sheryians Coding School home"><Logo /></a>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm sm:gap-x-8" id="right">
        <a href="#home" className="hover:text-[#24CFA7]">Home</a>
        <a href="#courses" className="hover:text-[#24CFA7]">Courses</a>
        <a href="https://bootcamp.sheryians.com/" className="hover:text-[#24CFA7]">Bootcamp</a>
        <a href="tel:+919071433205" className="hover:text-[#24CFA7]">Call us</a>
        <a href="https://sheryians.com/auth/signin?redirect=%2Fcourses" className="rounded bg-[#24CFA7] px-5 py-2 text-black" id="sign-in">Sign in</a>
      </div>
    </nav>
  )
}

export default Navbar
