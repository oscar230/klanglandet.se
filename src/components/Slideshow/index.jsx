import './Slideshow.css';
import { useEffect, useState } from "react";
import anime from 'animejs/lib/anime.es.js';

function Slideshow({ artistsInSlideshow, setActiveCardIndex, activeCardIndex }) {
    const [isDesktop, setIsDesktop] = useState(window.innerWidth > 1024);
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
    // const [isAnimationPaused, setIsAnimationPaused] = useState(false);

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

    // Start automatic slide transition when component mounts
    useEffect(() => {
        const intervalId = setInterval(() => handleAutoSlide(), 5000);
        return () => clearInterval(intervalId);
    }, [currentSlideIndex]);

    // Function to handle automatic slide transition
    function handleAutoSlide() {
        const nextSlideIndex = (currentSlideIndex + 1) % numberOfSlides;
        handleToggle(nextSlideIndex);
    }

    function handleToggle(nextSlideIndex) {
        const slideWidth = isDesktop ? 1024 : 300;
        const slideDuration = isDesktop ? 1250 : 750;

        let translateDistance = (nextSlideIndex) * slideWidth;

        const animation = anime({
            targets: '.slides',
            translateX: -translateDistance,
            duration: slideDuration,
            easing: 'easeInOutQuad'
        });

        animation.play();
        setCurrentSlideIndex(nextSlideIndex);
    }

    function handleArtistClick(id) {
        console.log(id);
        setActiveCardIndex(id);
    }

    // // Function to pause animation when hovering over a slide
    // function handleSlideHover() {
    //     console.log('pause')
    //     setIsAnimationPaused(true);
    // }

    // // Function to resume animation when mouse leaves a slide
    // function handleSlideLeave() {
    //     setIsAnimationPaused(false);
    // }

    return (
        <>
            <div className="slide__container">
                <div className="slides">
                    {slides.map((slideContent, index) => (
                        <div
                            className={`slide ${index === currentSlideIndex ? 'active' : ''}`}
                            key={index}
                            // onMouseEnter={handleSlideHover}
                            // onMouseLeave={handleSlideLeave}
                        >
                            {slideContent.map((artist, artistIndex) => (
                                <div
                                    className="slide__artist"
                                    key={artistIndex}
                                    onClick={() => handleArtistClick(artist.id)}
                                >
                                    <img src={artist.imgUrl} />
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
                <div className="slide__navigation">
                    {[...Array(numberOfSlides)].map((_, index) => (
                        <button
                            className={`slide__button ${index === currentSlideIndex ? 'active' : ''}`}
                            key={index}
                            onClick={() => handleToggle(index)}
                            aria-label="slide-navigation"
                        >

                        </button>
                    ))}
                </div>
            </div>
        </>
    );
}

export default Slideshow;
