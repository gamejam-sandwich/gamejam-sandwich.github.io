const nodeButtons = document.querySelectorAll('.node-btn');
const panels = document.querySelectorAll('.branch-panel');

nodeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const targetId = btn.dataset.target;

        nodeButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        panels.forEach((panel) => {
            panel.classList.toggle('active', panel.id === targetId);
        });
    });
});