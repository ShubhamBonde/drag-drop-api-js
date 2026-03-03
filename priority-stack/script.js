(() => {

    let pseudoElement = null,
        draggedElement = null;

    const CONSTANTS = {
        STATES_ENUM: {
            COMPLETED: 'completed',
            PENDING: 'pending',
            IN_PROGRESS: 'in-progress'
        }
    }

    // Dev Utility functions
    function assert(condition, message) {

        message = message || "Assertion failed.";

        if (!condition) {
            throw new Error(message);
        }
    }

    const stackItems = [
        {
            id: 1,
            priority: 1,
            name: "Fix login bug",
            description: "Resolve issue where users cannot log in with Google OAuth.",
            status: "Pending"
        },
        {
            id: 2,
            priority: 2,
            name: "Add API usage examples and improve onboarding guide.",
            description: "Add API usage examples and improve onboarding guide.",
            status: "In Progress"
        },
        {
            id: 3,
            priority: 3,
            name: "Implement dark mode",
            description: "Provide theme toggle option for better user experience.",
            status: "Pending"
        },
        {
            id: 4,
            priority: 4,
            name: "Database optimization",
            description: "Optimize queries for faster dashboard load times.",
            status: "Completed"
        },
        {
            id: 5,
            priority: 5,
            name: "Add notifications",
            description: "Implement push notifications for priority updates.",
            status: "Pending"
        }
    ];



    function initDragDrop() {
        const stackContainer = document.querySelector('.stack-container');

        stackContainer.addEventListener('dragover', handleDragOverStackContainer);

        stackContainer.addEventListener('drop', (e) => {

            e.preventDefault();
            const dropTarget = e.target;
            const pseudoElementNode = getPsuedoStackElement();

            if (!isValidStackItem(dropTarget)) {
                stackContainer.removeChild(pseudoElementNode);
                return;
            }

            const stackItemId = e.dataTransfer.getData('type/stackItemId');
            const stackItem = stackContainer.querySelector(`[data-item-id="${stackItemId}"]`);

            if (!isValidStackItem(stackItem)) {
                stackContainer.removeChild(pseudoElementNode);
                return;
            }

            const dropTargetItemId = dropTarget.dataset.itemId;

            if (dropTargetItemId === '-1') {
                pseudoElementNode.after(stackItem);
                stackItem.classList.remove('valid-drop');
                stackItem.classList.add('valid-drop');
            }

            stackContainer.removeChild(pseudoElementNode);

        });

        stackContainer.addEventListener('dragstart', (e) => {

            const stackItemNode = e.target;
            stackContainer.classList.add('drag-in-progress');

            e.target.classList.add('drag-element');

            if (!isValidStackItem(stackItemNode)) {
                return;
            }

            draggedElement = e.target;

            const stackItemId = stackItemNode.dataset.itemId;

            e.dataTransfer.setData('type/stackItemId', stackItemId);
        });


        stackContainer.addEventListener('dragend', (e) => {
            e.preventDefault();
            stackContainer.classList.remove('drag-in-progress');
            e.target.classList.remove('drag-element');
        })
    }

    function isValidStackItem(stackItemNode) {
        return (stackItemNode instanceof Element &&
            stackItemNode.classList.contains('stack-item'));
    }

    function renderStack(stackData) {

        if (!stackData) {
            return;
        }

        const stackContainer = document.querySelector('.stack-container');
        assert(stackContainer, "Stack container element is not found.");

        if (!Array.isArray(stackItems) || !stackItems.length) {
            return;
        }

        for (item of stackItems) {

            const stackItem = getNewStackItem(item);

            stackContainer.appendChild(stackItem);
        }
    }

    function getStatusClass(status) {

        const { PENDING, IN_PROGRESS, COMPLETED } = CONSTANTS.STATES_ENUM;

        if (!status) {
            return PENDING;
        }

        return ({
            'Pending': PENDING,
            'In Progresss': IN_PROGRESS,
            'Completed': COMPLETED
        }[status]) || PENDING;
    }

    function getNewStackItem(stackItemData) {

        const isPseudo = (stackItemData.isPseudo === true);

        assert(typeof stackItemData === 'object' && stackItemData !== null, 'Invalid stack item.');

        const stackItemDiv = document.createElement('div');
        stackItemDiv.textContent = stackItemData.name;

        const additionalClass = isPseudo ? 'pseudo-placeholder-item' : getStatusClass(stackItemData.status);

        stackItemDiv.classList.add('stack-item', additionalClass);
        stackItemDiv.setAttribute('title', stackItemData.description || '');
        stackItemDiv.setAttribute('draggable', !isPseudo);
        stackItemDiv.dataset.priority = stackItemData.priority || 0;
        stackItemDiv.dataset.itemId = stackItemData.id;

        return stackItemDiv;
    }

    function handleDragOverStackContainer(e) {
        e.preventDefault();

        const targetElement = e.target;

        if (!isValidStackItem(targetElement)) {
            return;
        }


        const pseudoPlaceHolderElement = getPsuedoStackElement();

        if (targetElement === pseudoPlaceHolderElement) {
            pseudoPlaceHolderElement.classList.add('drag-over-pseudo');
        } else {
            pseudoPlaceHolderElement.classList.remove('drag-over-pseudo');

        }

        // get event y pos.
        const clientYPos = e.clientY;
        const targetBoundingClientRect = targetElement.getBoundingClientRect();
        const targetElementYPos = targetBoundingClientRect.y;
        const targetElementHeight = targetBoundingClientRect.height;


        // logic to calculate whether the dragged element is above mid point of target or it is after.

        const distanceOfTargetVerticalMidPoint = targetElementYPos + (targetElementHeight / 2);


        // Client is below the target.
        if (clientYPos > distanceOfTargetVerticalMidPoint) {
            targetElement.after(pseudoPlaceHolderElement);
        } else {
            // client is above the target
            targetElement.before(pseudoPlaceHolderElement);
        }
    }

    function getPsuedoStackElement() {

        if (pseudoElement instanceof Element) {
            return pseudoElement;
        }

        pseudoElement = getNewStackItem({
            id: -1,
            priority: 0,
            name: "Drop Here",
            description: "",
            status: null,
            isPseudo: true
        });

        return pseudoElement;
    }

    function debounce(fn, delay) {
        let timeout = null;

        return function (...args) {
            clearTimeout(timeout);
            timeout = setTimeout(
                () => fn.apply(this, args),
                delay);
        };
    }


    renderStack(stackItems);
    initDragDrop();

})()