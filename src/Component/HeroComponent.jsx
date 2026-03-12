import { useState } from "react";
import "./HeroComponent.css";

const HeroComponent = () => {
    return (
        <div className="hero-wrapper">
            <div className="hero-right">
            <h1 className="hero-title">Cooking Made Fun and Easy: Unleash Your Inner Chef</h1>
            <p className="hero-description">Discover more than 10,000 recipes in your hand with the best recipe. Help you to find the easiest way to cook.</p>
            <button className="hero-button">Explore Recipes</button>
            </div>
            <div className="hero-left">
                <img className="hero-image" src="image 9.png" alt="Hero Image" />
            </div>
        </div>
        

    );
}
export default HeroComponent;