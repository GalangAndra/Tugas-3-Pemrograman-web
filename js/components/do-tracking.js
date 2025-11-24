// do-tracking.js

Vue.component("do-tracking", {
  props: ["trackingItems"],
  data() {
    return {
      searchQuery: "", // Untuk input pencarian
      selectedDo: null, // Untuk menyimpan DO yang dipilih untuk detail view
    };
  },
  computed: {
    // Computed ini masih berguna untuk tampilan "Daftar"
    filteredTracking() {
      if (!this.searchQuery) {
        return this.trackingItems;
      }
      const query = this.searchQuery.toLowerCase();
      return Object.entries(this.trackingItems).reduce((acc, [nomor, item]) => {
        if (
          nomor.toLowerCase().includes(query) ||
          item.nama.toLowerCase().includes(query) ||
          item.nim.includes(query)
        ) {
          acc[nomor] = item;
        }
        return acc;
      }, {});
    },
  },
  methods: {
    formatDate(dateString) {
      const options = { year: "numeric", month: "long", day: "numeric" };
      return new Date(dateString).toLocaleDateString("id-ID", options);
    },
    formatHarga(harga) {
      return `Rp. ${harga.toLocaleString("id-ID")}`;
    },
    // Method untuk kembali ke tampilan daftar
    backToList() {
      this.selectedDo = null;
      this.searchQuery = "";
    },
    // Method untuk membersihkan pencarian
    clearSearch() {
      this.searchQuery = "";
      this.selectedDo = null; // Juga kembali ke daftar jika sedang melihat detail
    },
    // Method yang dijalankan saat tombol Enter ditekan
    showDoDetails() {
      const code = this.searchQuery.trim();
      if (!code) {
        alert("Silakan masukkan nomor DO.");
        return;
      }
      // Cari DO di data tracking
      const foundDo = this.trackingItems[code];
      if (foundDo) {
        // Jika ditemukan, simpan ke selectedDo
        this.selectedDo = foundDo;
      } else {
        // Jika tidak ditemukan, tampilkan alert
        alert(`DO dengan nomor "${code}" tidak ditemukan.`);
      }
    },
  },
  template: `
    <div>
        <!-- Search bar selalu terlihat -->
        <section class="form-section">
            <h2>Pencarian Delivery Order</h2>
            <div class="filter-controls">
                <div class="filter-group" style="flex-grow: 1;">
                    <label for="search">Masukkan Nomor DO dan tekan Enter untuk detail:</label>
                    <!-- @keyup.enter sekarang memanggil showDoDetails -->
                    <input 
                        type="text" 
                        id="search" 
                        v-model="searchQuery" 
                        @keyup.enter="showDoDetails" 
                        @keyup.esc="clearSearch"
                        placeholder="Contoh: DO2025-0001"
                    >
                    <small>Ketik lalu tekan 'Enter' untuk detail, 'Esc' untuk membersihkan.</small>
                </div>
            </div>
        </section>

        <!-- --- TAMPILAN DAFTAR (jika tidak ada DO yang dipilih) --- -->
        <section v-if="!selectedDo" class="table-section">
            <h2>Daftar Delivery Order</h2>
            <table v-if="Object.keys(filteredTracking).length > 0">
                <thead>
                    <tr><th>Nomor DO</th><th>NIM</th><th>Nama</th><th>Ekspedisi</th><th>Paket</th><th>Tanggal Kirim</th><th>Total Harga</th></tr>
                </thead>
                <tbody>
                    <tr v-for="(item, nomor) in filteredTracking" :key="nomor">
                        <td>{{ nomor }}</td>
                        <td>{{ item.nim }}</td>
                        <td>{{ item.nama }}</td>
                        <td>{{ item.ekspedisi }}</td>
                        <td>{{ item.paket }}</td>
                        <td>{{ formatDate(item.tanggalKirim) }}</td>
                        <td>{{ formatHarga(item.total) }}</td>
                    </tr>
                </tbody>
            </table>
            <p v-else class="empty-message">Tidak ada data Delivery Order yang ditemukan.</p>
        </section>

        <!-- --- TAMPILAN DETAIL (jika ada DO yang dipilih) --- -->
        <section v-else class="tracking-result">
            <h2>Detail Pengiriman</h2>
            <!-- Tombol untuk kembali -->
            <button @click="backToList" class="button button-secondary" style="margin-bottom: 20px;">
                <i class="fas fa-arrow-left"></i> Kembali ke Daftar
            </button>
            
            <p><strong>Nomor DO:</strong> {{ searchQuery }}</p>
            <p><strong>NIM:</strong> {{ selectedDo.nim }}</p>
            <p><strong>Nama:</strong> {{ selectedDo.nama }}</p>
            <p><strong>Ekspedisi:</strong> {{ selectedDo.ekspedisi }}</p>
            <p><strong>Status:</strong> <em>{{ selectedDo.status }}</em></p>
            <p><strong>Tanggal Kirim:</strong> {{ formatDate(selectedDo.tanggalKirim) }}</p>
            <p><strong>Total Harga:</strong> {{ formatHarga(selectedDo.total) }}</p>
            
            <h3>Riwayat Perjalanan:</h3>
            <ul class="timeline">
                <li v-for="log in selectedDo.perjalanan" :key="log.waktu">
                    <strong>{{ log.keterangan }}</strong> - {{ new Date(log.waktu).toLocaleString('id-ID') }}
                </li>
            </ul>
        </section>
    </div>
  `,
});
