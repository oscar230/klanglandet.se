function Curve({ color }) {

    if (color === 'green') {
        return (
            // <svg className="curve--green curve" width="863" height="727" viewBox="0 0 863 727" fill="none" xmlns="http://www.w3.org/2000/svg">
            //     <path d="M374.102 553.256C563.287 553.256 802.257 645.092 862 727H0V1C11.3796 130.48 113.795 138.754 156.469 224.385C199.142 310.015 125.496 553.256 374.102 553.256Z" fill="#B0BA91" stroke="#212121" />
            // </svg>
            <img src="/green.png" className="curve--green curve"/>

        );
    } else if (color === 'blue') {
        return (
            // <svg width="778" height="663" className="curve--blue curve" viewBox="0 0 778 663" fill="none" xmlns="http://www.w3.org/2000/svg">
            //     <path d="M366.039 560.629C252.54 636.384 37.3109 617.957 2 663H778V1C771.274 72.2048 706.874 237.682 563.612 308.113C384.535 396.153 479.538 484.874 366.039 560.629Z" fill="#839C8F" stroke="#212121" />
            // </svg>
            <img src="/blue.png" className="curve--blue curve"/>
        );
    } else if (color === 'yellow') {
        return (
            // <svg width="1066" className="curve--yellow curve" height="759" viewBox="0 0 1066 759" fill="none" xmlns="http://www.w3.org/2000/svg">
            //     <path d="M246 350.5C226.5 227.5 -5 123.5 -5 0.5V761.443L1065 764C1063 754.623 1021.3 648.924 868.5 620.361C396.5 532.131 270.334 503.99 246 350.5Z" fill="#F7EBAE" stroke="#212121" />
            // </svg>
            <img src="/yellow.png" className="curve--yellow curve"/>
        );
    } else if (color === 'pink') {
        return (
            // <svg width="1440" height="749" className="curve--pink curve" viewBox="0 0 1440 749" fill="none" xmlns="http://www.w3.org/2000/svg">
            //     <path d="M675.536 633.33C464.919 718.926 65.5255 698.105 0 749H1440V1C1427.52 81.455 1308.01 268.429 1042.17 348.01C709.859 447.487 886.154 547.734 675.536 633.33Z" fill="#E8A682" stroke="#212121" />
            // </svg>
            <img src="/pink.png" className="curve--pink curve"/>
        );
    } else {
        return <p>Add props color.</p>
    }

}

export default Curve;