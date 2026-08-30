import { Dispatch, SetStateAction } from "react";
import { NavLink } from "react-router-dom";

import close from "../../assets/icon-close.svg";
import styles from "./MainNav.module.css";

type navProps = {
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  isOpen: boolean;
};

const getNavStyle = ({ isActive }: { isActive: boolean }) =>
  `${isActive ? styles.active : ""}`;

const MainNav = ({ setIsOpen, isOpen }: navProps) => {
  return (
    <nav className={`${styles.nav} ${isOpen ? styles.open : ""}`}>
      <button className={styles.close_menu__btn}>
        <img src={close} alt="close tag" onClick={() => setIsOpen(false)} />
      </button>

      <ul className={styles.items}>
        <li className={styles.item}>
          <NavLink to="/home" className={getNavStyle}>
            <span>00</span>Home
          </NavLink>
        </li>
        <li className={styles.item}>
          <NavLink to="/destination?name=Moon" className={getNavStyle}>
            <span>01</span>Destination
          </NavLink>
        </li>
        <li className={styles.item}>
          <NavLink to="/crew" className={getNavStyle}>
            <span>02</span>Crew
          </NavLink>
        </li>
        <li className={styles.item}>
          <NavLink to="/technology" className={getNavStyle}>
            <span>03</span>Technology
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default MainNav;
