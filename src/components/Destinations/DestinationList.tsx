import { NavLink, useLocation } from "react-router-dom";

import styles from "./DestinationList.module.css";

const DestinationList = ({ links }: { links: string }) => {
  const location = useLocation();
  const queryParam = new URLSearchParams(location.search).get("name");

  const getNavStyle = () => `${queryParam === links ? styles.active : ""}`;

  return (
    <li className={styles.item}>
      <NavLink to={{ search: `?name=${links}` }} className={getNavStyle}>
        {links}
      </NavLink>
    </li>
  );
};

export default DestinationList;
