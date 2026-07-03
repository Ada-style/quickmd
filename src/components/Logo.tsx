interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  dark?: boolean;
  className?: string;
}

export default function Logo({ size = 'md', dark = false, className = "" }: LogoProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  };

  const textClasses = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl'
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24" 
        className={`${sizeClasses[size]} text-quickmed-green drop-shadow-sm`}
        fill="currentColor"
      >
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
        <path d="M11 6h2v2h2v2h-2v2h-2v-2H9V8h2V6z" fill="white" />
      </svg>
      <span className={`${textClasses[size]} font-bold ${dark ? 'text-quickmed-black' : 'text-white'}`}>
        Quick<span className="text-quickmed-green">Med</span>
      </span>
    </div>
  );
}
