import Wrapper from "../../UI/Wrapper";
import useTab from "../../Hooks/TabsHook";

import { CrewDashboard } from "../../pages/Crew";
import styles from "./CrewDetails.module.css";

function CrewDetails({ crewData }: { crewData: CrewDashboard[] }) {
  const { tabContent, tabBtn: tabDots } = useTab(crewData, styles.activeTab);

  return (
    <Wrapper className={styles.tab_cnt}>
      <Wrapper className={styles.explanation__cnt}>
        <article className={styles.texts}>
          <Wrapper className={styles.identity__cnt}>
            <p className={styles.role}>{tabContent?.role}</p>

            <h3 className={styles.name}>{tabContent?.name}</h3>
          </Wrapper>

          <p className={styles.bio}>{tabContent?.bio}</p>
        </article>

        <div className={styles.pagination} role="tablist">
          {tabDots}
        </div>
      </Wrapper>

      {/* <div className={styles.img_container}> */}
      <Wrapper className={styles.imageWrapper}>
        <img src={tabContent?.images.png} alt={`${tabContent?.name} img`} />
      </Wrapper>
      {/* </div> */}
    </Wrapper>
  );
}

export default CrewDetails;
