Vue.component("do-progress", {
  props: ["selectedDo"],
  data() {
    return { newProgress: { keterangan: "" } };
  },
  methods: {
    addProgress() {
      if (!this.selectedDo) return;
      const progress = {
        waktu: new Date().toLocaleString("id-ID"),
        keterangan: this.newProgress.keterangan,
      };
      this.$emit("add-progress", progress);
      this.newProgress.keterangan = "";
    },
  },
  template: `
        <div>
            <form @submit.prevent="addProgress">
                <div class="form-group">
                    <label>Keterangan Progress:</label>
                    <textarea v-model="newProgress.keterangan" placeholder="Contoh: Paket telah tiba di gudang" required></textarea>
                </div>
                <button type="submit" class="button button-success"><i class="fas fa-check"></i> Simpan Progress</button>
            </form>
        </div>
    `,
});
