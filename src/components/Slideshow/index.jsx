import './Slideshow.css';
import { useEffect, useState } from "react";
import anime from 'animejs/lib/anime.es.js';
import { motion } from 'framer-motion';

function Slideshow({ artistsInSlideshow, setActiveCardIndex, activeCardIndex }) {
    const [isDesktop, setIsDesktop] = useState(window.innerWidth > 1024);
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
    const [isAnimationActive, setIsAnimationActive] = useState(true);

    const determineNumberOfArtistsPerSlide = () => {
        return isDesktop ? 3 : 1;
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
        const intervalId = setInterval(() => {
            if (activeCardIndex === null && isAnimationActive) {
                // console.log('running auto slide')
                handleAutoSlide();
            }
        }, 5000);
        return () => clearInterval(intervalId);
    }, [currentSlideIndex, isAnimationActive]);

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

    function handleDrag(event, info) {
        if (info.offset.x < 0 && currentSlideIndex < numberOfSlides - 1) {
            handleToggle(currentSlideIndex + 1);
        } else if (info.offset.x > 0 && currentSlideIndex > 0) {
            handleToggle(currentSlideIndex - 1);
        }
    }

    return (
        <>
            <div className="slide__container">
                <div
                    className="slides"
                    onMouseEnter={() => setIsAnimationActive(false)}
                    onMouseLeave={() => setIsAnimationActive(true)}
                >
                    {slides.map((slideContent, index) => (
                        <motion.div
                            drag="x"
                            onDragEnd={handleDrag}
                            dragConstraints={{ left: -50, right: 50 }}
                            dragSnapToOrigin={true}
                            dragMomentum={false}
                            className={`slide ${index === currentSlideIndex ? 'active' : ''}`}
                            key={index}
                        >
                            {slideContent.map((artist, artistIndex) => (
                                <div
                                    className="slide__artist"
                                    key={artistIndex}
                                    onClick={() => setActiveCardIndex(artist.id)}
                                >
                                    <img src={artist.imgUrl} />
                                </div>
                            ))}
                        </motion.div>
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
