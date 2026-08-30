import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import Wrapper from "../../UI/Wrapper";
import MainNav from "../MainNav";

import logo from "../../assets/logo.svg";
import hamburger from "../../assets/icon-hamburger.svg";

import styles from "./Header.module.css";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  return (
    <header className={styles.header}>
      <Wrapper className={styles.logo_cnt}>
        <img src={logo} alt="Logo" className={styles.logo} />
        <hr />
      </Wrapper>

      <img
        src={hamburger}
        alt="Menu"
        className={styles.hamburger}
        onClick={() => setIsMenuOpen(true)}
      />

      <MainNav isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} />
    </header>
  );
};

export default Header;
