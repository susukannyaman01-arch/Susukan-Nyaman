// ============================================
// KONFIGURASI SURAT DINAMIS SiCepatDesa
// ============================================

const CONFIG_GAS_URL = "https://script.google.com/macros/s/AKfycbzB1gMNZjWu61CNOxOfWWzCEiiUx2RnPoyuvmWJGToDBUN2NKd5UtVak5T2rYlcvV3nyw/exec";

const daftarSurat = [
    // ========== SURAT KETERANGAN KELAHIRAN ==========
    {
        kode: "SKL",
        nama: "📝 Surat Keterangan Kelahiran",
        template: "templates/SKL.html",
        fields: [
            { name: "nama_bayi", label: "Nama Bayi", type: "text", placeholder: "Nama lengkap bayi", required: true, group: "Data Bayi" },
            { name: "jenis_kelamin", label: "Jenis Kelamin", type: "select", options: ["Laki-laki", "Perempuan"], required: true, group: "Data Bayi" },
            { name: "tanggal_lahir_bayi", label: "Tanggal Lahir Bayi", type: "date", required: true, group: "Data Bayi" },
            { name: "waktu_lahir", label: "Waktu Lahir (Pukul)", type: "time", required: true, group: "Data Bayi" },
            { name: "tempat_lahir", label: "Tempat Lahir", type: "text", placeholder: "RS / Rumah / Klinik", required: true, group: "Data Bayi" },
            { name: "nama_ibu", label: "Nama Lengkap Ibu", type: "text", placeholder: "Nama sesuai KTP", required: true, group: "Data Ibu" },
            { name: "nik_ibu", label: "NIK Ibu", type: "text", placeholder: "16 digit NIK", maxlength: 16, required: true, group: "Data Ibu" },
            { name: "umur_ibu", label: "Umur Ibu (tahun)", type: "number", placeholder: "Contoh: 28", required: true, group: "Data Ibu" },
            { name: "pekerjaan_ibu", label: "Pekerjaan Ibu", type: "text", placeholder: "Contoh: Ibu Rumah Tangga", required: true, group: "Data Ibu" },
            { name: "nama_ayah", label: "Nama Lengkap Ayah", type: "text", placeholder: "Nama sesuai KTP", required: true, group: "Data Ayah" },
            { name: "nik_ayah", label: "NIK Ayah", type: "text", placeholder: "16 digit NIK", maxlength: 16, required: true, group: "Data Ayah" },
            { name: "umur_ayah", label: "Umur Ayah (tahun)", type: "number", placeholder: "Contoh: 30", required: true, group: "Data Ayah" },
            { name: "pekerjaan_ayah", label: "Pekerjaan Ayah", type: "text", placeholder: "Contoh: Petani", required: true, group: "Data Ayah" },
            { name: "keperluan", label: "Keperluan Surat", type: "textarea", placeholder: "Contoh: Mengurus Akta Kelahiran, Daftar Sekolah, dll", required: true, group: "Lainnya" }
        ]
    },

    // ========== SURAT KETERANGAN KEPEMILIKAN TANAH ==========
    {
        kode: "SKT",
        nama: "🏠 Surat Keterangan Kepemilikan Tanah",
        template: "templates/SKT.html",
        fields: [
            { name: "nama_pemilik", label: "Nama Pemilik Tanah", type: "text", placeholder: "Nama sesuai KTP", required: true, group: "Data Pemilik" },
            { name: "tempat_lahir", label: "Tempat Lahir", type: "text", placeholder: "Contoh: Cirebon", required: true, group: "Data Pemilik" },
            { name: "tanggal_lahir", label: "Tanggal Lahir", type: "date", required: true, group: "Data Pemilik" },
            { name: "umur", label: "Umur (tahun)", type: "number", placeholder: "Contoh: 45", required: true, group: "Data Pemilik" },
            { name: "jenis_kelamin", label: "Jenis Kelamin", type: "select", options: ["Laki-laki", "Perempuan"], required: true, group: "Data Pemilik" },
            { name: "pekerjaan", label: "Pekerjaan", type: "text", placeholder: "Contoh: Petani", required: true, group: "Data Pemilik" },
            { name: "alamat", label: "Alamat Lengkap", type: "textarea", placeholder: "Alamat sesuai KTP", required: true, group: "Data Pemilik" },
            { name: "jenis_tanah", label: "Jenis Tanah", type: "select", options: ["Sawah", "Tegal", "Pekarangan", "Kebun", "Lahan Kosong", "Lainnya"], required: true, group: "Data Tanah" },
            { name: "atas_nama", label: "Atas Nama (Pemilik dalam dokumen)", type: "text", placeholder: "Nama yang tercantum dalam bukti kepemilikan", required: true, group: "Data Tanah" },
            { name: "bukti_kepemilikan", label: "Bukti Kepemilikan", type: "select", options: ["Letter C", "PBB", "Akta Jual Beli", "Surat Keterangan Desa", "Lainnya"], required: true, group: "Data Tanah" },
            { name: "nomor_bukti", label: "Nomor Bukti Kepemilikan", type: "text", placeholder: "Nomor Letter C / PBB / dll", required: true, group: "Data Tanah" },
            { name: "luas_tanah", label: "Luas Tanah (m²)", type: "number", placeholder: "Contoh: 500", required: true, group: "Data Tanah" },
            { name: "batas_utara", label: "Batas Sebelah Utara", type: "text", placeholder: "Contoh: Jalan Raya", required: true, group: "Batas Tanah" },
            { name: "batas_timur", label: "Batas Sebelah Timur", type: "text", placeholder: "Contoh: Kebun Pak RT", required: true, group: "Batas Tanah" },
            { name: "batas_selatan", label: "Batas Sebelah Selatan", type: "text", placeholder: "Contoh: Sungai", required: true, group: "Batas Tanah" },
            { name: "batas_barat", label: "Batas Sebelah Barat", type: "text", placeholder: "Contoh: Rumah Pak Lurah", required: true, group: "Batas Tanah" },
            { name: "asal_tanah", label: "Asal Tanah", type: "text", placeholder: "Warisan / Hibah / Beli / Turun Temurun", required: true, group: "Data Tanah" },
            { name: "status_bpn", label: "Status Pendaftaran di BPN", type: "select", options: ["Belum terdaftar", "Sedang proses", "Sudah ada sertifikat"], required: true, group: "Data Tanah" },
            { name: "bukti_pendukung", label: "Bukti Pendukung Lainnya", type: "text", placeholder: "Sebutkan dokumen fisik yang dimiliki", required: false, group: "Data Tanah" },
            { name: "keperluan", label: "Keperluan Surat", type: "textarea", placeholder: "Contoh: Jual beli, Warisan, Sertifikasi", required: true, group: "Lainnya" }
        ]
    },

    // ========== SURAT IZIN KERAMAIAN ==========
    {
        kode: "SIK",
        nama: "🎉 Surat Izin Keramaian (Hajatan/Pengajian)",
        template: "templates/SIK.html",
        fields: [
            { name: "jenis_acara", label: "Jenis Acara", type: "text", placeholder: "Contoh: Hajatan pernikahan, Pengajian, Wayangan, Syukuran", required: true, group: "Data Acara" },
            { name: "hari_acara", label: "Hari Pelaksanaan", type: "select", options: ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"], required: true, group: "Data Acara" },
            { name: "tanggal_acara", label: "Tanggal Pelaksanaan", type: "date", required: true, group: "Data Acara" },
            { name: "waktu_acara", label: "Waktu Pelaksanaan", type: "time", required: true, group: "Data Acara" },
            { name: "tempat_acara", label: "Tempat Acara", type: "textarea", placeholder: "Alamat lengkap lokasi acara", required: true, group: "Data Acara" },
            { name: "status_perkawinan", label: "Status Perkawinan", type: "select", options: ["Kawin", "Belum Kawin", "Duda", "Janda"], required: true, group: "Data Pemohon" }
        ]
    },

    // ========== SURAT KETERANGAN TIDAK MAMPU (SKTM) ==========
    {
        kode: "SKTM",
        nama: "🏥 Surat Keterangan Tidak Mampu (SKTM)",
        template: "templates/SKTM.html",
        fields: [
            { name: "nama_penerima", label: "Nama Lengkap Penerima", type: "text", placeholder: "Nama orang yang membutuhkan SKTM", required: true, group: "Data Penerima SKTM" },
            { name: "nik_penerima", label: "NIK Penerima", type: "text", placeholder: "16 digit NIK", maxlength: 16, required: true, group: "Data Penerima SKTM" },
            { name: "no_kk", label: "Nomor Kartu Keluarga", type: "text", placeholder: "16 digit No KK", maxlength: 16, required: true, group: "Data Penerima SKTM" },
            { name: "tempat_lahir_penerima", label: "Tempat Lahir Penerima", type: "text", placeholder: "Contoh: Cirebon", required: true, group: "Data Penerima SKTM" },
            { name: "tanggal_lahir_penerima", label: "Tanggal Lahir Penerima", type: "date", required: true, group: "Data Penerima SKTM" },
            { name: "agama_penerima", label: "Agama Penerima", type: "select", options: ["Islam", "Kristen", "Katolik", "Hindu", "Buddha", "Konghucu"], required: true, group: "Data Penerima SKTM" },
            { name: "pekerjaan_penerima", label: "Pekerjaan Penerima", type: "text", placeholder: "Contoh: Buruh, Petani, Tidak Bekerja", required: true, group: "Data Penerima SKTM" },
            { name: "keperluan_sktm", label: "Keperluan SKTM", type: "textarea", placeholder: "Contoh: Bantuan Kesehatan, Beasiswa, Bantuan Sosial", required: true, group: "Keperluan" }
        ]
    },

    // ========== SURAT KETERANGAN DOMISILI ==========
    {
        kode: "SKD",
        nama: "🏘️ Surat Keterangan Domisili",
        template: "templates/SKD.html",
        fields: [
            { name: "nama_pemilik_rumah", label: "Nama Pemilik Rumah", type: "text", placeholder: "Nama pemilik/penghuni rumah", required: true, group: "Data Pemilik Rumah" },
            { name: "alamat_rumah", label: "Alamat Rumah Lengkap", type: "textarea", placeholder: "Alamat rumah yang dijadikan domisili", required: true, group: "Data Pemilik Rumah" },
            { name: "status_rumah", label: "Status Rumah", type: "select", options: ["Milik Sendiri", "Sewa", "Menumpang/Keluarga"], required: true, group: "Data Pemilik Rumah" },
            { name: "lama_tinggal", label: "Lama Tinggal (tahun)", type: "number", placeholder: "Contoh: 5", required: true, group: "Data Domisili" },
            { name: "nama_penghuni", label: "Nama Penghuni (jika berbeda dengan pemilik)", type: "text", placeholder: "Nama orang yang tinggal", required: false, group: "Data Domisili" },
            { name: "keperluan_domisili", label: "Keperluan", type: "textarea", placeholder: "Contoh: Pendaftaran Usaha, NPWP, SIM", required: true, group: "Keperluan" }
        ]
    },

    // ========== SURAT KETERANGAN KEMATIAN ==========
    {
        kode: "SKM",
        nama: "⚰️ Surat Keterangan Kematian",
        template: "templates/SKM.html",
        fields: [
            { name: "nama_alm", label: "Nama Almarhum/Almarhumah", type: "text", placeholder: "Nama lengkap yang meninggal", required: true, group: "Data Almarhum" },
            { name: "nik_alm", label: "NIK Almarhum", type: "text", placeholder: "16 digit NIK", maxlength: 16, required: true, group: "Data Almarhum" },
            { name: "tempat_lahir_alm", label: "Tempat Lahir Almarhum", type: "text", placeholder: "Contoh: Cirebon", required: true, group: "Data Almarhum" },
            { name: "tanggal_lahir_alm", label: "Tanggal Lahir Almarhum", type: "date", required: true, group: "Data Almarhum" },
            { name: "agama_alm", label: "Agama Almarhum", type: "select", options: ["Islam", "Kristen", "Katolik", "Hindu", "Buddha", "Konghucu"], required: true, group: "Data Almarhum" },
            { name: "pekerjaan_alm", label: "Pekerjaan Almarhum", type: "text", placeholder: "Contoh: Petani, Karyawan", required: true, group: "Data Almarhum" },
            { name: "tempat_kematian", label: "Tempat Kematian", type: "text", placeholder: "Rumah Sakit / Rumah / Jalan", required: true, group: "Data Kematian" },
            { name: "tanggal_kematian", label: "Tanggal Kematian", type: "date", required: true, group: "Data Kematian" },
            { name: "waktu_kematian", label: "Waktu Kematian", type: "time", required: true, group: "Data Kematian" },
            { name: "penyebab_kematian", label: "Penyebab Kematian", type: "text", placeholder: "Contoh: Sakit, Kecelakaan", required: true, group: "Data Kematian" },
            { name: "nama_pelapor", label: "Nama Pelapor", type: "text", placeholder: "Nama keluarga yang melapor", required: true, group: "Data Pelapor" },
            { name: "hubungan_pelapor", label: "Hubungan Pelapor dengan Almarhum", type: "select", options: ["Suami/Istri", "Anak", "Orang Tua", "Saudara", "Lainnya"], required: true, group: "Data Pelapor" },
            { name: "keperluan_kematian", label: "Keperluan", type: "textarea", placeholder: "Contoh: Pengurusan Akta Kematian, Asuransi", required: true, group: "Keperluan" }
        ]
    },

    // ========== SURAT KETERANGAN AHLI WARIS ==========
    {
        kode: "SKAW",
        nama: "👪 Surat Keterangan Ahli Waris",
        template: "templates/SKAW.html",
        fields: [
            { name: "nama_alm", label: "Nama Almarhum/Almarhumah", type: "text", placeholder: "Nama lengkap yang meninggal", required: true, group: "Data Almarhum" },
            { name: "nik_alm", label: "NIK Almarhum", type: "text", placeholder: "16 digit NIK", maxlength: 16, required: true, group: "Data Almarhum" },
            { name: "tanggal_kematian", label: "Tanggal Kematian", type: "date", required: true, group: "Data Almarhum" },
            { name: "tempat_kematian", label: "Tempat Meninggal", type: "text", placeholder: "Contoh: RSUD Arjawinangun / Rumah", required: true, group: "Data Almarhum" },
            { name: "penyebab_kematian", label: "Sebab Meninggal", type: "text", placeholder: "Contoh: Sakit / Usia Senja", required: true, group: "Data Almarhum" },
            { name: "pekerjaan_alm", label: "Pekerjaan Almarhum", type: "text", placeholder: "Contoh: Petani, Karyawan", required: true, group: "Data Almarhum" },
            { name: "ahli_waris_list", label: "Daftar Ahli Waris", type: "dynamic_array", required: true, group: "Data Ahli Waris" },
            { name: "keperluan_ahliwaris", label: "Keperluan", type: "textarea", placeholder: "Contoh: Pembagian Warisan, Pengurusan Aset", required: true, group: "Keperluan" }
        ]
    },

    // ========== SURAT KETERANGAN PENGHASILAN ==========
    {
        kode: "SKPEN",
        nama: "💰 Surat Keterangan Penghasilan",
        template: "templates/SKPEN.html",
        fields: [
            { name: "penghasilan_perbulan", label: "Penghasilan Rata-rata per Bulan", type: "number", placeholder: "Contoh: 3000000", required: true, group: "Data Penghasilan" },
            { name: "sumber_penghasilan", label: "Sumber Penghasilan", type: "text", placeholder: "Contoh: Dagang Sembako, Petani Padi", required: true, group: "Data Penghasilan" },
            { name: "nama_perusahaan", label: "Nama Perusahaan / Nama Usaha", type: "text", placeholder: "Contoh: PT. Maju Jaya / Toko Sembako", required: true, group: "Data Penghasilan" },
            { name: "lama_bekerja", label: "Lama Bekerja / Lama Berusaha", type: "text", placeholder: "Contoh: 5 Tahun", required: true, group: "Data Penghasilan" },
            { name: "keperluan_penghasilan", label: "Keperluan", type: "textarea", placeholder: "Contoh: Pengajuan Beasiswa, Syarat KPR", required: true, group: "Keperluan" }
        ]
    },

    // ========== KARTU KELUARGA SEMENTARA ==========
    {
        kode: "SKKS",
        nama: "📋 Kartu Keluarga Sementara (KKS)",
        template: "templates/SKKS.html",
        fields: [
            { name: "nama_kk", label: "Nama Kepala Keluarga", type: "text", placeholder: "Nama lengkap Kepala Keluarga", required: true, group: "Data Kartu Keluarga" },
            { name: "kks_anggota_list", label: "Daftar Anggota Keluarga", type: "dynamic_array", required: true, group: "Data Anggota Keluarga" },
            { name: "keperluan_kks", label: "Tujuan Pembuatan KKS", type: "text", placeholder: "Contoh: Pengganti KK asli yang hilang/rusak", required: true, group: "Keperluan" }
        ]
    },

    // ========== SURAT KETERANGAN ORANG TUA (YATIM/PIATU/YATIM PIATU) ==========
    {
        kode: "SKOT",
        nama: "👨‍👩‍👧 Surat Keterangan Orang Tua (Yatim/Piatu)",
        template: "templates/SKOT.html",
        fields: [
            { name: "status_anak", label: "Status Anak", type: "select", options: ["Yatim (Ayah meninggal)", "Piatu (Ibu meninggal)", "Yatim Piatu (Keduanya meninggal)"], required: true, group: "Data Status" },
            { name: "nama_ayah", label: "Nama Ayah", type: "text", placeholder: "Nama lengkap ayah (jika masih ada)", required: false, group: "Data Orang Tua" },
            { name: "nik_ayah", label: "NIK Ayah", type: "text", placeholder: "16 digit NIK", maxlength: 16, required: false, group: "Data Orang Tua" },
            { name: "status_ayah", label: "Status Ayah", type: "select", options: ["Masih Hidup", "Meninggal Dunia"], required: true, group: "Data Orang Tua" },
            { name: "nama_ibu", label: "Nama Ibu", type: "text", placeholder: "Nama lengkap ibu (jika masih ada)", required: false, group: "Data Orang Tua" },
            { name: "nik_ibu", label: "NIK Ibu", type: "text", placeholder: "16 digit NIK", maxlength: 16, required: false, group: "Data Orang Tua" },
            { name: "status_ibu", label: "Status Ibu", type: "select", options: ["Masih Hidup", "Meninggal Dunia"], required: true, group: "Data Orang Tua" },
            { name: "tanggal_meninggal_ayah", label: "Tanggal Meninggal Ayah (jika meninggal)", type: "date", required: false, group: "Data Orang Tua" },
            { name: "tanggal_meninggal_ibu", label: "Tanggal Meninggal Ibu (jika meninggal)", type: "date", required: false, group: "Data Orang Tua" },
            { name: "nama_wali", label: "Nama Wali (jika ada)", type: "text", placeholder: "Nama wali yang mengasuh", required: false, group: "Data Wali" },
            { name: "alamat_wali", label: "Alamat Wali", type: "textarea", placeholder: "Alamat wali", required: false, group: "Data Wali" },
            { name: "keperluan_skot", label: "Keperluan", type: "textarea", placeholder: "Contoh: Beasiswa, Bantuan Sosial, Pendaftaran Sekolah", required: true, group: "Keperluan" }
        ]
    },

    // ========== SURAT KETERANGAN BERKELAKUAN BAIK ==========
    {
        kode: "SKBB",
        nama: "🕊️ Surat Keterangan Berkelakuan Baik",
        template: "templates/SKBB.html",
        fields: [
            { name: "keperluan_skbb", label: "Keperluan", type: "textarea", placeholder: "Contoh: Melamar Pekerjaan, Kuliah", required: true, group: "Keperluan" }
        ]
    },

    // ========== SURAT KETERANGAN BELUM MENIKAH ==========
    {
        kode: "SKBM",
        nama: "💍 Surat Keterangan Belum Menikah",
        template: "templates/SKBM.html",
        fields: [
            { name: "keperluan_skbm", label: "Keperluan", type: "textarea", placeholder: "Contoh: Melamar Pekerjaan, Menikah", required: true, group: "Keperluan" }
        ]
    },

    // ========== SURAT KETERANGAN BEDA NAMA ==========
    {
        kode: "SKBN",
        nama: "📝 Surat Keterangan Beda Nama",
        template: "templates/SKBN.html",
        fields: [
            { name: "nama_ktp", label: "Nama di KTP", type: "text", required: true, group: "Data KTP / Dokumen 1" },
            { name: "nik_ktp", label: "NIK di KTP", type: "text", maxlength: 16, required: true, group: "Data KTP / Dokumen 1" },
            { name: "tempat_lahir_ktp", label: "Tempat Lahir di KTP", type: "text", required: true, group: "Data KTP / Dokumen 1" },
            { name: "tanggal_lahir_ktp", label: "Tanggal Lahir di KTP", type: "date", required: true, group: "Data KTP / Dokumen 1" },
            { name: "agama_ktp", label: "Agama di KTP", type: "select", options: ["Islam", "Kristen", "Katolik", "Hindu", "Buddha", "Konghucu"], required: true, group: "Data KTP / Dokumen 1" },
            { name: "jenis_kelamin_ktp", label: "Jenis Kelamin di KTP", type: "select", options: ["Laki-laki", "Perempuan"], required: true, group: "Data KTP / Dokumen 1" },
            { name: "pekerjaan_ktp", label: "Pekerjaan di KTP", type: "text", required: true, group: "Data KTP / Dokumen 1" },
            { name: "jenis_dokumen_lain", label: "Jenis Dokumen Lain (Contoh: KK, Ijazah)", type: "text", required: true, group: "Data Dokumen Lain" },
            { name: "nama_dokumen_lain", label: "Nama di Dokumen Lain", type: "text", required: true, group: "Data Dokumen Lain" },
            { name: "nik_dokumen_lain", label: "NIK / Nomor Dokumen Lain", type: "text", required: true, group: "Data Dokumen Lain" },
            { name: "tempat_lahir_dokumen_lain", label: "Tempat Lahir di Dokumen Lain", type: "text", required: true, group: "Data Dokumen Lain" },
            { name: "tanggal_lahir_dokumen_lain", label: "Tanggal Lahir di Dokumen Lain", type: "date", required: true, group: "Data Dokumen Lain" },
            { name: "agama_dokumen_lain", label: "Agama di Dokumen Lain", type: "select", options: ["Islam", "Kristen", "Katolik", "Hindu", "Buddha", "Konghucu"], required: true, group: "Data Dokumen Lain" },
            { name: "jenis_kelamin_dokumen_lain", label: "Jenis Kelamin di Dokumen Lain", type: "select", options: ["Laki-laki", "Perempuan"], required: true, group: "Data Dokumen Lain" },
            { name: "pekerjaan_dokumen_lain", label: "Pekerjaan di Dokumen Lain", type: "text", required: true, group: "Data Dokumen Lain" },
            { name: "keperluan", label: "Keperluan", type: "textarea", required: true, group: "Keperluan" }
        ]
    },

    // ========== SURAT KETERANGAN KEHILANGAN ==========
    {
        kode: "SKEH",
        nama: "🔍 Surat Keterangan Kehilangan",
        template: "templates/SKEH.html",
        fields: [
            { name: "jenis_dokumen_hilang", label: "Jenis Dokumen Hilang", type: "text", placeholder: "Contoh: KTP, KK, ATM, Buku Tabungan", required: true, group: "Data Kehilangan" },
            { name: "nomor_dokumen_hilang", label: "Nomor Dokumen", type: "text", placeholder: "Contoh: Nomor Rekening/NIK jika ingat", required: false, group: "Data Kehilangan" },
            { name: "tanggal_hilang", label: "Tanggal Kehilangan", type: "date", required: true, group: "Data Kehilangan" },
            { name: "tempat_hilang", label: "Tempat Kehilangan", type: "text", placeholder: "Contoh: Di jalan raya desa", required: true, group: "Data Kehilangan" },
            { name: "kronologi_hilang", label: "Kronologi / Penyebab Kehilangan", type: "textarea", placeholder: "Contoh: Terjatuh saat berkendara", required: true, group: "Data Kehilangan" },
            { name: "keperluan_kehilangan", label: "Keperluan Keterangan Kehilangan", type: "textarea", placeholder: "Untuk lapor ke Polisi / Bank", required: true, group: "Keperluan" }
        ]
    },

    // ========== SURAT KETERANGAN IZIN ==========
    {
        kode: "SKI",
        nama: "🤝 Surat Keterangan Izin",
        template: "templates/SKI.html",
        fields: [
            { name: "nama_pemberi", label: "Nama Pemberi Izin", type: "text", required: true, group: "Pihak Pertama (Pemberi Izin)" },
            { name: "tempat_lahir_pemberi", label: "Tempat Lahir", type: "text", required: true, group: "Pihak Pertama (Pemberi Izin)" },
            { name: "tanggal_lahir_pemberi", label: "Tanggal Lahir", type: "date", required: true, group: "Pihak Pertama (Pemberi Izin)" },
            { name: "warga_negara_pemberi", label: "Warga Negara", type: "text", placeholder: "WNI", required: true, group: "Pihak Pertama (Pemberi Izin)" },
            { name: "agama_pemberi", label: "Agama", type: "select", options: ["Islam", "Kristen", "Katolik", "Hindu", "Buddha", "Konghucu"], required: true, group: "Pihak Pertama (Pemberi Izin)" },
            { name: "pekerjaan_pemberi", label: "Pekerjaan", type: "text", required: true, group: "Pihak Pertama (Pemberi Izin)" },
            { name: "alamat_jalan_pemberi", label: "Alamat / Dusun", type: "text", required: true, group: "Pihak Pertama (Pemberi Izin)" },
            { name: "rt_pemberi", label: "RT", type: "text", required: true, group: "Pihak Pertama (Pemberi Izin)" },
            { name: "rw_pemberi", label: "RW", type: "text", required: true, group: "Pihak Pertama (Pemberi Izin)" },
            { name: "dusun_pemberi", label: "Desa / Kelurahan", type: "text", required: true, group: "Pihak Pertama (Pemberi Izin)" },
            { name: "selaku", label: "Selaku (Hubungan khusus)", type: "select", options: ["Suami", "Istri", "Orang Tua", "Wali"], required: true, group: "Keterangan Izin" },
            { name: "mengizinkan", label: "Bentuk Izin (Diberi Izin Untuk)", type: "text", placeholder: "Contoh: Bekerja di Luar Negeri / Menikah", required: true, group: "Keterangan Izin" },
            { name: "nama_diberi", label: "Nama yang Diberi Izin", type: "text", required: true, group: "Pihak Kedua (Diberi Izin)" },
            { name: "tempat_lahir_diberi", label: "Tempat Lahir", type: "text", required: true, group: "Pihak Kedua (Diberi Izin)" },
            { name: "tanggal_lahir_diberi", label: "Tanggal Lahir", type: "date", required: true, group: "Pihak Kedua (Diberi Izin)" },
            { name: "warga_negara_diberi", label: "Warga Negara", type: "text", placeholder: "WNI", required: true, group: "Pihak Kedua (Diberi Izin)" },
            { name: "agama_diberi", label: "Agama", type: "select", options: ["Islam", "Kristen", "Katolik", "Hindu", "Buddha", "Konghucu"], required: true, group: "Pihak Kedua (Diberi Izin)" },
            { name: "pekerjaan_diberi", label: "Pekerjaan", type: "text", required: true, group: "Pihak Kedua (Diberi Izin)" },
            { name: "alamat_jalan_diberi", label: "Alamat / Dusun", type: "text", required: true, group: "Pihak Kedua (Diberi Izin)" },
            { name: "rt_diberi", label: "RT", type: "text", required: true, group: "Pihak Kedua (Diberi Izin)" },
            { name: "rw_diberi", label: "RW", type: "text", required: true, group: "Pihak Kedua (Diberi Izin)" },
            { name: "dusun_diberi", label: "Desa / Kelurahan", type: "text", required: true, group: "Pihak Kedua (Diberi Izin)" },
            { name: "negara_tujuan", label: "Negara Tujuan (Jika TKI)", type: "text", required: false, group: "Keterangan Pekerjaan TKI" },
            { name: "nama_pptkis", label: "Nama PPTKIS / Perusahaan", type: "text", required: false, group: "Keterangan Pekerjaan TKI" },
            { name: "pekerjaan_tujuan", label: "Pekerjaan / Jabatan", type: "text", required: false, group: "Keterangan Pekerjaan TKI" },
            { name: "masa_kontrak", label: "Masa Kontrak Kerja", type: "text", placeholder: "Contoh: 2 Tahun", required: false, group: "Keterangan Pekerjaan TKI" }
        ]
    },

    // ========== SURAT KETERANGAN PINDAH ==========
    {
        kode: "SKP",
        nama: "🚚 Surat Keterangan Pindah",
        template: "templates/SKP.html",
        fields: [
            { name: "agama_pindah", label: "Agama Pemohon", type: "select", options: ["Islam", "Kristen", "Katolik", "Hindu", "Buddha", "Konghucu"], required: true, group: "Data Pemohon Pindah" },
            { name: "status_perkawinan_pindah", label: "Status Perkawinan", type: "select", options: ["Kawin", "Belum Kawin", "Duda", "Janda"], required: true, group: "Data Pemohon Pindah" },
            { name: "pendidikan_pindah", label: "Pendidikan Terakhir", type: "text", required: true, group: "Data Pemohon Pindah" },
            { name: "pindah_dusun", label: "Pindah ke Dusun/Jalan", type: "text", required: true, group: "Data Alamat Tujuan" },
            { name: "pindah_rt", label: "RT Tujuan", type: "text", required: true, group: "Data Alamat Tujuan" },
            { name: "pindah_rw", label: "RW Tujuan", type: "text", required: true, group: "Data Alamat Tujuan" },
            { name: "pindah_desa", label: "Desa/Kelurahan Tujuan", type: "text", required: true, group: "Data Alamat Tujuan" },
            { name: "pindah_kecamatan", label: "Kecamatan Tujuan", type: "text", required: true, group: "Data Alamat Tujuan" },
            { name: "pindah_kabupaten", label: "Kabupaten/Kota Tujuan", type: "text", required: true, group: "Data Alamat Tujuan" },
            { name: "pindah_provinsi", label: "Provinsi Tujuan", type: "text", required: true, group: "Data Alamat Tujuan" },
            { name: "tanggal_pindah", label: "Tanggal Pindah", type: "date", required: true, group: "Keterangan Pindah" },
            { name: "alasan_pindah", label: "Alasan Pindah", type: "text", placeholder: "Contoh: Pekerjaan, Ikut Suami", required: true, group: "Keterangan Pindah" },
            { name: "jumlah_pengikut", label: "Jumlah Pengikut / Keluarga yang ikut pindah (Orang)", type: "number", required: true, group: "Keterangan Pindah" },
            { name: "pengikut_list", label: "Daftar Pengikut", type: "dynamic_array", required: false, group: "Data Pengikut" }
        ]
    },

    // ========== SURAT KETERANGAN USAHA ==========
    {
        kode: "SKU",
        nama: "🏪 Surat Keterangan Usaha (SKU)",
        template: "templates/SKU.html",
        fields: [
            { name: "nama_usaha", label: "Nama Usaha", type: "text", placeholder: "Contoh: Warung Sembako Berkah", required: true, group: "Data Usaha" },
            { name: "jenis_usaha", label: "Jenis/Bidang Usaha", type: "text", placeholder: "Contoh: Perdagangan, Jasa, Kuliner", required: true, group: "Data Usaha" },
            { name: "alamat_usaha", label: "Alamat Usaha", type: "textarea", placeholder: "Contoh: Jl. Raya Susukan Blok Manis", required: true, group: "Data Usaha" },
            { name: "sejak_tahun", label: "Usaha Berdiri Sejak Tahun", type: "number", placeholder: "Contoh: 2018", required: true, group: "Data Usaha" },
            { name: "keperluan_usaha", label: "Keperluan", type: "textarea", placeholder: "Contoh: Pengajuan Kredit Bank (KUR)", required: true, group: "Keperluan Surat" }
        ]
    },

    // ========== SURAT KUASA ==========
    {
        kode: "SKUASA",
        nama: "✍️ Surat Kuasa Khusus",
        template: "templates/SKUASA.html",
        fields: [
            { name: "nama_penerima_kuasa", label: "Nama Penerima Kuasa", type: "text", required: true, group: "Pihak Penerima Kuasa" },
            { name: "nik_penerima_kuasa", label: "NIK Penerima Kuasa", type: "text", maxlength: 16, required: true, group: "Pihak Penerima Kuasa" },
            { name: "alamat_penerima_kuasa", label: "Alamat Lengkap", type: "textarea", required: true, group: "Pihak Penerima Kuasa" },
            { name: "urusan_kuasa", label: "Diberi Kuasa Untuk Keperluan", type: "textarea", placeholder: "Contoh: Mengambil Bantuan BLT BBM di Kantor Pos", required: true, group: "Materi Kuasa" }
        ]
    },

    // ========== SURAT KETERANGAN UMUM ==========
    {
        kode: "SKUUM",
        nama: "📄 Surat Keterangan Umum",
        template: "templates/SKUUM.html",
        fields: [
            { name: "judul_keterangan", label: "Perihal Keterangan", type: "textarea", placeholder: "Contoh: Adalah benar-benar penduduk Desa Susukan dan lain sebagainya", required: true, group: "Isi Keterangan" },
            { name: "keperluan_keterangan", label: "Keperluan", type: "textarea", required: true, group: "Keperluan Keterangan" }
        ]
    },

    // ========== SURAT PENGANTAR SKCK ==========
    {
        kode: "SPSK",
        nama: "👮 Surat Pengantar SKCK (Polisi)",
        template: "templates/SPSK.html",
        fields: [
            { name: "keperluan_skck", label: "Keperluan SKCK", type: "textarea", placeholder: "Contoh: Melamar Pekerjaan Ke Perusahaan, Pemberkasan CPNS", required: true, group: "Keperluan SKCK" }
        ]
    },

    // ========== SURAT REKOMENDASI NIKAH ==========
    {
        kode: "SRN",
        nama: "💍 Surat Rekomendasi Nikah",
        template: "templates/SRN.html",
        fields: [
            { name: "nama_pria", label: "Nama Calon Suami (Penghadap)", type: "text", required: true, group: "Data Calon Suami" },
            { name: "nik_pria", label: "NIK Calon Suami", type: "text", maxlength: 16, required: true, group: "Data Calon Suami" },
            { name: "tempat_lahir_pria", label: "Tempat Lahir", type: "text", required: true, group: "Data Calon Suami" },
            { name: "tanggal_lahir_pria", label: "Tanggal Lahir", type: "date", required: true, group: "Data Calon Suami" },
            { name: "agama_pria", label: "Agama", type: "select", options: ["Islam", "Kristen", "Katolik", "Hindu", "Buddha", "Konghucu"], required: true, group: "Data Calon Suami" },
            { name: "pekerjaan_pria", label: "Pekerjaan", type: "text", required: true, group: "Data Calon Suami" },
            { name: "alamat_pria", label: "Alamat Lengkap", type: "textarea", required: true, group: "Data Calon Suami" },
            { name: "status_pria", label: "Status (Jejaka/Duda)", type: "select", options: ["Jejaka", "Duda", "Beristri"], required: true, group: "Data Calon Suami" },

            { name: "nama_wanita", label: "Nama Calon Istri", type: "text", required: true, group: "Data Calon Istri" },
            { name: "nik_wanita", label: "NIK Calon Istri", type: "text", maxlength: 16, required: true, group: "Data Calon Istri" },
            { name: "tempat_lahir_wanita", label: "Tempat Lahir", type: "text", required: true, group: "Data Calon Istri" },
            { name: "tanggal_lahir_wanita", label: "Tanggal Lahir", type: "date", required: true, group: "Data Calon Istri" },
            { name: "agama_wanita", label: "Agama", type: "select", options: ["Islam", "Kristen", "Katolik", "Hindu", "Buddha", "Konghucu"], required: true, group: "Data Calon Istri" },
            { name: "pekerjaan_wanita", label: "Pekerjaan", type: "text", required: true, group: "Data Calon Istri" },
            { name: "alamat_wanita", label: "Alamat Lengkap", type: "textarea", required: true, group: "Data Calon Istri" },
            { name: "status_wanita", label: "Status (Perawan/Janda)", type: "select", options: ["Perawan", "Janda"], required: true, group: "Data Calon Istri" },

            { name: "nama_wali", label: "Nama Wali Nikah", type: "text", required: false, group: "Data Pernikahan" },
            { name: "nik_wali", label: "NIK Wali Nikah", type: "text", maxlength: 16, required: false, group: "Data Pernikahan" },
            { name: "hubungan_wali", label: "Hubungan Wali dengan Calon Istri", type: "text", placeholder: "Contoh: Ayah Kandung", required: false, group: "Data Pernikahan" },
            { name: "alamat_wali", label: "Alamat Lengkap Wali", type: "textarea", required: false, group: "Data Pernikahan" },
            { name: "mahar", label: "Mas Kawin / Mahar", type: "text", required: false, group: "Data Pernikahan" },
            { name: "tanggal_nikah", label: "Tanggal Pelaksanaan Akad", type: "date", required: false, group: "Data Pernikahan" },
            { name: "tempat_nikah", label: "Tempat Akad Nikah", type: "text", required: false, group: "Data Pernikahan" },
            { name: "keperluan_nikah", label: "Keperluan Tambahan", type: "textarea", required: false, group: "Data Pernikahan" }
        ]
    }
];

// Data desa (statis, bisa diubah sesuai desa Anda)
const dataDesa = {
    nama_desa: "Susukan",
    nama_kecamatan: "Susukan",
    nama_kabupaten: "Cirebon",
    nama_provinsi: "Jawa Barat",
    kuwu: "SAEFUDIN ADIANSYAH, SE",
    alamat_kantor: "Jl. Ki Bagus Rangin No.01",
    kode_pos: "45166",
    email: "susukanyaman01@gmail.com"
};

// ============================================
// HELPER FUNCTION - Load Template
// ============================================
async function loadTemplate(kodeSurat, formData) {
    try {
        const surat = daftarSurat.find(s => s.kode === kodeSurat);
        if (!surat) {
            console.error('Surat tidak ditemukan:', kodeSurat);
            return '<p>Template tidak ditemukan</p>';
        }

        // Load template HTML
        const response = await fetch(surat.template);
        if (!response.ok) {
            console.error('Error loading template:', response.status);
            return '<p>Template tidak dapat dimuat</p>';
        }

        let html = await response.text();

        // Replace placeholders dengan data
        // Ganti format {{field_name}} dengan nilai dari formData
        for (const [key, value] of Object.entries(formData)) {
            const regex = new RegExp(`{{${key}}}`, 'g');
            html = html.replace(regex, value || '');
        }

        // Replace desa data
        html = html.replace(/{{nama_desa}}/g, dataDesa.nama_desa);
        html = html.replace(/{{nama_kecamatan}}/g, dataDesa.nama_kecamatan);
        html = html.replace(/{{nama_kabupaten}}/g, dataDesa.nama_kabupaten);
        html = html.replace(/{{nama_provinsi}}/g, dataDesa.nama_provinsi);
        html = html.replace(/{{kuwu}}/g, dataDesa.kuwu);
        html = html.replace(/{{alamat_kantor}}/g, dataDesa.alamat_kantor);
        html = html.replace(/{{kode_pos}}/g, dataDesa.kode_pos);
        html = html.replace(/{{email}}/g, dataDesa.email);

        // Replace tanggal dengan format yang jelas jika tidak ada placeholder
        const today = new Date();
        const tanggalHari = today.toLocaleDateString('id-ID', { weekday: 'long' });
        const tanggalLengkap = today.toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });
        html = html.replace(/{{tanggal_hari}}/g, tanggalHari);
        html = html.replace(/{{tanggal_lengkap}}/g, tanggalLengkap);

        return html;
    } catch (error) {
        console.error('Error dalam loadTemplate:', error);
        return '<p>Error loading template</p>';
    }
}

// ============================================
// HELPER FUNCTION - Get Nama Surat
// ============================================
function getNamaSurat(kode) {
    const surat = daftarSurat.find(s => s.kode === kode);
    return surat ? surat.nama.replace(/^[🎉📝🏠🎉🏥🏘️⚰️👪💰👨‍👩‍👧] /, '') : kode;
}
