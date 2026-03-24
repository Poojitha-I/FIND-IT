import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, Lock, ArrowRight } from "lucide-react";
import { Button, Input, Card } from "@/components/ui/beautiful-ui";
import { useAuth } from "@/hooks/use-auth";
import { useLogin } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function Login() {
  const [, setLocation] = useLocation();
  const { loginAsGuest, checkAuth } = useAuth();
  const { toast } = useToast();
  const loginMutation = useLogin();
  
  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    try {
      await loginMutation.mutateAsync({ data });
      checkAuth();
      setLocation("/home");
      toast({ title: "Welcome back!", description: "Successfully logged in." });
    } catch (error: any) {
      toast({ 
        title: "Login failed", 
        description: error.message || "Invalid credentials", 
        variant: "destructive" 
      });
    }
  };

  return (
    <div className="h-full px-6 flex flex-col justify-center relative">
      <div className="absolute top-[-20%] right-[-20%] w-96 h-96 bg-secondary/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-20%] w-72 h-72 bg-accent/20 rounded-full blur-3xl pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10 text-center relative z-10"
      >
        <div className="w-20 h-20 bg-primary/10 rounded-3xl mx-auto mb-6 flex items-center justify-center p-3">
           <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="Logo" className="w-full h-full object-contain" />
        </div>
        <h1 className="text-3xl font-display font-bold text-foreground">Welcome back</h1>
        <p className="text-muted-foreground mt-2">Log in to track your missing items</p>
      </motion.div>

      <Card className="relative z-10 border-0 bg-card/60">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Input 
              {...register("email")} 
              placeholder="Email address" 
              type="email"
              icon={<Mail className="w-5 h-5" />}
            />
            {errors.email && <p className="text-destructive text-sm mt-1 ml-2">{errors.email.message}</p>}
          </div>
          
          <div>
            <Input 
              {...register("password")} 
              placeholder="Password" 
              type="password"
              icon={<Lock className="w-5 h-5" />}
            />
            {errors.password && <p className="text-destructive text-sm mt-1 ml-2">{errors.password.message}</p>}
          </div>

          <div className="flex justify-end">
            <button type="button" className="text-sm font-medium text-primary hover:text-primary/80 transition-colors">
              Forgot Password?
            </button>
          </div>

          <Button type="submit" className="w-full mt-4" isLoading={loginMutation.isPending}>
            Log In
          </Button>
        </form>

        <div className="mt-6 flex flex-col gap-4">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-card/60 px-2 text-muted-foreground">Or</span>
            </div>
          </div>

          <Button variant="outline" className="w-full" onClick={loginAsGuest}>
            Continue as Guest
          </Button>
        </div>
      </Card>

      <p className="text-center mt-8 text-muted-foreground relative z-10">
        Don't have an account?{' '}
        <Link href="/signup" className="text-primary font-bold hover:underline">
          Sign Up
        </Link>
      </p>
    </div>
  );
}
