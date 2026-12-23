import React from 'react';
import './CodeIcon.css';
export function Overlay({overlayOpen,setOverlayOpen,children}) {
  return <>{overlayOpen && <div className="overlay" role="dialog" aria-modal="true"><button className="closeBtn" aria-label="Close panel" onClick={()=>setOverlayOpen(false)}>&times;</button><div className="content">{children}</div></div>}</>;
}
