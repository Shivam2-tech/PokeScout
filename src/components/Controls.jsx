function Controls({dropDown,setDropDown,sort,setSort,favorite,setFav,theme,toggleTheme,clearFav,AllFav,randomPokemon}){
    return (
        <div className="inp">
        <select value={dropDown} onChange={(e) => setDropDown(e.target.value)}>
          <option value="all">All Types</option>
          <option id="grass">grass</option>
          <option>fire</option>
          <option>water</option>
          <option>bug</option>
          <option>flying</option>
          <option>electric</option>
          <option>fairy</option>
          <option>normal</option>
          <option>ground</option>
          <option>poison</option>
          <option>fighting</option>
          <option>psychic</option>
          <option>rock</option>
          <option>ghost</option>
          <option>dragon</option>
          <option>ice</option>
          <option>dark</option>
          <option>steel</option>
        </select>


        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="default">Default Sort</option>
          <option value="az">A-Z</option>
          <option value="za">Z-A</option>
          <option value="favFirst">Favourites First</option>
        </select>

        <label className="poke-toggle">
          <input
            type="checkbox"
            checked={favorite}
            onChange={(e) => setFav(e.target.checked)}
          />
          <span className="pokeball"></span>
          <span className="label-text">FAVOURITES </span>
        </label>


        <button className="control-btn theme-toggle" onClick={toggleTheme}>
          {theme === "light" ? "🌙" : "☀️"}
        </button>

        <button className="control-btn" onClick={()=>clearFav()}>Clear Favourites</button>
        <button className="control-btn" onClick={()=>AllFav()} style={{backgroundColor:'#4CAF50'}}>Select All</button>
        <button className="control-btn random-btn" onClick={()=>randomPokemon()}> SURPRISE ME 🎲</button>
      </div>
    )
}
export default Controls;