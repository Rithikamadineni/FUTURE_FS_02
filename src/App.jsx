import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Dashboard from "./pages/Dashboard";
import LeadForm from "./components/LeadForm";
import LeadList from "./components/LeadList";
import API from "./services/api";
import "./index.css";

function App() {
  const [leads, setLeads] = useState([]);
  const [selectedLead, setSelectedLead] = useState(null);

  const fetchLeads = async () => {
    try {
      const response = await API.get("");
      setLeads(response.data);
      console.log("Leads:",response.data);
    } catch (error) {
      console.error("Error fetching leads:", error);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  return (
    <>
      <Navbar />

      <div className="main-container">

        <Dashboard leads={leads} />

        <div className="container">

          <LeadForm
            fetchLeads={fetchLeads}
            selectedLead={selectedLead}
            setSelectedLead={setSelectedLead}
          />

          <LeadList
            leads={leads}
            fetchLeads={fetchLeads}
            setSelectedLead={setSelectedLead}
          />

        </div>

      </div>

      <Footer />
    </>
  );
}

export default App;