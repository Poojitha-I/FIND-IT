import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { User, Mail, Lock, ArrowLeft } from "lucide-react";
import { Button, Input, Card } from "@/components/ui/beautiful-ui";
import { useSignup } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";

const signupSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type SignupForm = z.infer<typeof signupSchema>;

export default function Signup() {
  const [, setLocation] = useLocation();
  const signupMutation = useSignup();
  const { toast } = useToast();
  const { checkAuth } = useAuth();
  
  const { register, handleSubmit, formState: { errors } } = useForm<SignupForm>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupForm) => {
    try {
      await signupMutation.mutateAsync({ data });
      checkAuth();
      toast({ title: "Account created!", description: "Welcome to FIND IT." });
      setLocation("/home");
    } catch (error: any) {
      toast({ 
        title: "Signup failed", 
        description: error.message || "An error occurred", 
        variant: "destructive" 
      });
    }
  };

  return (
    <div className="h-full px-6 flex flex-col justify-center relative">
      <Link href="/login" className="absolute top-8 left-6 p-2 bg-card rounded-full shadow-sm hover:bg-muted transition-colors z-20">
        <ArrowLeft className="w-5 h-5 text-foreground" />
      </Link>

      <div className="absolute top-[-10%] right-[-20%] w-72 h-72 bg-accent/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[-20%] w-96 h-96 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="mb-8 relative z-10"
      >
        <h1 className="text-3xl font-display font-bold text-foreground mt-12">Create Account</h1>
        <p className="text-muted-foreground mt-2">Join us to start finding smarter.</p>
      </motion.div>

      <Card className="relative z-10 border-0 bg-card/60">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Input 
              {...register("name")} 
              placeholder="Full Name" 
              icon={<User className="w-5 h-5" />}
            />
            {errors.name && <p className="text-destructive text-sm mt-1 ml-2">{errors.name.message}</p>}
          </div>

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

          <Button type="submit" className="w-full mt-6" isLoading={signupMutation.isPending}>
            Sign Up
          </Button>
        </form>
      </Card>
      
      <p className="text-center mt-8 text-muted-foreground relative z-10">
        Already have an account?{' '}
        <Link href="/login" className="text-primary font-bold hover:underline">
          Log In
        </Link>
      </p>
    </div>
  );
}
