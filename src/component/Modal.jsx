import React from 'react'

export default function Modal({Headers,Footers, children, isOpen, setIsOpen}) {
  return (
    <div className={`fixed inset-0 bg-[hsla(0,0%,0%,0.5)] ${isOpen ? 'grid' : 'hidden'} place-items-center`} onClick={()=>setIsOpen(false)}>
        <div className='p-8 w-full h-full bg-white relative grid place-items-center gap-y-2 md:rounded-md md:max-w-md md:h-auto md:grid-cols-2' onClick={(e) => e.stopPropagation()}>
          <div className="md:self-start md:place-self-start">{Headers}</div>
          <div className='w-full flex items-center justify-center md:col-span-2'>
            {children}  
          </div>
          <div className='md:self-start md:place-self-end md:row-end-2 md:col-end-3'>{Footers}</div>
        </div>
    </div>
  )
}
