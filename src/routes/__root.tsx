import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

const RootLayout = () => (
    <div  className='w-full h-svh'>
        <div className="p-2 flex gap-2">
            <Link to="/" className="[&.active]:font-bold">
                Home
            </Link>{' '}
            <Link to="/about" className="[&.active]:font-bold">
                About
            </Link>
            <Link to="/ai-chat" className='[&.active]:font-bold'>
                Chat
            </Link>
        </div> 
        {/* <hr /> */}
        <div className='overflow-auto items-center justify-center h-full flex'>
            <Outlet />
        </div>
        <TanStackRouterDevtools />
    </div>
)

export const Route = createRootRoute({ component: RootLayout })