(() => {
    const dropTarget = document.querySelector('.drop-target');
    const sourceElement = document.querySelector('.drag-enabled-container');

    function bindEventListeners () {
        // to make the element drop target. You need to cancel the dragover event over it.
        dropTarget.addEventListener('dragover', (event) => {
            event.preventDefault();
        });

        sourceElement.addEventListener('dragstart', (event) => {
            event.dataTransfer.setData('text/plain', event.target.id);
        });

        dropTarget.addEventListener('drop', handleDrop);
    }

    function handleDrop (event) {
        event.preventDefault();
        const data = event.dataTransfer.getData('text/plain');
        event.target.appendChild(document.getElementById(data));
    }

    bindEventListeners();
})();