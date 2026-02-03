import "dotenv/config";
import express from "express";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

const connection = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(connection);
const prisma = new PrismaClient({ adapter });
const app = express();

app.use(express.json());

app.post("/leave", async (req, res) => {
  let { note } = req.body;

  // Logic to extract the string regardless of input format
  if (typeof note === 'object' && note !== null) {
    note = note.note; // Use the value of the 'note' key
  }

  // Ensure note is a string or fallback to default
  const finalNote = (typeof note === 'string' && note.trim() !== "")
    ? note
    : "[DEPARTURE]";

  try {
    const entry = await prisma.departure.create({
      data: { note: finalNote },
    });
    console.log(`Logged Departure: ${entry.id}`);
    res.json({ status: "Success", entry });
  } catch (e) {
    console.error("Prisma Error:", e);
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
  }
});


app.post("/arrival", async (req, res) => {
  let { note } = req.body;

  // Logic to extract the string regardless of input format
  if (typeof note === 'object' && note !== null) {
    note = note.note; // Use the value of the 'note' key
    console.log(`Note: ${note}`);
  }

  // Ensure note is a string or fallback to default
  const finalNote = (typeof note === 'string' && note.trim() !== "")
    ? note
    : "[ARRIVAL]";

  try {
    const entry = await prisma.arrival.create({
      data: { note: finalNote },
    });
    console.log(`Logged Arrival: ${entry.id}`);
    res.json({ status: "Success", entry });
  } catch (e) {
    console.error("Prisma Error:", e);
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
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server ready at http://localhost:${PORT}`);
});
