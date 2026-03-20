interface CodeProps {
  children: React.ReactNode;
  className?: string;
}

const Code: React.FC<CodeProps> = ({ children, className }) => {
  return <code className={className}>{children}</code>;
};

export { Code };
export type { CodeProps };
