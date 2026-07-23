import { FiLoader } from 'react-icons/fi'

export function LoadingSpinner({ size = 24, className = "" }) {
  return (
    <div className={`flex justify-center items-center py-8 ${className}`}>
      <FiLoader size={size} className="animate-spin text-primary" />
    </div>
  )
}
