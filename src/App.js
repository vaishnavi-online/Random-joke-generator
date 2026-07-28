import { useState } from "react"
import axios from "axios"
import { useSelector,useDispatch } from "react-redux"
import { fetchCategories, fetchJoke } from "./jokeSlice"
import "./App.css"


function App() {

  const [category,setCategory] = useState("")
  const joke = useSelector(function(state){
    return state.joke.joke
  })
  const error = useSelector((state)=> state.joke.error)
  const categories = useSelector((state)=>state.joke.categories)

  const dispatch = useDispatch()

 function handleChangeCategory(e)
 {
  setCategory(e.target.value)
 }

 function handlefetch(){
     dispatch(fetchJoke(category))
     .unwrap()
     .catch(()=> {
       dispatch(fetchCategories());
     })
 }
 

  return (
    <div>
     <div className="container">

    <h1 className="title">😂 Random Joke Generator</h1>

    <input
        className="input"
        type="text"
        placeholder="Enter a category"
        onChange={handleChangeCategory}
    />

    <button
        className="button"
        onClick={handlefetch}
    >
        Get Joke
    </button>

    {error && <div className="error">{error}</div>}

    {categories.length > 0 && (
        <>
            <h3 className="category-title">
                Available Categories
            </h3>

            <ul className="categories">
                {categories.map((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ul>
        </>
    )}

    <div className="joke">
        {joke}
    </div>

    <div className="footer">
        Powered by Chuck Norris API
    </div>

</div>
    </div>
  );
}

export default App;
