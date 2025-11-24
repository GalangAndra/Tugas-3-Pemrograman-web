// js/components/ba-stock-filters.js
Vue.component("ba-stock-filters", {
  props: ["filters", "upbjjList", "kategoriList"],
  methods: {
    // Method untuk reset filter
    resetAllFilters() {
      // Emit event ke parent (app.js) untuk menangani reset
      this.$emit("reset-all-filters");
    },
    // Method yang dipanggil saat UT-Daerah berubah
    onUpbjjChange() {
      // Emit event ke parent untuk mereset filter kategori
      this.$emit("upbjj-change");
    },
  },
  template: `
        <section class="filters">
            <h2>Filter & Sortir Data</h2>
            
            <!-- Baris khusus untuk Stok yang Perlu Di-Order -->
            <div class="reorder-section">
                <input 
                    type="checkbox" 
                    :checked="filters.showReorder" 
                    @change="$emit('filter-change', { showReorder: $event.target.checked })"
                    id="reorder-checkbox"
                >
                <label for="reorder-checkbox" class="reorder-label">
                    <i class="fas fa-exclamation-triangle"></i>
                    Tampilkan HANYA Stok yang Perlu Di-Order
                </label>
            </div>

            <div class="filter-controls">
                <!-- Filter UT-Daerah -->
                <div class="filter-group">
                    <label for="filterUpbjj">Filter UT-Daerah:</label>
                    <select id="filterUpbjj" :value="filters.upbjj" @change="onUpbjjChange">
                        <option value="">Semua UT-Daerah</option>
                        <option v-for="upbjj in upbjjList" :key="upbjj" :value="upbjj">{{ upbjj }}</option>
                    </select>
                </div>
                
                <!-- Filter Kategori (muncul jika UT-Daerah dipilih) -->
                <div class="filter-group" v-if="filters.upbjj">
                    <label for="filterKategori">Filter Kategori:</label>
                    <select id="filterKategori" :value="filters.kategori" @input="$emit('filter-change', { kategori: $event.target.value })">
                        <option value="">Semua Kategori</option>
                        <option v-for="kategori in kategoriList" :key="kategori" :value="kategori">{{ kategori }}</option>
                    </select>
                </div>



                <div class="filter-group">
                    <label>Urutkan berdasarkan:</label>
                    <select :value="filters.sortKey" @input="$emit('filter-change', { sortKey: $event.target.value })">
                        <option value="judul">Judul (A-Z)</option>
                        <option value="-judul">Judul (Z-A)</option>
                        <option value="qty">Stok (Terkecil)</option>
                        <option value="-qty">Stok (Terbesar)</option>
                        <option value="harga">Harga (Termurah)</option>
                        <option value="-harga">Harga (Termahal)</option>
                    </select>
                </div>

                <!-- Tombol Reset yang Lebih Baik -->
                <div class="filter-group filter-actions">
                    <button @click="resetAllFilters" class="button button-secondary">
                        <i class="fas fa-undo"></i> Reset Semua Filter
                    </button>
                </div>
            </div>
        </section>
    `,
});
