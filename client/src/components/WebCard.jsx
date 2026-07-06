import React from 'react'
import SpiderWeb from './SpiderWeb'

// Wrapper: any content + spider web overlay that breaks on hover
const WebCard = ({ children, className = '', style }) => {
  return (
    <div className={`web-card ${className}`} style={style}>
      <SpiderWeb />
      <div className="web-card-content">{children}</div>
    </div>
  )
}

export default WebCard
