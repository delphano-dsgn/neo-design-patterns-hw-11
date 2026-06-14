import { DataRecord } from "../models/DataRecord";
import { AccessLogWriter } from "./writers/AccessLogWriter";
import { TransactionWriter } from "./writers/TransactionWriter";
import { ErrorLogWriter } from "./writers/ErrorLogWriter";
import { RejectedWriter } from "./writers/RejectedWriter";
import * as fs from "fs/promises";

export class ProcessingMediator {
  private accessWriter = new AccessLogWriter();
  private transactionWriter = new TransactionWriter();
  private errorWriter = new ErrorLogWriter();
  private rejectedWriter = new RejectedWriter();

  private loadedCount = 0;
  private successCount = 0;
  private rejectedCount = 0;

  public registerLoad(): void {
    this.loadedCount++;
  }

  public onSuccess(record: DataRecord): void {
    this.successCount++;
    switch (record.type) {
      case "access_log":
        this.accessWriter.write(record);
        break;
      case "transaction":
        this.transactionWriter.write(record);
        break;
      case "system_error":
        this.errorWriter.write(record);
        break;
    }
  }

  public onRejected(original: any, error: string): void {
    this.rejectedCount++;
    this.rejectedWriter.write(original, error);
  }

  public async finalize(): Promise<void> {
    // Автоматично створюємо папку output, якщо її немає
    await fs.mkdir("output", { recursive: true });

    // Паралельно фіналізуємо та записуємо всі файли на диск
    await Promise.all([
      this.accessWriter.finalize(),
      this.transactionWriter.finalize(),
      this.errorWriter.finalize(),
      this.rejectedWriter.finalize()
    ]);

    // Виведення консольного звіту згідно з вимогами ТЗ
    console.log(`[INFO] Завантажено записів: ${this.loadedCount}`);
    console.log(`[INFO] Успішно оброблено: ${this.successCount}`);
    console.log(`[WARN] Відхилено з помилками: ${this.rejectedCount}`);
    console.log(`[INFO] Звіт збережено у директорії output/`);
  }
}