import { Pipe, PipeTransform } from '@angular/core';

/**
 * Custom Pipe: CurrencyFormatPipe
 * 
 * Purpose: Formats numbers as currency with dollar sign and decimal places
 * 
 * What is a Pipe?
 * - Pipes are functions that transform data for display in templates
 * - They take an input value and return a transformed output
 * - Built-in examples: DatePipe, CurrencyPipe, UpperCasePipe, LowerCasePipe
 * - Custom pipes: You can create your own for specific formatting needs
 * 
 * Key Concepts:
 * - @Pipe decorator: Marks a class as a pipe with a selector name
 * - PipeTransform interface: Requires implementing a transform() method
 * - transform() method: Contains the logic to transform the input value
 * - Parameters: Can accept additional arguments via pipe syntax (e.g., pipe:arg1:arg2)
 * 
 * Usage in Template:
 * {{ product.price | currencyFormat }}
 * {{ product.price | currencyFormat:'USD' }}
 * {{ product.price | currencyFormat:'EUR':true }}
 * 
 * Template Example:
 * <span>{{ 99.5 | currencyFormat }}</span>  <!-- Output: $99.50 -->
 * <span>{{ 1500 | currencyFormat }}</span>  <!-- Output: $1,500.00 -->
 */
@Pipe({
  name: 'currencyFormat',
  standalone: true
})
export class CurrencyFormatPipe implements PipeTransform {
  /**
   * Transforms a number value into a formatted currency string
   * 
   * @param value - The numeric price value to format
   * @param currency - Optional: Currency symbol (default: '$')
   * @param useCommas - Optional: Whether to add thousand separators (default: true)
   * @returns Formatted currency string
   */
  transform(value: number | string, currency: string = '$', useCommas: boolean = true): string {
    if (value === null || value === undefined) {
      return '';
    }

    // Convert to number if string
    const numValue = typeof value === 'string' ? parseFloat(value) : value;

    if (isNaN(numValue)) {
      return '';
    }

    // Format the number
    let formatted: string;
    
    if (useCommas) {
      // Add thousand separators and 2 decimal places
      formatted = numValue.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });
    } else {
      // Only 2 decimal places, no commas
      formatted = numValue.toFixed(2);
    }

    return `${currency}${formatted}`;
  }
}
