import { 
  useGetGroup, useListExpenses, useListParticipants, useGetBalances, 
  useGetGroupSummary, useAddParticipant, useRemoveParticipant, 
  useCreateExpense, useDeleteExpense, useDeleteGroup,
  getListParticipantsQueryKey, getListExpensesQueryKey, getGetBalancesQueryKey, getGetGroupSummaryQueryKey, getListGroupsQueryKey
} from "@workspace/api-client-react";
import { useParams, useLocation } from "wouter";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowLeft, UserPlus, Trash2, Plus, ArrowRight, UserMinus, Settings, AlertCircle, Receipt } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const CATEGORIES = ["Food", "Transport", "Accommodation", "Entertainment", "Shopping", "Utilities", "Other"];

export default function GroupDetail() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const groupId = parseInt(params.groupId || "0");
  const queryClient = useQueryClient();

  const [addMemberName, setAddMemberName] = useState("");
  const [expenseDialogOpen, setExpenseDialogOpen] = useState(false);
  const [settingsDialogOpen, setSettingsDialogOpen] = useState(false);
  
  // Expense Form State
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [paidById, setPaidById] = useState<string>("");
  const [category, setCategory] = useState<string>("Food");
  const [splitAmong, setSplitAmong] = useState<number[]>([]);

  const { data: group, isLoading: groupLoading } = useGetGroup(groupId, { query: { enabled: !!groupId } });
  const { data: expenses } = useListExpenses(groupId, { query: { enabled: !!groupId } });
  const { data: participants } = useListParticipants(groupId, { query: { enabled: !!groupId } });
  const { data: balances } = useGetBalances(groupId, { query: { enabled: !!groupId } });
  const { data: summary } = useGetGroupSummary(groupId, { query: { enabled: !!groupId } });

  const addParticipant = useAddParticipant();
  const removeParticipant = useRemoveParticipant();
  const createExpense = useCreateExpense();
  const deleteExpense = useDeleteExpense();
  const deleteGroup = useDeleteGroup();

  const invalidateGroupQueries = () => {
    queryClient.invalidateQueries({ queryKey: getListParticipantsQueryKey(groupId) });
    queryClient.invalidateQueries({ queryKey: getListExpensesQueryKey(groupId) });
    queryClient.invalidateQueries({ queryKey: getGetBalancesQueryKey(groupId) });
    queryClient.invalidateQueries({ queryKey: getGetGroupSummaryQueryKey(groupId) });
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addMemberName.trim()) return;
    addParticipant.mutate({ groupId, data: { name: addMemberName } }, {
      onSuccess: () => {
        setAddMemberName("");
        invalidateGroupQueries();
      }
    });
  };

  const handleRemoveMember = (participantId: number) => {
    removeParticipant.mutate({ groupId, participantId }, {
      onSuccess: () => invalidateGroupQueries()
    });
  };

  const handleDeleteExpense = (expenseId: number) => {
    deleteExpense.mutate({ groupId, expenseId }, {
      onSuccess: () => invalidateGroupQueries()
    });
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

  const handleCreateExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!desc || !amount || !paidById) return;
    
    // Default to all members if none selected
    const selectedSplit = splitAmong.length > 0 ? splitAmong : (participants?.map(p => p.id) || []);
    
    createExpense.mutate({
      groupId,
      data: {
        description: desc,
        amount: parseFloat(amount),
        paidById: parseInt(paidById),
        splitAmong: selectedSplit,
        category
      }
    }, {
      onSuccess: () => {
        setExpenseDialogOpen(false);
        setDesc("");
        setAmount("");
        setPaidById("");
        setCategory("Food");
        setSplitAmong([]);
        invalidateGroupQueries();
      }
    });
  };

  const handleSplitAmongToggle = (id: number, checked: boolean) => {
    if (checked) {
      setSplitAmong(prev => [...prev, id]);
    } else {
      setSplitAmong(prev => prev.filter(pId => pId !== id));
    }
  };

  if (groupLoading) {
    return (
      <div className="max-w-5xl mx-auto p-6 md:p-10 space-y-8 animate-pulse">
        <div className="w-32 h-6 bg-muted rounded"></div>
        <div className="w-1/2 h-12 bg-muted rounded"></div>
        <div className="w-full h-96 bg-muted rounded-xl"></div>
      </div>
    );
  }

  if (!group) {
    return <div className="p-10 text-center text-xl font-medium text-destructive">Group not found</div>;
  }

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
          <Dialog open={settingsDialogOpen} onOpenChange={setSettingsDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="icon">
                <Settings className="h-5 w-5" />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Group Settings</DialogTitle>
              </DialogHeader>
              <div className="py-6">
                <Button variant="destructive" onClick={handleDeleteGroup} className="w-full gap-2">
                  <Trash2 className="w-4 h-4" />
                  Delete Group
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={expenseDialogOpen} onOpenChange={setExpenseDialogOpen}>
            <DialogTrigger asChild>
              <Button size="lg" className="gap-2 font-medium" disabled={!participants || participants.length === 0}>
                <Plus className="h-5 w-5" />
                Add Expense
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Add a new expense</DialogTitle>
                <DialogDescription>
                  Enter the details of the expense and how it should be split.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreateExpense} className="space-y-6 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="desc">Description</Label>
                    <Input id="desc" placeholder="Dinner at Joe's" value={desc} onChange={e => setDesc(e.target.value)} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="amount">Amount ($)</Label>
                    <Input id="amount" type="number" step="0.01" min="0.01" placeholder="45.50" value={amount} onChange={e => setAmount(e.target.value)} required />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="paidBy">Who paid?</Label>
                    <Select value={paidById} onValueChange={setPaidById} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select member" />
                      </SelectTrigger>
                      <SelectContent>
                        {participants?.map(p => (
                          <SelectItem key={p.id} value={p.id.toString()}>{p.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select value={category} onValueChange={setCategory}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {CATEGORIES.map(c => (
                          <SelectItem key={c} value={c}>{c}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label>Split among</Label>
                  <p className="text-sm text-muted-foreground">If none selected, it will be split equally among all members.</p>
                  <div className="grid grid-cols-2 gap-3 bg-muted/50 p-4 rounded-lg">
                    {participants?.map(p => (
                      <div key={p.id} className="flex items-center space-x-2">
                        <Checkbox 
                          id={`split-${p.id}`} 
                          checked={splitAmong.includes(p.id)}
                          onCheckedChange={(checked) => handleSplitAmongToggle(p.id, checked as boolean)}
                        />
                        <Label htmlFor={`split-${p.id}`} className="font-medium cursor-pointer">{p.name}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                <Button type="submit" className="w-full" size="lg" disabled={createExpense.isPending}>
                  {createExpense.isPending ? "Adding..." : "Add Expense"}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar: Members */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="shadow-none border-dashed bg-card/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Members</CardTitle>
              <CardDescription>People in this group</CardDescription>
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
                        variant="ghost" 
                        size="icon" 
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
              <form onSubmit={handleAddMember} className="flex items-center gap-2 mt-4 pt-4 border-t">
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
              <AlertDescription>
                Add members in the sidebar first, then you can start logging your expenses.
              </AlertDescription>
            </Alert>
          ) : null}

          <Tabs defaultValue="expenses" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-6 bg-muted/50 p-1 rounded-xl">
              <TabsTrigger value="expenses" className="rounded-lg py-2">Expenses</TabsTrigger>
              <TabsTrigger value="balances" className="rounded-lg py-2">Balances</TabsTrigger>
              <TabsTrigger value="summary" className="rounded-lg py-2">Summary</TabsTrigger>
            </TabsList>
            
            {/* Expenses Tab */}
            <TabsContent value="expenses" className="space-y-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">Recent Expenses</h2>
              </div>
              
              {expenses?.length === 0 ? (
                <div className="text-center py-20 bg-card rounded-xl border border-dashed flex flex-col items-center">
                  <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mb-4">
                    <Receipt className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">No expenses yet</h3>
                  <p className="text-muted-foreground">Add your first expense to see it here.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {expenses?.map(expense => (
                    <Card key={expense.id} className="hover:shadow-sm transition-shadow">
                      <CardContent className="p-4 sm:p-5 flex justify-between items-center">
                        <div className="flex items-center gap-4">
                          <div className="hidden sm:flex w-12 h-12 rounded-full bg-primary/10 text-primary items-center justify-center font-bold">
                            {new Date(expense.createdAt).getDate()}
                          </div>
                          <div>
                            <p className="font-bold text-lg mb-1">{expense.description}</p>
                            <div className="flex items-center text-sm text-muted-foreground gap-3">
                              <span>Paid by <span className="font-medium text-foreground">{expense.paidByName}</span></span>
                              <span className="w-1 h-1 rounded-full bg-border"></span>
                              <span className="bg-muted px-2 py-0.5 rounded-md text-xs font-medium">{expense.category}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <div className="font-bold text-xl">${expense.amount.toFixed(2)}</div>
                          </div>
                          <Button 
                            variant="ghost" 
                            size="icon"
                            className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 -mr-2"
                            onClick={() => handleDeleteExpense(expense.id)}
                            title="Delete expense"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
            
            {/* Balances Tab */}
            <TabsContent value="balances" className="space-y-8">
              <div>
                <h2 className="text-xl font-bold mb-4">Net Balances</h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {balances?.memberBalances?.map(mb => {
                    const isPositive = mb.netBalance > 0.01;
                    const isNegative = mb.netBalance < -0.01;
                    const isZero = !isPositive && !isNegative;
                    
                    return (
                      <Card key={mb.participantId} className={`overflow-hidden ${isPositive ? 'border-primary/30' : isNegative ? 'border-destructive/30' : ''}`}>
                        <div className={`h-1.5 w-full ${isPositive ? 'bg-primary' : isNegative ? 'bg-destructive' : 'bg-muted'}`}></div>
                        <CardContent className="p-5 flex justify-between items-center">
                          <span className="font-bold text-lg">{mb.name}</span>
                          <div className="text-right">
                            {isZero ? (
                              <span className="text-muted-foreground font-medium flex items-center gap-2">
                                Settled up
                              </span>
                            ) : (
                              <span className={`font-bold text-lg flex flex-col ${isPositive ? 'text-primary' : 'text-destructive'}`}>
                                <span className="text-xs uppercase tracking-wider opacity-80">{isPositive ? 'Gets back' : 'Owes'}</span>
                                ${Math.abs(mb.netBalance).toFixed(2)}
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
                            <span className="font-bold text-lg">${s.amount.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </TabsContent>
            
            {/* Summary Tab */}
            <TabsContent value="summary" className="space-y-6">
              <h2 className="text-xl font-bold mb-4">Spending Overview</h2>
              
              <div className="grid grid-cols-2 gap-4">
                <Card className="bg-primary text-primary-foreground border-none">
                  <CardContent className="p-6">
                    <p className="text-primary-foreground/80 font-medium mb-1">Total Spent</p>
                    <p className="text-4xl font-bold">${summary?.totalAmount?.toFixed(2) || '0.00'}</p>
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
                  <CardHeader>
                    <CardTitle className="text-lg">By Category</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="divide-y">
                      {summary.categoryBreakdown.sort((a,b) => b.total - a.total).map((cat, i) => (
                        <div key={i} className="p-4 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center font-medium text-xs">
                              {cat.category.charAt(0)}
                            </div>
                            <div>
                              <p className="font-bold">{cat.category}</p>
                              <p className="text-xs text-muted-foreground">{cat.count} expenses</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold">${cat.total.toFixed(2)}</p>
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
