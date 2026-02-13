const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

const jadwal = {
  senin: [
    { jam: "07:00 - 08:00", mapel: "Matematika" },
    { jam: "08:00 - 09:00", mapel: "Bahasa Indonesia" },
  ],
  selasa: [
    { jam: "07:00 - 08:00", mapel: "IPA" },
    { jam: "08:00 - 09:00", mapel: "IPS" },
  ],
};

app.post("/webhook", (req, res) => {
  const hari =
    req.body.queryResult.parameters.hari ||
    new Date().toLocaleDateString("id-ID", { weekday: "long" }).toLowerCase();

  const dataJadwal = jadwal[hari];

  if (dataJadwal) {
    let responseText = `📅 Jadwal hari ${hari}:\n`;
    dataJadwal.forEach((item) => {
      responseText += `⏰ ${item.jam} - ${item.mapel}\n`;
    });

    res.json({
      fulfillmentText: responseText,
    });
  } else {
    res.json({
      fulfillmentText: `Maaf, jadwal hari ${hari} tidak ditemukan.`,
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
