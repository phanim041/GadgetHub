import React from 'react'

const About = () => {

  // text blocks shown on the right side
  let info = [
    {
      id: 1,
      title: 'Who We Are',
      text: 'GadgetHub is an online store for people who love technology. We bring the latest gadgets to your door at fair prices.',
    },
    {
      id: 2,
      title: 'What We Sell',
      text: 'Smartphones, laptops, tablets, headphones, smart watches and accessories from trusted brands.',
    },
    {
      id: 3,
      title: 'Why Choose Us',
      text: 'Original products, secure payments, quick delivery and friendly support whenever you need help.',
    },
  ]

  return (
    <main className='w-full min-h-[calc(100vh-60px)] bg-[#F2F5F6]'>
      <section className='max-w-5xl mx-auto py-10'>

        {/* white card */}
        <div className='md:rounded-2xl overflow-hidden bg-white shadow-lg grid grid-cols-1 md:grid-cols-2'>

          {/* left side: 3 image blocks */}
          <aside className='grid relative grid-cols-2 grid-rows-2 overflow-hidden bg-gray-600'>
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

          {/* right side: title and text */}
          <div className='px-10 py-10 text-[#383838] row-start-1 md:col-start-2'>
            <h1 className='text-xl mb-5 bg-[#383838] text-white py-1 px-3 rounded-sm'>
              About GadgetHub
            </h1>

            {info.map((item) => (
              <article key={item.id} className='my-2 mt-4'>
                <h3 className='mb-1 text-lg font-semibold'>{item.title}</h3>
                <p className='text-sm'>{item.text}</p>
              </article>
            ))}
          </div>

        </div>
      </section>
    </main>
  )
}

export default About