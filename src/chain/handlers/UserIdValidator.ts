import { AbstractHandler } from "../AbstractHandler";

export class UserIdValidator extends AbstractHandler {
  protected process(record: any): any {
    if (record.userId === undefined || record.userId === null || String(record.userId).trim() === "") {
      throw new Error("Invalid userId: field cannot be empty");
    }
    return record;
  }
}