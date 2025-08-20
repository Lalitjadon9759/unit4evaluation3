import { useState, useEffect } from "react"
import axios from "axios"
import "./App.css"
import SearchBar from "./components/SearchBar"
import RepoCard from "./components/RepoCard"

function App() {
   const [repos, setRepos] = useState([])        
  const [query, setQuery] = useState("")         

  const [loading, setLoading] = useState(false)   
   const [error, setError] = useState("")          
  
  function handleSearch(username) {
    setQuery(username)   
  }
  useEffect(() => {
    if (!query) return  

    async function fetchRepos() {
      setLoading(true)
      setError("")
      setRepos([])

      try {
        const res = await axios.get(`https://api.github.com/users/${query}/repos`)
        setRepos(res.data)
      } catch (err) {
        if (err.response && err.response.status === 404) {
          setError("User not found")
        } else {
          setError("Failed to fetch repositories")
        }
      } finally {
        setLoading(false)
      }
    }

    fetchRepos()
  }, [query])

  return (
    <>
      <h1>GitHub Repo Search</h1>
      <SearchBar onSearch={handleSearch} />
       {loading && <p>Loading...</p>}
         {error && <p >{error}</p>}
         
       {!loading && !error && repos.length === 0 && query && (
        <p>No repositories found.</p>

      )}

      {repos.map((repo) => (
        <RepoCard
          key={repo.id}
          name={repo.name}
          description={repo.description}
       
        />
      ))}
    </>
  )
}

export default App
