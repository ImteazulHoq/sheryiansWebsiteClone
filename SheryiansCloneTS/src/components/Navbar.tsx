
import Logo from './Logo'
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu"
import { Button, Link } from "@heroui/react"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu"

const Navbar: React.FC = () => {
  return (
    <div className='bg-transparent h-[50px] w-full flex justify-between items-center'>
      <Logo />
      <div className='flex items-center gap-10' id='right'>
        <a href="#" className='text-sm font-extralight px-[14px] py-[7px]'>Home</a>
        <a href="#" className='text-sm font-extralight px-[14px] py-[7px]'>Courses</a>
        {/* <DropdownMenu>
          <DropdownMenuTrigger className='font-bold'>Bootcamp</DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>Kodr 3.0</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Kodex</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu> */}
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger className='font-bold bg-transparent'>Bootcamp</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[300px] gap-4">
                  <li>
                    <NavigationMenuLink asChild>
                      <Link href="#">
                        <div className="font-medium">Kodr 3.0</div>
                        <div className="text-muted-foreground">
                          Intensive Full Stack Program
                        </div>
                      </Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild>
                      <Link href="#">
                        <div className="font-medium">Kodex</div>
                        <div className="text-muted-foreground">
                          Advanced Development Track
                        </div>
                      </Link>
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
        <a href="#" className='text-sm font-extralight px-[14px] py-[7px]'>Request Callback</a>
        <Button className='bg-[#24CFA7] hover:cursor-pointer text-black px-5 py-1 rounded text-md' id='sign-in'>Sign in</Button>
      </div>
    </div>
  )
}

export default Navbar