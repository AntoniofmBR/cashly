import { ReactNode } from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline'
  children: ReactNode
}

export function Button( { children, variant, className, ...props }: ButtonProps ) {
  let style

  if ( variant === 'primary' || !variant ) style = "bg-blue"
  if ( variant === 'outline' ) style = "border border-blue text-blue hover:border-0"

  return (
    <button
      className={ `px-7 py-2 font-semibold rounded-xl hover:scale-110 hover:bg-blue-900 hover:text-white transition-all ${ style } ${ className } ` }
      { ...props }
    >
      { children }
    </button>
  )
}