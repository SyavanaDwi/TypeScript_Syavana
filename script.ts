interface StudentType {
  nama: string;
  kelas: string;
  nilai: number;
}

const dataSiswa: StudentType[] = [
  {
    nama: "Budi Santoso",
    kelas: "Kelas Reguler Pagi",
    nilai: 93,
  },
  {
    nama: "Siti Rahma",
    kelas: "Kelas Karyawan Malam",
    nilai: 89,
  },
  {
    nama: "Andi Pratama",
    kelas: "Kelas Internasional",
    nilai: 86,
  },
  {
    nama: "Dewi Lestari",
    kelas: "Kelas Akselerasi",
    nilai: 90,
  },
  {
    nama: "Reza Rahadian",
    kelas: "Kelas Online Interaktif",
    nilai: 98,
  },
  {
    nama: "Maya Sofía",
    kelas: "Kelas Keterampilan Masak",
    nilai: 97,
  },
  {
    nama: "Rina Melati",
    kelas: "Kelas Musik Akustik",
    nilai: 89,
  },
  {
    nama: "Doni Setiawan",
    kelas: "Kelas Bahasa Mandarin",
    nilai: 95,
  },
  {
    nama: "Joko Anwar",
    kelas: "Kelas Coding Dasar",
    nilai: 86,
  },
  {
    nama: "Ani Yudhoyono",
    kelas: "Kelas Yoga Pemula",
    nilai: 97,
  },
];

function filterData(): void {
  const filter = document.getElementById("input") as HTMLInputElement | null;
  const filtertext = filter ? filter.value.toLowerCase() : "";

  const filterSiswa = dataSiswa.filter((siswa: StudentType) =>
    siswa.nama.toLowerCase().includes(filtertext),
  );

  const tabel = filterSiswa
    .map((siswa: StudentType, index: number) => {
      return `
    <tr>
        <th scope="row">${index + 1}</th>
        <td>${siswa.nama}</td>
        <td>${siswa.kelas}</td>
        <td>${siswa.nilai}</td>
    </tr>`;
    })
    .join("");

  const dataTabel = document.getElementById("tampilData")!;
  const nilaiTabel = document.getElementById("totalNilai")!;

  dataTabel.innerHTML = tabel;

  if (filterSiswa.length > 0) {
    const nilaiTotal = filterSiswa.reduce(
      (sum: number, siswa: StudentType) => sum + siswa.nilai,
      0,
    );
    const rataNilai = nilaiTotal / filterSiswa.length;

    nilaiTabel.innerHTML = `
    <button
        type="button"
        class="btn text-light"
        style="background-color: #2c3947">
        ${rataNilai.toFixed(2)}  
    </button>`;
  } else {
    dataTabel.innerHTML = `<tr><td colspan="4" style="text-align:center;">Siswa tidak ditemukan</td></tr>`;
    nilaiTabel.innerHTML = `<button
        type="button"
        class="btn text-light"
        style="background-color: #2c3947">
        0
    </button>`;
  }
}
filterData();

export { filterData };
