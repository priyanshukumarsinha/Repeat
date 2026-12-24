import { type ReactNode } from 'react'

const SectionTitle = ({children}:{children: ReactNode}) => {
  return (
    <span
    className='font-bold text-xl md:text-2xl text-text-primary mb-6 md:mb-8 block tracking-tight'
    >
        {children}
    </span>
  )
}

export default SectionTitle