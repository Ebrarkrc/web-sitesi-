const express = require("express");
const sql = require("mssql");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(bodyParser.json());
app.use(cors());

const config = {
  user: "sa",                  
  password: "1", 
  server: "EBRAR\\MSSQLSERVER",         
  database: "iletisim_project",      
  options: {
    encrypt: false,           
    trustServerCertificate: true
  }
};

app.post("/iletisim", async (req, res) => {
    console.log("Gelen veri:", req.body); 
    try {
        let pool = await sql.connect(config);
        await pool.request()
            .input("Ad", sql.NVarChar, req.body.ad)
            .input("Soyad", sql.NVarChar, req.body.soyad)
            .input("Mail", sql.NVarChar, req.body.mail)
            .input("Mesaj", sql.NVarChar, req.body.mesaj)
            .input("Telefon", sql.NVarChar, req.body.telefon)
            .input("Tarih", sql.DateTime, new Date())
            .query("INSERT INTO IletisimFormu(Ad, Soyad, Mail, Mesaj, Telefon,Tarih) VALUES (@Ad, @Soyad, @Mail, @Mesaj, @Telefon, @Tarih)");

        console.log("Kayıt başarılı");
        res.json({ message: "Form başarıyla kaydedildi!" });
    } catch (err) {
        console.error("SQL Hatası:", err);
        res.status(500).send("Bir hata oluştu: " + err.message);
    }
});

app.listen(3000, () => {
  console.log("API çalışıyor: http://localhost:3000");
});
