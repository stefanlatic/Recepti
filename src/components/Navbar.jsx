
function Navbar({search, setSearch}) {
  return (
    <div>
        <input value={search} type="text" placeholder="Pretrazi recept" onChange={e => setSearch(e.target.value)} className="searchInput"/>
    </div>
  )
}

export default Navbar