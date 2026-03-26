interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent";
}

export function Badge({ children, variant = "default" }: BadgeProps) {
  const variantClasses = {
    default: "border-border text-secondary",
    accent: "border-accent/30 text-accent",
  };

  return (
    <span
      className={`inline-block border text-xs tracking-widest px-3 py-1 ${variantClasses[variant]}`}
    >
      {children}
    </span>
  );
}
