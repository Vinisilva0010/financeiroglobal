import { ReactNode } from 'react'

interface CardProps {
  title: string
  description: string
  icon?: string
  children?: ReactNode
  className?: string
}

export function Card({ 
  title, 
  description, 
  icon, 
  children,
  className = '' 
}: CardProps) {
  return (
    <div className={`card ${className}`}>
      {icon && (
        <div className="text-4xl mb-4">{icon}</div>
      )}
      <h3 className="text-xl font-semibold mb-2 text-gray-800">
        {title}
      </h3>
      <p className="text-gray-600 mb-4">
        {description}
      </p>
      {children}
    </div>
  )
}



