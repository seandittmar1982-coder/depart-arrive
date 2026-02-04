import "dotenv/config";
import express from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";
import morgan from "morgan";
import chalk from "chalk";
import boxen from "boxen";
const connection = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(connection);
const prisma = new PrismaClient({ adapter });
const app = express();
app.use(morgan("combined"));
app.use(express.json());


function logEntry(type, entry) {
  const message = chalk.green.bold(`Logged ${type}\n  ID: ${entry.id}\n  Timestamp: ${entry.timestamp}\n  Note: ${entry.note}`);
  console.log(boxen(message, { padding: 1, borderColor: "white", borderStyle: "round" }));
}
app.post("/leave", async (req, res) => {
  let { note } = req.body;
  try {
    const entry = await prisma.departure.create({
      data: { note: note },
    });
    logEntry("Departure", entry);
    res.json({ status: "Success", entry });
  } catch (e) {
    console.error(chalk.red.bold("Prisma Error:"), e);
    res.status(500).json({ error: "Failed to login to Neon" });
  }
});

app.get("/leave-history", async (req, res) => {
  try {
    const history = await prisma.departure.findMany({
      orderBy: { timestamp: "desc" },
    });
    res.json(history);
  } catch (e) {
    res.status(500).json({ error: "Could not fetch history" });
    console.error(chalk.red.bold("Prisma Error:"), e);
  }
});


app.post("/arrival", async (req, res) => {
  let { note } = req.body;

  try {
    const entry = await prisma.arrival.create({
      data: { note: note },
    });
    logEntry("Arrival", entry);
    res.json({ status: "Success", entry });
  } catch (e) {
    console.error(chalk.red.bold("Prisma Error:"), e);
    res.status(500).json({ error: "Failed to login to Neon" });
    
  }
});

app.get("/arrival-history", async (req, res) => {
  try {
    const history = await prisma.arrival.findMany({
      orderBy: { timestamp: "desc" },
    });
    res.json(history);
  } catch (e) {
    res.status(500).json({ error: "Could not fetch history" });
    console.error(chalk.red.bold("Prisma Error:"), e);
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(chalk.green.bold(`🚀 Server ready at http://localhost:${PORT}`));

});
