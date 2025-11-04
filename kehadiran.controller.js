import { PrismaClient } from '@prisma/client';
// import md5 from 'md5';
const prisma = new PrismaClient();

export const RiwayatById = async (req, res) => {
  try {
    const id = Number(req.params.id); // ambil parameter dari URL
    if (!id) return res.status(400).json({ msg: "Attendance_id tidak valid" });

    const result = await prisma.attendance.findUnique({
      where: { Attendance_id: id }
    });

    if (!result) {
      return res.status(404).json({ msg: "Data tidak ditemukan" });
    }

    res.json({ status: "success", data: result });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const absen = async (req, res) => {
    const {User_id, date, endDate, time, status} = req.body;
    try {
        const result = await prisma.attendance.create({
            data: {
                User_id,
                date,
                endDate: endDate || date,
                time,
                status 
            }
        });
        res.status(201).json({
            message: "Presensi berhasil di catat",
            data: result
        })
    } catch (error) {
        res.status(400).json({ message: error.message});
    }
}

// --- [1] Rekap Kehadiran Bulanan ---
export const getMonthlySummary = async (req, res) => {
  try {
    const { User_id } = req.params;

    // Ambil bulan dan tahun saat ini (atau bisa pakai query param)
    const { month } = req.query; // format: MM-YYYY
    const [bulan, tahun] = month ? month.split('-') : [null, null];

    // Filter data attendance sesuai bulan dan user
    const records = await prisma.attendance.findMany({
      where: {
        User_id: parseInt(User_id),
        ...(month && {
          date: {
            contains: `${tahun}-${bulan}` // contoh format date: "2025-11-01"
          }
        })
      },
      select: { status: true }
    });

    // Hitung rekap
    const summary = {
      Hadir: records.filter(r => r.status === 'Hadir').length,
      Izin: records.filter(r => r.status === 'Izin').length,
      Sakit: records.filter(r => r.status === 'Sakit').length,
      Alpa: records.filter(r => r.status === 'Alpa').length
    };

    res.json({
      status: 'success',
      data: {
        user_id: parseInt(User_id),
        month: month || 'All',
        attendance_summary: summary
      }
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};


// --- [2] Analisis Tingkat Kehadiran Berdasarkan Parameter ---
export const analyzeAttendance = async (req, res) => {
  try {
    const { date, endDate, Role } = req.body;

    const records = await prisma.attendance.findMany({
      where: {
        date: {
          gte: date,
          lte: endDate
        }
      },
      include: { user: true }
    });

    const grouped = {};

    for (const r of records) {
      // kalau Role === 'role', pakai role user; kalau tidak, pakai 'Unknown'
      const key = Role === 'role' ? r.user.role : 'Unknown';

      // pastikan objek kategori sudah ada
      if (!grouped[key]) {
        grouped[key] = { Hadir: 0, Izin: 0, Sakit: 0, Alpa: 0, total: 0 };
      }

      // pastikan status cocok dengan enum
      if (grouped[key][r.status] !== undefined) {
        grouped[key][r.status]++;
      }

      grouped[key].total++;
    }

    const result = Object.entries(grouped).map(([key, val]) => {
      const total = val.total || 0;
      const hadir = val.Hadir || 0;
      const presentase = total > 0 ? ((hadir / total) * 100).toFixed(2) + '%' : '0%';
      return {
        kategori: key,
        total,
        presentase_hadir: presentase
      };
    });

    res.json({ status: 'success', data: result });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};
