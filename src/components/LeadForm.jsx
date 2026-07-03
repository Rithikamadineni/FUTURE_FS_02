import { useEffect, useState } from "react";
import { FaPlusCircle, FaEdit } from "react-icons/fa";
import API from "../services/api";

function LeadForm({ fetchLeads, selectedLead, setSelectedLead }) {
  const [lead, setLead] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    status: "New",
    followUpDate: "",
    notes: "",
  });

  useEffect(() => {
    if (selectedLead) {
      setLead(selectedLead);
    }
  }, [selectedLead]);

  const handleChange = (e) => {
    setLead({ ...lead, [e.target.name]: e.target.value });
  };

  const clearForm = () => {
    setLead({
      name: "",
      email: "",
      phone: "",
      company: "",
      status: "New",
      followUpDate: "",
      notes: "",
    });
    setSelectedLead(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Submit clicked");
    console.log(lead);

    try {
      if (selectedLead) {
        await API.put(`/${selectedLead.id}`, lead);
        alert("Lead Updated Successfully");
      } else {
        await API.post("", lead);
        alert("Lead Added Successfully");
      }

      fetchLeads();
      clearForm();
    } catch (error) {
      console.error(error);
      console.log(error.response);
      alert(error.response?.data || error.message);
    }
  };

  return (
    <div className="card shadow-lg border-0 mt-4">

      <div className="card-header bg-primary text-white text-center">
        <h3>
          {selectedLead ? (
            <>
              <FaEdit className="me-2" />
              Update Lead
            </>
          ) : (
            <>
              <FaPlusCircle className="me-2" />
              Add New Lead
            </>
          )}
        </h3>
      </div>

      <div className="card-body">

        <form onSubmit={handleSubmit}>

          <div className="row">

            <div className="col-md-6 mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-control"
                name="name"
                value={lead.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                name="email"
                value={lead.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Phone</label>
              <input
                type="text"
                className="form-control"
                name="phone"
                value={lead.phone}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Company</label>
              <input
                type="text"
                className="form-control"
                name="company"
                value={lead.company}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Status</label>
              <select
                className="form-select"
                name="status"
                value={lead.status}
                onChange={handleChange}
              >
                <option>New</option>
                <option>Contacted</option>
                <option>Qualified</option>
                <option>Won</option>
                <option>Lost</option>
              </select>
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Follow Up Date</label>
              <input
                type="date"
                className="form-control"
                name="followUpDate"
                value={lead.followUpDate}
                onChange={handleChange}
              />
            </div>

            <div className="col-12 mb-3">
              <label className="form-label">Notes</label>
              <textarea
                className="form-control"
                rows="4"
                name="notes"
                value={lead.notes}
                onChange={handleChange}
              />
            </div>

          </div>

          <div className="text-center">

            <button type="submit" className="btn btn-primary px-4 me-3">
              {selectedLead ? "Update Lead" : "Save Lead"}
            </button>

            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={clearForm}
            >
              Clear
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default LeadForm;