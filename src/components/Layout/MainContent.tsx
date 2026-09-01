import { FC, ReactNode } from "react";
import { useLocation } from "react-router-dom";

import "./MainContent.css";
import Header from "./Header";

const Container: FC<{ children: ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  const currentPage = pathname.replace("/", "") || "home";

  return (
    <div className={`container ${currentPage}_bg`}>
      <Header />
      {children}
    </div>
  );
};

export default Container;
