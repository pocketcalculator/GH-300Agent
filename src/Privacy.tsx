import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import employeeData from './sampledata.json';
import './Privacy.css';

interface Employee {
  FirstName: string;
  LastName: string;
  HiringDate: string;
  Department: string;
  'Job Title': string;
}

const Privacy: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);

  useEffect(() => {
    setEmployees(employeeData);
  }, []);

  return (
    <>
      <nav>
        <Link to="/">Home</Link> | <Link to="/privacy">Privacy</Link>
      </nav>
      <div className="privacy-container">
        <h2>Employee Data</h2>
        <table className="employee-table">
          <thead>
            <tr>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Hiring Date</th>
              <th>Department</th>
              <th>Job Title</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee, index) => (
              <tr key={index}>
                <td>{employee.FirstName}</td>
                <td>{employee.LastName}</td>
                <td>{employee.HiringDate}</td>
                <td>{employee.Department}</td>
                <td>{employee['Job Title']}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Privacy;