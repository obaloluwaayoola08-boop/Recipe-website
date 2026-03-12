import { useState } from "react";
import "./AboutusComponent.css";

const AboutusComponent = () => {

    return (
        <div className="aboutus-container">
            <div className="about-us">
            <div className="aboutus-wrapper">
                <h1 className="aboutus-title">About Us</h1>
                <p className="aboutus-description">Our recipes are the heart and soul of our culinary community, and they reflect our commitment to providing you with memorable and delightful dining experiences.</p>
                <button className="aboutus-button">
                    Learn More
                </button>
            </div>
            </div>
        </div>
    );
}
export default AboutusComponent;