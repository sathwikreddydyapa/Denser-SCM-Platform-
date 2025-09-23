// main.js
document.addEventListener('DOMContentLoaded', () => {
    // Handling the tracking form submission
    const trackingForm = document.getElementById('tracking-form');
    const trackingInput = document.getElementById('tracking-number');
    const trackingResultsDiv = document.getElementById('tracking-results');

    trackingForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent the default form submission

        const trackingNumber = trackingInput.value.trim();
        if (trackingNumber) {
            // In a real application, you would make an API call here.
            // For this example, we'll use a placeholder for a tracking result.
            console.log(`Tracking number submitted: ${trackingNumber}`);
            
            // Display placeholder tracking info
            const trackingStatus = getTrackingStatus(trackingNumber);
            displayTrackingResults(trackingStatus);
        } else {
            trackingResultsDiv.textContent = 'Please enter a valid tracking number.';
            trackingResultsDiv.style.display = 'block';
        }
    });

    // Simple function to get a placeholder tracking status
    function getTrackingStatus(trackingNumber) {
        // This is a simple mock. In a real-world scenario, this data would come from a server.
        const statuses = {
            'DRONE123': {
                status: 'Out for delivery by drone',
                location: 'Hyderabad',
                estimatedArrival: '2:30 PM today'
            },
            'EXPRESS456': {
                status: 'In transit',
                location: 'Bangalore',
                estimatedArrival: 'Tomorrow'
            },
            'LOCAL789': {
                status: 'Delivered',
                location: 'Mumbai',
                estimatedArrival: 'Yesterday'
            }
        };

        return statuses[trackingNumber.toUpperCase()] || { status: 'Tracking number not found.', location: '', estimatedArrival: '' };
    }

    // Function to display tracking results on the page
    function displayTrackingResults(statusData) {
        trackingResultsDiv.innerHTML = ''; // Clear previous results
        
        if (statusData.status === 'Tracking number not found.') {
            trackingResultsDiv.textContent = statusData.status;
        } else {
            const statusHtml = `
                <p><strong>Status:</strong> ${statusData.status}</p>
                <p><strong>Current Location:</strong> ${statusData.location}</p>
                <p><strong>Estimated Arrival:</strong> ${statusData.estimatedArrival}</p>
            `;
            trackingResultsDiv.innerHTML = statusHtml;
        }
        
        trackingResultsDiv.style.display = 'block'; // Show the results div
    }

    // Handling the contact form submission (for demonstration)
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();
        alert('Thank you for your message! We will get back to you shortly.');
        contactForm.reset();
    });

    // Smooth scroll for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});