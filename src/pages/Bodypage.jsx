import { useEffect, useState } from "react";
import { MdOutlineCancel } from "react-icons/md";
import"./Bodypage.css";
import NavComponent from "../Component/NavComponent";
import SearchComponent from "../Component/SearchComponent";
import AboutusComponent from "../Component/AboutusComponent";
import HeroComponent from "../Component/HeroComponent";


function Bodypage() {

  const [recipes, setRecipes] = useState([]);
  const fetchData = () => {
    fetch("https://dummyjson.com/recipes")
      .then(res => res.json())
      .then(data => {
        console.log(data);
        setRecipes(data.recipes)
      })
      .catch(err => console.log(err));
  }


  useEffect(() => {

    // alert("something has changed");
    fetchData();

  }, []);

  return (




    <div>
      <NavComponent />
      <HeroComponent/>
      <SearchComponent />

      <div className="product-wrapper">


        {
          recipes.map((recipe) => (
            <div className="recipe-card" key={recipe.id}>

              <img src={recipe.image} alt={recipe.name} />
              <h2 className="recipe-name">{recipe.name}</h2>
              <p className="recipe-ingre ">Ingredients: {recipe.ingredients.join(", ")}</p>
             <p className="recipe-instructions">Instructions: {recipe.instructions.join(" ")}</p>
              <p className="recipe-time">Cooking Time: {recipe.cookTimeMinutes} minutes</p>
              <p className="recipe-rating">Rating: ⭐{recipe.rating}</p>
               <p className="recipe-rating">Meal Type: {recipe.mealType.join(", ")}</p>

            </div>
          ))
        }
      </div>
      <AboutusComponent/>
      <div>
      </div>
    </div>

  );
}
export default Bodypage;