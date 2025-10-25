import React from 'react'

function Students() {
  
  const Students = [
    { id: 1, name: 'John Doe', age: 20, course: 'Computer Science' },
    { id: 2, name: 'Jane Smith', age: 22, course: 'Mathematics' },
    { id: 3, name: 'Alice Johnson', age: 21, course: 'Physics' },
    { id: 4, name: 'Bob Brown', age: 23, course: 'Chemistry' }
  ];
  
  
    return (
    <div>
      <table className="table table-bordered table-striped table-responsive">
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Age</th>
                <th>Course</th>
            </tr>
        </thead>
        <tbody className="table-striped">
            {Students.map(Students => (
            <tr key={Students.id}>
                <td>{Students.id}</td>
                <td>{Students.name}</td>
                <td>{Students.age}</td>
                <td>{Students.course}</td>
            </tr>
            ))}
        </tbody>
      </table>
    </div>
  )
}

export default Students
