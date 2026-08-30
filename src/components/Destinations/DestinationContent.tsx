import { useLocation } from "react-router-dom";
import { DestinationType } from "../../pages/Destination";

import DestinationList from "./DestinationList";
import Wrapper from "../../UI/Wrapper";

import styles from "./DestinationContent.module.css";

const DestinationContent = ({ content }: { content: DestinationType[] }) => {
  const location = useLocation();
  const queryParam = new URLSearchParams(location.search);

  const destinationData = content.find((data) => {
    return data.name === queryParam.get("name");
  });

  const listArr = content.map((data: DestinationType) => (
    <DestinationList key={data.name} links={data.name} />
  ));

  return (
    <Wrapper className={styles.content}>
      <div className={styles.img_container}>
        <img src={destinationData?.images.png} alt={destinationData?.name} />
      </div>

      <Wrapper className={styles.explanation__cnt}>
        <Wrapper className={styles.description}>
          <div className={styles.list_container}>
            <ul className={styles.list}>{listArr}</ul>
          </div>

          <Wrapper className={styles.text}>
            <figcaption>{destinationData?.name}</figcaption>
            <p>{destinationData?.description}</p>
          </Wrapper>

          <hr />

          <Wrapper className={styles.stats}>
            <Wrapper className={styles.distance}>
              <p>AVG. DISTANCE</p>
              <figure>{destinationData?.distance}</figure>
            </Wrapper>

            <Wrapper className={styles.time_travel}>
              <p>EST. TRAVEL TIME</p>
              <figure>{destinationData?.travel}</figure>
            </Wrapper>
          </Wrapper>
        </Wrapper>
      </Wrapper>
    </Wrapper>
  );
};

export default DestinationContent;
