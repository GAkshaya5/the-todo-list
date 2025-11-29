// Add your JavaScript code here

// Function to handle checkbox click for deletion
document.addEventListener('DOMContentLoaded', function() {
    const checkboxes = document.querySelectorAll('.task-checkbox');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            if (this.checked) {
                const itemName = this.getAttribute('data-item');
                const listItem = this.parentElement;

                // Send delete request
                fetch('/delete', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ itemName: itemName })
                })
                .then(response => response.json())
                .then(data => {
                    if (data.message === 'Item deleted successfully') {
                        // Remove the list item from DOM
                        listItem.remove();
                    } else {
                        console.error('Error deleting item:', data.error);
                        // Optionally uncheck the checkbox if deletion failed
                        this.checked = false;
                    }
                })
                .catch(error => {
                    console.error('Error:', error);
                    // Optionally uncheck the checkbox if deletion failed
                    this.checked = false;
                });
            }
        });
    });
});
