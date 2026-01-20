import React from 'react'
import students from '../data/students'
import { Link } from 'react-router-dom'

function Students() {
  return (
    <>
    <h1>Student List</h1>
    {students.map(student => <div key={student.id}><Link to={`/student/${student.id}`}>{student.name}</Link></div>)}
    </>
  )
}

export default Students