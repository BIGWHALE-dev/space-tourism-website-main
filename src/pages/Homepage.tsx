import { FC } from "react";
import { Link } from "react-router-dom";
import Sections from "../UI/Sections";
import Wrapper from "../UI/Wrapper";

import styles from "./Homepage.module.css";

const Home: FC = () => {
  return (
    <Sections className={styles["main-section"]}>
      <Wrapper className={styles.hero}>
        <div className={styles.hero_text}>
          <h2 className={styles.welcome}>SO, YOU WANT TO TRAVEL TO</h2>

          <figcaption className={styles.space}>SPACE</figcaption>

          <p className={styles.description}>
            Let’s face it; if you want to go to space, you might as well
            genuinely go to outer space and not hover kind of on the edge of it.
            Well sit back, and relax because we’ll give you a truly out of this
            world experience!
          </p>
        </div>

        <Wrapper className={styles.btnContainer}>
          <Link to="/destination" className={styles.hero_btn}>
            EXPLORE
          </Link>
        </Wrapper>
      </Wrapper>
    </Sections>
  );
};

export default Home;
