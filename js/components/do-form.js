// do-form.js
Vue.component("do-form", {
  props: [
    "pengirimanList",
    "paketList",
    "doNumber", // Terima nomor DO dari induk
  ],
  data() {
    return {
      form: {
        nim: "",
        nama: "",
        ekspedisi: "", // Akan diisi dengan NAMA ekspedisi
        paketKode: "",
        tanggalKirim: new Date().toISOString().split("T")[0],
      },
    };
  },
  computed: {
    // Computed property untuk mencari objek paket yang dipilih
    selectedPaket() {
      if (!this.paketList || !this.form.paketKode) {
        return null;
      }
      return this.paketList.find((p) => p.kode === this.form.paketKode);
    },
  },
  template: `
    <div>
        <h2>Tambah Delivery Order Baru</h2>
        <form @submit.prevent="submitForm">
            <div class="form-group">
                <label>Nomor DO:</label>
                <input type="text" :value="doNumber" readonly>
            </div>
            <div class="form-group">
                <label>NIM:</label>
                <input type="text" v-model="form.nim" required>
            </div>
            <div class="form-group">
                <label>Nama:</label>
                <input type="text" v-model="form.nama" required>
            </div>
            <div class="form-group">
                <label>Ekspedisi:</label>
                <select v-model="form.ekspedisi" required>
                    <option value="" disabled selected>-- Pilih Ekspedisi --</option>
                    <!-- Perhatikan :value="p.nama" -->
                    <option v-for="p in pengirimanList" :key="p.kode" :value="p.nama">{{ p.nama }}</option>
                </select>
            </div>
            <div class="form-group">
                <label>Paket Bahan Ajar:</label>
                <select v-model="form.paketKode" required>
                    <option value="" disabled selected>-- Pilih Paket --</option>
                    <option v-for="p in paketList" :key="p.kode" :value="p.kode">{{ p.kode }} - {{ p.nama }}</option>
                </select>
            </div>
            <!-- Bagian ini akan muncul jika paket sudah dipilih -->
            <div v-if="selectedPaket" class="paket-detail">
                <h4>Detail Isi Paket:</h4>
                <ul>
                    <!-- Perhatikan v-for="isi in selectedPaket.isi" -->
                    <li v-for="isi in selectedPaket.isi" :key="isi">{{ isi }}</li>
                </ul>
            </div>
            <div class="form-group">
                <label>Tanggal Kirim:</label>
                <input type="date" v-model="form.tanggalKirim" required>
            </div>
            <div class="form-group">
                <label>Total Harga:</label>
                <input type="number" :value="selectedPaket ? selectedPaket.harga : 0" readonly>
            </div>
            <button type="submit" class="button button-primary"><i class="fas fa-plus"></i> Tambah DO</button>
        </form>
    </div>
  `,
  methods: {
    submitForm() {
      // Kirim data form ke komponen induk
      this.$emit("submit", { ...this.form });
    },
  },
});
