import Link from "next/link";

interface CTAButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "white";
  size?: "sm" | "md" | "lg";
  className?: string;
  external?: boolean;
}

export default function CTAButton({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  external = false,
}: CTAButtonProps) {
  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "px-7 py-3.5 text-base",
  };

  const variantClasses = {
    primary:
      "bg-[#1C3A5F] hover:bg-[#2A4D7A] text-white font-semibold shadow-sm",
    outline:
      "border border-[#1C3A5F] text-[#1C3A5F] hover:bg-[#1C3A5F] hover:text-white bg-transparent font-semibold",
    white:
      "bg-white hover:bg-[#F5F0E8] text-[#1C3A5F] font-semibold shadow-sm",
  };

  const classes = `inline-flex items-center gap-2 rounded font-medium transition-all duration-200 ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
