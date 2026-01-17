-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Performance" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "taskName" TEXT NOT NULL,
    "taskDescription" TEXT,
    "assignDate" DATETIME,
    "estimateCompleteDate" DATETIME,
    "completeDate" DATETIME,
    "userId" INTEGER,
    CONSTRAINT "Performance_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Performance" ("assignDate", "completeDate", "estimateCompleteDate", "id", "taskDescription", "taskName", "userId") SELECT "assignDate", "completeDate", "estimateCompleteDate", "id", "taskDescription", "taskName", "userId" FROM "Performance";
DROP TABLE "Performance";
ALTER TABLE "new_Performance" RENAME TO "Performance";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
