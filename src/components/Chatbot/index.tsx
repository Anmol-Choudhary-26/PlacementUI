import React, { useEffect } from 'react'
declare global {
  interface Window {
    botpressWebChat?: any;
  }
}
const Chatbot = () => {
  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://cdn.botpress.cloud/webchat/v1/inject.js'
    script.async = true
    document.body.appendChild(script)
 
    script.onload = () => {
      window.botpressWebChat.init({
        botId: '7f4673bb-ecb4-4a8e-9fb4-581fc3b005b2',
        hostUrl: 'https://cdn.botpress.cloud/webchat/v1',
        messagingUrl: 'https://messaging.botpress.cloud',
        clientId: '7f4673bb-ecb4-4a8e-9fb4-581fc3b005b2',
      })
    }
  }, [])
 
  return <div id="webchat" />
}
 
export default Chatbot