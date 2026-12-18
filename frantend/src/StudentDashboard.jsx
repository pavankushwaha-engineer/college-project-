import { useEffect, useState } from "react";

import {
  saveComplaints,
  getComplaints,
  applyPendingActions,
} from "./offlineDB";

function StudentDashboard() {
  const student = JSON.parse(localStorage.getItem("student"));

  const [complaints, setComplaints] = useState([]);

  const API = "http://localhost:8000/api/complaints";

  // Get student's complaints
  const getMyComplaints = async () => {
    const token = localStorage.getItem("studentToken");

    try {
      const response = await fetch(API, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Unable to fetch complaints");
      }

      const data = await response.json();

      const updatedData = await applyPendingActions(data);

      await saveComplaints(updatedData);

      const myComplaints = updatedData.filter(
        (complaint) =>
          complaint.rollNumber === student?.rollNumber
      );

      setComplaints(myComplaints);
    } catch (error) {
      console.log("Using saved complaints:", error.message);

      const savedComplaints = await getComplaints();

      const updatedData = await applyPendingActions(savedComplaints);

      const myComplaints = updatedData.filter(
        (complaint) =>
          complaint.rollNumber === student?.rollNumber
      );

      setComplaints(myComplaints);
    }
  };

  useEffect(() => {
    getMyComplaints();

    const handleOnline = () => {
      getMyComplaints();
    };

    window.addEventListener("online", handleOnline);

    return () => {
      window.removeEventListener("online", handleOnline);
    };
  }, []);

  // Student Logout
  const logout = () => {
    localStorage.removeItem("studentToken");
    localStorage.removeItem("student");

    window.location.href = "/login";
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">

        <div className="dashboard-header">
          <div>
            <p className="dashboard-label">STUDENT PORTAL</p>
            <h1>Student Dashboard</h1>
          </div>

          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </div>

        <div className="welcome-section">
          <h2>Welcome, {student?.studentName}!</h2>
          <p>Manage and track your college complaints here.</p>
        </div>

        <div className="student-details">
          <div className="detail-box">
            <span>Name</span>
            <p>{student?.studentName}</p>
          </div>

          <div className="detail-box">
            <span>Roll Number</span>
            <p>{student?.rollNumber}</p>
          </div>

          <div className="detail-box">
            <span>Email Address</span>
            <p>{student?.email}</p>
          </div>
        </div>

        <div className="complaints-heading">
          <h2>My Complaints</h2>

          <span className="complaint-count">
            {complaints.length} Total
          </span>
        </div>

        {complaints.length === 0 ? (
          <div className="empty-complaints">
            <div className="empty-icon">📋</div>
            <h3>No Complaints Yet</h3>
            <p>You haven't submitted any complaints.</p>
          </div>
        ) : (
          <div className="complaints-list">
            {complaints.map((complaint) => (
              <div className="complaint-card" key={complaint._id}>
                <div className="complaint-card-header">
                  <h3>{complaint.category}</h3>

                  <span
                    className={`student-status ${complaint.status
                      ?.toLowerCase()
                      .replace(/\s+/g, "-")}`}
                  >
                    {complaint.status}
                  </span>
                </div>

                <p className="complaint-description">
                  {complaint.description}
                </p>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default StudentDashboard;





// import { useEffect, useState } from "react";

// import {
//   saveComplaints,
//   getComplaints,
//   applyPendingActions,
// } from "./offlineDB";

// function StudentDashboard() {
//   const student = JSON.parse(localStorage.getItem("student"));

//   const [complaints, setComplaints] = useState([]);

//   // const API = "http://localhost:8000/api/complaints/my";
//   const API = "http://localhost:8000/api/complaints";
//   // Get student's complaints
//   const getMyComplaints = async () => {
//     const token = localStorage.getItem("studentToken");

//     try {
//       const response = await fetch(API, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       if (!response.ok) {
//         throw new Error("Unable to fetch complaints");
//       }

//       const data = await response.json();

//       // Apply locally saved pending changes
//       const updatedData = await applyPendingActions(data);

//       await saveComplaints(updatedData);

//       setComplaints(updatedData);

//     } catch (error) {
//       console.log("Using saved complaints:", error.message);

//       // Get complaints from IndexedDB
//       const savedComplaints = await getComplaints();

//       // Apply pending changes
//       const updatedData = await applyPendingActions(savedComplaints);

//       // Show only this student's complaints
//       const myComplaints = updatedData.filter(
//         (complaint) =>
//           complaint.rollNumber === student?.rollNumber
//       );

//       setComplaints(myComplaints);
//     }
//   };

//   useEffect(() => {
//     getMyComplaints();

//     // Refresh when browser comes online
//     const handleOnline = () => {
//       getMyComplaints();
//     };

//     window.addEventListener("online", handleOnline);

//     return () => {
//       window.removeEventListener("online", handleOnline);
//     };
//   }, []);

//   // Student Logout
//   const logout = () => {
//     localStorage.removeItem("studentToken");
//     localStorage.removeItem("student");

//     window.location.href = "/login";
//   };

//   return (
//     <div className="dashboard-container">
//       <div className="dashboard-card">
//         <button className="logout-btn" onClick={logout}>
//           Logout
//         </button>

//         <h1>Student Dashboard</h1>

//         <h2>Welcome, {student?.studentName}!</h2>

//         <div className="student-details">
//           <p>Name: {student?.studentName}</p>
//           <p>Roll Number: {student?.rollNumber}</p>
//           <p>Email: {student?.email}</p>
//         </div>

//         <h2>My Complaints</h2>

//         {complaints.length === 0 ? (
//           <p>No complaints submitted yet.</p>
//         ) : (
//           complaints.map((complaint) => (
//             <div className="complaint-card" key={complaint._id}>
//               <p>Category: {complaint.category}</p>

//               <p>Description: {complaint.description}</p>

//               <p>Status: {complaint.status}</p>
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// }

// export default StudentDashboard;
