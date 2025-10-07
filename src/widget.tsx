import React from 'react'
import ReactDOM from 'react-dom/client'
import ChatSupport from '@/components/chat-support'
import './index.css'
import './widget.css'


if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWidget)
} else {
    initWidget()
}

function initWidget() {
    const widgetContainer = document.createElement('div')
    widgetContainer.id = 'chat-widget-root'
    // widgetContainer.style.cssText = 'position: fixed; bottom: 0; right: 0; z-index: 999999;'
    document.body.appendChild(widgetContainer)

    const root = ReactDOM.createRoot(widgetContainer)
    root.render(
        <React.StrictMode>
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
        </React.StrictMode>
    )
}

export { initWidget }