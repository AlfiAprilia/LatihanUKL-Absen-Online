<img width="644" height="602" alt="Screenshot 2025-11-04 164102" src="https://github.com/user-attachments/assets/64bc46c3-6afc-4e88-b624-97e3967f6fc1" />
Endpoint ini digunakan untuk melakukan autentikasi pengguna (login) ke sistem.
Ketika user mengirimkan username dan password, sistem akan memverifikasi data tersebut di database, kemudian menghasilkan token JWT (JSON Web Token) yang dapat digunakan untuk otentikasi di endpoint lainnya.

Username → nama pengguna yang terdaftar di sistem.
Password → kata sandi pengguna.

⚙️ Cara Kerja Program

Menerima Input dari Client
Server menerima Username dan Password dari body request (format JSON).
Mencari Data User di Database
Menggunakan Prisma ORM untuk mencari user berdasarkan Username.
Memverifikasi Password
Password yang dikirim dibandingkan dengan password yang tersimpan di database (biasanya sudah di-hash).
Jika cocok → login berhasil.
Jika tidak cocok → mengembalikan error 401 Unauthorized.
Menghasilkan Token JWT
Jika login sukses, server membuat token JWT menggunakan library jsonwebtoken.
Token ini berisi identitas user (misalnya User_id, Username, dan Role)
Mengirimkan Response
Server mengembalikan response JSON yang berisi:
Status login (success, logged)
Pesan login
Token JWT
Data user (tanpa password jika diinginkan)

<img width="619" height="584" alt="Screenshot 2025-11-04 164823" src="https://github.com/user-attachments/assets/cd0e64d5-3ee1-431d-9857-a0191314d0e3" />
Endpoint ini digunakan untuk menambahkan data user baru ke dalam database.
Data yang dikirim meliputi nama, username, password, dan role pengguna.

Name → Nama lengkap pengguna
Username → Username unik untuk login
Password → Kata sandi pengguna (akan di-hash sebelum disimpan)
role → Peran pengguna, misalnya "Siswa", "Guru", atau "Admin"

⚙️ Cara Kerja Program

Menerima Data dari Client
Server menerima data JSON dari body request.
Hash Password
Password yang dikirim tidak disimpan langsung, melainkan di-hash menggunakan algoritma seperti MD5 atau bcrypt untuk keamanan.
Menyimpan ke Database
Server menggunakan ORM (misalnya Prisma) untuk menambahkan data user baru ke tabel User.
Mengembalikan Response
Setelah data tersimpan, server mengirimkan respons JSON berisi pesan sukses dan detail data user yang baru ditambahkan.

<img width="585" height="566" alt="Screenshot 2025-11-04 165123" src="https://github.com/user-attachments/assets/7d5f1bd5-9f27-4776-9c48-e708cb28ee6f" />
Endpoint ini digunakan untuk mengubah data pengguna yang sudah ada di dalam database berdasarkan User_id.

name → Nama pengguna yang ingin diperbarui
Username → Username baru atau tetap
Password → Password baru (akan di-hash sebelum disimpan)
role → Peran pengguna (misalnya "Siswa", "Guru", atau "Admin")

⚙️ Cara Kerja Program

Server menerima request PUT berisi data user yang ingin diperbarui dan ID user pada URL.
Contoh: /api/user/edit/4
Mengecek keberadaan user di database
Sistem mencari user berdasarkan User_id. Jika tidak ditemukan, akan dikembalikan pesan error.
Melakukan hashing pada password baru
Password di-hash terlebih dahulu agar tidak tersimpan dalam bentuk teks biasa.
Melakukan update data ke database
Mengembalikan response JSON yang berisi pesan sukses dan data user yang sudah diperbarui.

<img width="504" height="415" alt="Screenshot 2025-11-04 165442" src="https://github.com/user-attachments/assets/cf37fcc0-e541-458e-a6cd-e0a4692387de" />
Endpoint ini digunakan untuk mengambil data pengguna tertentu dari database berdasarkan User_id yang dikirim melalui parameter URL.

⚙️ Cara Kerja Program

Client mengirim request GET dengan parameter ID pengguna di URL.
Misalnya: /api/user/2
Server menerima ID tersebut dan mengonversinya menjadi tipe Number, karena Prisma membutuhkan tipe numerik untuk pencarian.
Server menggunakan Prisma ORM untuk mencari data user di tabel User berdasarkan User_id:
Jika data ditemukan, server mengembalikan seluruh informasi user dalam format JSON.
Jika tidak ditemukan, maka akan mengirimkan pesan error "User tidak ditemukan".

<img width="462" height="598" alt="Screenshot 2025-11-04 165644" src="https://github.com/user-attachments/assets/2d5e06e6-44fb-4251-8541-fbe9a230ceb0" />
Endpoint ini digunakan untuk mencatat kehadiran pengguna (presensi) ke dalam database berdasarkan data yang dikirim melalui body request.
Data yang disimpan meliputi: ID pengguna, tanggal kehadiran, waktu, status, dan tanggal akhir (endDate).

⚙️ Cara Kerja Program

Client mengirimkan data presensi berupa User_id, date, time, dan status melalui body request dalam format JSON.
Server menerima request dan menjalankan fungsi handler menggunakan Prisma ORM.
Prisma membuat entri baru ke tabel Attendance dengan data yang dikirim, serta otomatis menambahkan kolom endDate jika diperlukan (biasanya sama dengan date).
Setelah data berhasil disimpan, server mengembalikan respon JSON berisi pesan sukses dan detail data presensi yang baru dicatat.

<img width="388" height="565" alt="Screenshot 2025-11-04 172007" src="https://github.com/user-attachments/assets/a7fd8134-fdb6-4b97-9dab-357addc4eee9" />
Endpoint ini digunakan untuk mengambil data kehadiran (presensi) dari database berdasarkan Attendance_id yang dikirim melalui parameter URL.
Biasanya digunakan untuk melihat detail presensi tertentu.

⚙️ Cara Kerja Program

Client mengirimkan request GET dengan parameter Attendance_id di URL.
Misalnya: /api/hadir/1.
Server menerima parameter dan mengonversinya menjadi tipe Number, karena Prisma membutuhkan tipe numerik untuk pencarian.
Server melakukan pencarian data presensi di tabel Attendance menggunakan Prisma ORM:
Jika data ditemukan, server akan mengembalikan hasilnya dalam format JSON berisi detail presensi seperti tanggal, waktu, status, dan ID pengguna.
Jika tidak ditemukan, server akan mengembalikan pesan error "Presensi tidak ditemukan".

<img width="388" height="558" alt="Screenshot 2025-11-04 172202" src="https://github.com/user-attachments/assets/d3af5ec6-8610-4476-93eb-d74cfb719524" />
Endpoint ini digunakan untuk menampilkan rekapitulasi kehadiran pengguna berdasarkan User_id.
Data yang ditampilkan mencakup jumlah total kehadiran (Hadir), izin (Izin), sakit (Sakit), dan alpa (Alpa) selama periode tertentu atau keseluruhan waktu.

⚙️ Cara Kerja Program

Client mengirim request GET dengan User_id sebagai parameter pada URL.
Contoh: /api/hadir/attendance/summary/5
Server menerima parameter tersebut dan melakukan pencarian semua data presensi dari tabel Attendance yang memiliki User_id sesuai.
Server menghitung total kehadiran berdasarkan status (Hadir, Izin, Sakit, Alpa) menggunakan Prisma ORM.
Hasil rekap disusun dalam format JSON dan dikirim kembali ke client.

<img width="463" height="559" alt="Screenshot 2025-11-04 172346" src="https://github.com/user-attachments/assets/6d330721-6fb5-4613-92ca-95c58c11be57" />
Endpoint ini digunakan untuk menganalisis tingkat kehadiran pengguna berdasarkan peran (Role) dan rentang tanggal tertentu.
Hasilnya berupa total data presensi dan persentase kehadiran selama periode yang diminta.

gte : Tanggal mulai rentang analisis (format YYYY-MM-DD)
lte : Tanggal akhir rentang analisis
Role : Peran pengguna yang ingin dianalisis (contoh: "Siswa" atau "Guru")

⚙️ Cara Kerja Program

Client mengirim request POST dengan body berisi tanggal mulai (gte), tanggal akhir (lte), dan Role.
Server menerima request, lalu melakukan pencarian data presensi di tabel Attendance dengan kondisi:
date berada di antara gte dan lte
Role sesuai dengan parameter yang dikirim
Server menghitung total data kehadiran dan jumlah status "Hadir" untuk kategori tersebut.
Server menghitung persentase kehadiran dengan rumus
Hasil analisis dikembalikan dalam format JSON berisi kategori peran, total data, dan persentase kehadiran.
