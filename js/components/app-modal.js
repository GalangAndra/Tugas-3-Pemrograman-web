Vue.component("app-modal", {
  template: `
        <div class="modal-overlay" @click.self="$emit('close')">
            <div class="modal-content">
                <span class="modal-close" @click="$emit('close')">&times;</span>
                <slot></slot>
            </div>
        </div>
    `,
});
