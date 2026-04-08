import { useMemo, useState } from "react";
import { useCreateQuote, useUpdateQuote, useListCustomers, useListTaxRates, getListQuotesQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import Modal, { FormField, FormInput, FormTextarea, SubmitBar } from "./Modal";
import LineItemsEditor, { LineItem, OrderDiscount, calcTotals } from "./LineItemsEditor";
import CustomerModal from "./CustomerModal";
import CustomerCombobox from "./CustomerCombobox";

interface Props { onClose: () => void; initial?: any; }

const todayISO = () => new Date().toISOString().slice(0, 10);
const dateStr = (v: string | null | undefined) => v ? new Date(v).toISOString().slice(0, 10) : "";
const initItems = (raw: any[]): LineItem[] =>
  raw?.length ? raw.map(i => ({ ...i, taxPercent: i.taxPercent ?? 0, discountPercent: i.discountPercent ?? 0 }))
    : [{ description: "", quantity: 1, unitPrice: 0 }];

export default function QuoteModal({ onClose, initial }: Props) {
  const create = useCreateQuote();
  const update = useUpdateQuote();
  const { data: customers } = useListCustomers();
  const { data: taxRates } = useListTaxRates();
  const queryClient = useQueryClient();
  const isEditing = !!initial;

  const [customerId, setCustomerId] = useState(initial?.customerId ? String(initial.customerId) : "");
  const [quoteDate, setQuoteDate] = useState(initial?.createdAt ? dateStr(initial.createdAt) : todayISO());
  const [expiresAt, setExpiresAt] = useState(dateStr(initial?.expiresAt));
  const [salesLead, setSalesLead] = useState(initial?.salesLead ?? "");
  const [notes, setNotes] = useState(initial?.notes ?? "");
  const [items, setItems] = useState<LineItem[]>(initItems(initial?.lineItems ?? []));
  const [orderDiscount, setOrderDiscount] = useState<OrderDiscount | null>(null);
  const [orderTaxPercent, setOrderTaxPercent] = useState<number>(
    (initial?.lineItems as any[])?.[0]?.taxPercent ?? 0
  );
  const [taxHint, setTaxHint] = useState<string | null>(null);
  const [taxExempt, setTaxExempt] = useState(false);
  const [showAddCustomer, setShowAddCustomer] = useState(false);

  const taxRateMap = useMemo(() => {
    const map: Record<string, { rate: number; name: string }> = {};
    for (const r of taxRates ?? []) {
      if (r.region && r.country === "US") map[r.region] = { rate: Number(r.rate), name: r.name };
    }
    return map;
  }, [taxRates]);

  const applyStateTax = (id: string) => {
    const customer = (customers ?? []).find((c: any) => String(c.id) === id);
    const state = (customer as any)?.shippingAddress?.state || (customer as any)?.state;
    const entry = state ? taxRateMap[state] : undefined;
    if (entry !== undefined) { setOrderTaxPercent(entry.rate); setTaxHint(`${state} — ${entry.rate}% (shipping address)`); }
    else { setOrderTaxPercent(0); setTaxHint(null); }
  };

  const handleSelectCustomer = (id: string) => { setCustomerId(id); if (!taxExempt) applyStateTax(id); };
  const handleTaxExemptChange = (exempt: boolean) => {
    setTaxExempt(exempt);
    if (exempt) { setOrderTaxPercent(0); setTaxHint(null); }
    else if (customerId) applyStateTax(customerId);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerId || items.length === 0) return;
    const effectiveTax = taxExempt ? 0 : orderTaxPercent;
    const { orderDiscountAmount } = calcTotals(items, orderDiscount, effectiveTax);
    let finalItems = [...items];
    if (orderDiscountAmount > 0) finalItems = [...items, { description: "Discount", quantity: 1, unitPrice: -orderDiscountAmount }];
    const sanitizedItems = finalItems.map(item => ({ ...item, taxPercent: item.taxPercent ?? 0, discountPercent: item.discountPercent ?? 0 }));

    const payload = {
      customerId: Number(customerId),
      lineItems: sanitizedItems,
      notes: notes || null,
      expiresAt: expiresAt ? new Date(expiresAt).toISOString() : null,
      salesLead: salesLead || null,
      createdAt: quoteDate ? new Date(quoteDate).toISOString() : undefined,
    } as any;

    const onSuccess = () => { queryClient.invalidateQueries({ queryKey: getListQuotesQueryKey() }); onClose(); };

    if (isEditing) update.mutate({ id: initial.id, data: payload }, { onSuccess });
    else create.mutate({ data: payload }, { onSuccess });
  };

  const isPending = isEditing ? update.isPending : create.isPending;

  return (
    <>
      <Modal
        title={isEditing ? "Edit Quote" : "Create Quote"}
        subtitle={isEditing ? `Editing Quote #${initial?.quoteNumber ?? initial?.id}` : "Send a price quote to a customer"}
        onClose={onClose}
        footer={<SubmitBar onClose={onClose} isLoading={isPending} label={isEditing ? "Save Changes" : "Create Quote"} formId="quote-form" />}
      >
        <form id="quote-form" onSubmit={handleSubmit}>
          <div className="px-6 py-4 flex flex-col gap-4">
            <FormField label="Customer" required>
              <CustomerCombobox
                customers={customers ?? []}
                value={customerId}
                onSelect={handleSelectCustomer}
                onAddNew={() => setShowAddCustomer(true)}
                required
              />
              <div className="flex items-center justify-between mt-1.5">
                {taxHint && !taxExempt ? (
                  <p className="text-[11px] text-emerald-600 flex items-center gap-1">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Tax auto-set: {taxHint}
                  </p>
                ) : <span />}
                <label className="flex items-center gap-1.5 cursor-pointer select-none ml-auto">
                  <input type="checkbox" checked={taxExempt} onChange={e => handleTaxExemptChange(e.target.checked)} className="w-3.5 h-3.5 rounded border-slate-300 accent-amber-600" />
                  <span className="text-[11px] font-medium text-amber-700">Tax Exempt</span>
                </label>
              </div>
            </FormField>
            <div className="grid grid-cols-3 gap-3">
              <FormField label="Quote Date">
                <FormInput type="date" value={quoteDate} onChange={e => setQuoteDate(e.target.value)} />
              </FormField>
              <FormField label="Expires At">
                <FormInput type="date" value={expiresAt} onChange={e => setExpiresAt(e.target.value)} />
              </FormField>
              <FormField label="Sales Lead Name">
                <FormInput placeholder="e.g. Jane Doe" value={salesLead} onChange={e => setSalesLead(e.target.value)} />
              </FormField>
            </div>
            <LineItemsEditor
              items={items}
              onChange={setItems}
              orderDiscount={orderDiscount}
              onOrderDiscountChange={setOrderDiscount}
              orderTaxPercent={taxExempt ? 0 : orderTaxPercent}
              onOrderTaxPercentChange={v => { if (!taxExempt) setOrderTaxPercent(v); }}
              taxExempt={taxExempt}
            />
            <FormField label="Notes">
              <FormTextarea placeholder="Any notes for this quote..." value={notes} onChange={e => setNotes(e.target.value)} rows={2} />
            </FormField>
          </div>
        </form>
      </Modal>
      {showAddCustomer && (
        <CustomerModal onClose={() => setShowAddCustomer(false)} onCreated={id => { setCustomerId(String(id)); setShowAddCustomer(false); }} />
      )}
    </>
  );
}
