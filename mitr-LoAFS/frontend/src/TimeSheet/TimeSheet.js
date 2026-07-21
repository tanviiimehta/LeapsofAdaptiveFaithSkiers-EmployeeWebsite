import React, { useState } from "react";

const Timesheet = () => {
  const [timesheet, setTimesheet] = useState(
    Array(7).fill({
      startTime: "12:30 PM",
      endTime: "12:30 PM",
      break: 0,
      hours: 0,
    })
  );

  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const handleChange = (index, field, value) => {
    const newTimesheet = [...timesheet];
    newTimesheet[index][field] = value;
    setTimesheet(newTimesheet);
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "#202020",
        color: "white",
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          backgroundColor: "#2c3e50",
          width: "20%",
          padding: "20px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            backgroundColor: "lightgray",
            width: "100px",
            height: "100px",
            margin: "0 auto",
            borderRadius: "50%",
          }}
        />
        <h3 style={{ marginTop: "10px" }}>FirstName LastName</h3>
        <button style={sidebarButtonStyle}>View Profile</button>
        <button style={sidebarButtonStyle}>Timesheets</button>
        <button style={sidebarButtonStyle}>Schedule</button>
        <button style={sidebarButtonStyle}>My Team</button>
        <button style={sidebarButtonStyle}>Log Out</button>
      </div>

      {/* Timesheet Table */}
      <div style={{ flex: 1, padding: "20px" }}>
        <h2 style={{ textAlign: "center" }}>Weekly Time Sheet</h2>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            backgroundColor: "black",
            color: "white",
          }}
        >
          <thead>
            <tr>
              <th style={tableHeaderStyle}>Day</th>
              <th style={tableHeaderStyle}>Start Time</th>
              <th style={tableHeaderStyle}>End Time</th>
              <th style={tableHeaderStyle}>Lunch/Break (hrs)</th>
              <th style={tableHeaderStyle}>Hours</th>
            </tr>
          </thead>
          <tbody>
            {timesheet.map((entry, index) => (
              <tr key={index}>
                <td style={tableCellStyle}>{days[index]}</td>
                <td style={tableCellStyle}>
                  <input
                    type="text"
                    value={entry.startTime}
                    onChange={(e) =>
                      handleChange(index, "startTime", e.target.value)
                    }
                    style={inputStyle}
                  />
                </td>
                <td style={tableCellStyle}>
                  <input
                    type="text"
                    value={entry.endTime}
                    onChange={(e) =>
                      handleChange(index, "endTime", e.target.value)
                    }
                    style={inputStyle}
                  />
                </td>
                <td style={tableCellStyle}>
                  <input
                    type="number"
                    value={entry.break}
                    onChange={(e) =>
                      handleChange(index, "break", e.target.value)
                    }
                    style={inputStyle}
                  />
                </td>
                <td style={tableCellStyle}>{entry.hours}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td style={tableCellStyle} colSpan={4}>
                Weekly Totals
              </td>
              <td style={tableCellStyle}>0</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};

const sidebarButtonStyle = {
  display: "block",
  width: "100%",
  margin: "10px 0",
  padding: "10px",
  backgroundColor: "#34495e",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};

const tableHeaderStyle = {
  border: "1px solid #444",
  padding: "10px",
  backgroundColor: "#2c3e50",
  textAlign: "center",
};

const tableCellStyle = {
  border: "1px solid #444",
  padding: "10px",
  textAlign: "center",
};

const inputStyle = {
  width: "80%",
  padding: "5px",
  border: "1px solid #555",
  borderRadius: "5px",
  backgroundColor: "#333",
  color: "white",
};

export default Timesheet;
