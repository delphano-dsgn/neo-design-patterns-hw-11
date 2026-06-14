import * as fs from "fs/promises";
import { ProcessingMediator } from "./mediator/ProcessingMediator";
import { buildAccessLogChain } from "./chain/chains/AccessLogChain";
import { buildTransactionChain } from "./chain/chains/TransactionChain";
import { buildSystemErrorChain } from "./chain/chains/SystemErrorChain";

const handlerMap: Record<string, () => any> = {
  access_log: buildAccessLogChain,
  transaction: buildTransactionChain,
  system_error: buildSystemErrorChain,
};

async function main() {
  const mediator = new ProcessingMediator();

  try {
    // Зчитуємо вхідні сирі записи
    const rawData = await fs.readFile("src/data/records.json", "utf-8");
    const records = JSON.parse(rawData) as any[];

    // Будуємо ланцюжки обробників один раз
    const chains: Record<string, any> = {
      access_log: buildAccessLogChain(),
      transaction: buildTransactionChain(),
      system_error: buildSystemErrorChain(),
    };

    for (const record of records) {
      mediator.registerLoad();
      const type = record.type;

      if (!type || !chains[type]) {
        mediator.onRejected(record, `Unknown or missing record type: '${type}'`);
        continue;
      }

      try {
        // Проганяємо запис через відповідний конвеєр валідації/трансформації
        const processedRecord = chains[type].handle(record);
        mediator.onSuccess(processedRecord);
      } catch (err: any) {
        // Ловимо помилки валідації та передаємо їх посереднику
        mediator.onRejected(record, err.message || "Unknown error during processing");
      }
    }

    // Записуємо результати у файли директорії output/
    await mediator.finalize();

  } catch (error: any) {
    console.error(`[FATAL ERROR] Pipeline failed: ${error.message}`);
  }
}

main();