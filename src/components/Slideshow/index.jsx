import { motion, AnimatePresence } from "framer-motion";
import './Slideshow.css';
import { useState } from "react";
import anime from 'animejs/lib/anime.es.js';

function Slideshow({ artistsInSlideshow }) {
    const [isDesktop, setIsDesktop] = useState(window.innerWidth > 1024);
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0); // State to track the current slide index

    const determineNumberOfArtistsPerSlide = () => {
        return isDesktop ? 3 : 1; // If desktop, show three artists per slide, otherwise, one artist per slide
    };

    const numberOfArtistsPerSlide = determineNumberOfArtistsPerSlide();
    const numberOfSlides = Math.ceil(artistsInSlideshow.length / numberOfArtistsPerSlide);

    // Divide artistsInSlideshow into chunks based on numberOfArtistsPerSlide
    const slides = [];
    for (let i = 0; i < artistsInSlideshow.length; i += numberOfArtistsPerSlide) {
        slides.push(artistsInSlideshow.slice(i, i + numberOfArtistsPerSlide));
    }

    function handleToggle(nextSlideIndex) {
        const slideWidth = isDesktop ? 1024 : 300;

        let translateDistance = (nextSlideIndex) * slideWidth;

        const animation = anime({
            targets: '.slides',
            translateX: -translateDistance,
            duration: 1000,
            easing: 'easeInOutQuad'
        });
        
        animation.play();
        setCurrentSlideIndex(nextSlideIndex);
    
    }

    return (
        <div className="slide__container">
            <div className="slides">
                {slides.map((slideContent, index) => (
                    <div
                        className={`slide ${index === currentSlideIndex ? 'active' : ''}`}
                        key={index}
                    >
                        {slideContent.map((artist, artistIndex) => (
                            <div className="artist" key={artistIndex}>
                                {/* Render artist content here */}
                                <img src={artist.imgUrl} />
                                {/* Add more artist content as needed */}
                            </div>
                        ))}
                    </div>
                ))}
            </div>
            {/* Navigation buttons */}
            <div className="slide__navigation">
                {[...Array(numberOfSlides)].map((_, index) => (
                    <button key={index} onClick={() => handleToggle(index)}>{index}</button>
                ))}
            </div>
        </div>
    );
}

export default Slideshow;
