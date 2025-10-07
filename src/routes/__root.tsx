import ChatSupport from '@/components/chat-support'
// import { NavigationMenuDemo } from '@/components/nav'
import { createRootRoute } from '@tanstack/react-router'
// import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

const RootLayout = () => (
    <div
    // style={{
    //     display: 'flex',
    //     flexDirection: 'column',
    //     alignItems: 'center',
    //     justifyContent: 'center',
    //     backgroundColor: '#FCA5A5', // Tailwind 'bg-red-300'
    //     borderRadius: '9999px', // 'rounded-full'
    // }}
    >
        {/* <span>Chat</span> */}
        <ChatSupport />
    </div>
    // <div className='w-full h-svh bg-[url(https://getwallpapers.com/wallpaper/full/7/b/0/1510626-white-wallpaper-texture-1920x1080-for-ipad.jpg)] bg-cover bg-center flex flex-col'>
    //     <div className="p-2 flex gap-2">
    //         <NavigationMenuDemo />
    //     </div> 
    //     {/* <hr /> */}
    //     <div className='overflow-auto items-center justify-center flex flex-1'>
    //         <Outlet />
    //         <ChatSupport />
    //     </div>
    //     <TanStackRouterDevtools />
    // </div>
)

export const Route = createRootRoute({ component: RootLayout })