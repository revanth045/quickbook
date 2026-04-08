import { useState } from "react";
import Layout from "@/components/Layout";
import Header from "@/components/Header";
import { useListBills, useDeleteBill, getListBillsQueryKey } from "@workspace/api-client-react";
import { Search, Plus, MoreHorizontal, Edit, Trash2, CreditCard } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { formatCurrency, formatDate } from "@/lib/utils";
import BillModal from "@/components/BillModal";
import PayBillModal from "@/components/PayBillModal";

const STATUS_MAP: Record<string, string> = {
  paid:      "text-emerald-700 bg-emerald-50 border-emerald-200",
  overdue:   "text-red-600    bg-red-50    border-red-200",
  received:  "text-blue-700   bg-blue-50   border-blue-200",
  cancelled: "text-slate-400  bg-slate-50  border-slate-200",
  draft:     "text-slate-500  bg-slate-50  border-slate-200",
};

const METHOD_LABELS: Record<string, string> = {
  wire_transfer: "Wire",
  ach: "ACH",
  check: "Check",
  cash: "Cash",
};

export default function Bills() {
  const { data: bills, isLoading } = useListBills();
  const deleteBill = useDeleteBill();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [payingBill, setPayingBill] = useState<{ id: number; vendorName: string; total: number } | null>(null);

  const filtered = bills?.filter(b =>
    b.vendorName.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id: number) => {
    if (confirm("Delete this bill?")) {
      deleteBill.mutate({ id }, {
        onSuccess: () => queryClient.invalidateQueries({ queryKey: getListBillsQueryKey() })
      });
    }
  };

  return (
    <Layout>
      <Header title="Bills" subtitle={`${bills?.length ?? 0} total`} />
      <div className="flex-1 overflow-y-auto scrollbar-hide px-5 py-4 flex flex-col gap-4 bg-[hsl(220_25%_97%)]">
        <div className="flex justify-between items-center gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
            <input type="text" placeholder="Search bills by vendor..." value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-lg pl-9 pr-4 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-slate-400 transition-colors" />
          </div>
          <button onClick={() => setShowModal(true)} className="bg-[hsl(224_50%_15%)] text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-[hsl(224_50%_20%)] transition-colors">
            <Plus size={14} /> Create Bill
          </button>
        </div>
        <div className="glass-card overflow-hidden">
          {isLoading ? (
            <div className="p-10 flex justify-center"><div className="animate-spin w-6 h-6 border-2 border-slate-800 border-t-transparent rounded-full" /></div>
          ) : filtered?.length === 0 ? (
            <div className="p-10 text-center text-slate-400 text-sm">No bills found.</div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/70">
                  <th className="px-5 py-3 text-left text-slate-400 font-medium text-[11px] uppercase tracking-wider">Bill #</th>
                  <th className="px-5 py-3 text-left text-slate-400 font-medium text-[11px] uppercase tracking-wider">Vendor</th>
                  <th className="px-5 py-3 text-left text-slate-400 font-medium text-[11px] uppercase tracking-wider">Date</th>
                  <th className="px-5 py-3 text-left text-slate-400 font-medium text-[11px] uppercase tracking-wider">Due Date</th>
                  <th className="px-5 py-3 text-left text-slate-400 font-medium text-[11px] uppercase tracking-wider">Status</th>
                  <th className="px-5 py-3 text-left text-slate-400 font-medium text-[11px] uppercase tracking-wider">Payment</th>
                  <th className="px-5 py-3 text-right text-slate-400 font-medium text-[11px] uppercase tracking-wider">Total</th>
                  <th className="px-5 py-3 w-10" />
                </tr>
              </thead>
              <tbody>
                {filtered?.map(b => (
                  <tr key={b.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors group">
                    <td className="px-5 py-3.5 text-slate-400 font-mono text-xs">BILL-{b.id.toString().padStart(4, "0")}</td>
                    <td className="px-5 py-3.5 text-slate-800 font-medium">{b.vendorName}</td>
                    <td className="px-5 py-3.5 text-slate-500 text-xs">{formatDate(b.createdAt)}</td>
                    <td className="px-5 py-3.5 text-slate-500 text-xs">{formatDate(b.dueDate)}</td>
                    <td className="px-5 py-3.5">
                      <span className={`inline-flex text-[11px] font-semibold px-2 py-0.5 rounded-full border capitalize ${STATUS_MAP[b.status] ?? STATUS_MAP.draft}`}>
                        {b.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-slate-500 text-xs">
                      {(b as any).paymentMethod ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600">
                          {METHOD_LABELS[(b as any).paymentMethod] || (b as any).paymentMethod}
                          {(b as any).checkNumber && <span className="text-slate-400">#{(b as any).checkNumber}</span>}
                        </span>
                      ) : "—"}
                    </td>
                    <td className="px-5 py-3.5 text-slate-800 font-semibold text-right">{formatCurrency(b.total)}</td>
                    <td className="px-5 py-3.5">
                      <DropdownMenu>
                        <DropdownMenuTrigger className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-slate-100 rounded-lg transition-all">
                          <MoreHorizontal size={14} className="text-slate-500" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="bg-white border-slate-200 shadow-lg text-slate-800 min-w-[140px]">
                          {b.status !== "paid" && b.status !== "cancelled" && (
                            <DropdownMenuItem
                              onClick={() => setPayingBill({ id: b.id, vendorName: b.vendorName, total: b.total })}
                              className="gap-2 cursor-pointer text-sm hover:bg-slate-50 focus:bg-slate-50"
                            >
                              <CreditCard size={13} /> Pay Bill
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem className="gap-2 cursor-pointer text-sm hover:bg-slate-50 focus:bg-slate-50"><Edit size={13} /> Edit</DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDelete(b.id)} className="gap-2 text-red-500 cursor-pointer text-sm hover:bg-red-50 focus:bg-red-50 focus:text-red-500"><Trash2 size={13} /> Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
      {showModal && <BillModal onClose={() => setShowModal(false)} />}
      {payingBill && (
        <PayBillModal
          bill={payingBill}
          onClose={() => setPayingBill(null)}
        />
      )}
    </Layout>
  );
}
