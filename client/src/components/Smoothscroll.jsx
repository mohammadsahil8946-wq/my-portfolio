import React from 'react'
import { ReactLenis } from 'lenis/react'

// App.jsx me <SmoothScroll /> ek baar add karo
const SmoothScroll = () => <ReactLenis root options={{ lerp: 0.09, anchors: true }} />

export default SmoothScroll
