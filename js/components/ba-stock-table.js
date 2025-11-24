Vue.component("ba-stock-table", {
  props: ["items", "onEdit", "onDelete"],
  template: `
        <table>
            <thead>
                <tr>
                    <th>Kode & Nama Mata Kuliah</th>
                    <th>Kategori</th>
                    <th>UT-Daerah</th>
                    <th>Lokasi Rak</th>
                    <th>Harga</th>
                    <th>Stok</th>
                    <th>Safety Stock</th>
                    <th>Status</th>
                    <th>Catatan</th>
                    <th>Aksi</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="(item, index) in items" :key="item.kode">
                    <td>{{ item.kode }} - {{ item.judul }}</td>
                    <td>{{ item.kategori }}</td>
                    <td>{{ item.upbjj }}</td>
                    <td>{{ item.lokasiRak }}</td>
                    <td>{{ item.harga | currency }}</td>
                    <td>{{ item.qty | unit }}</td>
                    <td>{{ item.safety | unit }}</td>
                    <td><status-badge :qty="item.qty" :safety="item.safety"></status-badge></td>
                    <td v-html="item.catatanHTML"></td>
                    <td>
                        <button @click="onEdit(index)" class="button button-sm button-edit"><i class="fas fa-edit"></i></button>
                        <button @click="onDelete(index)" class="button button-sm button-danger"><i class="fas fa-trash"></i></button>
                    </td>
                </tr>
            </tbody>
        </table>
    `,
});
