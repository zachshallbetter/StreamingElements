import { setupAnimationPackage } from './src/index.js';

document.addEventListener('DOMContentLoaded', () => {
    const elements = [
        { elementId: 'item', configType: 'itemAddition' },
        { elementId: 'newItem', configType: 'global' },
        { elementId: 'extraItem', configType: 'itemAddition' },
        { elementId: 'anotherItem', configType: 'global' }
    ];

    elements.forEach(({ elementId, configType }) => {
        const domElement = document.getElementById(elementId);
        const { start } = setupAnimationPackage(domElement, configType);

        domElement.addEventListener('click', start);
        domElement.addEventListener('interaction', start);
    });
});
