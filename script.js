// Function to handle Query Form Submission on contact.html
document.addEventListener('DOMContentLoaded', () => {
    const submitBtn = document.querySelector('.btn-primary[href="home.html"]');
    
    if (submitBtn) {
        submitBtn.addEventListener('click', function(event) {
      
            event.preventDefault();
            
            alert("Thank you! Your query has been received. We will contact you shortly.");
            
        
            window.location.href = "index.html"; 
        });
    }
});


window.onscroll = function() {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.classList.add('shadow-lg');
    } else {
        nav.classList.remove('shadow-lg');
    }
};