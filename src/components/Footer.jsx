function Footer() {
  return (
    <footer
      className="text-center mt-5 py-4"
      style={{
        background: "#2563EB",
        color: "white",
      }}
    >
      <h5 className="mb-1">Mini CRM</h5>

      <p className="mb-1">
        Developed by <strong>Rithika Madineni</strong>
      </p>

      <small>
        Spring Boot • React • MySQL
      </small>

      <br />

      <small>© 2026 All Rights Reserved</small>
    </footer>
  );
}

export default Footer;