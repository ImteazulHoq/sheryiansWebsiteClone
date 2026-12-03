import Header from './components/Header'
import Body from './components/Body'
import Courses from './components/Courses'
import Companies from './components/Companies'
import Footer from './components/Footer'
function App() {
  return (
    <div className='text-white min-h-screen w-full'>
      <Header />
      <main>
        <Body />
        <Courses />
        <Companies />
      </main>
      <Footer />
    </div>
  )
}

export default App
