import { useState, useEffect } from "react";

function useTab(
  tabDatas: Record<string, any>[],
  className?: string,
  num = false,
) {
  const [activeTabNo, setActiveTabNo] = useState(0);
  const tabContent = tabDatas.at(activeTabNo);

  useEffect(() => {
    const tabTimer = setInterval(() => {
      num ||
        setActiveTabNo((prev) => (prev === tabDatas.length - 1 ? 0 : prev + 1));
      console.log("is it working?");
    }, 3000);
    return () => clearInterval(tabTimer);
  }, [num, tabDatas]);

  const tabBtn = Array.from({ length: tabDatas.length }).map((_, i) => (
    <button
      role="tab"
      aria-selected={activeTabNo === i}
      key={i}
      className={`${activeTabNo === i ? className : ""}`}
      onClick={() => setActiveTabNo(i)}
    >
      {num ? i + 1 : null}
    </button>
  ));

  return { tabContent, tabBtn };
}

export default useTab;
