import DestinationContent from "../components/Destinations/DestinationContent";
import Sections from "../UI/Sections";
import Wrapper from "../UI/Wrapper";

import styles from "./Pages.module.css";

export type DestinationType = {
  name: string;
  images: Record<string, string>;
  distance: string;
  description: string;
  travel: string;
};

const Destination = ({ dataArr }: { dataArr: DestinationType[] }) => {
  return (
    <Sections className={styles["main-section"]}>
      <Wrapper className={styles.sect__wrapper}>
        <h2 className={styles.heading}>
          <span>01</span>Pick Your Destination
        </h2>

        <DestinationContent content={dataArr} />
      </Wrapper>
    </Sections>
  );
};

export default Destination;
