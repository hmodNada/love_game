const heartPattern = [
    "01100110",
    "11111111",
    "11111111",
    "11111111",
    "01111110",
    "00111100",
    "00011000"
];

const style = document.createElement("style");

style.textContent = `
    .pixel-heart {
        position: fixed;
        top: 50%;
        left: 50%;

        display: grid;
        grid-template-columns: repeat(8, 9px);

        animation: heartBeat 2.5s infinite;
        transform-origin: center;

        filter: drop-shadow(0 0 8px red);
        pointer-events: none;
    }

    .heart-pixel {
        width: 14px;
        height: 14px;
    }

    @keyframes heartBeat {
        0%, 100% {
            transform: translate(-50%, -50%) scale(1);
        }

        15% {
            transform: translate(-50%, -50%) scale(1.3);
        }

        30% {
            transform: translate(-50%, -50%) scale(1);
        }

        45% {
            transform: translate(-50%, -50%) scale(1.18);
        }

        60% {
            transform: translate(-50%, -50%) scale(1);
        }
    }
`;

document.head.appendChild(style);

const heart = document.createElement("div");
heart.className = "pixel-heart";

heartPattern.forEach(function (row) {
    [...row].forEach(function (pixelValue) {
        const pixel = document.createElement("div");

        pixel.className = "heart-pixel";

        if (pixelValue === "1") {
            pixel.style.backgroundColor = "red";
        } else {
            pixel.style.backgroundColor = "transparent";
        }

        heart.appendChild(pixel);
    });
});

document.querySelector(".main").appendChild(heart);
let y_button = document.querySelector(".love")
let h_button = document.querySelector(".hate")
y_button.addEventListener("click",function(ele){
    ele.preventDefault();
    function launchConfetti() {
        const colors = [
            "#ff1744",
            "#ffea00",
            "#00e5ff",
            "#00e676",
            "#d500f9",
            "#ff9100",
            "#2979ff",
        ];

        const startX = window.innerWidth / 2;
        const startY = window.innerHeight - 20;

        for (let i = 0; i < 150; i++) {
            const paper = document.createElement("div");

            const width = Math.random() * 8 + 5;
            const height = Math.random() * 12 + 7;

            Object.assign(paper.style, {
                position: "fixed",
                left: `${startX}px`,
                top: `${startY}px`,
                width: `${width}px`,
                height: `${height}px`,
                backgroundColor:
                    colors[Math.floor(Math.random() * colors.length)],
                pointerEvents: "none",
                zIndex: "9999"
            });

            // بعض القطع دائرية
            if (Math.random() > 0.75) {
                paper.style.borderRadius = "50%";
            }

            document.body.appendChild(paper);

            // زاوية باتجاه الأعلى يمينًا أو يسارًا
            const angle =
                (-165 + Math.random() * 150) * (Math.PI / 180);

            const power = Math.random() * 500 + 350;

            // انتشار أفقي أوسع
            const moveX = Math.cos(angle) * power * 2;

            // ارتفاع الورقة
            const moveY = Math.sin(angle) * power;

            const rotation = Math.random() * 1800 - 900;

            // من 4.5 إلى 7 ثوانٍ
            const duration = Math.random() * 2500 + 4500;

            const animation = paper.animate(
                [
                    {
                        transform: "translate(0, 0) rotate(0deg)",
                        opacity: 1,
                        offset: 0
                    },
                    {
                        // الانفجار والوصول للأعلى
                        transform: `
                            translate(
                                ${moveX * 0.7}px,
                                ${moveY}px
                            )
                            rotate(${rotation * 0.35}deg)
                        `,
                        opacity: 1,
                        offset: 0.25
                    },
                    {
                        // بداية النزول البطيء
                        transform: `
                            translate(
                                ${moveX * 0.9}px,
                                ${moveY + 200}px
                            )
                            rotate(${rotation * 0.65}deg)
                        `,
                        opacity: 1,
                        offset: 0.6
                    },
                    {
                        // السقوط خارج الشاشة
                        transform: `
                            translate(
                                ${moveX * 1.15}px,
                                ${window.innerHeight + 300}px
                            )
                            rotate(${rotation}deg)
                        `,
                        opacity: 0,
                        offset: 1
                    }
                ],
                {
                    duration: duration,
                    easing: "cubic-bezier(.15,.65,.25,1)",
                    fill: "forwards"
                }
            );

            animation.onfinish = function () {
                paper.remove();
            };
        }
    }
    launchConfetti()
})
h_button.addEventListener("mouseenter",function(){
    let random = Math.random()
    let random2 = Math.random()
    this.style.cssText=
    `
    top:${(100*random)- 5}%;
    left:${(100*random2 )-5}%;
    `
})