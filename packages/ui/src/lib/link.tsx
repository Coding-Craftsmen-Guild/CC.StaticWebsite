import type React from "react";

/** Props every `linkComponent` (e.g. next/link) must accept. */
interface LinkComponentProps {
  href: string;
  className?: string;
  children?: React.ReactNode;
  "aria-current"?: React.AriaAttributes["aria-current"];
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}

type LinkComponent = React.ComponentType<LinkComponentProps>;

/** Plain anchor used when a consumer passes no `linkComponent`. */
const DefaultLink: React.FC<LinkComponentProps> = ({ href, className, children, ...props }) => (
  <a href={href} className={className} {...props}>
    {children}
  </a>
);

export { DefaultLink };
export type { LinkComponent, LinkComponentProps };
