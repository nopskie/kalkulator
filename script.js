document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    const buttons = document.querySelectorAll('.btn');
    const clickSound = document.getElementById('clickSound');

    let currentInput = '0';
    let hasError = false; 

    function updateDisplay() {
        display.textContent = currentInput;
    }

    function handleButtonClick(value) {
        if (hasError && value !== 'C') {
            currentInput = '0';
            hasError = false;
        }

        if (value === 'C') {
            currentInput = '0';
        
        // --- LOGIKA BARU UNTUK BACKSPACE ---
        } else if (value === 'BKSP') {
            if (currentInput.length === 1 || hasError) {
                // Jika hanya 1 digit ATAU sedang error, reset ke 0
                currentInput = '0';
                hasError = false;
            } else {
                // Hapus karakter terakhir
                currentInput = currentInput.slice(0, -1);
            }
        // --- AKHIR LOGIKA BARU ---

        } else if (value === '=') {
            try {
                let calculation = currentInput
                    .replace(/×/g, '*')
                    .replace(/÷/g, '/');
                
                let result = eval(calculation);

                if (!isFinite(result)) {
                    currentInput = 'Ups! 😜';
                    hasError = true;
                } else {
                    currentInput = String(Math.round(result * 10000) / 10000);
                }
            } catch (error) {
                currentInput = 'Error 😅';
                hasError = true;
            }
        } else {
            if (currentInput === '0' && value !== '.') {
                currentInput = value;
            } else {
                currentInput += value;
            }
        }

        updateDisplay();
    }

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            
            if (clickSound) {
                clickSound.currentTime = 0; 
                clickSound.play();
            }

            handleButtonClick(button.dataset.value);
        });
    });

    updateDisplay();
});