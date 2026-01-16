export function AboutPage( { id }: { id: string } ) {
  return (
    <main
      id={ id }
      className='min-h-screen bg-gray-950 px-2 md:px-12 flex flex-col md:flex-row items-center justify-center w-full'
    >

      <section className='flex flex-col gap-2 w-fit items-start text-center md:text-left' >
        <p className='text-blue text-xl w-full' >
          About
        </p>
        <h1 className='text-4xl font-semibold w-full' >
          Why work with us?
        </h1>

        <p className='md:text-xl' >
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto, eligendi maxime architecto odio ut perspiciatis porro quis vel soluta velit veritatis, voluptatibus debitis non sapiente minus eius. Odio, dolorem dolorum. Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto, eligendi maxime architecto odio ut perspiciatis porro quis vel soluta velit veritatis, voluptatibus debitis non sapiente minus eius. Odio, dolorem dolorum.
        </p>
      </section>

      <section className='w-fit flex items-center justify-center' >
        <img
          src="/about.png"
          alt="Illustration"
          className='h-3/4 w-3/4'
        />
      </section>

    </main>
  )
}