import React, { useEffect, useState } from "react";

const LIMIT = 5;

const PaginationExample = () => {
  const [users, setUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetchUsers = async (page) => {
    try {
      setLoading(true);
      const res = await fetch(
        `http://localhost:4000/getData?page=${page}&limit=${LIMIT}`
      );
      const data = await res.json();

      setUsers(data.users);
      setCurrentPage(data.currentPage);
      setTotalPages(data.totalPages);
    } catch (err) {
      console.error("Error fetching users", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers(currentPage);
  }, [currentPage]);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: "14px",
          width: "100%",
          maxWidth: "520px",
          padding: "24px",
          boxShadow: "0 15px 40px rgba(0,0,0,0.25)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          👥 User Management
        </h2>

        {loading ? (
          <p style={{ textAlign: "center" }}>Loading users...</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {users.map((user) => (
              <div
                key={user._id}
                style={{
                  padding: "14px",
                  borderRadius: "10px",
                  background: "#f7f8fc",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
              
                <div>
                  <div style={{ fontWeight: "600", fontSize: "15px" }}>
                    {user.name}
                  </div>
                  <div style={{ fontSize: "13px", color: "#555" }}>
                    📧 E-mail :  {user.email}
                  </div>
                  <div style={{ fontSize: "12px", color: "#999" }}>
                    🔒 Password: ********
                  </div>
                </div>

               
                <span
                  style={{
                    padding: "4px 10px",
                    borderRadius: "20px",
                    fontSize: "12px",
                    fontWeight: "600",
                    background:
                      user.role === "admin" ? "#ffe3e3" : "#e3f2ff",
                    color: user.role === "admin" ? "#d63031" : "#0984e3",
                  }}
                >
                  {user.role.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        )}

     
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "20px",
          }}
        >
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => prev - 1)}
            style={{
              padding: "8px 16px",
              borderRadius: "8px",
              border: "none",
              background: currentPage === 1 ? "#ccc" : "#667eea",
              color: "#fff",
              cursor: currentPage === 1 ? "not-allowed" : "pointer",
            }}
          >
            ⬅ Prev
          </button>

          <span style={{ fontWeight: "600" }}>
            Page {currentPage} of {totalPages}
          </span>

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((prev) => prev + 1)}
            style={{
              padding: "8px 16px",
              borderRadius: "8px",
              border: "none",
              background: currentPage === totalPages ? "#ccc" : "#667eea",
              color: "#fff",
              cursor:
                currentPage === totalPages ? "not-allowed" : "pointer",
            }}
          >
            Next ➡
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaginationExample;
