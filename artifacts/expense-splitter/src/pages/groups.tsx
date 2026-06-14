import { useListGroups, useCreateGroup, useGetGroupSummary, useGetDashboard, getListGroupsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Link } from "wouter";
import { Plus, Users, Receipt, TrendingUp, LayoutGrid, DollarSign, Archive, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState } from "react";

const CURRENCIES = ["USD","EUR","GBP","JPY","CAD","AUD","INR","MXN","BRL","SGD","CHF","HKD","KRW","SEK","NOK","DKK","NZD","ZAR","AED","THB"] as const;
const CURRENCY_SYMBOLS: Record<string, string> = { USD:"$", EUR:"€", GBP:"£", JPY:"¥", CAD:"CA$", AUD:"A$", INR:"₹", MXN:"MX$", BRL:"R$", SGD:"S$", CHF:"Fr", HKD:"HK$", KRW:"₩", SEK:"kr", NOK:"kr", DKK:"kr", NZD:"NZ$", ZAR:"R", AED:"د.إ", THB:"฿" };

const createGroupSchema = z.object({
  name: z.string().min(1, "Name is required"),
  emoji: z.string().optional(),
  description: z.string().optional(),
  currency: z.string().optional().default("USD"),
});

type CreateGroupValues = z.infer<typeof createGroupSchema>;

function GroupCard({ group }: { group: any }) {
  const { data: summary } = useGetGroupSummary(group.id, { query: { enabled: !!group.id } });

  return (
    <Link href={`/groups/${group.id}`}>
      <Card className="hover:border-primary/50 transition-all cursor-pointer group h-full flex flex-col hover:shadow-md">
        <CardHeader className="pb-2">
          <div className="flex justify-between items-start mb-2">
            <div className="text-4xl">{group.emoji || "💵"}</div>
          </div>
          <CardTitle className="group-hover:text-primary transition-colors text-xl">{group.name}</CardTitle>
          {group.description && (
            <CardDescription className="line-clamp-2">{group.description}</CardDescription>
          )}
        </CardHeader>
        <CardContent className="mt-auto pt-4 border-t flex gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Users className="w-4 h-4" />
            <span>{summary?.participantCount || 0} members</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Receipt className="w-4 h-4" />
            <span>${summary?.totalAmount?.toFixed(2) || "0.00"}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

function DashboardBanner() {
  const { data: dashboard } = useGetDashboard();
  if (!dashboard) return null;

  return (
    <div className="grid grid-cols-3 gap-4 mb-10">
      <Card className="bg-primary text-primary-foreground border-none">
        <CardContent className="p-5 flex items-center gap-4">
          <div className="w-10 h-10 bg-primary-foreground/15 rounded-full flex items-center justify-center shrink-0">
            <DollarSign className="w-5 h-5" />
          </div>
          <div>
            <p className="text-primary-foreground/75 text-xs font-medium uppercase tracking-wider">Total Spent</p>
            <p className="text-2xl font-bold">${dashboard.totalSpent.toFixed(2)}</p>
          </div>
        </CardContent>
      </Card>
      <Card className="bg-card">
        <CardContent className="p-5 flex items-center gap-4">
          <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center shrink-0">
            <LayoutGrid className="w-5 h-5 text-muted-foreground" />
          </div>
          <div>
            <p className="text-muted-foreground text-xs font-medium uppercase tracking-wider">Groups</p>
            <p className="text-2xl font-bold">{dashboard.totalGroups}</p>
          </div>
        </CardContent>
      </Card>
      <Card className="bg-card">
        <CardContent className="p-5 flex items-center gap-4">
          <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center shrink-0">
            <TrendingUp className="w-5 h-5 text-muted-foreground" />
          </div>
          <div>
            <p className="text-muted-foreground text-xs font-medium uppercase tracking-wider">Expenses</p>
            <p className="text-2xl font-bold">{dashboard.totalExpenses}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function Groups() {
  const [showArchived, setShowArchived] = useState(false);
  const { data: groups, isLoading } = useListGroups(showArchived ? { includeArchived: true } : undefined);
  const [dialogOpen, setDialogOpen] = useState(false);
  const queryClient = useQueryClient();
  const createGroup = useCreateGroup();

  const form = useForm<CreateGroupValues>({
    resolver: zodResolver(createGroupSchema),
    defaultValues: {
      name: "",
      emoji: "✈️",
      description: "",
      currency: "USD",
    },
  });

  function onSubmit(values: CreateGroupValues) {
    createGroup.mutate(
      { data: values },
      {
        onSuccess: () => {
          setDialogOpen(false);
          queryClient.invalidateQueries({ queryKey: getListGroupsQueryKey() });
          form.reset();
        },
      }
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">Your Groups</h1>
          <p className="text-lg text-muted-foreground">Fair splits, zero drama.</p>
          <button
            onClick={() => setShowArchived(v => !v)}
            className="mt-2 text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground transition-colors"
          >
            {showArchived ? "Hide archived" : "Show archived"}
          </button>
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button size="lg" className="gap-2 font-medium">
              <Plus className="h-5 w-5" />
              New Group
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create a new group</DialogTitle>
              <DialogDescription>
                Set up a group for a trip, house, or shared project.
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 mt-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Group Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. Miami Trip" className="text-lg py-6" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="emoji"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Emoji</FormLabel>
                        <FormControl>
                          <Input placeholder="✈️" className="text-lg py-6" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="currency"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-1"><Globe className="w-3.5 h-3.5" />Currency</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="USD" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {CURRENCIES.map(c => (
                              <SelectItem key={c} value={c}>
                                {CURRENCY_SYMBOLS[c]} {c}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="Spring break 2024" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full py-6 text-lg mt-2" disabled={createGroup.isPending}>
                  {createGroup.isPending ? "Creating..." : "Create Group"}
                </Button>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <DashboardBanner />

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-48 bg-muted animate-pulse rounded-xl"></div>
          ))}
        </div>
      ) : groups?.length === 0 ? (
        <div className="text-center py-24 bg-card rounded-2xl border-2 border-dashed flex flex-col items-center justify-center">
          <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
            <Receipt className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold mb-3">No groups yet</h3>
          <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">Create a group to start splitting expenses with your friends and roommates.</p>
          <Button size="lg" onClick={() => setDialogOpen(true)} className="gap-2">
            <Plus className="w-5 h-5" />
            Create your first group
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {groups?.map((group) => (
            <GroupCard key={group.id} group={group} />
          ))}
        </div>
      )}
    </div>
  );
}
