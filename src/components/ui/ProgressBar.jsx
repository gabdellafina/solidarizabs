import { pct } from '../../utils/helpers'
import clsx from 'clsx'

export default function ProgressBar({ value, max, className }) {
  const percentage = pct(value, max)

  return (
    <div className={clsx('w-full bg-gray-200 rounded-full h-2.5 overflow-hidden', className)}>
      <div
        className="h-full bg-gradient-to-r from-blue-400 to-[#4C8BF5] rounded-full transition-all duration-500"
        style={{ width: `${percentage}%` }}
      />
    </div>
  )
}
