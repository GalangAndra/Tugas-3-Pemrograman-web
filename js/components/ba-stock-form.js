Vue.component("ba-stock-form", {
  props: ["item", "upbjjList", "kategoriList"],
  data() {
    return { form: { ...this.item } };
  },
  watch: {
    item(newItem) {
      this.form = { ...newItem };
    },
  },
  methods: {
    submitForm() {
      this.$emit("form-submit", this.form);
    },
  },
  template: `
        <form @submit.prevent="submitForm">
            <div class="form-group"><label>Kode Mata Kuliah:</label><input type="text" v-model="form.kode" required></div>
            <div class="form-group"><label>Nama Mata Kuliah:</label><input type="text" v-model="form.judul" required></div>
            <div class="form-group">
                <label>Kategori:</label>
                <select v-model="form.kategori" required>
                    <option v-for="kat in kategoriList" :key="kat" :value="kat">{{ kat }}</option>
                </select>
            </div>
            <div class="form-group">
                <label>UT-Daerah:</label>
                <select v-model="form.upbjj" required>
                    <option v-for="upbjj in upbjjList" :key="upbjj" :value="upbjj">{{ upbjj }}</option>
                </select>
            </div>
            <div class="form-group"><label>Lokasi Rak:</label><input type="text" v-model="form.lokasiRak" required></div>
            <div class="form-group"><label>Jumlah Stok:</label><input type="number" v-model.number="form.qty" required></div>
            <div class="form-group"><label>Jumlah Safety Stock:</label><input type="number" v-model.number="form.safety" required></div>
            <div class="form-group"><label>Harga:</label><input type="number" v-model.number="form.harga" required></div>
            <div class="form-group"><label>Catatan (HTML):</label><textarea v-model="form.catatanHTML"></textarea></div>
            <button type="submit" class="button button-primary">{{ form.kode ? 'Simpan Perubahan' : 'Tambah' }}</button>
        </form>
    `,
});
