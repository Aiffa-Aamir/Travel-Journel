import React from "react"
import markerIcon from "../assets/marker.png";



export default function Entry(props){
    return(
        <article className="journal-entry">
            <div className="main-image-container">
            <img 
                src= {props.entry.img.src}
                alt={props.entry.img.alt}
            />
            </div>
            <div className="info-container">
                <img className="Icon" src={markerIcon} alt="map marker icon" />
                <span className="country">{props.entry.country}</span>
                <a href={props.entry.googleMapsLink}>View on Google Maps</a>
                <h1 className="entry-title">{props.entry.title}</h1>
                <p className="trip-dates">{props.entry.dates}</p>
                <p className="entry-text">{props.entry.text}</p>
            </div>
        </article>
    )
}