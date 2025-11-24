// js/services/api.js
const api = {
  fetchData() {
    // Menggunakan fetch untuk mendapatkan data dari file JSON
    return fetch("./data/dataBahanAjar.json").then((response) => {
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.json();
    });
  },
};
