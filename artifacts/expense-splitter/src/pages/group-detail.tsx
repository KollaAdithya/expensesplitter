import {
  useGetGroup, useListExpenses, useListParticipants, useGetBalances,
  useGetGroupSummary, useAddParticipant, useRemoveParticipant,
  useCreateExpense, useUpdateExpense, useDeleteExpense, useDeleteGroup,
  useListPayments, useRecordPayment, useDeletePayment,
  useListActivity, useListComments, useAddComment, useDeleteComment,
  useGetGroupTrends, usePatchGroup, useGetGroupInvite, useArchiveGroup, useUnarchiveGroup,
  getGetGroupQueryKey,
  getListParticipantsQueryKey, getListExpensesQueryKey, getGetBalancesQueryKey,
  getGetGroupSummaryQueryKey, getListGroupsQueryKey, getListPaymentsQueryKey,
  getListActivityQueryKey, getListCommentsQueryKey,
} from "@workspace/api-client-react";
import { useParams, useLocation } from "wouter";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import {
  ArrowLeft, UserPlus, Trash2, Plus, ArrowRight, UserMinus, Settings,
  AlertCircle, Receipt, Pencil, Download, MessageCircle, Search,
  Filter, X, ChevronDown, ChevronUp, Handshake, Activity, CreditCard,
  Link2, Copy, Check, Archive, Camera, ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { format } from "date-fns";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  PieChart, Pie, Cell, Legend,
} from "recharts";
import { useUpload } from "@workspace/object-storage-web";

const CURRENCIES = ["USD","EUR","GBP","JPY","CAD","AUD","INR","MXN","BRL","SGD","CHF","HKD","KRW","SEK","NOK","DKK","NZD","ZAR","AED","THB"] as const;
const CURRENCY_SYMBOLS: Record<string, string> = { USD:"$", EUR:"€", GBP:"£", JPY:"¥", CAD:"CA$", AUD:"A$", INR:"₹", MXN:"MX$", BRL:"R$", SGD:"S$", CHF:"Fr", HKD:"HK$", KRW:"₩", SEK:"kr", NOK:"kr", DKK:"kr", NZD:"NZ$", ZAR:"R", AED:"د.إ", THB:"฿" };
function fmtAmount(amount: number, currency?: string | null): string {
  const c = currency ?? "USD";
  const sym = CURRENCY_SYMBOLS[c] ?? c + " ";
  const decimals = ["JPY","KRW"].includes(c) ? 0 : 2;
  return `${sym}${amount.toFixed(decimals)}`;
}

const CATEGORIES = ["Food", "Transport", "Accommodation", "Entertainment", "Shopping", "Utilities", "Other"];

const CATEGORY_EMOJI: Record<string, string> = {
  Food: "🍔", Transport: "🚗", Accommodation: "🏠", Entertainment: "🎉",
  Shopping: "🛍️", Utilities: "💡", Other: "📦",
};

type SplitType = "equal" | "exact" | "percentage";

interface ExpenseFormData {
  desc: string;
  amount: string;
  paidById: string;
  category: string;
  splitAmong: number[];
  splitType: SplitType;
  splitAmounts: Record<string, string>;
  notes: string;
  expenseDate: string;
  recurrence: string;
  receiptUrl: string;
}

const todayISO = () => new Date().toISOString().slice(0, 10);

const defaultForm = (): ExpenseFormData => ({
  desc: "", amount: "", paidById: "", category: "Food",
  splitAmong: [], splitType: "equal", splitAmounts: {}, notes: "",
  expenseDate: todayISO(), recurrence: "none", receiptUrl: "",
});

// ── Comments section per expense ──────────────────────────────────────────────

function CommentsSection({ groupId, expenseId, authorNameDefault }: { groupId: number; expenseId: number; authorNameDefault: string }) {
  const queryClient = useQueryClient();
  const { data: comments } = useListComments(groupId, expenseId, { query: { enabled: true } });
  const addComment = useAddComment();
  const deleteComment = useDeleteComment();
  const [text, setText] = useState("");
  const [author, setAuthor] = useState(authorNameDefault);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || !author.trim()) return;
    addComment.mutate(
      { groupId, expenseId, data: { authorName: author, text } },
      {
        onSuccess: () => {
          setText("");
          queryClient.invalidateQueries({ queryKey: getListCommentsQueryKey(groupId, expenseId) });
        },
      }
    );
  };

  return (
    <div className="border-t pt-4 mt-4 space-y-3">
      <p className="text-sm font-semibold text-muted-foreground">Comments ({comments?.length ?? 0})</p>
      {comments?.map(c => (
        <div key={c.id} className="flex gap-2 items-start group/comment">
          <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center text-xs font-bold shrink-0">
            {c.authorName.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 bg-muted/50 rounded-lg px-3 py-2">
            <p className="text-xs font-semibold text-foreground">{c.authorName}</p>
            <p className="text-sm">{c.text}</p>
            <p className="text-xs text-muted-foreground mt-1">{format(new Date(c.createdAt), "MMM d, h:mm a")}</p>
          </div>
          <Button
            variant="ghost" size="icon"
            className="h-6 w-6 text-muted-foreground hover:text-destructive opacity-0 group-hover/comment:opacity-100 shrink-0"
            onClick={() => deleteComment.mutate({ groupId, expenseId, commentId: c.id }, {
              onSuccess: () => queryClient.invalidateQueries({ queryKey: getListCommentsQueryKey(groupId, expenseId) }),
            })}
          >
            <X className="w-3 h-3" />
          </Button>
        </div>
      ))}
      <form onSubmit={handleAdd} className="flex flex-col gap-2 pt-1">
        <div className="flex gap-2">
          <Input placeholder="Your name" value={author} onChange={e => setAuthor(e.target.value)} className="h-8 text-sm w-32 shrink-0" />
          <Input placeholder="Add a comment…" value={text} onChange={e => setText(e.target.value)} className="h-8 text-sm flex-1" />
          <Button type="submit" size="sm" className="h-8 shrink-0" disabled={addComment.isPending || !text.trim()}>Post</Button>
        </div>
      </form>
    </div>
  );
}

// ── Expense card ──────────────────────────────────────────────────────────────

function ExpenseCard({
  expense, groupId, currency, onEdit, onDelete,
}: {
  expense: any; groupId: number; currency?: string | null; onEdit: (e: any) => void; onDelete: (id: number) => void;
}) {
  const [showComments, setShowComments] = useState(false);

  return (
    <Card className="hover:shadow-sm transition-shadow overflow-hidden">
      <CardContent className="p-4 sm:p-5">
        <div className="flex justify-between items-start gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className="hidden sm:flex w-12 h-12 rounded-full bg-primary/10 text-primary items-center justify-center text-xl shrink-0">
              {CATEGORY_EMOJI[expense.category] ?? "📦"}
            </div>
            <div className="min-w-0">
              <p className="font-bold text-lg mb-1 truncate">{expense.description}</p>
              <div className="flex flex-wrap items-center text-sm text-muted-foreground gap-2">
                <span>Paid by <span className="font-medium text-foreground">{expense.paidByName}</span></span>
                <span className="w-1 h-1 rounded-full bg-border shrink-0" />
                <Badge variant="secondary" className="text-xs font-medium">{expense.category}</Badge>
                {expense.splitType !== "equal" && (
                  <Badge variant="outline" className="text-xs capitalize">{expense.splitType}</Badge>
                )}
              </div>
              {expense.notes && <p className="text-xs text-muted-foreground mt-1 italic">{expense.notes}</p>}
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {expense.receiptUrl && (
              <a href={expense.receiptUrl} target="_blank" rel="noopener noreferrer" title="View receipt">
                <img src={expense.receiptUrl} alt="Receipt" className="w-10 h-10 object-cover rounded border hover:opacity-80 transition-opacity" />
              </a>
            )}
            <div className="text-right">
              <div className="font-bold text-xl">{fmtAmount(expense.amount, currency)}</div>
              <div className="text-xs text-muted-foreground">{format(new Date(expense.createdAt), "MMM d")}</div>
            </div>
            <div className="flex flex-col gap-1">
              <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground" onClick={() => onEdit(expense)}>
                <Pencil className="w-3.5 h-3.5" />
              </Button>
              <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10" onClick={() => onDelete(expense.id)}>
                <Trash2 className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        </div>

        <button
          className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
          onClick={() => setShowComments(v => !v)}
        >
          <MessageCircle className="w-3.5 h-3.5" />
          {showComments ? "Hide comments" : "Show comments"}
          {showComments ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
        </button>

        {showComments && (
          <CommentsSection groupId={groupId} expenseId={expense.id} authorNameDefault={expense.paidByName} />
        )}
      </CardContent>
    </Card>
  );
}

// ── Expense form dialog (add & edit) ─────────────────────────────────────────

function ExpenseDialog({
  open, onOpenChange, participants, groupId, currency, initialData, onSuccess,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  participants: any[];
  groupId: number;
  currency?: string | null;
  initialData?: any;
  onSuccess: () => void;
}) {
  const isEditing = !!initialData;
  const createExpense = useCreateExpense();
  const updateExpense = useUpdateExpense();

  const [form, setForm] = useState<ExpenseFormData>(() =>
    initialData
      ? {
          desc: initialData.description,
          amount: initialData.amount.toString(),
          paidById: initialData.paidById.toString(),
          category: initialData.category,
          splitAmong: initialData.splitAmong ?? [],
          splitType: initialData.splitType ?? "equal",
          splitAmounts: Object.fromEntries(
            Object.entries(initialData.splitAmounts ?? {}).map(([k, v]) => [k, String(v)])
          ),
          notes: initialData.notes ?? "",
          expenseDate: initialData.expenseDate ?? todayISO(),
          recurrence: initialData.recurrence ?? "none",
          receiptUrl: initialData.receiptUrl ?? "",
        }
      : defaultForm()
  );

  const setField = <K extends keyof ExpenseFormData>(k: K, v: ExpenseFormData[K]) =>
    setForm(prev => ({ ...prev, [k]: v }));

  const { uploadFile, isUploading, progress } = useUpload({
    onSuccess: (res) => setField("receiptUrl", `/api/storage/objects${res.objectPath}`),
  });

  const toggleSplit = (id: number, checked: boolean) => {
    setField("splitAmong", checked ? [...form.splitAmong, id] : form.splitAmong.filter(x => x !== id));
  };

  const isPending = createExpense.isPending || updateExpense.isPending;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.desc || !form.amount || !form.paidById) return;

    const selectedSplit = form.splitAmong.length > 0 ? form.splitAmong : participants.map(p => p.id);
    const splitAmountsNum = Object.fromEntries(
      Object.entries(form.splitAmounts).map(([k, v]) => [k, parseFloat(v) || 0])
    );

    const data = {
      description: form.desc,
      amount: parseFloat(form.amount),
      paidById: parseInt(form.paidById),
      splitAmong: selectedSplit,
      splitType: form.splitType,
      splitAmounts: splitAmountsNum,
      category: form.category,
      notes: form.notes || undefined,
      expenseDate: form.expenseDate || undefined,
      recurrence: form.recurrence as "none" | "weekly" | "monthly",
      receiptUrl: form.receiptUrl || undefined,
    };

    if (isEditing) {
      updateExpense.mutate({ groupId, expenseId: initialData.id, data }, { onSuccess });
    } else {
      createExpense.mutate({ groupId, data }, { onSuccess });
    }
  };

  const amtNum = parseFloat(form.amount) || 0;
  const selectedSplit = form.splitAmong.length > 0 ? form.splitAmong : participants.map(p => p.id);

  return (
    <Dialog open={open} onOpenChange={v => { onOpenChange(v); if (!v && !isEditing) setForm(defaultForm()); }}>
      <DialogContent className="sm:max-w-[540px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Edit Expense" : "Add a new expense"}</DialogTitle>
          <DialogDescription>
            {isEditing ? "Update the expense details below." : "Enter the details of the expense and how it should be split."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-5 py-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Description</Label>
              <Input placeholder="Dinner at Joe's" value={form.desc} onChange={e => setField("desc", e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label>Amount ($)</Label>
              <Input type="number" step="0.01" min="0.01" placeholder="45.50" value={form.amount} onChange={e => setField("amount", e.target.value)} required />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Who paid?</Label>
              <Select value={form.paidById} onValueChange={v => setField("paidById", v)} required>
                <SelectTrigger><SelectValue placeholder="Select member" /></SelectTrigger>
                <SelectContent>
                  {participants.map(p => <SelectItem key={p.id} value={p.id.toString()}>{p.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Category</Label>
              <Select value={form.category} onValueChange={v => setField("category", v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map(c => <SelectItem key={c} value={c}>{CATEGORY_EMOJI[c]} {c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Split Type</Label>
            <div className="flex gap-2">
              {(["equal", "exact", "percentage"] as SplitType[]).map(t => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setField("splitType", t)}
                  className={`flex-1 py-2 text-sm rounded-lg border font-medium transition-colors capitalize ${form.splitType === t ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border hover:bg-muted"}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <Label>Split among</Label>
            <div className="space-y-2 bg-muted/40 p-3 rounded-lg">
              {participants.map(p => (
                <div key={p.id} className="flex items-center gap-3">
                  <Checkbox
                    id={`sp-${p.id}`}
                    checked={form.splitAmong.includes(p.id)}
                    onCheckedChange={c => toggleSplit(p.id, c as boolean)}
                  />
                  <Label htmlFor={`sp-${p.id}`} className="flex-1 font-medium cursor-pointer">{p.name}</Label>
                  {form.splitType !== "equal" && selectedSplit.includes(p.id) && (
                    <div className="flex items-center gap-1">
                      <Input
                        type="number" step="0.01" min="0"
                        placeholder={form.splitType === "percentage" ? "%" : "$"}
                        value={form.splitAmounts[p.id.toString()] ?? ""}
                        onChange={e => setField("splitAmounts", { ...form.splitAmounts, [p.id.toString()]: e.target.value })}
                        className="h-7 w-20 text-sm"
                      />
                      <span className="text-xs text-muted-foreground">
                        {form.splitType === "percentage" ? "%" : "$"}
                        {form.splitType === "percentage" && form.splitAmounts[p.id.toString()] &&
                          ` = ${fmtAmount((parseFloat(form.splitAmounts[p.id.toString()]) / 100) * amtNum, currency)}`}
                      </span>
                    </div>
                  )}
                </div>
              ))}
              {participants.length === 0 && <p className="text-sm text-muted-foreground italic">No members yet.</p>}
            </div>
            {form.splitType === "equal" && selectedSplit.length > 0 && amtNum > 0 && (
              <p className="text-xs text-muted-foreground">Each pays {fmtAmount(amtNum / selectedSplit.length, currency)}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Date</Label>
              <Input
                type="date"
                value={form.expenseDate}
                onChange={e => setField("expenseDate", e.target.value)}
                max={todayISO()}
                className="text-sm"
              />
            </div>
            <div className="space-y-2">
              <Label>Repeats</Label>
              <Select value={form.recurrence} onValueChange={v => setField("recurrence", v)}>
                <SelectTrigger className="text-sm"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">One-time</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label>Notes (Optional)</Label>
            <Textarea placeholder="Any notes…" value={form.notes} onChange={e => setField("notes", e.target.value)} className="resize-none h-9 text-sm" />
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-1.5"><Camera className="w-3.5 h-3.5" />Receipt (Optional)</Label>
            {form.receiptUrl ? (
              <div className="flex items-center gap-2 p-2 border rounded-md bg-muted/40">
                <img src={form.receiptUrl} alt="Receipt" className="w-10 h-10 object-cover rounded border" />
                <span className="text-xs text-muted-foreground flex-1 truncate">Receipt attached</span>
                <a href={form.receiptUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground"><ExternalLink className="w-3.5 h-3.5" /></a>
                <button type="button" onClick={() => setField("receiptUrl", "")} className="text-muted-foreground hover:text-destructive"><X className="w-3.5 h-3.5" /></button>
              </div>
            ) : (
              <div className="relative">
                <input
                  type="file"
                  accept="image/*"
                  id="receipt-upload"
                  className="sr-only"
                  disabled={isUploading}
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (file) await uploadFile(file);
                    e.target.value = "";
                  }}
                />
                <label
                  htmlFor="receipt-upload"
                  className="flex items-center gap-2 w-full cursor-pointer border border-dashed rounded-md px-3 py-2 text-sm text-muted-foreground hover:border-primary hover:text-primary transition-colors"
                >
                  <Camera className="w-4 h-4 shrink-0" />
                  {isUploading ? `Uploading… ${progress}%` : "Click to attach a photo"}
                </label>
                {isUploading && (
                  <div className="mt-1 h-1 w-full bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary transition-all duration-300" style={{ width: `${progress}%` }} />
                  </div>
                )}
              </div>
            )}
          </div>

          <Button type="submit" className="w-full" size="lg" disabled={isPending || isUploading}>
            {isPending ? (isEditing ? "Saving…" : "Adding…") : (isEditing ? "Save Changes" : "Add Expense")}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ── Record Payment dialog ────────────────────────────────────────────────────

function PaymentDialog({ groupId, participants, onSuccess }: { groupId: number; participants: any[]; onSuccess: () => void }) {
  const [open, setOpen] = useState(false);
  const [fromId, setFromId] = useState("");
  const [toId, setToId] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const recordPayment = useRecordPayment();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fromId || !toId || !amount) return;
    recordPayment.mutate(
      { groupId, data: { fromId: parseInt(fromId), toId: parseInt(toId), amount: parseFloat(amount), note: note || undefined } },
      {
        onSuccess: () => {
          setOpen(false);
          setFromId(""); setToId(""); setAmount(""); setNote("");
          onSuccess();
        },
      }
    );
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2">
          <Handshake className="w-4 h-4" />
          Record Payment
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[420px]">
        <DialogHeader>
          <DialogTitle>Record a Payment</DialogTitle>
          <DialogDescription>Log a direct payment to settle a debt.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>From (payer)</Label>
              <Select value={fromId} onValueChange={setFromId} required>
                <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>
                  {participants.filter(p => p.id.toString() !== toId).map(p => (
                    <SelectItem key={p.id} value={p.id.toString()}>{p.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>To (receiver)</Label>
              <Select value={toId} onValueChange={setToId} required>
                <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>
                  {participants.filter(p => p.id.toString() !== fromId).map(p => (
                    <SelectItem key={p.id} value={p.id.toString()}>{p.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label>Amount ($)</Label>
            <Input type="number" step="0.01" min="0.01" placeholder="20.00" value={amount} onChange={e => setAmount(e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label>Note (Optional)</Label>
            <Input placeholder="e.g. Venmo" value={note} onChange={e => setNote(e.target.value)} />
          </div>
          <Button type="submit" className="w-full" disabled={recordPayment.isPending}>
            {recordPayment.isPending ? "Recording…" : "Record Payment"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export default function GroupDetail() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const groupId = parseInt(params.groupId || "0");
  const queryClient = useQueryClient();

  // Members
  const [addMemberName, setAddMemberName] = useState("");
  // Expense dialogs
  const [expenseDialogOpen, setExpenseDialogOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<any>(null);
  // Settings
  const [settingsDialogOpen, setSettingsDialogOpen] = useState(false);
  // Invite
  const [inviteDialogOpen, setInviteDialogOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  // Filters
  const [searchText, setSearchText] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [filterPaidBy, setFilterPaidBy] = useState<string>("all");

  const filterParams = {
    ...(searchText ? { search: searchText } : {}),
    ...(filterCategory && filterCategory !== "all" ? { category: filterCategory } : {}),
    ...(filterPaidBy && filterPaidBy !== "all" ? { paidById: parseInt(filterPaidBy) } : {}),
  };

  const { data: group, isLoading: groupLoading } = useGetGroup(groupId, { query: { enabled: !!groupId } });
  const { data: expenses } = useListExpenses(groupId, filterParams, { query: { enabled: !!groupId } });
  const { data: participants } = useListParticipants(groupId, { query: { enabled: !!groupId } });
  const { data: balances } = useGetBalances(groupId, { query: { enabled: !!groupId } });
  const { data: summary } = useGetGroupSummary(groupId, { query: { enabled: !!groupId } });
  const { data: trends } = useGetGroupTrends(groupId, { query: { enabled: !!groupId } });
  const { data: invite } = useGetGroupInvite(groupId, { query: { enabled: inviteDialogOpen && !!groupId } });
  const { data: payments } = useListPayments(groupId, { query: { enabled: !!groupId } });
  const { data: activity } = useListActivity(groupId, { query: { enabled: !!groupId } });

  const addParticipant = useAddParticipant();
  const removeParticipant = useRemoveParticipant();
  const deleteExpense = useDeleteExpense();
  const deletePayment = useDeletePayment();
  const deleteGroup = useDeleteGroup();
  const patchGroup = usePatchGroup();
  const archiveGroup = useArchiveGroup();
  const unarchiveGroup = useUnarchiveGroup();

  const invalidateGroupQueries = () => {
    queryClient.invalidateQueries({ queryKey: getListExpensesQueryKey(groupId) });
    queryClient.invalidateQueries({ queryKey: getGetBalancesQueryKey(groupId) });
    queryClient.invalidateQueries({ queryKey: getGetGroupSummaryQueryKey(groupId) });
    queryClient.invalidateQueries({ queryKey: getListPaymentsQueryKey(groupId) });
    queryClient.invalidateQueries({ queryKey: getListActivityQueryKey(groupId) });
    queryClient.invalidateQueries({ queryKey: getListParticipantsQueryKey(groupId) });
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addMemberName.trim()) return;
    addParticipant.mutate({ groupId, data: { name: addMemberName } }, {
      onSuccess: () => { setAddMemberName(""); invalidateGroupQueries(); }
    });
  };

  const handleRemoveMember = (participantId: number) => {
    removeParticipant.mutate({ groupId, participantId }, { onSuccess: () => invalidateGroupQueries() });
  };

  const handleDeleteExpense = (expenseId: number) => {
    deleteExpense.mutate({ groupId, expenseId }, { onSuccess: () => invalidateGroupQueries() });
  };

  const handleDeletePayment = (paymentId: number) => {
    deletePayment.mutate({ groupId, paymentId }, { onSuccess: () => invalidateGroupQueries() });
  };

  const handleDeleteGroup = () => {
    if (confirm("Are you sure you want to delete this group? All data will be lost.")) {
      deleteGroup.mutate({ groupId }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListGroupsQueryKey() });
          setLocation("/");
        }
      });
    }
  };

  const handleExpenseSuccess = () => {
    setExpenseDialogOpen(false);
    setEditingExpense(null);
    invalidateGroupQueries();
  };

  const handleEditExpense = (expense: any) => {
    setEditingExpense(expense);
  };

  const handleCsvExport = () => {
    window.open(`/api/groups/${groupId}/expenses/export`, "_blank");
  };

  const clearFilters = () => {
    setSearchText(""); setFilterCategory("all"); setFilterPaidBy("all");
  };

  const hasFilters = searchText || (filterCategory && filterCategory !== "all") || (filterPaidBy && filterPaidBy !== "all");

  if (groupLoading) {
    return (
      <div className="max-w-5xl mx-auto p-6 md:p-10 space-y-8 animate-pulse">
        <div className="w-32 h-6 bg-muted rounded" />
        <div className="w-1/2 h-12 bg-muted rounded" />
        <div className="w-full h-96 bg-muted rounded-xl" />
      </div>
    );
  }

  if (!group) {
    return <div className="p-10 text-center text-xl font-medium text-destructive">Group not found</div>;
  }

  const participantMap = new Map((participants ?? []).map(p => [p.id, p.name]));

  const activityIcon: Record<string, string> = {
    expense_added: "💸", expense_edited: "✏️", expense_deleted: "🗑️",
    payment_recorded: "💳", member_added: "👤", member_removed: "👋",
  };

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-10 pb-24">
      <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to groups
      </Link>

      <div className="flex flex-col md:flex-row justify-between items-start mb-10 gap-6">
        <div>
          <div className="flex items-center gap-4 mb-3">
            <span className="text-5xl">{group.emoji}</span>
            <h1 className="text-4xl font-bold tracking-tight">{group.name}</h1>
          </div>
          {group.description && <p className="text-xl text-muted-foreground max-w-2xl">{group.description}</p>}
        </div>

        <div className="flex items-center gap-3">
          {/* Invite dialog */}
          <Dialog open={inviteDialogOpen} onOpenChange={setInviteDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="icon" title="Invite people"><Link2 className="h-5 w-5" /></Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Invite to group</DialogTitle>
                <DialogDescription>Share this link to let anyone join "{group?.name}".</DialogDescription>
              </DialogHeader>
              <div className="py-4 space-y-4">
                {invite ? (
                  <div className="flex gap-2">
                    <Input readOnly value={invite.url} className="text-xs font-mono" />
                    <Button
                      variant="outline" size="icon"
                      onClick={() => {
                        navigator.clipboard.writeText(invite.url);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 2000);
                      }}
                    >
                      {copied ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
                    </Button>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">Generating link…</p>
                )}
                <p className="text-xs text-muted-foreground">
                  Anyone with this link can view the group. Members are added manually from the Members panel.
                </p>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={settingsDialogOpen} onOpenChange={setSettingsDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="icon"><Settings className="h-5 w-5" /></Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Group Settings</DialogTitle>
                <DialogDescription>Configure behaviour for this group.</DialogDescription>
              </DialogHeader>
              <div className="py-4 space-y-6">
                <div className="flex items-center justify-between gap-4 rounded-lg border p-4">
                  <div>
                    <p className="font-medium text-sm">Group Currency</p>
                    <p className="text-xs text-muted-foreground mt-0.5">All amounts in this group use this currency.</p>
                  </div>
                  <Select
                    value={group?.currency ?? "USD"}
                    onValueChange={val =>
                      patchGroup.mutate(
                        { groupId, data: { currency: val } },
                        { onSuccess: () => queryClient.invalidateQueries({ queryKey: getGetGroupQueryKey(groupId) }) }
                      )
                    }
                    disabled={patchGroup.isPending}
                  >
                    <SelectTrigger className="w-28">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {(["USD","EUR","GBP","JPY","CAD","AUD","INR","MXN","BRL","SGD","CHF","HKD","KRW","SEK","NOK","DKK","NZD","ZAR","AED","THB"] as const).map(c => (
                        <SelectItem key={c} value={c}>
                          {({ USD:"$", EUR:"€", GBP:"£", JPY:"¥", CAD:"CA$", AUD:"A$", INR:"₹", MXN:"MX$", BRL:"R$", SGD:"S$", CHF:"Fr", HKD:"HK$", KRW:"₩", SEK:"kr", NOK:"kr", DKK:"kr", NZD:"NZ$", ZAR:"R", AED:"د.إ", THB:"฿" } as Record<string,string>)[c]} {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between gap-4 rounded-lg border p-4">
                  <div>
                    <p className="font-medium text-sm">Simplify debts</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Reduce the number of payments by combining them into the fewest transfers.
                    </p>
                  </div>
                  <Switch
                    checked={group?.simplifyDebts ?? false}
                    onCheckedChange={checked =>
                      patchGroup.mutate(
                        { groupId, data: { simplifyDebts: checked } },
                        { onSuccess: () => queryClient.invalidateQueries({ queryKey: getGetBalancesQueryKey(groupId) }) }
                      )
                    }
                    disabled={patchGroup.isPending}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  {group?.archivedAt ? (
                    <Button
                      variant="outline"
                      className="w-full gap-2"
                      disabled={unarchiveGroup.isPending}
                      onClick={() =>
                        unarchiveGroup.mutate({ groupId }, {
                          onSuccess: () => {
                            queryClient.invalidateQueries({ queryKey: getGetGroupQueryKey(groupId) });
                            queryClient.invalidateQueries({ queryKey: getListGroupsQueryKey() });
                          }
                        })
                      }
                    >
                      <Archive className="w-4 h-4" />Unarchive Group
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      className="w-full gap-2"
                      disabled={archiveGroup.isPending}
                      onClick={() =>
                        archiveGroup.mutate({ groupId }, {
                          onSuccess: () => {
                            queryClient.invalidateQueries({ queryKey: getGetGroupQueryKey(groupId) });
                            queryClient.invalidateQueries({ queryKey: getListGroupsQueryKey() });
                            setSettingsDialogOpen(false);
                          }
                        })
                      }
                    >
                      <Archive className="w-4 h-4" />Archive Group
                    </Button>
                  )}
                  <Button variant="destructive" onClick={handleDeleteGroup} className="w-full gap-2">
                    <Trash2 className="w-4 h-4" />Delete Group
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Button
            size="lg" className="gap-2 font-medium"
            disabled={!participants || participants.length === 0}
            onClick={() => setExpenseDialogOpen(true)}
          >
            <Plus className="h-5 w-5" />Add Expense
          </Button>
        </div>
      </div>

      {/* Add / Edit Expense dialogs */}
      <ExpenseDialog
        open={expenseDialogOpen}
        onOpenChange={setExpenseDialogOpen}
        participants={participants ?? []}
        groupId={groupId}
        currency={group?.currency}
        onSuccess={handleExpenseSuccess}
      />
      {editingExpense && (
        <ExpenseDialog
          open={!!editingExpense}
          onOpenChange={v => { if (!v) setEditingExpense(null); }}
          participants={participants ?? []}
          groupId={groupId}
          currency={group?.currency}
          initialData={editingExpense}
          onSuccess={handleExpenseSuccess}
        />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar: Members */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="shadow-none border-dashed bg-card/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Members</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 mb-4">
                {participants?.length === 0 ? (
                  <li className="text-sm text-muted-foreground italic">No members yet.</li>
                ) : (
                  participants?.map(p => (
                    <li key={p.id} className="flex justify-between items-center group/item">
                      <span className="font-medium">{p.name}</span>
                      <Button
                        variant="ghost" size="icon"
                        className="h-6 w-6 text-muted-foreground hover:text-destructive opacity-0 group-hover/item:opacity-100 transition-opacity"
                        onClick={() => handleRemoveMember(p.id)}
                        disabled={removeParticipant.isPending}
                      >
                        <UserMinus className="h-3 w-3" />
                      </Button>
                    </li>
                  ))
                )}
              </ul>
              <form onSubmit={handleAddMember} className="flex items-center gap-2 pt-4 border-t">
                <Input
                  placeholder="New member name"
                  value={addMemberName}
                  onChange={e => setAddMemberName(e.target.value)}
                  className="h-8 text-sm"
                />
                <Button type="submit" size="sm" variant="secondary" className="h-8 px-2" disabled={addParticipant.isPending || !addMemberName.trim()}>
                  <UserPlus className="h-4 w-4" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Main Content: Tabs */}
        <div className="lg:col-span-3">
          {participants?.length === 0 ? (
            <Alert className="mb-6 bg-accent border-accent text-accent-foreground">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Almost ready!</AlertTitle>
              <AlertDescription>Add members in the sidebar first, then you can log expenses.</AlertDescription>
            </Alert>
          ) : null}

          <Tabs defaultValue="expenses" className="w-full">
            <TabsList className="grid w-full grid-cols-5 mb-6 bg-muted/50 p-1 rounded-xl">
              <TabsTrigger value="expenses" className="rounded-lg py-2 text-xs sm:text-sm">Expenses</TabsTrigger>
              <TabsTrigger value="balances" className="rounded-lg py-2 text-xs sm:text-sm">Balances</TabsTrigger>
              <TabsTrigger value="activity" className="rounded-lg py-2 text-xs sm:text-sm">Activity</TabsTrigger>
              <TabsTrigger value="trends" className="rounded-lg py-2 text-xs sm:text-sm">Trends</TabsTrigger>
              <TabsTrigger value="summary" className="rounded-lg py-2 text-xs sm:text-sm">Summary</TabsTrigger>
            </TabsList>

            {/* ── Expenses Tab ── */}
            <TabsContent value="expenses" className="space-y-4">
              {/* Filter bar */}
              <div className="flex flex-wrap gap-2 items-center p-3 bg-muted/40 rounded-xl border">
                <div className="relative flex-1 min-w-36">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                  <Input
                    placeholder="Search expenses…"
                    value={searchText}
                    onChange={e => setSearchText(e.target.value)}
                    className="pl-8 h-8 text-sm bg-background"
                  />
                </div>
                <Select value={filterCategory} onValueChange={setFilterCategory}>
                  <SelectTrigger className="h-8 text-sm w-36 bg-background"><SelectValue placeholder="Category" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All categories</SelectItem>
                    {CATEGORIES.map(c => <SelectItem key={c} value={c}>{CATEGORY_EMOJI[c]} {c}</SelectItem>)}
                  </SelectContent>
                </Select>
                <Select value={filterPaidBy} onValueChange={setFilterPaidBy}>
                  <SelectTrigger className="h-8 text-sm w-36 bg-background"><SelectValue placeholder="Paid by" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Everyone</SelectItem>
                    {participants?.map(p => <SelectItem key={p.id} value={p.id.toString()}>{p.name}</SelectItem>)}
                  </SelectContent>
                </Select>
                {hasFilters && (
                  <Button variant="ghost" size="sm" className="h-8 text-xs gap-1" onClick={clearFilters}>
                    <X className="w-3 h-3" />Clear
                  </Button>
                )}
              </div>

              {expenses?.length === 0 ? (
                <div className="text-center py-20 bg-card rounded-xl border border-dashed flex flex-col items-center">
                  <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mb-4">
                    <Receipt className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{hasFilters ? "No matching expenses" : "No expenses yet"}</h3>
                  <p className="text-muted-foreground">{hasFilters ? "Try adjusting your filters." : "Add your first expense to see it here."}</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {expenses?.map(expense => (
                    <ExpenseCard
                      key={expense.id}
                      expense={expense}
                      groupId={groupId}
                      currency={group?.currency}
                      onEdit={handleEditExpense}
                      onDelete={handleDeleteExpense}
                    />
                  ))}
                </div>
              )}
            </TabsContent>

            {/* ── Balances Tab ── */}
            <TabsContent value="balances" className="space-y-8">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">Net Balances</h2>
                <PaymentDialog groupId={groupId} participants={participants ?? []} onSuccess={invalidateGroupQueries} />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {balances?.memberBalances?.map(mb => {
                  const isPositive = mb.netBalance > 0.01;
                  const isNegative = mb.netBalance < -0.01;
                  const isZero = !isPositive && !isNegative;
                  return (
                    <Card key={mb.participantId} className={`overflow-hidden ${isPositive ? "border-primary/30" : isNegative ? "border-destructive/30" : ""}`}>
                      <div className={`h-1.5 w-full ${isPositive ? "bg-primary" : isNegative ? "bg-destructive" : "bg-muted"}`} />
                      <CardContent className="p-5 flex justify-between items-center">
                        <div>
                          <span className="font-bold text-lg">{mb.name}</span>
                          <p className="text-xs text-muted-foreground">Paid {fmtAmount(mb.totalPaid, group?.currency)} · Owes {fmtAmount(mb.totalOwed, group?.currency)}</p>
                        </div>
                        <div className="text-right">
                          {isZero ? (
                            <span className="text-muted-foreground font-medium">Settled up ✓</span>
                          ) : (
                            <span className={`font-bold text-lg flex flex-col ${isPositive ? "text-primary" : "text-destructive"}`}>
                              <span className="text-xs uppercase tracking-wider opacity-80">{isPositive ? "Gets back" : "Owes"}</span>
                              {fmtAmount(Math.abs(mb.netBalance), group?.currency)}
                            </span>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
                {(!balances?.memberBalances || balances.memberBalances.length === 0) && (
                  <div className="col-span-2 text-center py-10 border rounded-xl bg-card text-muted-foreground">
                    Add expenses to see balances.
                  </div>
                )}
              </div>

              {balances?.settlements && balances.settlements.length > 0 && (
                <div>
                  <h2 className="text-xl font-bold mb-4">How to settle up</h2>
                  <Card>
                    <CardContent className="p-0">
                      <div className="divide-y">
                        {balances.settlements.map((s, i) => (
                          <div key={i} className="p-5 flex items-center justify-between hover:bg-muted/30 transition-colors">
                            <div className="flex items-center gap-3">
                              <span className="font-bold text-destructive">{s.fromName}</span>
                              <div className="px-2 py-1 bg-muted rounded-full flex items-center text-muted-foreground text-xs">
                                pays <ArrowRight className="w-3 h-3 ml-1" />
                              </div>
                              <span className="font-bold text-primary">{s.toName}</span>
                            </div>
                            <span className="font-bold text-lg">{fmtAmount(s.amount, group?.currency)}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {payments && payments.length > 0 && (
                <div>
                  <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Payment History
                  </h2>
                  <Card>
                    <CardContent className="p-0">
                      <div className="divide-y">
                        {payments.map(p => (
                          <div key={p.id} className="p-4 flex items-center justify-between group/pay hover:bg-muted/30 transition-colors">
                            <div>
                              <span className="font-medium">{p.fromName}</span>
                              <span className="text-muted-foreground mx-2">→</span>
                              <span className="font-medium">{p.toName}</span>
                              {p.note && <span className="text-xs text-muted-foreground ml-2">· {p.note}</span>}
                              <p className="text-xs text-muted-foreground">{format(new Date(p.createdAt), "MMM d, yyyy")}</p>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="font-bold">{fmtAmount(p.amount, group?.currency)}</span>
                              <Button
                                variant="ghost" size="icon"
                                className="h-6 w-6 text-muted-foreground hover:text-destructive opacity-0 group-hover/pay:opacity-100"
                                onClick={() => handleDeletePayment(p.id)}
                              >
                                <X className="w-3.5 h-3.5" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </TabsContent>

            {/* ── Activity Tab ── */}
            <TabsContent value="activity" className="space-y-4">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Activity className="w-5 h-5" />Activity Feed
              </h2>
              {!activity || activity.length === 0 ? (
                <div className="text-center py-20 bg-card rounded-xl border border-dashed flex flex-col items-center">
                  <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mb-4">
                    <Activity className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">No activity yet</h3>
                  <p className="text-muted-foreground">Actions in this group will appear here.</p>
                </div>
              ) : (
                <div className="space-y-1">
                  {activity.map(a => (
                    <div key={a.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/40 transition-colors">
                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-base shrink-0">
                        {activityIcon[a.type] ?? "📋"}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">{a.description}</p>
                        <p className="text-xs text-muted-foreground">{format(new Date(a.createdAt), "MMM d, yyyy · h:mm a")}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>

            {/* ── Trends Tab ── */}
            <TabsContent value="trends" className="space-y-6">
              <h2 className="text-xl font-bold">Monthly Spending Trends</h2>
              {!trends || trends.monthly.length === 0 ? (
                <div className="text-center py-20 bg-card rounded-xl border border-dashed flex flex-col items-center">
                  <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mb-4 text-2xl">📈</div>
                  <h3 className="text-lg font-semibold mb-2">No trend data yet</h3>
                  <p className="text-muted-foreground">Add expenses to see spending trends over time.</p>
                </div>
              ) : (
                <>
                  <Card>
                    <CardHeader><CardTitle className="text-base">Monthly Spending</CardTitle></CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={260}>
                        <BarChart data={trends.monthly} margin={{ top: 4, right: 8, left: 0, bottom: 4 }}>
                          <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                          <YAxis tickFormatter={(v) => fmtAmount(v, group?.currency)} tick={{ fontSize: 12 }} width={64} />
                          <Tooltip formatter={(v: number) => [fmtAmount(v, group?.currency), "Total"]} />
                          <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  {(() => {
                    const COLORS = ["hsl(var(--primary))", "#10b981", "#f59e0b", "#3b82f6", "#8b5cf6", "#ec4899", "#6b7280"];
                    const catMap = new Map<string, number>();
                    for (const m of trends.monthly) {
                      for (const c of (m.categoryBreakdown ?? [])) {
                        catMap.set(c.category, (catMap.get(c.category) ?? 0) + c.total);
                      }
                    }
                    const catData = Array.from(catMap.entries())
                      .map(([name, value]) => ({ name, value }))
                      .sort((a, b) => b.value - a.value);
                    if (catData.length === 0) return null;
                    return (
                      <Card>
                        <CardHeader><CardTitle className="text-base">Spending by Category</CardTitle></CardHeader>
                        <CardContent>
                          <ResponsiveContainer width="100%" height={240}>
                            <PieChart>
                              <Pie data={catData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90}
                                label={({ name, percent }) => `${name} ${Math.round(percent * 100)}%`}
                                labelLine={false}>
                                {catData.map((_, i) => (
                                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                                ))}
                              </Pie>
                              <Tooltip formatter={(v: number) => [fmtAmount(v, group?.currency), "Total"]} />
                              <Legend />
                            </PieChart>
                          </ResponsiveContainer>
                        </CardContent>
                      </Card>
                    );
                  })()}

                  <Card>
                    <CardHeader><CardTitle className="text-base">Month-by-Month</CardTitle></CardHeader>
                    <CardContent className="p-0">
                      <div className="divide-y">
                        {[...trends.monthly].reverse().map((m) => (
                          <div key={m.month} className="flex items-center justify-between px-4 py-3">
                            <div>
                              <p className="font-semibold">{m.month}</p>
                              <p className="text-xs text-muted-foreground">{m.expenseCount} expense{m.expenseCount !== 1 ? "s" : ""}</p>
                            </div>
                            <p className="font-bold text-lg">{fmtAmount(Number(m.total), group?.currency)}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </>
              )}
            </TabsContent>

            {/* ── Summary Tab ── */}
            <TabsContent value="summary" className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">Spending Overview</h2>
                <Button variant="outline" className="gap-2" onClick={handleCsvExport}>
                  <Download className="w-4 h-4" />
                  Export CSV
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Card className="bg-primary text-primary-foreground border-none">
                  <CardContent className="p-6">
                    <p className="text-primary-foreground/80 font-medium mb-1">Total Spent</p>
                    <p className="text-4xl font-bold">{fmtAmount(summary?.totalAmount ?? 0, group?.currency)}</p>
                  </CardContent>
                </Card>
                <Card className="bg-card">
                  <CardContent className="p-6">
                    <p className="text-muted-foreground font-medium mb-1">Total Expenses</p>
                    <p className="text-4xl font-bold">{summary?.expenseCount || 0}</p>
                  </CardContent>
                </Card>
              </div>

              {summary?.categoryBreakdown && summary.categoryBreakdown.length > 0 && (
                <Card>
                  <CardHeader><CardTitle className="text-lg">By Category</CardTitle></CardHeader>
                  <CardContent className="p-0">
                    <div className="divide-y">
                      {summary.categoryBreakdown.sort((a, b) => b.total - a.total).map((cat, i) => (
                        <div key={i} className="p-4 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-lg">
                              {CATEGORY_EMOJI[cat.category] ?? "📦"}
                            </div>
                            <div>
                              <p className="font-bold">{cat.category}</p>
                              <p className="text-xs text-muted-foreground">{cat.count} expense{cat.count !== 1 ? "s" : ""}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold">{fmtAmount(cat.total, group?.currency)}</p>
                            <p className="text-xs text-muted-foreground">
                              {summary.totalAmount > 0 ? Math.round((cat.total / summary.totalAmount) * 100) : 0}%
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
