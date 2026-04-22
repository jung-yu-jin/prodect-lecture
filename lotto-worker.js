// lotto-worker.js
self.onmessage = function(e) {
    if (e.data === 'generate') {
        const numbers = new Set();
        while (numbers.size < 6) {
            const randomNumber = Math.floor(Math.random() * 45) + 1;
            numbers.add(randomNumber);
        }
        
        // 숫자를 정렬하여 반환
        const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);
        
        // 메인 스레드로 결과 전송
        self.postMessage(sortedNumbers);
    }
};
