// navigation.js — handles tab switching inside admin/user panels

const Navigation = (function () {

  function init() {
    document.querySelectorAll('.nav-tab').forEach(tab => {
      tab.addEventListener('click', function () {
        const tabName = this.dataset.tab;
        const parentPanel = this.closest('#admin-panel') || this.closest('#user-panel');

        parentPanel.querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));
        this.closest('.nav-tabs').querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));

        const targetSection = parentPanel.querySelector('#' + tabName);
        if (targetSection) {
          targetSection.classList.add('active');
          this.classList.add('active');
        }
      });
    });
  }

  return { init };
})();
