import * as fs from "fs/promises";

export class ErrorLogWriter {
  private records: any[] = [];

  public write(record: any): void {
    this.records.push(record);
  }

  public async finalize(): Promise<void> {
    const lines = this.records.map(rec => JSON.stringify(rec)).join("\n");
    await fs.writeFile("output/errors.jsonl", lines ? lines + "\n" : "", "utf-8");
  }
}