import { useState } from "react";
import Layout from "@/components/Layout";
import Header from "@/components/Header";
import {
  useListProducts, useDeleteProduct, getListProductsQueryKey,
} from "@workspace/api-client-react";
import {
  useListInventory, useUpdateInventoryItem, getListInventoryQueryKey,
} from "@workspace/api-client-react";
import { Search, Plus, MoreHorizontal, Edit, Trash2, AlertCircle, CheckCircle2, Boxes } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { formatCurrency } from "@/lib/utils";
import ProductModal from "@/components/ProductModal";

export default function Products() {
  const { data: products, isLoading } = useListProducts();
  const { data: inventory } = useListInventory();
  const deleteProduct = useDeleteProduct();
  const updateInventory = useUpdateInventoryItem();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any | null>(null);

  const inventoryMap = Object.fromEntries(
    (inventory ?? []).map(i => [i.productId, i])
  );

  const filtered = products?.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.sku?.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id: number) => {
    if (confirm("Delete this product?")) {
      deleteProduct.mutate({ id }, {
        onSuccess: () => queryClient.invalidateQueries({ queryKey: getListProductsQueryKey() })
      });
    }
  };

  const handleUpdateStock = (inventoryId: number, currentQty: number) => {
    const newQty = prompt("Update stock quantity:", currentQty.toString());
    if (newQty !== null && !isNaN(Number(newQty))) {
      updateInventory.mutate({ id: inventoryId, data: { quantity: Number(newQty) } }, {
        onSuccess: () => queryClient.invalidateQueries({ queryKey: getListInventoryQueryKey() })
      });
    }
  };

  return (
    <Layout>
      <Header title="Products & Inventory" subtitle={`${products?.length ?? 0} products`} />
      <div className="flex-1 overflow-y-auto scrollbar-hide px-5 py-4 flex flex-col gap-4 bg-[hsl(220_25%_97%)]">
        <div className="flex justify-between items-center gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
            <input type="text" placeholder="Search by name or SKU..." value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-lg pl-9 pr-4 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-slate-400 transition-colors" />
          </div>
          <button onClick={() => setShowModal(true)} className="bg-[hsl(224_50%_15%)] text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-[hsl(224_50%_20%)] transition-colors">
            <Plus size={14} /> Add Product
          </button>
        </div>

        <div className="glass-card overflow-hidden">
          {isLoading ? (
            <div className="p-10 flex justify-center"><div className="animate-spin w-6 h-6 border-2 border-slate-800 border-t-transparent rounded-full" /></div>
          ) : filtered?.length === 0 ? (
            <div className="p-10 text-center text-slate-400 text-sm">No products found.</div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/70">
                  <th className="px-4 py-3 text-left text-slate-400 font-medium text-[11px] uppercase tracking-wider">SKU</th>
                  <th className="px-4 py-3 text-left text-slate-400 font-medium text-[11px] uppercase tracking-wider">Name</th>
                  <th className="px-4 py-3 text-left text-slate-400 font-medium text-[11px] uppercase tracking-wider">Description</th>
                  <th className="px-4 py-3 text-left text-slate-400 font-medium text-[11px] uppercase tracking-wider">Category</th>
                  <th className="px-4 py-3 text-right text-slate-400 font-medium text-[11px] uppercase tracking-wider">Sale Price</th>
                  <th className="px-4 py-3 text-right text-slate-400 font-medium text-[11px] uppercase tracking-wider">Cost Price</th>
                  <th className="px-4 py-3 text-right text-slate-400 font-medium text-[11px] uppercase tracking-wider">In Stock</th>
                  <th className="px-4 py-3 text-left text-slate-400 font-medium text-[11px] uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 w-10" />
                </tr>
              </thead>
              <tbody>
                {filtered?.map(p => {
                  const inv = inventoryMap[p.id];
                  const isInventoryItem = (p as any).isInventoryItem !== false;
                  const isLow = inv && inv.quantity <= inv.reorderPoint;
                  return (
                    <tr key={p.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors group">
                      <td className="px-4 py-3.5 text-slate-400 font-mono text-xs">{p.sku || "—"}</td>
                      <td className="px-4 py-3.5 text-slate-800 font-medium">{p.name}</td>
                      <td className="px-4 py-3.5 text-slate-500 text-xs max-w-[180px] truncate">{(p as any).description || "—"}</td>
                      <td className="px-4 py-3.5">
                        {p.category
                          ? <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full text-xs font-medium">{p.category}</span>
                          : <span className="text-slate-400">—</span>}
                      </td>
                      <td className="px-4 py-3.5 text-slate-800 font-semibold text-right">{formatCurrency(p.salePrice)}</td>
                      <td className="px-4 py-3.5 text-slate-500 text-right">{formatCurrency(p.costPrice)}</td>
                      <td className={`px-4 py-3.5 font-semibold text-right ${isLow ? "text-red-600" : "text-slate-800"}`}>
                        {isInventoryItem && inv != null
                          ? <span>{inv.quantity} <span className="text-slate-400 font-normal text-xs">{inv.unit}</span></span>
                          : <span className="text-slate-400 text-xs">—</span>}
                      </td>
                      <td className="px-4 py-3.5">
                        {!isInventoryItem ? (
                          <span className="text-slate-400 text-xs">Non-inventory</span>
                        ) : !inv ? (
                          <span className="text-slate-400 text-xs">Not tracked</span>
                        ) : isLow ? (
                          <div className="flex items-center gap-1.5 text-red-500 text-xs font-medium">
                            <AlertCircle size={12} /> Low Stock
                          </div>
                        ) : (
                          <div className="flex items-center gap-1.5 text-emerald-600 text-xs font-medium">
                            <CheckCircle2 size={12} /> Optimal
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3.5">
                        <DropdownMenu>
                          <DropdownMenuTrigger className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-slate-100 rounded-lg transition-all">
                            <MoreHorizontal size={14} className="text-slate-500" />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="bg-white border-slate-200 shadow-lg text-slate-800 min-w-[140px]">
                            <DropdownMenuItem onClick={() => setEditingProduct(p)} className="gap-2 cursor-pointer text-sm hover:bg-slate-50 focus:bg-slate-50">
                              <Edit size={13} /> Edit
                            </DropdownMenuItem>
                            {isInventoryItem && inv && (
                              <DropdownMenuItem onClick={() => handleUpdateStock(inv.id, inv.quantity)} className="gap-2 cursor-pointer text-sm hover:bg-slate-50 focus:bg-slate-50">
                                <Boxes size={13} /> Update Stock
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem onClick={() => handleDelete(p.id)} className="gap-2 text-red-500 cursor-pointer text-sm hover:bg-red-50 focus:bg-red-50 focus:text-red-500">
                              <Trash2 size={13} /> Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
      {showModal && <ProductModal onClose={() => setShowModal(false)} />}
      {editingProduct && <ProductModal product={editingProduct} onClose={() => setEditingProduct(null)} />}
    </Layout>
  );
}
