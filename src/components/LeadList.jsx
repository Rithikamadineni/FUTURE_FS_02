import { useEffect, useState } from "react";
import {
  FaSearch,
  FaEdit,
  FaTrash,
  FaSyncAlt,
} from "react-icons/fa";
import API from "../services/api";

function LeadList({ leads, fetchLeads, setSelectedLead }) {
  const [filteredLeads, setFilteredLeads] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    setFilteredLeads(leads);
  }, [leads]);

  const handleSearch = () => {
    let result = [...leads];

    if (search.trim()) {
      result = result.filter((lead) =>
        lead.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (status) {
      result = result.filter((lead) => lead.status === status);
    }

    setFilteredLeads(result);
  };

  const handleReset = () => {
    setSearch("");
    setStatus("");
    setFilteredLeads(leads);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this lead?")) return;

    try {
      await API.delete(`/${id}`);
      fetchLeads();
    } catch (error) {
      console.error(error);
      alert("Unable to delete lead.");
    }
  };

  const badgeClass = (status) => {
    switch (status) {
      case "Won":
        return "bg-success";
      case "Lost":
        return "bg-danger";
      case "Contacted":
        return "bg-info text-dark";
      case "Qualified":
        return "bg-warning text-dark";
      default:
        return "bg-primary";
    }
  };

  return (
    <div className="card shadow-lg border-0 mt-4">

      <div className="card-header bg-primary text-white">
        <h3 className="mb-0">Lead Management</h3>
      </div>

      <div className="card-body">

        <div className="row g-3 mb-4">

          <div className="col-md-5">
            <input
              type="text"
              className="form-control"
              placeholder="🔍 Search by Name"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="col-md-4">
            <select
              className="form-select"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">All Status</option>
              <option>New</option>
              <option>Contacted</option>
              <option>Qualified</option>
              <option>Won</option>
              <option>Lost</option>
            </select>
          </div>

          <div className="col-md-3 d-grid gap-2 d-md-flex">

            <button
              className="btn btn-primary flex-fill"
              onClick={handleSearch}
            >
              <FaSearch className="me-2" />
              Search
            </button>

            <button
              className="btn btn-secondary"
              onClick={handleReset}
            >
              <FaSyncAlt />
            </button>

          </div>

        </div>

        <div className="table-responsive">

          <table className="table table-hover align-middle">

            <thead className="table-dark">

              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Company</th>
                <th>Status</th>
                <th>Follow Up</th>
                <th>Actions</th>
              </tr>

            </thead>

            <tbody>

              {filteredLeads.length === 0 ? (

                <tr>
                  <td colSpan="7" className="text-center py-4">
                    No Leads Found
                  </td>
                </tr>

              ) : (

                filteredLeads.map((lead) => (

                  <tr key={lead.id}>

                    <td className="fw-semibold">{lead.name}</td>

                    <td>{lead.email}</td>

                    <td>{lead.phone}</td>

                    <td>{lead.company}</td>

                    <td>
                      <span className={`badge ${badgeClass(lead.status)}`}>
                        {lead.status}
                      </span>
                    </td>

                    <td>{lead.followUpDate}</td>

                    <td>

                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => setSelectedLead(lead)}
                      >
                        <FaEdit />
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(lead.id)}
                      >
                        <FaTrash />
                      </button>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default LeadList;