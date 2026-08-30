import { ReactNode } from "react";
import "./Sections.css";

interface Props {
  children: ReactNode;
  className: string;
}

function Sections({ children, className }: Props) {
  const classes = `main__section ${className}`;
  return <section className={classes}>{children}</section>;
}

export default Sections;
