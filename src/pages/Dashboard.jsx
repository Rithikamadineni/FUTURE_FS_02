import {
  FaUsers,
  FaUserPlus,
  FaPhone,
  FaTrophy,
  FaTimesCircle,
} from "react-icons/fa";

function Dashboard({ leads }) {

  const total = leads.length;

  const newLeads = leads.filter(
    (l) => l.status === "New"
  ).length;

  const contacted = leads.filter(
    (l) => l.status === "Contacted"
  ).length;

  const won = leads.filter(
    (l) => l.status === "Won"
  ).length;

  const lost = leads.filter(
    (l) => l.status === "Lost"
  ).length;

  const cards = [
    {
      title: "Total Leads",
      value: total,
      icon: <FaUsers />,
      color: "#2563EB",
    },
    {
      title: "New",
      value: newLeads,
      icon: <FaUserPlus />,
      color: "#22C55E",
    },
    {
      title: "Contacted",
      value: contacted,
      icon: <FaPhone />,
      color: "#F59E0B",
    },
    {
      title: "Won",
      value: won,
      icon: <FaTrophy />,
      color: "#10B981",
    },
    {
      title: "Lost",
      value: lost,
      icon: <FaTimesCircle />,
      color: "#EF4444",
    },
  ];

  return (
    <div className="container my-5">

      <h2 className="text-center fw-bold mb-4">
        Dashboard
      </h2>

      <div className="row">

        {cards.map((card, index) => (

          <div
            className="col-lg col-md-4 col-sm-6 mb-4"
            key={index}
          >

            <div
              className="card border-0 shadow dashboard-card"
            >

              <div className="card-body text-center">

                <div
                  style={{
                    fontSize: "35px",
                    color: card.color,
                  }}
                >
                  {card.icon}
                </div>

                <h6 className="mt-3">
                  {card.title}
                </h6>

                <h2
                  style={{
                    color: card.color,
                  }}
                >
                  {card.value}
                </h2>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Dashboard;