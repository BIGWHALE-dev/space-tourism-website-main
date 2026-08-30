import { useState, useEffect } from "react";
import { Navigate, Route, Routes, BrowserRouter } from "react-router-dom";

import Container from "./components/Layout/MainContent";
import Homepage from "./pages/Homepage";
import Destination, { DestinationType } from "./pages/Destination";
import Crew, { CrewDashboard } from "./pages/Crew";
import Technology, { TechsDashboard } from "./pages/Technology";

import "./App.css";
import Loading from "./components/Loading";

type DashBoard = {
  destinations: DestinationType[];
  crew: CrewDashboard[];
  technology: TechsDashboard[];
};

function App() {
  const [appData, setAppData] = useState<DashBoard>();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function getAppData() {
      setLoading(true);
      try {
        const res = await fetch("/data.json");
        if (!res.ok) {
          throw new Error(`could not get data(${res.status})`);
        }
        const data = await res.json();
        setAppData(data);
      } catch (error) {
        alert(error instanceof Error ? error.message : error);
      } finally {
        setLoading(false);
      }
    }
    getAppData();
  }, []);

  if (loading) {
    return <Loading />;
  }

  if (!appData) return null;

  return (
    <BrowserRouter>
      <Container>
        <Routes>
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="/home" element={<Homepage />} />
          <Route
            path="/destination"
            element={
              <>
                <Navigate to="/destination?name=Moon" />
                <Destination dataArr={appData.destinations} />
              </>
            }
          />
          <Route path="/crew" element={<Crew crews={appData.crew} />} />
          <Route
            path="/technology"
            element={<Technology techs={appData.technology} />}
          />
          <Route path="*" element={<Navigate to="/home" />} />
        </Routes>
      </Container>
    </BrowserRouter>
  );
}

export default App;
