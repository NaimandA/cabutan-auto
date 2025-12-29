const video = document.getElementById("video");
const result = document.getElementById("result");

// 28 PESERTA
let peserta = [
  "Ali", "Abu", "Ahmad", "Aisyah", "Amin",
  "Farah", "Huda", "Irfan", "Ismail", "Khadijah",
  "Luqman", "Maryam", "Nabila", "Najwa", "Nur",
  "Putri", "Rizal", "Siti", "Sofia", "Syafiq",
  "Zainab", "Hafiz", "Hakim", "Aina", "Danish",
  "Afiq", "Amirah", "Faris"
];

let bolehCabut = true;

// MEDIA PIPE HANDS
const hands = new Hands({
  locateFile: file =>
    `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
});

hands.setOptions({
  maxNumHands: 1,
  minDetectionConfidence: 0.7
});

hands.onResults(results => {
  if (results.multiHandLandmarks && bolehCabut) {
    bolehCabut = false;
    cabutBertuah();
  }
});

// CAMERA
const camera = new Camera(video, {
  onFrame: async () => {
    await hands.send({ image: video });
  },
  width: 640,
  height: 480
});
camera.start();

// CABUTAN
function cabutBertuah() {
  if (peserta.length === 0) {
    result.innerText = "SEMUA HADIAH HABIS 🎊";
    return;
  }

  let count = 0;
  const animasi = setInterval(() => {
    result.innerText =
      peserta[Math.floor(Math.random() * peserta.length)];
    count++;

    if (count > 20) {
      clearInterval(animasi);
      const index = Math.floor(Math.random() * peserta.length);
      const pemenang = peserta[index];
      result.innerText = "🎉 " + pemenang + " 🎉";
      peserta.splice(index, 1);

      // delay sebelum boleh cabut semula
      setTimeout(() => {
        bolehCabut = true;
        result.innerText = "MENUNGGU TANGAN...";
      }, 3000);
    }
  }, 100);
}
