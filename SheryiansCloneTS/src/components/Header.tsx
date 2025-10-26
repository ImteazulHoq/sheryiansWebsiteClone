import Navbar from './Navbar'

const Header: React.FC = () => {
  return (
    <div className='px-[70px] py-[14px] bg-transparent backdrop-blur-xs sticky top-0 z-50'>
      <Navbar />
    </div>
  )
}

export default Header