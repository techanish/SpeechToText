// Replace resultDiv with your search input field
const searchInput = document.querySelector('input[name="query"]');

// In the onresult event handler:
searchInput.value = transcript;
// Optional: trigger form submission
// document.querySelector('form').submit();