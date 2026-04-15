// main.js
import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import * as geo from "./geometry.js";

const rl = readline.createInterface({ input, output });

async function runProgram() {
  console.log("=== Program Hitung Luas Bangun Datar ===");
  console.log("1. Persegi");
  console.log("2. Lingkaran");
  console.log("3. Segitiga");

  const choice = await rl.question("\nPilih menu (1-3): ");

  switch (choice) {
    case "1":
      const side = await rl.question("Masukkan panjang sisi: ");
      console.log(`> Luas Persegi: ${geo.calculateSquareArea(Number(side))}`);
      break;

    case "2":
      const radius = await rl.question("Masukkan jari-jari: ");
      const areaCircle = geo.calculateCircleArea(Number(radius));
      console.log(`> Luas Lingkaran: ${areaCircle.toFixed(2)}`);
      break;

    case "3":
      const base = await rl.question("Masukkan alas: ");
      const height = await rl.question("Masukkan tinggi: ");
      console.log(
        `> Luas Segitiga: ${geo.calculateTriangleArea(Number(base), Number(height))}`,
      );
      break;

    default:
      console.log("Pilihan tidak valid.");
  }

  rl.close();
}

runProgram();
