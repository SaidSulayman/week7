
        // DOM Elements
        const box1 = document.getElementById('box1');
        const box2 = document.getElementById('box2');
        const box3 = document.getElementById('box3');
        const box4 = document.getElementById('box4');
        const resultBox = document.getElementById('resultBox');
        const modal = document.getElementById('modal');
        
        // Buttons
        const pulseBtn = document.getElementById('pulseBtn');
        const slideBtn = document.getElementById('slideBtn');
        const bounceBtn = document.getElementById('bounceBtn');
        const toggleAnimation = document.getElementById('toggleAnimation');
        const flipBtn = document.getElementById('flipBtn');
        const modalBtn = document.getElementById('modalBtn');
        const closeModal = document.getElementById('closeModal');
        const closeModalBtn = document.getElementById('closeModalBtn');
        const addBtn = document.getElementById('addBtn');
        const multiplyBtn = document.getElementById('multiplyBtn');
        
        // Animation state
        let animationsRunning = true;
        
        // Function to apply animation with parameters
        function applyAnimation(element, animationName, duration = 1) {
            // Reset any existing animations
            element.style.animation = 'none';
            
            // Trigger reflow
            void element.offsetWidth;
            
            // Apply the new animation
            element.style.animation = `${animationName} ${duration}s forwards`;
            
            // Remove animation after it completes
            setTimeout(() => {
                element.style.animation = '';
            }, duration * 1000);
        }
        
        // Function to toggle animations
        function toggleAnimations() {
            animationsRunning = !animationsRunning;
            
            if (animationsRunning) {
                box2.classList.add('spin');
                box3.classList.add('pulse');
                toggleAnimation.textContent = 'Stop Animations';
            } else {
                box2.classList.remove('spin');
                box3.classList.remove('pulse');
                toggleAnimation.textContent = 'Start Animations';
            }
        }
        
        // Function to flip element
        function flipElement(element) {
            element.classList.toggle('flip');
        }
        
        // Function to show modal with animation
        function showModal() {
            modal.classList.add('active');
        }
        
        // Function to hide modal with animation
        function hideModal() {
            modal.classList.remove('active');
        }
        
        // Calculator functions with parameters and return values
        function addNumbers(a, b) {
            // Local scope variables
            const result = a + b;
            return result;
        }
        
        function multiplyNumbers(a, b) {
            // Local scope variables
            const result = a * b;
            return result;
        }
        
        // Function to display result with animation
        function displayResult(result) {
            resultBox.textContent = result;
            applyAnimation(resultBox, 'pulse', 0.5);
        }
        
        // Event listeners
        pulseBtn.addEventListener('click', () => applyAnimation(box1, 'pulse'));
        slideBtn.addEventListener('click', () => applyAnimation(box1, 'slideIn'));
        bounceBtn.addEventListener('click', () => applyAnimation(box1, 'bounce'));
        toggleAnimation.addEventListener('click', toggleAnimations);
        flipBtn.addEventListener('click', () => flipElement(box4));
        modalBtn.addEventListener('click', showModal);
        closeModal.addEventListener('click', hideModal);
        closeModalBtn.addEventListener('click', hideModal);
        
        // Calculator event listeners
        addBtn.addEventListener('click', () => {
            // Get values from inputs
            const num1 = parseInt(document.getElementById('num1').value) || 0;
            const num2 = parseInt(document.getElementById('num2').value) || 0;
            
            // Call function with parameters and use return value
            const result = addNumbers(num1, num2);
            displayResult(result);
        });
        
        multiplyBtn.addEventListener('click', () => {
            // Get values from inputs
            const num1 = parseInt(document.getElementById('num1').value) || 0;
            const num2 = parseInt(document.getElementById('num2').value) || 0;
            
            // Call function with parameters and use return value
            const result = multiplyNumbers(num1, num2);
            displayResult(result);
        });
        
        // Close modal if clicked outside content
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                hideModal();
            }
        });
        
        // Global variable example
        const globalAnimationDuration = 1;
        
        // Function demonstrating scope awareness
        function demonstrateScope() {
            // This variable is local to the function
            const localDuration = 2;
            
            console.log('Inside function:');
            console.log('Global duration:', globalAnimationDuration);
            console.log('Local duration:', localDuration);
            
            // We can access global variables but not modify them without proper declaration
            return localDuration;
        }
        
        // Call the function to demonstrate scope
        demonstrateScope();
        
        // Outside the function, we can't access localDuration
        console.log('Outside function:');
        console.log('Global duration:', globalAnimationDuration);
        // console.log('Local duration:', localDuration); // This would cause an error