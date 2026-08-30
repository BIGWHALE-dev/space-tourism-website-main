import { FC } from "react";

import Sections from "../UI/Sections";
import Technologies from "../components/Techs/Technologies";

import Wrapper from "../UI/Wrapper";
import styles from "./Pages.module.css";

export type TechsDashboard = {
  name: string;
  images: Record<string, string>;
  description: string;
};

const Technology: FC<{ techs: TechsDashboard[] }> = ({ techs }) => {
  return (
    <Sections className={styles.tech_section}>
      <Wrapper className={`${styles.sect__wrapper} ${styles.tech__wrapper}`}>
        <h2 className={styles.heading}>
          <span>02</span>Space Launch 101
        </h2>

        <Technologies techData={techs} />
      </Wrapper>
    </Sections>
  );
};

export default Technology;
