
// Form submissions
document.addEventListener('DOMContentLoaded', function() {
    const orderForm = document.getElementById('orderForm');
    if (orderForm) {
        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your order request! We will contact you shortly to confirm your order details.');
            this.reset();
        });
    }
});
