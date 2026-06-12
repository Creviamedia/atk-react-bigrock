import {
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
  useRef,
} from 'react';
import { Link } from 'react-router-dom';

type MagneticButtonProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
} & (
  | ({ href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className' | 'href'>)
  | ({ href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'>)
);

export default function MagneticButton(props: MagneticButtonProps) {
  const { children, className = '', href, strength = 0.3, ...rest } = props;
  const ref = useRef<HTMLDivElement>(null);

  const handleMouse = (e: MouseEvent<HTMLDivElement>) => {
    const target = ref.current;
    if (!target || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const { clientX, clientY } = e;
    const { left, top, width, height } = target.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * strength;
    const y = (clientY - (top + height / 2)) * strength;
    target.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const handleLeave = () => {
    if (ref.current) {
      ref.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      className="inline-block transition-transform duration-300 ease-out will-change-transform"
    >
      {href ? (
        href.startsWith('/') ? (
          <Link
            to={href}
            className={className}
            {...(rest as any)}
          >
            {children}
          </Link>
        ) : (
          <a
            href={href}
            className={className}
            target="_blank"
            rel="noopener noreferrer"
            {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
          >
            {children}
          </a>
        )
      ) : (
        <button
          type="button"
          className={className}
          {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
        >
          {children}
        </button>
      )}
    </div>
  );
}
