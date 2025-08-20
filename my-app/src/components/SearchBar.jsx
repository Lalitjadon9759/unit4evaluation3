import React, { useState } from "react"

export default function SearchBar({ onSearch }) {
  const [username, setUsername] = useState("")

  function handleSubmit(e) {
    e.preventDefault()
    if (username.trim()) {
      onSearch(username)  
      setUsername("")      
    }
  }
  return (
   <div>
     <form onSubmit={handleSubmit} style={{ margin: "20px" }}>
      <input
        type="text"
        placeholder="Enter GitHub username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button type="submit">Search</button>
    </form>
   </div>
  )
}
