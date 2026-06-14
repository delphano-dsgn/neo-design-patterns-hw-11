import * as fs from "fs/promises";

export class RejectedWriter {
  private records: any[] = [];

  public write(original: any, error: string): void {
    this.records.push({ record: original, error });
  }

  public async finalize(): Promise<void> {
    const lines = this.records.map(rec => JSON.stringify(rec)).join("\n");
    await fs.writeFile("output/rejected.jsonl", lines ? lines + "\n" : "", "utf-8");
  }
}