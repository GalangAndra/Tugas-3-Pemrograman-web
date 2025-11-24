Vue.component("status-badge", {
  props: ["qty", "safety"],
  computed: {
    statusClass() {
      if (this.qty === 0) return "status-danger";
      if (this.qty < this.safety) return "status-warning";
      return "status-safe";
    },
    statusText() {
      if (this.qty === 0) return "Kosong";
      if (this.qty < this.safety) return "Menipis";
      return "Aman";
    },
  },
  template: `
        <span :class="statusClass">
            <i :class="'fas ' + (statusClass === 'status-danger' ? 'fa-times-circle' : statusClass === 'status-warning' ? 'fa-exclamation-triangle' : 'fa-check-circle')"></i>
            {{ statusText }}
        </span>
    `,
});
