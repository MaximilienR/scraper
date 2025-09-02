import path from "path";
import { fileURLToPath } from "url";
import PDFDocument from "pdfkit";
import fs from "fs";
import * as cheerio from "cheerio";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const scrapeBooks = async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: "URL manquante" });

  try {
    const response = await fetch(url); // fetch natif Node 18+
    const html = await response.text();
    const $ = cheerio.load(html);

    const bookLinks = $("article.product_pod h3 a")
      .map((i, el) => $(el).attr("href"))
      .get()
      .slice(0, 10);

    const produits = [];

    for (const link of bookLinks) {
      const bookUrl = new URL(link, url).href;
      const resp = await fetch(bookUrl);
      const bookHtml = await resp.text();
      const $$ = cheerio.load(bookHtml);

      const nom = $$("h1").text().trim();
      const prix = $$(".price_color").text().trim();
      const description = $$("#product_description").next("p").text().trim();

      produits.push({ nom, prix, description });
    }

    // PDF
    const filePath = path.join(__dirname, "../public", "books.pdf");
    const doc = new PDFDocument({ margin: 30 });
    doc.pipe(fs.createWriteStream(filePath));

    doc.fontSize(18).text("Produits & Prix", { align: "center" }).moveDown(2);

    produits.forEach(p => {
      doc.fontSize(12).text(p.nom, { continued: true, width: 300 });
      doc.text(p.prix, { align: "right" }).moveDown();
      doc.fontSize(12).text(`Description : ${p.description}`).moveDown();
      doc.moveTo(30, doc.y).lineTo(550, doc.y).stroke().moveDown(0.5);
    });

    doc.end();

    doc.on("finish", () => {
      res.json({
        message: "PDF généré",
        nbProduits: produits.length,
        file: "books.pdf",
      });
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
