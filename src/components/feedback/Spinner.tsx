interface SpinnerProps {
  label?: string
  size?: number
}

export default function Spinner({ label = 'Loading', size = 24 }: SpinnerProps) {
  return (
    <span className="dashboard-spinner" role="status" aria-label={label} style={{ width: size, height: size }}>
      <span className="visually-hidden">{label}</span>
    </span>
  )
}
