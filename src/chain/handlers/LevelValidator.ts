import { AbstractHandler } from "../AbstractHandler";

export class LevelValidator extends AbstractHandler {
  protected process(record: any): any {
    const validLevels = ["info", "warning", "critical"];
    if (!record.level || !validLevels.includes(record.level)) {
      throw new Error(`Invalid error level: '${record.level}'. Expected one of: ${validLevels.join(", ")}`);
    }
    return record;
  }
}