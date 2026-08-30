import { ReactNode } from "react";
import "./Wrapper.css";

interface Props {
  children: ReactNode;
  className?: string;
  attr?: Record<string, any>;
}

function Wrapper({ children, className, attr }: Props) {
  const classes = `content ${className}`;
  return (
    <div className={classes} {...attr}>
      {children}
    </div>
  );
}

export default Wrapper;
