'use client'

export function Input() {
  return (
    <form className='flex items-center justify-center w-full' >
      <input
        type='email'
        placeholder='Type your email'
        className='bg-sky-100 p-2 rounded-xl w-3/4 md:w-1/4 text-black font-semibold text-xl'
      />
      <button
        onClick={ () => alert('Email sent successfully') }
        className='bg-blue flex items-center justify-center h-full w-16 p-2 text-md font-semibold rounded-r-xl hover:bg-blue-900 hover:text-white transition-all -ml-16'
      >
        Send
      </button>
    </form>
  )
}