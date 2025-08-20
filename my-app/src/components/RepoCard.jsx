import React from 'react'

export default function RepoCard({name,description,stars,forks}) {
  return (
    <div>
        <h3>{name}</h3>
        <p>{description || "description not available"}</p>
    </div>
  )
}
