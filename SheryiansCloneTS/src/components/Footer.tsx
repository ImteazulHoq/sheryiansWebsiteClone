import { Divider } from "@heroui/divider";
import { AiFillInstagram } from "react-icons/ai";
import { FaLinkedin } from "react-icons/fa";
import { FaDiscord } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <div className="h-full py-7 px-20">
      <Divider className="my-4" />
      <div className="grid grid-cols-3 gap-42 py-24">
        <div>
          <img className="w-[49px]" src="https://ik.imagekit.io/sheryians/light-logo_lNzGXRRlQ.png?updatedAt=1701272916848" alt="" />
          <h2 className="text-sm my-5">Let's connect with our socials</h2>
          <div className="flex gap-8">
            <AiFillInstagram className="w-6 h-6" />
            <FaLinkedin className="w-6 h-6" />
            <FaDiscord className="w-6 h-6" />
            <FaYoutube className="w-6 h-6" />
            <FaTwitter className="w-6 h-6" />
          </div>
        </div>
        <div className="grid grid-cols-3 col-span-2">
          <div>
            <h1 className="font-semibold">COMPANY</h1>
            <p className="py-1 pt-2"><a className="hover:text-[#24CFA7] text-sm font-light" href="">About Us</a></p>
            <p className="py-1"><a className="hover:text-[#24CFA7] text-sm font-light" href="">Support</a></p>
            <p className="py-1"><a className="hover:text-[#24CFA7] text-sm font-light" href="">Privacy Policy</a></p>
            <p className="py-1"><a className="hover:text-[#24CFA7] text-sm font-light" href="">Terms and Condition</a></p>
            <p className="py-1"><a className="hover:text-[#24CFA7] text-sm font-light" href="">Pricing and Refund</a></p>
            <p className="py-1"><a className="hover:text-[#24CFA7] text-sm font-light" href="">Hire From Us</a></p>
            <p className="py-1"><a className="hover:text-[#24CFA7] text-sm font-light" href="">Submit Projects</a></p>
          </div>

          <div>
            <h1 className="font-semibold">COMMUNITY</h1>
            <p className="py-1 pt-2"><a className="hover:text-[#24CFA7] text-sm font-light" href="">Discord</a></p>
            <p className="py-1"><a className="hover:text-[#24CFA7] text-sm font-light" href="">Jobs</a></p>
          </div>

          <div>
            <h1 className="font-semibold">Get in Touch</h1>
            <div className="py-2">
              <p className="py-1 text-sm font-light">Online: 11am - 8pm</p>
              <p><a className="font-semibold hover:text-[#24CFA7]" href="">+91 9993478545</a></p>
            </div>
            <div className="py-2">
              <p className="py-1 text-sm font-light">Offline: 11am - 8pm</p>
              <p><a className="font-semibold hover:text-[#24CFA7]" href="">+91 96917 78470</a></p>
            </div>
            <p className="py-1"><a className="hover:text-[#24CFA7] text-sm font-light" href="">hello@sheryians.com</a></p>
            <p className="py-1"><a className="hover:text-[#24CFA7] text-sm font-light" href="">23-B, Indrapuri Sector C, Bhopal(MP), 462021</a></p>
          </div>
        </div>

      </div>
      <Divider className="my-4" />
      <p className="text-center text-sm font-bold">Copyright © 2025 Sheryians Pvt. Ltd.</p>
      <p className="text-center text-sm font-bold">All Rights Reserved.</p>
    </div>
  )
}

export default Footer