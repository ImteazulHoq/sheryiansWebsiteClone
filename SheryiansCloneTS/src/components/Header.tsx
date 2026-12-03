import Navbar from './Navbar'

const Header: React.FC = () => {
  return (
    <div className='sticky top-0 z-50 bg-[#0c0c0c]/95 px-5 py-4 backdrop-blur-sm sm:px-10 lg:px-[70px]'>
      <Navbar />
    </div>
  )
}

export default Header
