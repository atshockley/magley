import { cva } from "class-variance-authority"
import { cn } from "cn"

const labelVariants = cva("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70")

function Label({
  className,
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return <label {...props} className={cn(labelVariants(), className)} />
}

export { Label }
