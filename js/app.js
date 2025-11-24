new Vue({
  el: "#app",
  data: {
    activeTab: "stok",
    data: {},
    isLoading: false,

    // Data untuk Tab Stok
    stockFilters: {
      upbjj: "",
      kategori: "",
      showReorder: false,
      sortKey: "judul",
    },
    showModal: false,
    selectedItem: null,
    editingIndex: -1,

    // Data untuk Tab Tracking
    doCounter: 2,
    newDo: {
      nim: "",
      nama: "",
      ekspedisi: "JNE Regular",
      paketKode: "",
      tanggalKirim: new Date().toISOString().split("T")[0],
    },
    showDoForm: false,

    trackingNumber: "",
    trackingResult: null,
    searched: false,

    // Data untuk Tab Order (Progress)
    selectedDoForProgress: null,
    newProgress: {
      waktu: "",
      keterangan: "",
    },
  },
  computed: {
    filteredStock() {
      let result = this.data.stok || [];
      if (this.stockFilters.upbjj) {
        result = result.filter(
          (item) => item.upbjj === this.stockFilters.upbjj
        );
      }
      if (this.stockFilters.kategori) {
        result = result.filter(
          (item) => item.kategori === this.stockFilters.kategori
        );
      }
      if (this.stockFilters.showReorder) {
        result = result.filter((item) => item.qty < item.safety);
      }
      const [key, direction = "asc"] = this.stockFilters.sortKey.split("-");
      result.sort((a, b) => {
        let valA = a[key];
        let valB = b[key];
        if (typeof valA === "string") {
          valA = valA.toLowerCase();
          valB = valB.toLowerCase();
        }
        if (direction === "asc") {
          return valA > valB ? 1 : -1;
        }
        return valA < valB ? 1 : -1;
      });
      return result;
    },
    filteredKategoriList() {
      if (!this.stockFilters.upbjj) return [];
      const kategori = new Set(this.filteredStock.map((item) => item.kategori));
      return Array.from(kategori);
    },
    doNumber() {
      const year = new Date().getFullYear();
      return `DO${year}-${String(this.doCounter).padStart(4, "0")}`;
    },
    selectedPaket() {
      return this.data.paket
        ? this.data.paket.find((p) => p.kode === this.newDo.paketKode)
        : null;
    },
    trackingAsArray() {
      return Object.entries(this.data.tracking || {}).map(
        ([nomor, detail]) => ({
          nomor,
          ...detail,
        })
      );
    },
  },
  created() {
    this.isLoading = true;
    api
      .fetchData()
      .then((response) => {
        this.data = response;
        const doCount = Object.keys(this.data.tracking || {}).length;
        if (doCount > 0) {
          const lastDo = Math.max(
            ...Object.keys(this.data.tracking).map((k) =>
              parseInt(k.split("-")[1])
            )
          );
          this.doCounter = lastDo + 1;
        }
      })
      .catch((error) => {
        console.error("Gagal memuat data:", error);
        alert("Gagal memuat data awal. Silakan refresh halaman.");
      })
      .finally(() => {
        this.isLoading = false;
      });
  },
  methods: {
    updateFilters(newFilter) {
      this.stockFilters = { ...this.stockFilters, ...newFilter };
    },
    resetFilters() {
      this.stockFilters = {
        upbjj: "",
        kategori: "",
        showReorder: false,
        sortKey: "judul",
      };
    },
    showAddForm() {
      this.selectedItem = {
        kode: "",
        judul: "",
        kategori: "MK Wajib",
        upbjj: "Jakarta",
        lokasiRak: "",
        qty: 0,
        safety: 0,
        harga: 0,
        catatanHTML: "",
      };
      this.editingIndex = -1;
      this.showModal = true;
    },
    editItem(index) {
      this.selectedItem = { ...this.filteredStock[index] };
      this.editingIndex = index;
      this.showModal = true;
    },
    saveItem(formData) {
      if (this.editingIndex > -1) {
        this.$set(this.data.stok, this.editingIndex, formData);
      } else {
        this.data.stok.push(formData);
      }
      this.closeModal();
    },
    confirmDelete(index) {
      if (confirm("Yakin ingin menghapus item ini?")) {
        this.data.stok.splice(index, 1);
      }
    },
    closeModal() {
      this.showModal = false;
      this.selectedItem = null;
    },
    addDo(formData) {
      const selectedPaket = this.data.paket.find(
        (p) => p.kode === formData.paketKode
      );
      if (!selectedPaket) {
        alert("Terjadi kesalahan: Paket yang dipilih tidak valid.");
        return;
      }
      const doItem = {
        nomor: this.doNumber,
        nim: formData.nim,
        nama: formData.nama,
        ekspedisi: formData.ekspedisi,
        paket: formData.paketKode,
        tanggalKirim: formData.tanggalKirim,
        total: selectedPaket.harga,
        perjalanan: [],
      };
      this.$set(this.data.tracking, doItem.nomor, doItem);
      this.doCounter++;
      this.showDoForm = false;
      alert(`Berhasil! DO dengan nomor ${doItem.nomor} telah ditambahkan.`);
    },
    resetDoForm() {
      this.newDo = {
        nim: "",
        nama: "",
        ekspedisi: "JNE Regular",
        paketKode: "",
        tanggalKirim: new Date().toISOString().split("T")[0],
      };
    },
    selectDoForProgress(item) {
      this.selectedDoForProgress = item;
      this.resetProgressForm();
    },
    addProgress() {
      if (!this.selectedDoForProgress) return;
      const progress = {
        waktu: new Date().toLocaleString("id-ID"),
        keterangan: this.newProgress.keterangan,
      };
      this.selectedDoForProgress.perjalanan.push(progress);
      this.resetProgressForm();
    },
    resetProgressForm() {
      this.newProgress = { waktu: "", keterangan: "" };
    },

    trackPackage() {
      console.log("Method trackPackage dipanggil!");
      const code = this.trackingNumber.trim();
      this.searched = true;

      if (!code) {
        alert("Silakan masukkan nomor DO.");
        return;
      }

      if (!this.data || !this.data.tracking) {
        alert("Data tracking belum dimuat. Silakan tunggu sebentar.");
        return;
      }

      this.trackingResult = this.data.tracking[code] || null;
    },
  },
});
