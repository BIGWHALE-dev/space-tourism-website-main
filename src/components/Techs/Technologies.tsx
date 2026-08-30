import { TechsDashboard } from "../../pages/Technology";

import Wrapper from "../../UI/Wrapper";
import useTab from "../../Hooks/TabsHook";

import styles from "./Technologies.module.css";

function Technologies({ techData }: { techData: TechsDashboard[] }) {
  const { tabContent, tabBtn } = useTab(techData, styles.activeTab, true);

  return (
    <Wrapper className={styles.tab_cnt}>
      <div className={styles.tech_img}>
        <picture>
          <source
            media="(min-width: 80rem)"
            srcSet={tabContent?.images.portrait}
          />

          <img src={tabContent?.images.landscape} alt={tabContent?.name} />
        </picture>
      </div>

      <Wrapper className={styles.text}>
        <Wrapper className={styles.pagination} attr={{ role: "tablist" }}>
          {tabBtn}
        </Wrapper>

        <article className={styles.description}>
          <Wrapper className={styles.tech_name}>
            <p>The Terminology...</p>

            <h3>{tabContent?.name}</h3>
          </Wrapper>

          <p className={styles.about_tech}>{tabContent?.description}</p>
        </article>
      </Wrapper>
    </Wrapper>
  );
}

export default Technologies;
