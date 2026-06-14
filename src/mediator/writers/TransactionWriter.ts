import * as fs from "fs/promises";

export class TransactionWriter {
  private records: any[] = [];

  public write(record: any): void {
    this.records.push(record);
  }

  public async finalize(): Promise<void> {
    let csv = "timestamp,amount,currency\n";
    for (const rec of this.records) {
      csv += `${rec.timestamp},${rec.amount},${rec.currency}\n`;
    }
    await fs.writeFile("output/transactions.csv", csv.trim() + "\n", "utf-8");
  }
}