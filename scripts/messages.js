export function showLoading(element) {
    element.textContent = "Loading...";
}

export function showError(element, message) {
    element.textContent = message;
}
