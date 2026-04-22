
class LottoBall extends HTMLElement {
    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });
        const wrapper = document.createElement('div');
        wrapper.setAttribute('class', 'ball');
        const number = this.getAttribute('number');
        wrapper.textContent = number;

        const style = document.createElement('style');
        const color = this.getColor(number);
        style.textContent = `
            .ball {
                width: 60px;
                height: 60px;
                border-radius: 50%;
                display: flex;
                justify-content: center;
                align-items: center;
                font-size: 1.5rem;
                font-weight: bold;
                color: white;
                background-color: ${color};
                box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
            }
        `;

        shadow.appendChild(style);
        shadow.appendChild(wrapper);
    }

    getColor(number) {
        const num = parseInt(number, 10);
        if (num <= 10) return '#f44336'; // Red
        if (num <= 20) return '#ff9800'; // Orange
        if (num <= 30) return '#ffeb3b'; // Yellow
        if (num <= 40) return '#4caf50'; // Green
        return '#2196f3'; // Blue
    }
}

customElements.define('lotto-ball', LottoBall);

const generatorBtn = document.getElementById('generator-btn');
const resultDiv = document.getElementById('result');

generatorBtn.addEventListener('click', () => {
    resultDiv.innerHTML = '';
    const numbers = new Set();
    while (numbers.size < 6) {
        const randomNumber = Math.floor(Math.random() * 45) + 1;
        numbers.add(randomNumber);
    }

    numbers.forEach(number => {
        const lottoBall = document.createElement('lotto-ball');
        lottoBall.setAttribute('number', number);
        resultDiv.appendChild(lottoBall);
    });
});
