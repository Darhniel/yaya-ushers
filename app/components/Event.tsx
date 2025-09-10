import React from 'react';

export default function Event() {
  return (
    <section id='events' className='bg-[#f9f1e6] py-6'>
      <h3 className='text-2xl text-center font-bold mb-1'>
        Program / Events
      </h3>
      <span className='block bg-[#53464C] opacity-50 h-2 w-16 mx-auto rounded-3xl'></span>

      <div className='mt-8 text-center'>
        <h4 className="text-xl font-bold">
          29-09-2025
        </h4>
        <span className='block bg-[#53464C] opacity-50 h-2 w-8 mx-auto rounded-3xl'></span>
        <div className='mt-2 text-center flex flex-col items-center'>
          <p className="uppercase font-light text-lg">
            international youth conventon 2025
          </p>
          <p className='text-[#6F6A66] opacity-80 text-sm'>
            7 days
          </p>
          <a
            href={"https://www.rccgyayaglobal.org/iyc2025"}
            className='text-[#483F34] uppercase text-sm bg-[#ffc55f] font-bold px-4 py-3 rounded-lg mt-4'
          >
            register
          </a>
        </div>
      </div>
    </section>
  )
}