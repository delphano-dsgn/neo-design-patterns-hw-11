import { AbstractHandler } from "../AbstractHandler";

export class MessageTrimmer extends AbstractHandler {
  protected process(record: any): any {
    if (record.message === undefined || record.message === null) {
      throw new Error("Missing required field 'message'");
    }
    let trimmedMessage = String(record.message).trim();
    if (trimmedMessage.length > 255) {
      trimmedMessage = trimmedMessage.substring(0, 255);
    }
    return { ...record, message: trimmedMessage };
  }
}