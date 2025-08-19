import React, { useState } from "react";
import SearchBox from "./SearchBox";
import FilterDropdown from "./FilterDropdown";
import "./DataTable.css";

const initialData = [
  { id: 1, name: "Akash", age: 24, role: "Developer" },
  { id: 2, name: "urvish", age: 30, role: "Designer" },
  { id: 4, name: "vishwaraj", age: 35, role: "Developer" },
  { id: 3, name: "janvi desai", age: 28, role: "Manager" },
  { id: 4, name: "meet", age: 35, role: "Developer" },
  { id: 4, name: "prem", age: 35, role: "Developer" },
  { id: 4, name: "yash", age: 35, role: "Developer" },
  { id: 5, name: "sujan", age: 26, role: "Tester" },
  { id: 5, name: "manasvi", age: 26, role: "Tester" },
  { id: 5, name: "farhin", age: 26, role: "Tester" },
];

const roles = ["Developer", "Designer", "Manager", "Tester"];

export default function DataTable() {
  const [search, setSearch] = useState("");
  const [selectedRoles, setSelectedRoles] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const sortedData = [...initialData].sort((a, b) => {
    if (!sortConfig.key) return 0;
    if (a[sortConfig.key] < b[sortConfig.key])
      return sortConfig.direction === "asc" ? -1 : 1;
    if (a[sortConfig.key] > b[sortConfig.key])
      return sortConfig.direction === "asc" ? 1 : -1;
    return 0;
  });

  const filteredData = sortedData.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchesRole =
      selectedRoles.length === 0 || selectedRoles.includes(item.role);
    return matchesSearch && matchesRole;
  });

  return (
    <div className="datatable-container">
      <div className="datatable-controls">
        <SearchBox search={search} setSearch={setSearch} />
        <FilterDropdown
          options={roles}
          selected={selectedRoles}
          setSelected={setSelectedRoles}
        />
      </div>

      <table className="datatable">
        <thead>
          <tr>
            <th onClick={() => handleSort("name")}>
              Name {sortConfig.key === "name" ? (sortConfig.direction === "asc" ? "↑" : "↓") : ""}
            </th>
            <th onClick={() => handleSort("age")}>
              Age {sortConfig.key === "age" ? (sortConfig.direction === "asc" ? "↑" : "↓") : ""}
            </th>
            <th onClick={() => handleSort("role")}>
              Role {sortConfig.key === "role" ? (sortConfig.direction === "asc" ? "↑" : "↓") : ""}
            </th>
          </tr>
        </thead>
        <tbody>
          {filteredData.length > 0 ? (
            filteredData.map((row) => (
              <tr key={row.id}>
                <td>{row.name}</td>
                <td>{row.age}</td>
                <td>{row.role}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" className="no-data">
                No matching records
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
