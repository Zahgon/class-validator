import { ValidationOptions } from '../ValidationOptions';
import { buildMessage, ValidateBy } from '../common/ValidateBy';
import isISO6391Validator from 'validator/lib/isISO6391';

export const IS_ISO6391 = 'isISO6391';

/**
 * Check if the string is a valid [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1) officially assigned language code.
 */
export function isISO6391(value: unknown): boolean {
    throw new Error("STUB");
}

/**
 * Check if the string is a valid [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1) officially assigned language code.
 */
export function IsISO6391(validationOptions?: ValidationOptions): PropertyDecorator {
    throw new Error("STUB");
}
