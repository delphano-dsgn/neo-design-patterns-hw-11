import { AbstractHandler } from "../AbstractHandler";

export class IpValidator extends AbstractHandler {
  protected process(record: any): any {
    const ipv4Regex = /^((25[0-5]|2[0-4][0-2]\d|[01]?\d\d?)\.){3}(25[0-5]|2[0-4]\d|[01]?\d\d?)$/;
    if (!record.ip || !ipv4Regex.test(record.ip)) {
      throw new Error(`Invalid IP address format: '${record.ip || 'empty'}'`);
    }
    return record;
  }
}