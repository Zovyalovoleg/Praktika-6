import { ArgumentMetadata, BadRequestException, PipeTransform } from '@nestjs/common';

export class TrimPipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    if (typeof value === 'string') {
      return value.trim();
    }
    if (typeof value === 'object' && value !== null) {
      const trimmedObject = {};
      for (const key in value) {
        if (Object.prototype.hasOwnProperty.call(value, key)) {
          trimmedObject[key] = this.transform(value[key], metadata);
        }
      }
      return trimmedObject;
    }
    return value;
  }
}