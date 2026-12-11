
const express = require("express");
const multer = require("multer");
const pdfParse = require("pdf-parse");
const cors = require("cors");
const db = require("./db"); // Your MySQL connection (promise based)

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

// Multer for in-memory PDF uploads
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Extract PhonePe transactions from PDF text
// function extractPhonePeTransactions(text) {
//   const transactions = [];
//   const regex = /^([A-Za-z]{3} \d{1,2}, \d{4})\s*\r?\n\s*(\d{1,2}:\d{2}\s*[ap]m)\s*\r?\n\s*(CREDIT|DEBIT)₹([\d,]+)(.*)$/gim;
//   let match;
//   while ((match = regex.exec(text)) !== null) {
//     transactions.push({
//       date: match[1].trim(),
//       time: match[2].trim(),
//       type: match[3].trim(),
//       amount: match[4].replace(/,/g, '').trim(),
//       description: match[5].trim(),
//       category: ""  // to be selected by the user
//     });
//   }
//   return transactions;
// }
function extractPhonePeTransactions(text) {

text = text

  // REMOVE NULL CHARACTERS
  .replace(/\u0000/g, '')

  // fix line breaks
  .replace(/\r/g, '\n')

  // fix times like 0923 am -> 09:23 AM
  .replace(/\b(\d{2})(\d{2})\s*(am|pm)\b/gi,
    (_, h, m, ap) => `${h}:${m} ${ap.toUpperCase()}`)

  // add spaces around DEBIT/CREDIT and ₹
  .replace(/(DEBIT|CREDIT)₹/g, '$1 ₹')

  // add space after amount before Paid/Received
  .replace(/₹([\d,]+)(Paid to|Received from)/g,
    '₹$1 $2')

  // normalize multiple spaces
  .replace(/[ \t]+/g, ' ');

  console.log("CLEANED TEXT:");
  console.log(text.substring(0, 1000));

  const transactions = [];

  const regex =
    /^([A-Za-z]{3} \d{1,2}, \d{4})\s*\r?\n?\s*(\d{1,2}:\d{2}\s*[APMapm]{2})\s*\r?\n?\s*(CREDIT|DEBIT)\s*₹([\d,]+)\s*(.*)$/gim;

  let match;
  console.log(JSON.stringify(text.substring(0, 2000)));
  while ((match = regex.exec(text)) !== null) {

    transactions.push({
      date: match[1].trim(),

      time: match[2].trim(),

      type: match[3].trim(),

      amount: match[4]
        .replace(/,/g, '')
        .trim(),

      description: match[5].trim(),

      category: ""
    });
  }

  console.log("FINAL TRANSACTIONS:");
  console.log(transactions);

  return transactions;
}

// function extractPhonePeTransactions(text) {

//   const transactions = [];

//   // Normalize text
//   text = text.replace(/\r/g, '');
//   text = text.replace(/\n/g, ' ');
//   text = text.replace(/\s+/g, ' ');

//   // Split by date pattern
//   const parts = text.split(/(?=[A-Za-z]{3}\s\d{2},\s\d{4})/g);

//   for (const part of parts) {

//     // Skip junk
//     if (!part.includes("DEBIT") && !part.includes("CREDIT")) {
//       continue;
//     }

//     console.log("PART:", part);

//     // Extract date
//     const dateMatch = part.match(/([A-Za-z]{3}\s\d{2},\s\d{4})/);

//     // Extract time
//     const timeMatch = part.match(/(\d{4}\s*[ap]m|\d{2}:\d{2}\s*[ap]m)/i);

//     // Extract type
//     const typeMatch = part.match(/\b(DEBIT|CREDIT)\b/);

//     // Extract amount
//     const amountMatch = part.match(/₹\s*([\d,]+)/);

//     // Extract description
//     let description = "";

//     if (part.includes("Paid to")) {

//       const descMatch = part.match(/Paid to\s*(.*?)\s*Transaction ID/i);

//       if (descMatch) {
//         description = descMatch[1].trim();
//       }

//     } else if (part.includes("Received from")) {

//       const descMatch = part.match(/Received from\s*(.*?)\s*Transaction ID/i);

//       if (descMatch) {
//         description = descMatch[1].trim();
//       }
//     }

//     if (
//       dateMatch &&
//       timeMatch &&
//       typeMatch &&
//       amountMatch
//     ) {

//       transactions.push({
//         date: dateMatch[1].trim(),
//         time: timeMatch[1].trim(),
//         type: typeMatch[1].trim(),
//         amount: amountMatch[1].replace(/,/g, '').trim(),
//         description,
//         category: ""
//       });
//     }
//   }

//   // Remove duplicates
//   const uniqueTransactions = [];
//   const seen = new Set();

//   for (const txn of transactions) {

//     const key = `${txn.date}-${txn.time}-${txn.amount}-${txn.description}`;

//     if (!seen.has(key)) {
//       seen.add(key);
//       uniqueTransactions.push(txn);
//     }
//   }

//   console.log("FINAL TRANSACTIONS:", uniqueTransactions);

//   return uniqueTransactions;
// }

// PDF upload & parsing endpoint
app.post("/upload", upload.single("pdf"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded." });
    }
    const pdfData = await pdfParse(req.file.buffer);
    console.log("PDF parsed, text length:", pdfData.text.length);
    console.log("Text sample:", pdfData.text.substring(0, 500));

    const transactions = extractPhonePeTransactions(pdfData.text);
    console.log(`Extracted ${transactions.length} transactions`);
    return res.json({ success: true, transactions });
  } catch (err) {
    console.error("Error processing PDF:", err);
    return res.status(500).json({ success: false, message: "Error processing PDF." });
  }
});

// Helper to convert "Feb 19, 2025 01:48 pm" → "2025-02-19"
function formatDate(dateString) {
  const dateObj = new Date(dateString);
  if (isNaN(dateObj.getTime())) {
    console.error("Invalid Date:", dateString);
    return null;
  }
  return dateObj.toISOString().split('T')[0];
}

// Bulk-insert parsed/manual transactions into MySQL using async/await
// app.post("/api/transactions/save", async (req, res) => {
//   try {
//     const { user_id, transactions } = req.body;
//     if (!user_id || !Array.isArray(transactions)) {
//       return res.status(400).json({ success: false, message: "Missing user_id or transactions." });
//     }

//     // Map to [user_id, transaction_date, category, type, amount]
//     const values = transactions.map(txn => [
//       user_id,
//       formatDate(txn.date),
//       txn.category || "Uncategorized",
//       txn.type,
//       txn.amount
//     ]);

//     console.log("Preparing to insert:", values);

//     const query = `
//       INSERT INTO transactions (user_id, transaction_date, category, type, amount)
//       VALUES ?
//     `;
//     // Use await on the promise-based query
//     const [result] = await db.query(query, [values]);

//     return res.json({
//       success: true,
//       message: "Transactions saved successfully!",
//       insertedRows: result.affectedRows
//     });
//   } catch (err) {
//     console.error("Error saving transactions:", err);
//     return res.status(500).json({ success: false, message: "Error saving transactions." });
//   }
// });
app.post("/api/transactions/save", async (req, res) => {

  try {

    const {
      user_id,
      transactions
    } = req.body;

    if (
      !user_id ||
      !Array.isArray(transactions)
    ) {

      return res.status(400).json({
        success: false,
        message:
          "Missing user_id or transactions."
      });
    }

    // Map values

    const values =
      transactions.map((txn) => [

        user_id,

        formatDate(txn.date),

        txn.description || "",

        txn.category ||
        "Uncategorized",

        txn.type,

        txn.amount

      ]);

    console.log(
      "Preparing to insert:",
      values
    );

    const query = `
      INSERT INTO transactions
      (
        user_id,
        transaction_date,
        description,
        category,
        type,
        amount
      )
      VALUES ?
    `;

    const [result] =
      await db.query(
        query,
        [values]
      );

    return res.json({

      success: true,

      message:
        "Transactions saved successfully!",

      insertedRows:
        result.affectedRows

    });

  } catch (err) {

    console.error(
      "Error saving transactions:",
      err
    );

    return res.status(500).json({

      success: false,

      message:
        "Error saving transactions."

    });
  }
});

// GET route to fetch all transactions for a user
app.get("/api/transactions/:user_id", async (req, res) => {
  const { user_id } = req.params;
  try {
    const [transactions] = await db.query("SELECT * FROM transactions WHERE user_id = ?", [user_id]);
    return res.json({ success: true, transactions });
  } catch (err) {
    console.error("Error fetching transactions:", err);
    return res.status(500).json({ success: false });
  }
});
app.delete(
  "/api/transactions/:id",
  async (req, res) => {

    const { id } = req.params;

    try {

      await db.query(
        "DELETE FROM transactions WHERE id = ?",
        [id]
      );

      res.json({
        success: true,
        message:
          "Transaction deleted",
      });

    } catch (error) {

      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Delete failed",
      });
    }
  }
);

app.listen(port, () => {
  console.log(`Transaction server running on http://localhost:${port}`);
});
