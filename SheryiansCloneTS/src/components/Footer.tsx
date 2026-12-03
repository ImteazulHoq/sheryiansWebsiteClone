import { AiFillInstagram } from 'react-icons/ai'
import { FaDiscord, FaLinkedin, FaYoutube } from 'react-icons/fa'

const companyLinks = [
  ['About Us', 'https://sheryians.com/about'],
  ['Support', 'https://sheryians.com/support'],
  ['Privacy Policy', 'https://sheryians.com/privacy-policy'],
  ['Terms and Condition', 'https://sheryians.com/terms-and-condition'],
  ['Pricing and Refund', 'https://sheryians.com/pricing-and-refund'],
  ['Hire From Us', 'https://sheryians.com/hire'],
  ['Submit Projects', 'https://sheryians.com/submit-projects'],
]

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#333] px-5 py-12 sm:px-10 lg:px-20">
      <div className="grid gap-12 py-8 md:grid-cols-4">
        <div>
          <img className="w-[49px]" src="https://ik.imagekit.io/sheryians/light-logo_lNzGXRRlQ.png?updatedAt=1701272916848" alt="Sheryians Coding School" />
          <h2 className="my-5 text-sm">Let&apos;s connect with our socials</h2>
          <div className="flex gap-5">
            <a href="https://www.instagram.com/sheryians_coding_school/" aria-label="Instagram"><AiFillInstagram className="size-6" /></a>
            <a href="https://www.linkedin.com/company/the-sheryians-coding-school/" aria-label="LinkedIn"><FaLinkedin className="size-6" /></a>
            <a href="https://discord.gg/WYdmGFdfU7" aria-label="Discord"><FaDiscord className="size-6" /></a>
            <a href="https://www.youtube.com/@sheryians" aria-label="YouTube"><FaYoutube className="size-6" /></a>
          </div>
        </div>
        <div><h2 className="font-semibold">COMPANY</h2><ul className="mt-3 flex flex-col gap-2">{companyLinks.map(([label, href]) => <li key={label}><a className="text-sm hover:text-[#24CFA7]" href={href}>{label}</a></li>)}</ul></div>
        <div><h2 className="font-semibold">COMMUNITY</h2><ul className="mt-3 flex flex-col gap-2"><li><a className="text-sm hover:text-[#24CFA7]" href="https://discord.gg/WYdmGFdfU7">Discord</a></li><li><a className="text-sm hover:text-[#24CFA7]" href="https://sheryians.com/jobs">Jobs</a></li></ul></div>
        <div><h2 className="font-semibold">Get in Touch</h2><div className="mt-3 flex flex-col gap-3 text-sm"><p>Online: 10am - 10pm<br /><a className="font-semibold hover:text-[#24CFA7]" href="tel:+919071433205">+91 9071433205</a></p><p>Offline: 11am - 8pm<br /><a className="font-semibold hover:text-[#24CFA7]" href="tel:+919691778470">+91 9691778470</a></p><a className="hover:text-[#24CFA7]" href="mailto:hello@sheryians.com">hello@sheryians.com</a><p>23-B, Sector C Indrapuri, Bhopal(MP), 462023</p></div></div>
      </div>
      <p className="border-t border-[#333] pt-6 text-center text-sm">Copyright © {new Date().getFullYear()} Sheryians Pvt. Ltd. All Rights Reserved.</p>
    </footer>
  )
}

export default Footer
