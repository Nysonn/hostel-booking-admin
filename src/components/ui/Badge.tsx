interface BadgeProps {
  variant: 'green' | 'red' | 'yellow' | 'gray' | 'blue' | 'purple'
  children: React.ReactNode
}

const variantClasses: Record<BadgeProps['variant'], string> = {
  green: 'badge-green',
  red: 'badge-red',
  yellow: 'badge-yellow',
  gray: 'badge-gray',
  blue: 'badge-blue',
  purple: 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800',
}

export default function Badge({ variant, children }: BadgeProps) {
  return <span className={variantClasses[variant]}>{children}</span>
}
