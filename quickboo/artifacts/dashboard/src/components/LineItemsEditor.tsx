import { useState } from "react";
import { Plus, Trash2, Tag, X } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { useListProducts } from "@workspace/api-client-react";
import { UNIT_OPTIONS, UNIT_VALUES } from "@/lib/units";

export interface LineItem {
  productId?: number | null;
  description: string;
  lineDescription?: string;
  sku?: string;
  unit?: string;
  quantity: number;
  unitPrice: number;
  salePrice?: number;
  taxPercent?: number;
  discountPercent?: number;
}

export interface OrderDiscount {
  type: "percent" | "fixed";
  value: number;
}

interface Props {
  items: LineItem[];
  onChange: (items: LineItem[]) => void;
  orderDiscount: OrderDiscount | null;
  onOrderDiscountChange: (d: OrderDiscount | null) => void;
  orderTaxPercent: number;
  onOrderTaxPercentChange: (v: number) => void;
  showProfit?: boolean;
  vendorPricing?: boolean;
  taxExempt?: boolean;
}

function emptyItem(): LineItem {
  return { description: "", quantity: 1, unitPrice: 0, unit: "ea" };
}

export function calcTotals(
  items: LineItem[],
  orderDiscount: OrderDiscount | null = null,
  orderTaxPercent: number = 0
) {
  const subtotal = items.reduce((s, i) => s + i.quantity * i.unitPrice, 0);
  let orderDiscountAmount = 0;
  if (orderDiscount && orderDiscount.value > 0) {
    orderDiscountAmount =
      orderDiscount.type === "percent"
        ? subtotal * (orderDiscount.value / 100)
        : Math.min(orderDiscount.value, subtotal);
  }
  const afterDiscount = subtotal - orderDiscountAmount;
  const taxTotal = afterDiscount * (orderTaxPercent / 100);
  return { subtotal, discountTotal: 0, taxTotal, orderDiscountAmount, total: afterDiscount + taxTotal };
}

const inputCls =
  "w-full rounded-md px-2 py-1.5 text-sm focus:outline-none transition-colors";
const inputStyle = {
  background: "rgba(255,255,255,0.07)",
  border: "1px solid rgba(255,255,255,0.12)",
  color: "#ffffff",
} as React.CSSProperties;

const selectStyle = {
  background: "rgba(30,25,20,0.95)",
  border: "1px solid rgba(255,255,255,0.12)",
  color: "#ffffff",
} as React.CSSProperties;

const COLS = "2fr 55px 88px 90px 75px 24px";

export default function LineItemsEditor({
  items,
  onChange,
  orderDiscount,
  onOrderDiscountChange,
  orderTaxPercent,
  onOrderTaxPercentChange,
  showProfit = false,
  vendorPricing = false,
  taxExempt = false,
}: Props) {
  const { data: products } = useListProducts();
  const [activeDescIdx, setActiveDescIdx] = useState<number | null>(null);

  const addItem = (preset?: Partial<LineItem>) => {
    onChange([...items, { ...emptyItem(), ...preset }]);
  };

  const removeItem = (idx: number) => {
    onChange(items.filter((_, i) => i !== idx));
  };

  const updateItem = (idx: number, field: keyof LineItem, val: string | number) =>
    onChange(
      items.map((item, i) =>
        i === idx ? { ...item, [field]: typeof val === "string" ? val : Number(val) } : item
      )
    );

  const updateItemStr = (idx: number, field: keyof LineItem, val: string) =>
    onChange(items.map((item, i) => (i === idx ? { ...item, [field]: val } : item)));

  const selectProduct = (idx: number, p: any) => {
    const linePrice = vendorPricing
      ? Number(p.costPrice ?? p.salePrice ?? 0)
      : Number(p.salePrice ?? 0);
    const productUnit = p.unit && p.unit.trim() ? p.unit.trim() : "ea";
    onChange(
      items.map((item, i) =>
        i === idx
          ? {
              ...item,
              productId: p.id,
              description: p.name,
              lineDescription: p.description || "",
              sku: p.sku || "",
              unit: productUnit,
              unitPrice: linePrice,
              salePrice: Number(p.salePrice ?? 0),
            }
          : item
      )
    );
    setActiveDescIdx(null);
  };

  const getSuggestions = (desc: string) => {
    const q = desc.toLowerCase().trim();
    const all = products ?? [];
    if (!q) return all.slice(0, 10);
    return all
      .filter(
        (p: any) =>
          p.name.toLowerCase().includes(q) ||
          (p.description ?? "").toLowerCase().includes(q) ||
          (p.sku ?? "").toLowerCase().includes(q)
      )
      .slice(0, 10);
  };

  const resolveUnitOptions = (currentUnit?: string) => {
    if (!currentUnit || UNIT_VALUES.has(currentUnit)) return UNIT_OPTIONS;
    return [{ value: currentUnit, label: `${currentUnit} (custom)` }, ...UNIT_OPTIONS];
  };

  const { subtotal, taxTotal, orderDiscountAmount, total } = calcTotals(
    items,
    orderDiscount,
    orderTaxPercent
  );

  return (
    <div className="flex flex-col gap-3">
      <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "rgba(255,255,255,0.50)" }}>Line Items</span>

      {items.length === 0 && (
        <div
          className="rounded-lg p-4 text-center text-sm"
          style={{ border: "1px dashed rgba(255,255,255,0.18)", color: "rgba(255,255,255,0.40)" }}
        >
          No line items yet — click + below to add one.
        </div>
      )}

      {items.length > 0 && (
        <div className="rounded-xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.10)" }}>
          <div
            className="grid text-[10px] uppercase tracking-wider font-semibold px-3 py-2"
            style={{ gridTemplateColumns: COLS, background: "rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.09)", color: "rgba(255,255,255,0.45)" }}
          >
            <span>Description</span>
            <span className="text-right">Qty</span>
            <span>Unit</span>
            <span className="text-right">Unit Price</span>
            <span className="text-right">Amount</span>
            <span />
          </div>

          {items.map((item, idx) => (
            <div
              key={idx}
              style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
              className="last:border-0"
            >
              {/* Main row */}
              <div
                className="grid items-start gap-1.5 px-3 pt-2.5 pb-1"
                style={{ gridTemplateColumns: COLS }}
              >
                {/* Description + SKU */}
                <div className="relative flex flex-col gap-1">
                  <input
                    className={inputCls}
                    style={inputStyle}
                    placeholder="Description or product name…"
                    value={item.description}
                    onChange={e => {
                      updateItem(idx, "description", e.target.value);
                      setActiveDescIdx(idx);
                    }}
                    onFocus={() => setActiveDescIdx(idx)}
                    onBlur={() => setTimeout(() => setActiveDescIdx(null), 200)}
                  />
                  {/* Product dropdown */}
                  {activeDescIdx === idx && (products ?? []).length > 0 && (
                    <div
                      className="absolute left-0 top-full z-50 w-full rounded-xl shadow-2xl mt-0.5 overflow-hidden"
                      style={{ background: "rgba(20,16,12,0.97)", border: "1px solid rgba(255,255,255,0.14)", backdropFilter: "blur(12px)" }}
                    >
                      {getSuggestions(item.description).length === 0 ? (
                        <p className="text-xs text-center py-3" style={{ color: "rgba(255,255,255,0.40)" }}>No matching products</p>
                      ) : (
                        <div className="max-h-44 overflow-y-auto">
                          {getSuggestions(item.description).map((p: any) => (
                            <button
                              key={p.id}
                              type="button"
                              onMouseDown={e => {
                                e.preventDefault();
                                selectProduct(idx, p);
                              }}
                              className="w-full text-left flex items-center justify-between px-3 py-2 gap-2 transition-colors"
                              style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
                              onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.06)"}
                              onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "transparent"}
                            >
                              <div className="flex flex-col min-w-0">
                                <span className="text-xs font-semibold truncate" style={{ color: "#ffffff" }}>{p.name}</span>
                                {p.sku && <span className="text-[10px] font-mono" style={{ color: "rgba(255,255,255,0.40)" }}>{p.sku}</span>}
                                {p.description && (
                                  <span className="text-[11px] truncate" style={{ color: "rgba(255,255,255,0.40)" }}>{p.description}</span>
                                )}
                              </div>
                              <span className="text-xs font-medium flex-shrink-0" style={{ color: "rgba(255,255,255,0.65)" }}>
                                {formatCurrency(Number(p.salePrice ?? 0))}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                  {/* SKU chip / manual input */}
                  {item.productId ? (
                    item.sku ? (
                      <span
                        className="self-start text-[10px] font-mono px-1.5 py-0.5 rounded leading-none"
                        style={{ color: "rgba(255,255,255,0.45)", background: "rgba(255,255,255,0.08)" }}
                      >
                        SKU: {item.sku}
                      </span>
                    ) : (
                      <input
                        className="text-[11px] rounded px-1.5 py-0.5 focus:outline-none w-32"
                        style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)", color: "rgba(255,255,255,0.65)" }}
                        placeholder="Add SKU…"
                        value={item.sku ?? ""}
                        onChange={e => updateItemStr(idx, "sku", e.target.value)}
                      />
                    )
                  ) : (
                    <input
                      className="text-[11px] rounded px-1.5 py-0.5 focus:outline-none w-32"
                      style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)", color: "rgba(255,255,255,0.65)" }}
                      placeholder="SKU (optional)…"
                      value={item.sku ?? ""}
                      onChange={e => updateItemStr(idx, "sku", e.target.value)}
                    />
                  )}
                </div>

                {/* Qty */}
                <input
                  className={inputCls + " text-right"}
                  style={inputStyle}
                  type="number"
                  min="0.01"
                  step="0.01"
                  placeholder="1"
                  value={item.quantity || ""}
                  onChange={e => updateItem(idx, "quantity", Number(e.target.value))}
                />

                {/* Unit */}
                <select
                  className={inputCls}
                  style={selectStyle}
                  value={item.unit ?? "ea"}
                  onChange={e => updateItemStr(idx, "unit", e.target.value)}
                >
                  {resolveUnitOptions(item.unit).map(u => (
                    <option key={u.value} value={u.value}>{u.value}</option>
                  ))}
                </select>

                {/* Unit Price */}
                <input
                  className={inputCls + " text-right"}
                  style={inputStyle}
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={item.unitPrice || ""}
                  onChange={e => updateItem(idx, "unitPrice", Number(e.target.value))}
                />

                {/* Amount */}
                <span className="text-right text-sm font-medium pr-0.5 pt-1.5 block" style={{ color: "#ffffff" }}>
                  {formatCurrency(item.quantity * item.unitPrice)}
                </span>

                {/* Delete */}
                <button
                  type="button"
                  onClick={() => removeItem(idx)}
                  className="p-1 rounded transition-colors mt-0.5"
                  style={{ color: "rgba(255,255,255,0.25)" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#f87171"; (e.currentTarget as HTMLElement).style.background = "rgba(248,113,113,0.12)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.25)"; (e.currentTarget as HTMLElement).style.background = "transparent"; }}
                >
                  <Trash2 size={13} />
                </button>
              </div>

              {/* Line description sub-row */}
              <div className="px-3 pb-2.5">
                <input
                  className="w-full text-[11px] bg-transparent focus:outline-none pb-0.5 transition-colors"
                  style={{ color: "rgba(255,255,255,0.45)", borderBottom: "1px solid transparent" }}
                  placeholder="Line description (optional)…"
                  value={item.lineDescription ?? ""}
                  onChange={e => updateItemStr(idx, "lineDescription", e.target.value)}
                  onFocus={e => (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.18)"}
                  onBlur={e => (e.currentTarget as HTMLElement).style.borderColor = "transparent"}
                />
              </div>
            </div>
          ))}

          <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }} className="px-3 py-2">
            <button
              type="button"
              onClick={() => addItem()}
              className="flex items-center gap-1.5 text-xs font-semibold transition-colors"
              style={{ color: "rgba(255,255,255,0.40)" }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "#f97316"}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.40)"}
            >
              <Plus size={13} /> Add line item
            </button>
          </div>
        </div>
      )}

      {items.length === 0 && (
        <button
          type="button"
          onClick={() => addItem()}
          className="self-start flex items-center gap-1.5 text-xs font-semibold rounded-lg px-3 py-2 transition-colors"
          style={{ color: "rgba(255,255,255,0.40)", border: "1px dashed rgba(255,255,255,0.18)" }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#f97316"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(249,115,22,0.40)"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.40)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.18)"; }}
        >
          <Plus size={13} /> Add line item
        </button>
      )}

      {items.length > 0 && (
        <div className="flex flex-col gap-2">
          <div
            className="flex flex-col gap-1.5 rounded-xl px-4 py-3 text-sm"
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            <div className="flex justify-between" style={{ color: "rgba(255,255,255,0.60)" }}>
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>

            {!orderDiscount ? (
              <button
                type="button"
                onClick={() => onOrderDiscountChange({ type: "percent", value: 0 })}
                className="self-start flex items-center gap-1 text-[11px] font-semibold transition-colors mt-0.5"
                style={{ color: "rgba(255,255,255,0.35)" }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "#f97316"}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.35)"}
              >
                <Tag size={10} /> Add discount
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-sm flex-1" style={{ color: "rgba(255,255,255,0.60)" }}>Discount</span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0"
                  value={orderDiscount.value || ""}
                  onChange={e => onOrderDiscountChange({ ...orderDiscount, value: Number(e.target.value) })}
                  className="w-20 rounded-md px-2 py-1 text-xs text-right focus:outline-none"
                  style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", color: "#ffffff" }}
                />
                <button
                  type="button"
                  onClick={() =>
                    onOrderDiscountChange({
                      ...orderDiscount,
                      type: orderDiscount.type === "percent" ? "fixed" : "percent",
                    })
                  }
                  className="text-[11px] font-bold rounded px-1.5 py-0.5 min-w-[24px] transition-colors"
                  style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.70)" }}
                >
                  {orderDiscount.type === "percent" ? "%" : "$"}
                </button>
                <span className="text-sm w-20 text-right" style={{ color: "#f87171" }}>
                  {orderDiscountAmount > 0 ? `−${formatCurrency(orderDiscountAmount)}` : "—"}
                </span>
                <button
                  type="button"
                  onClick={() => onOrderDiscountChange(null)}
                  className="transition-colors"
                  style={{ color: "rgba(255,255,255,0.25)" }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "#f87171"}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.25)"}
                >
                  <X size={12} />
                </button>
              </div>
            )}

            {taxExempt ? (
              <div className="flex items-center gap-2">
                <span className="text-sm flex-1" style={{ color: "rgba(255,255,255,0.60)" }}>Tax</span>
                <span
                  className="text-[11px] font-semibold rounded-full px-2 py-0.5"
                  style={{ color: "#fcd34d", background: "rgba(251,191,36,0.15)", border: "1px solid rgba(251,191,36,0.25)" }}
                >
                  Tax Exempt
                </span>
                <span className="text-sm w-20 text-right" style={{ color: "rgba(255,255,255,0.40)" }}>—</span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-sm flex-1" style={{ color: "rgba(255,255,255,0.60)" }}>Tax</span>
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="0.01"
                    placeholder="0"
                    value={orderTaxPercent || ""}
                    onChange={e => onOrderTaxPercentChange(Number(e.target.value))}
                    className="w-20 rounded-md px-2 py-1 text-xs text-right focus:outline-none"
                    style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", color: "#ffffff" }}
                  />
                  <span className="text-xs font-semibold" style={{ color: "rgba(255,255,255,0.45)" }}>%</span>
                </div>
                <span className="text-sm w-20 text-right" style={{ color: "rgba(255,255,255,0.60)" }}>
                  {taxTotal > 0 ? formatCurrency(taxTotal) : "—"}
                </span>
              </div>
            )}

            <div
              className="flex justify-between font-bold pt-2 mt-1"
              style={{ borderTop: "1px solid rgba(255,255,255,0.10)", color: "#ffffff" }}
            >
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>

          {showProfit && (() => {
            const purchaseCost = subtotal;
            const expectedRevenue = items.reduce((s, i) => s + i.quantity * (i.salePrice ?? i.unitPrice), 0);
            const grossProfit = expectedRevenue - purchaseCost;
            const margin = purchaseCost > 0 ? (grossProfit / purchaseCost) * 100 : 0;
            const isPositive = grossProfit >= 0;
            return (
              <div
                className="rounded-xl px-4 py-3 mt-1"
                style={{
                  border: `1px solid ${isPositive ? "rgba(52,211,153,0.25)" : "rgba(248,113,113,0.25)"}`,
                  background: isPositive ? "rgba(52,211,153,0.08)" : "rgba(248,113,113,0.08)",
                }}
              >
                <p className="text-[10px] font-semibold uppercase tracking-wider mb-2" style={{ color: "rgba(255,255,255,0.45)" }}>Profit Estimate</p>
                <div className="flex flex-col gap-1 text-sm">
                  <div className="flex justify-between" style={{ color: "rgba(255,255,255,0.60)" }}>
                    <span>Purchase Cost</span>
                    <span className="font-medium" style={{ color: "rgba(255,255,255,0.80)" }}>{formatCurrency(purchaseCost)}</span>
                  </div>
                  <div className="flex justify-between" style={{ color: "rgba(255,255,255,0.60)" }}>
                    <span>Expected Revenue</span>
                    <span className="font-medium" style={{ color: "rgba(255,255,255,0.80)" }}>{formatCurrency(expectedRevenue)}</span>
                  </div>
                  <div
                    className="flex justify-between font-bold pt-1.5 mt-0.5"
                    style={{
                      borderTop: `1px solid ${isPositive ? "rgba(52,211,153,0.25)" : "rgba(248,113,113,0.25)"}`,
                      color: isPositive ? "#34d399" : "#f87171",
                    }}
                  >
                    <span>Gross Profit</span>
                    <span>{isPositive ? "+" : ""}{formatCurrency(grossProfit)} ({margin.toFixed(1)}%)</span>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}
