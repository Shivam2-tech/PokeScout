function Header({search,setSearch}) {
    return (<div className='header'>
        <img
            id="head"
            src="/Pokemon-Logo-removebg-preview.png"
            alt="Pokemon Logo"
        />

        <div className="search-container">
            <span className="search-icon">🔎</span>
            <input
                className='SearchBox'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Find a Pokémon..."
            />
            <img
                src="https://upload.wikimedia.org/wikipedia/commons/5/53/Pok%C3%A9_Ball_icon.svg"
                className="pokeball-icon"
                alt="pokeball"
            />
        </div>
    </div>
    )
}
export default Header;