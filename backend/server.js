import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

function hitungBonus(units) {
    let bonus = 0;

    if (units <= 100) bonus = units * 0.05;
    else if (units <= 500) bonus = (100 * 0.05) + ((units - 100) * 0.1);
    else bonus = (100 * 0.05) + (400 * 0.1) + ((units - 500) * 0.15);

    const totalBonus = units * bonus;
    return {bonusPerUnit: bonus, totalBonus: totalBonus};
}


// Endpoint
app.post('/api/hitung-bonus', (req, res) => {
    const { jumlah } = req.body;

    if (typeof jumlah !== 'number' || jumlah < 0) {
        return res.status(400).json({ error: 'Jumlah harus berupa angka positif.' });
    }

    const result = hitungBonus(jumlah);
    res.json(result);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});