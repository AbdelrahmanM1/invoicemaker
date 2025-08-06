'use client';

import React, { forwardRef } from 'react';

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  taxRate: number;
}

export interface InvoiceData {
  invoiceNumber: string;
  companyName: string;
  companyAddress: string;
  companyEmail: string;
  companyPhone: string;

  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  customerAddress?: string;

  invoiceDate: string;
  dueDate: string;
  items: InvoiceItem[];
  currency: string;
  notes?: string;

  taxRate?: number;
  subtotal?: number;
  taxAmount?: number;
  totalAmount: number;
}

const MinimalTemplate = forwardRef<HTMLDivElement, InvoiceData>(({
  invoiceNumber,
  companyName,
  companyAddress,
  companyEmail,
  companyPhone,
  customerName,
  customerEmail,
  customerPhone,
  customerAddress,
  invoiceDate,
  dueDate,
  items,
  currency,
  notes,
}, ref) => {

  // Calculate totals considering individual item tax rates
  const subtotal = items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
  const totalTax = items.reduce((sum, item) => sum + ((item.quantity * item.unitPrice * item.taxRate) / 100), 0);
  const totalAmount = subtotal + totalTax;

  return (
    <div
      ref={ref}
      className="p-8 max-w-3xl mx-auto font-sans text-sm text-gray-800 bg-white border border-gray-300 rounded shadow-md"
    >
      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{companyName}</h1>
          <p>{companyAddress}</p>
          <p>{companyEmail}</p>
          <p>{companyPhone}</p>
        </div>
        <div className="text-right text-sm">
          <p className="font-semibold text-gray-700">Invoice #{invoiceNumber}</p>
          <p>Date: {invoiceDate}</p>
          <p>Due: {dueDate}</p>
        </div>
      </div>

      {/* Billed To */}
      <div className="mb-6">
        <h2 className="text-base font-semibold text-gray-800 mb-1">Billed To:</h2>
        <p>{customerName || 'Unnamed Customer'}</p>
        {customerAddress && <p>{customerAddress}</p>}
        {customerEmail && <p>{customerEmail}</p>}
        {customerPhone && <p>{customerPhone}</p>}
      </div>

      {/* Table */}
      <table className="w-full text-left border-t border-b mb-6">
        <thead>
          <tr className="text-xs uppercase text-gray-600 border-b">
            <th className="py-2">Item</th>
            <th className="py-2 text-right">Qty</th>
            <th className="py-2 text-right">Unit Price</th>
            <th className="py-2 text-right">Tax Rate</th>
            <th className="py-2 text-right">Tax</th>
            <th className="py-2 text-right">Total</th>
          </tr>
        </thead>
        <tbody>
          {items.map(({ id, description, quantity, unitPrice, taxRate }) => {
            const itemSubtotal = quantity * unitPrice;
            const itemTax = (itemSubtotal * taxRate) / 100;
            const itemTotal = itemSubtotal + itemTax;
            
            return (
              <tr key={id} className="border-b last:border-none">
                <td className="py-2">{description}</td>
                <td className="py-2 text-right">{quantity}</td>
                <td className="py-2 text-right">{currency} {unitPrice.toFixed(2)}</td>
                <td className="py-2 text-right">{taxRate}%</td>
                <td className="py-2 text-right">{currency} {itemTax.toFixed(2)}</td>
                <td className="py-2 text-right">{currency} {itemTotal.toFixed(2)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Totals */}
      <div className="text-right text-base space-y-1 mb-4">
        <p>Subtotal: <span className="font-medium">{currency} {subtotal.toFixed(2)}</span></p>
        <p>Total Tax: <span className="font-medium">{currency} {totalTax.toFixed(2)}</span></p>
        <p className="text-lg font-bold">Total: {currency} {totalAmount.toFixed(2)}</p>
      </div>

      {/* Notes */}
      {notes && (
        <div className="mt-6 border-t pt-4 text-gray-700 text-sm">
          <h3 className="font-semibold mb-1">Notes</h3>
          <p>{notes}</p>
        </div>
      )}
    </div>
  );
});

MinimalTemplate.displayName = 'MinimalTemplate';
export default MinimalTemplate;