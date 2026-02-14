* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: linear-gradient(135deg, #ffeef8 0%, #fff5e6 25%, #f0e6ff 50%, #e6f5ff 75%, #ffeef8 100%);
    background-size: 400% 400%;
    animation: gradientShift 15s ease infinite;
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
}

@keyframes gradientShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
}

.background-container {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 1;
}

.floating-heart {
    position: absolute;
    font-size: 2rem;
    opacity: 0.3;
    animation: float 6s ease-in-out infinite;
}

.floating-heart:nth-child(1) {
    top: 10%;
    left: 10%;
    animation-delay: 0s;
}

.floating-heart:nth-child(2) {
    top: 20%;
    right: 15%;
    animation-delay: 2s;
}

.floating-heart:nth-child(3) {
    bottom: 20%;
    left: 20%;
    animation-delay: 4s;
}

.floating-sparkle {
    position: absolute;
    font-size: 1.5rem;
    opacity: 0.4;
    animation: sparkle 4s ease-in-out infinite;
}

.floating-sparkle:nth-child(4) {
    top: 30%;
    right: 30%;
    animation-delay: 0s;
}

.floating-sparkle:nth-child(5) {
    bottom: 30%;
    right: 10%;
    animation-delay: 1s;
}

.floating-sparkle:nth-child(6) {
    top: 50%;
    left: 5%;
    animation-delay: 2s;
}

@keyframes float {
    0%, 100% {
        transform: translateY(0px) rotate(0deg);
    }
    50% {
        transform: translateY(-30px) rotate(10deg);
    }
}

@keyframes sparkle {
    0%, 100% {
        opacity: 0.2;
        transform: scale(1);
    }
    50% {
        opacity: 0.6;
        transform: scale(1.2);
    }
}

.section {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    opacity: 0;
    transition: opacity 0.6s ease-in-out;
    z-index: 10;
}

.section.active {
    opacity: 1;
}

.question-container {
    text-align: center;
    padding: 40px;
    max-width: 600px;
}

.question-text {
    font-size: 3.5rem;
    color: #ff69b4;
    margin-bottom: 50px;
    text-shadow: 0 4px 15px rgba(255, 105, 180, 0.2);
    font-weight: 700;
    letter-spacing: 2px;
    animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
    0%, 100% {
        transform: scale(1);
    }
    50% {
        transform: scale(1.05);
    }
}

.button-container {
    display: flex;
    gap: 30px;
    justify-content: center;
    flex-wrap: wrap;
}

.btn {
    padding: 18px 40px;
    font-size: 1.2rem;
    border: none;
    border-radius: 50px;
    cursor: pointer;
    transition: all 0.3s ease;
    font-weight: 600;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}

.btn-yes {
    background: linear-gradient(135deg, #ffb6d9 0%, #ffc0cb 100%);
    color: #fff;
}

.btn-yes:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 35px rgba(255, 105, 180, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.5);
}

.btn-yes:active {
    transform: translateY(-2px);
}

.btn-no {
    background: linear-gradient(135deg, #ffd6e8 0%, #ffe6f0 100%);
    color: #ff69b4;
}

.btn-no:hover {
    box-shadow: 0 15px 35px rgba(255, 182, 217, 0.4);
}

.surprise-container {
    text-align: center;
    padding: 40px;
    max-width: 700px;
}

.surprise-title {
    font-size: 3rem;
    color: #ff1493;
    margin-bottom: 40px;
    text-shadow: 0 4px 15px rgba(255, 20, 147, 0.2);
    font-weight: 700;
}

.heart-bloom {
    display: flex;
    justify-content: center;
    gap: 20px;
    margin: 40px 0;
    flex-wrap: wrap;
}

.bloom-heart {
    font-size: 3rem;
    animation: bloomIn 0.8s ease-out forwards;
}

.bloom-heart:nth-child(1) { animation-delay: 0.1s; }
.bloom-heart:nth-child(2) { animation-delay: 0.3s; }
.bloom-heart:nth-child(3) { animation-delay: 0.5s; }
.bloom-heart:nth-child(4) { animation-delay: 0.7s; }
.bloom-heart:nth-child(5) { animation-delay: 0.9s; }

@keyframes bloomIn {
    0% {
        opacity: 0;
        transform: scale(0) rotate(-45deg);
    }
    100% {
        opacity: 1;
        transform: scale(1) rotate(0deg);
    }
}

.sweet-message {
    font-size: 1.8rem;
    color: #ff69b4;
    font-style: italic;
    font-weight: 300;
    margin: 40px 0;
    line-height: 1.8;
    font-family: 'Segoe Print', cursive;
    text-shadow: 0 2px 10px rgba(255, 105, 180, 0.15);
}

.btn-surprise {
    background: linear-gradient(135deg, #e6ccff 0%, #f0e6ff 100%);
    color: #8b4fbf;
    margin-top: 30px;
}

.btn-surprise:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 35px rgba(139, 79, 191, 0.3), inset 0 0 20px rgba(255, 255, 255, 0.5);
}

.final-container {
    text-align: center;
    padding: 40px;
    max-width: 800px;
}

.final-message {
    font-size: 3.2rem;
    color: #ff1493;
    margin-bottom: 20px;
    text-shadow: 0 6px 20px rgba(255, 20, 147, 0.3);
    font-weight: 700;
    line-height: 1.4;
    animation: fadeInUp 1s ease-out;
}

@keyframes fadeInUp {
    0% {
        opacity: 0;
        transform: translateY(30px);
    }
    100% {
        opacity: 1;
        transform: translateY(0);
    }
}

.final-subtitle {
    font-size: 1.8rem;
    color: #ff69b4;
    margin-bottom: 40px;
    font-style: italic;
    font-family: 'Segoe Print', cursive;
    animation: fadeInUp 1s ease-out 0.3s forwards;
    opacity: 0;
}

.celebration-hearts {
    font-size: 3rem;
    display: flex;
    justify-content: center;
    gap: 20px;
    flex-wrap: wrap;
    margin-top: 30px;
}

.celebration-hearts span {
    animation: bounce 1s ease-in-out infinite;
}

.celebration-hearts span:nth-child(1) { animation-delay: 0s; }
.celebration-hearts span:nth-child(2) { animation-delay: 0.1s; }
.celebration-hearts span:nth-child(3) { animation-delay: 0.2s; }
.celebration-hearts span:nth-child(4) { animation-delay: 0.3s; }
.celebration-hearts span:nth-child(5) { animation-delay: 0.4s; }

@keyframes bounce {
    0%, 100% {
        transform: translateY(0) scale(1);
    }
    50% {
        transform: translateY(-20px) scale(1.1);
    }
}

@media (max-width: 768px) {
    .question-text,
    .surprise-title,
    .final-message {
        font-size: 2rem;
    }

    .sweet-message {
        font-size: 1.3rem;
    }

    .button-container {
        gap: 15px;
    }

    .btn {
        padding: 15px 30px;
        font-size: 1rem;
    }

    .bloom-heart {
        font-size: 2rem;
    }

    .celebration-hearts {
        font-size: 2rem;
        gap: 15px;
    }

    .floating-heart {
        font-size: 1.5rem;
    }

    .floating-sparkle {
        font-size: 1rem;
    }
}
