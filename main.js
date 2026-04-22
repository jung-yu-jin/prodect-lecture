class LottoBall extends HTMLElement {
    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });
        const wrapper = document.createElement('div');
        wrapper.setAttribute('class', 'ball');
        const number = this.getAttribute('number');
        wrapper.textContent = number;

        const style = document.createElement('style');
        const color = this.getBallColor(number);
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
                box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
                border: 2px solid rgba(255, 255, 255, 0.3);
                transition: transform 0.3s ease;
            }
            .ball:hover {
                transform: scale(1.1);
            }
        `;

        shadow.appendChild(style);
        shadow.appendChild(wrapper);
    }

    getBallColor(number) {
        const num = parseInt(number, 10);
        if (num <= 10) return '#fbc02d'; // Yellow
        if (num <= 20) return '#1976d2'; // Blue
        if (num <= 30) return '#d32f2f'; // Red
        if (num <= 40) return '#757575'; // Gray
        return '#388e3c'; // Green
    }
}

customElements.define('lotto-ball', LottoBall);

const generatorBtn = document.getElementById('generator-btn');
const resultDiv = document.getElementById('result');

// Web Worker 초기화
const lottoWorker = new Worker('lotto-worker.js');

// 워커로부터 결과를 받았을 때의 처리
lottoWorker.onmessage = function(e) {
    const sortedNumbers = e.data;
    
    // 화면 초기화
    resultDiv.innerHTML = '';
    
    // 결과 출력
    sortedNumbers.forEach(number => {
        const lottoBall = document.createElement('lotto-ball');
        lottoBall.setAttribute('number', number);
        resultDiv.appendChild(lottoBall);
    });

    // 버튼 상태 복구
    generatorBtn.disabled = false;
    generatorBtn.textContent = 'Generate Numbers';
};

// 버튼 클릭 이벤트
generatorBtn.addEventListener('click', () => {
    // 버튼 비활성화 (중복 클릭 방지)
    generatorBtn.disabled = true;
    generatorBtn.textContent = 'Generating...';
    
    // 워커에게 번호 생성 요청
    lottoWorker.postMessage('generate');
});
