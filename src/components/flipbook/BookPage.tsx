interface BookPageProps {
  children: React.ReactNode;
  className?: string;
}

export default function BookPage({ children, className = "" }: BookPageProps) {
  return (
    <div className={`h-full w-full overflow-hidden ${className}`}>
      {children}
    </div>
  );
}
