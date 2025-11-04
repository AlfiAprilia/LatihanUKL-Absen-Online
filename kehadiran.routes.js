import express from 'express'
import { 
    absen, 
    RiwayatById,
    getMonthlySummary,
    analyzeAttendance
} from '../controllers/kehadiran.controller.js'



const app = express()

app.post("/attendance", absen)
// app.get("/:Attendence_id", RiwayatById)
app.get('/:id', RiwayatById);
app.get("/attendance/summary/:User_id", getMonthlySummary);
app.post("/attendance/analysis", analyzeAttendance);

export default app