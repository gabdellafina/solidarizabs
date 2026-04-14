import clsx from 'clsx'
import Spinner from './Spinner'

const variants = {
  primary:
    'bg-[#4C8BF5] text-white hover:bg-[#3B7AE4] shadow-md shadow-blue-200 hover:shadow-lg',
  secondary:
    'bg-blue-50 text-[#4C8BF5] hover:bg-blue-100 border border-blue-100',
  danger:
    'bg-red-500 text-white hover:bg-red-600 shadow-md shadow-red-200',
  success:
    'bg-emerald-500 text-white hover:bg-emerald-600 shadow-md shadow-emerald-200',
  ghost:
    'bg-transparent text-gray-600 hover:bg-gray-100',
  outline:
    'bg-white text-gray-700 border-2 border-gray-200 hover:border-gray-300',
}

const sizes = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-2.5 text-sm',
  lg: 'px-8 py-3.5 text-sm',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className,
  ...props
}) {
  return (
    <button
      disabled={disabled || loading}
      className={clsx(
        'font-bold rounded-xl transition-all duration-200 inline-flex items-center justify-center gap-2',
        'disabled:opacity-50 disabled:cursor-not-allowed hover:cursor-grab',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {loading && <Spinner size={16} />}
      {children}
    </button>
  )
}
