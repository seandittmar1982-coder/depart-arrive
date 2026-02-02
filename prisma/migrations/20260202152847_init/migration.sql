-- CreateTable
CREATE TABLE "Departure" (
    "id" TEXT NOT NULL,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "note" TEXT,

    CONSTRAINT "Departure_pkey" PRIMARY KEY ("id")
);
