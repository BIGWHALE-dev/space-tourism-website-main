import { FC } from "react";

import Sections from "../UI/Sections";
import Technologies from "../components/Techs/Technologies";

import styles from "./Destination.module.css";
import Wrapper from "../UI/Wrapper";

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
          <span>02</span>SPACE LAUNCH 101
        </h2>
        <Technologies techData={techs} />
      </Wrapper>
    </Sections>
  );
};

export default Technology;
