import type { ButtonHTMLAttributes, ReactNode } from 'react';
type Props = ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode; href?: string; variant?: 'primary' | 'text' };
export default function Button({ children, href, variant='primary', className='', ...props }: Props) {
  const classes = `button button--${variant} ${className}`;
  if (href) return <a className={classes} href={href}>{children}</a>;
  return <button className={classes} {...props}>{children}</button>;
}
