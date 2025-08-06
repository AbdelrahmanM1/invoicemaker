'use client';

import React, { forwardRef } from 'react';

type InvoiceItem = {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  taxRate: number;
};

type ClassicTemplateProps = {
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
  totalAmount?: number; 
};

const ClassicTemplate = forwardRef<HTMLDivElement, ClassicTemplateProps>(({
  invoiceNumber,
  companyName,
  companyAddress,
  companyEmail,
  companyPhone,
  customerEmail,
  customerPhone,
  customerName,
  customerAddress,
  invoiceDate,
  dueDate,
  items,
  currency,
  notes,
}, ref) => {

  const subtotal = items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
  const totalTax = items.reduce((sum, item) => sum + ((item.quantity * item.unitPrice * item.taxRate) / 100), 0);
  const totalAmount = subtotal + totalTax;

  return (
    <div ref={ref} className="p-6 sm:p-8 bg-white text-gray-800 font-sans rounded-md shadow max-w-4xl mx-auto overflow-x-auto">
      {/* Header */}
      <header className="mb-6">
        <h1 className="text-xl sm:text-2xl font-bold mb-2">Invoice #{invoiceNumber}</h1>
        <div className="text-xs sm:text-sm leading-5">
          <p>{companyName}</p>
          <p>{companyAddress}</p>
          <p>Email: {companyEmail}</p>
          <p>Phone: {companyPhone}</p>
        </div>
      </header>

      {/* Customer */}
      {customerName && (
        <section className="mb-4 sm:mb-6">
          <h2 className="text-base sm:text-lg font-semibold">Bill To:</h2>
          <div className="text-xs sm:text-sm">
            <p>{customerName}</p>
            {customerAddress && <p>{customerAddress}</p>}
            {customerEmail && <p>Email: {customerEmail}</p>}
            {customerPhone && <p>Phone: {customerPhone}</p>}
          </div>
        </section>
      )}

      {/* Dates */}
      <section className="mb-4 sm:mb-6 text-xs sm:text-sm">
        <div className="flex justify-between flex-wrap gap-y-1">
          <p><strong>Invoice Date:</strong> {invoiceDate}</p>
          <p><strong>Due Date:</strong> {dueDate}</p>
        </div>
      </section>

      {/* Items Table */}
      <div className="overflow-x-auto mb-6 sm:mb-8">
        <table className="w-full border-collapse min-w-[600px] text-xs sm:text-sm">
          <thead>
            <tr className="bg-gray-200 text-left">
              <th className="border px-2 sm:px-4 py-1 sm:py-2">Description</th>
              <th className="border px-2 sm:px-4 py-1 sm:py-2">Quantity</th>
              <th className="border px-2 sm:px-4 py-1 sm:py-2">Unit Price</th>
              <th className="border px-2 sm:px-4 py-1 sm:py-2">Tax Rate</th>
              <th className="border px-2 sm:px-4 py-1 sm:py-2">Tax Amount</th>
              <th className="border px-2 sm:px-4 py-1 sm:py-2">Total</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => {
              const itemSubtotal = item.quantity * item.unitPrice;
              const itemTax = (itemSubtotal * item.taxRate) / 100;
              const itemTotal = itemSubtotal + itemTax;
              
              return (
                <tr key={item.id}>
                  <td className="border px-2 sm:px-4 py-1 sm:py-2">{item.description}</td>
                  <td className="border px-2 sm:px-4 py-1 sm:py-2">{item.quantity}</td>
                  <td className="border px-2 sm:px-4 py-1 sm:py-2">{item.unitPrice.toFixed(2)} {currency}</td>
                  <td className="border px-2 sm:px-4 py-1 sm:py-2">{item.taxRate}%</td>
                  <td className="border px-2 sm:px-4 py-1 sm:py-2">{itemTax.toFixed(2)} {currency}</td>
                  <td className="border px-2 sm:px-4 py-1 sm:py-2">{itemTotal.toFixed(2)} {currency}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Notes */}
      {notes && (
        <section className="mb-4 sm:mb-6 text-xs sm:text-sm">
          <h3 className="font-semibold mb-1">Notes</h3>
          <p>{notes}</p>
        </section>
      )}

      {/* Totals */}
      <footer className="text-right mt-4 sm:mt-6 text-xs sm:text-sm space-y-1">
        <p>Subtotal: <span className="font-medium">{subtotal.toFixed(2)} {currency}</span></p>
        <p>Total Tax: <span className="font-medium">{totalTax.toFixed(2)} {currency}</span></p>
        <h2 className="text-lg sm:text-xl font-bold mt-2">Total: {totalAmount.toFixed(2)} {currency}</h2>
      </footer>
    </div>
  );
});

ClassicTemplate.displayName = 'ClassicTemplate';
export default ClassicTemplate;