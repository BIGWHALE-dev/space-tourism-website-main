import CrewDetails from "../components/Crews/CrewDetails";
import Sections from "../UI/Sections";
import Wrapper from "../UI/Wrapper";

import styles from "./Destination.module.css";

export type CrewDashboard = {
  name: string;
  images: Record<string, string>;
  role: string;
  bio: string;
};

function Crew({ crews }: { crews: CrewDashboard[] }) {
  return (
    <Sections className={styles["main-section"]}>
      <Wrapper className={styles.sect__wrapper}>
        <h2 className={styles.heading}>
          <span>02</span>MEET YOUR CREW
        </h2>
        <CrewDetails crewData={crews} />
      </Wrapper>
    </Sections>
  );
}

export default Crew;
