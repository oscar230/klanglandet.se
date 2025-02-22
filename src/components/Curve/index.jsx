function Curve({ color, placement }) {
    
    const colors = [
        "blue",
        "branch-wide",
        "bushes-wide",
        "flower-branch",
        "flowers-wide",
        "green",
        "leafs",
        "mushroom-house-bush",
        "mushroom",
        "pink",
        "yellow"
    ];

    const placements = [
        "top-left",
        "top-right",
        "bottom-left",
        "bottom-right",
        "bottom-center"
    ]

    if (colors.includes(color)) {
        if (placements.includes(placement)) {
            var src = "/shapes/"+color+".png";
            var classes = "curve--"+color+"--"+placement+" curve";
            
            return <img src={src} className={classes} />
        } else {
            console.warn("Placement "+placement+" does not exist!")
        }
    } else {
        console.warn("Color "+color+" does not exist!")
    }
    console.log("Shape "+color+" "+placement+" not rendered!")
    return null
}

export default Curve;