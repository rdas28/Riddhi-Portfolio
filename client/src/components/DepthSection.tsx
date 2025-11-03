import { useDepthReveal } from "@/hooks/useDepthReveal";

interface DepthSectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export default function DepthSection({ children, className = "", id }: DepthSectionProps) {
  const { ref, isVisible } = useDepthReveal();

  return (
    <section
      ref={ref}
      id={id}
      className={`depth-section ${className}`}
      data-visible={isVisible}
    >
      {children}
    </section>
  );
}