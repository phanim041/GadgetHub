import React from 'react'

const Ourstore = () => {

  // store locations shown on the right side
  let stores = [
    {
      id: 1,
      name: 'GadgetHub KPHB Store',
      address: 'Road No. 1, KPHB Colony, Kukatpally, Hyderabad, Telangana 500072.',
    },
    {
      id: 2,
      name: 'GadgetHub Mall Outlet',
      address: 'Shop 45, City Center Mall, Your City.',
    },
    {
      id: 3,
      name: 'GadgetHub Service Point',
      address: '8 Tech Park Lane, Your City, Your State.',
    },
  ]

  return (
    <main className='w-full min-h-[calc(100vh-60px)] bg-[#F2F5F6]'>
      <section className='max-w-5xl mx-auto pt-10 pb-10 md:px-0'>

        {/* white card */}
        <div className='md:rounded-2xl overflow-hidden bg-white shadow-lg grid grid-cols-1 md:grid-cols-2'>

          {/* left side: 3 image blocks */}
          <aside className='grid relative grid-cols-2 grid-rows-2 overflow-hidden bg-gray-600 gap-0'>
            <div className='absolute top-0 w-full h-full bg-gray-500/30 pointer-events-none'></div>
            <article
              className='col-span-1 h-60'
              style={{ background: 'linear-gradient(135deg,#0f172a,#1e3a8a 60%,#38bdf8)' }}
            ></article>
            <article
              className='col-span-1 h-60'
              style={{ background: 'linear-gradient(135deg,#111827,#4c1d95 60%,#a78bfa)' }}
            ></article>
            <article
              className='col-span-2 h-60'
              style={{ background: 'linear-gradient(135deg,#0b1f1d,#0f766e 60%,#5eead4)' }}
            ></article>
          </aside>

          {/* right side: title and store list */}
          <div className='px-10 py-10 text-[#383838] row-start-1 md:col-start-2'>
            <h1 className='text-xl mb-5 bg-[#383838] text-white py-1 px-3 rounded-sm'>
              Our Store
            </h1>

            {stores.map((item, index) => (
              <article
                key={item.id}
                className={index === 0 ? 'my-2' : 'my-2 mt-4'}
              >
                <h3 className='mb-1 text-lg font-semibold'>{item.name}</h3>
                <p className='text-sm'>{item.address}</p>
              </article>
            ))}
          </div>

        </div>
      </section>
    </main>
  )
}

export default Ourstore