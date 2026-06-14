import { Receipt, Users, BarChart3, MessageSquare, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuthContext } from "@/context/auth-context";

const features = [
  { icon: Receipt, label: "Track shared expenses" },
  { icon: Users, label: "Split bills multiple ways" },
  { icon: BarChart3, label: "Settle up with one click" },
  { icon: MessageSquare, label: "Comment on expenses" },
];

export default function LoginPage() {
  const { login } = useAuthContext();

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center p-6">
      <div className="max-w-sm w-full text-center">
        <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
          <Receipt className="w-10 h-10 text-primary-foreground" />
        </div>

        <h1 className="text-3xl font-bold tracking-tight mb-2">Welcome to Evenup</h1>
        <p className="text-muted-foreground text-lg mb-8">
          The easiest way to track shared expenses with friends and groups.
        </p>

        <div className="grid grid-cols-2 gap-3 mb-8">
          {features.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2.5 p-3 rounded-xl bg-muted/50 text-left">
              <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4 text-primary" />
              </div>
              <span className="text-sm font-medium">{label}</span>
            </div>
          ))}
        </div>

        <Button size="lg" className="w-full gap-2 text-base py-6" onClick={login}>
          Sign in with Replit
        </Button>

        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">or</span>
          </div>
        </div>

        <Button
          size="lg"
          variant="outline"
          className="w-full gap-2 text-base py-6"
          onClick={() => { window.location.href = "/api/demo-login"; }}
        >
          <Zap className="w-5 h-5 text-amber-500" />
          Try Demo — no sign-in needed
        </Button>

        <p className="text-xs text-muted-foreground mt-4">
          Powered by Replit Auth · Evenup · Your data stays private
        </p>
      </div>
    </div>
  );
}
