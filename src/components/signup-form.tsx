// src/components/signup-form.tsx

"use client";

import { GalleryVerticalEnd, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function SignupForm({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  const router = useRouter();

  const [name, setName] = useState("Demo User");
  const [email, setEmail] = useState("demo@gmail.com");
  const [password, setPassword] = useState("demo123");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: any) {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("/api/users/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: name, email, password })
      });

      const data = await res.json();

      if (data.success) {
        router.push("/dashboard");
        return;
      }

      setError(data.error || "Signup failed");
    } catch {
      setError("Something went wrong");
    }
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col gap-6">

          {/* Warning */}
          <p className="text-xs text-yellow-400 bg-yellow-900/20 p-2 rounded-md text-center">
            This is a demo version. Backend is disabled. Do not enter your real information.
          </p>

          <div className="flex flex-col items-center gap-2">
            <a href="#" className="flex flex-col items-center gap-2 font-medium">
              <div className="flex h-8 w-8 items-center justify-center rounded-md">
                <GalleryVerticalEnd className="size-6" />
              </div>
            </a>
            <h1 className="text-xl font-bold">Join CyberShield.</h1>
            <div className="text-center text-sm">
              Already have an account?{" "}
              <a href="/login" className="underline underline-offset-4">
                Log in
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-6">

            {error && <p className="text-red-500 text-center text-sm">{error}</p>}

            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="Demo User"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="demo@gmail.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="grid gap-2 relative">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="demo123"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pr-10"
              />

              <button
                type="button"
                onClick={() => setShowPassword(prev => !prev)}
                className="absolute bottom-2 right-2 text-muted-foreground hover:text-foreground"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            <Button type="submit" className="w-full">
              Sign Up
            </Button>
          </div>
        </div>
      </form>

      <div className="text-balance text-center text-xs text-muted-foreground [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-primary">
        By clicking Sign Up, you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
      </div>
    </div>
  );
}


// import { GalleryVerticalEnd, Eye, EyeOff } from "lucide-react";
// import { useState } from "react";

// import { cn } from "@/lib/utils";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";

// export function SignupForm({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
//   const [showPassword, setShowPassword] = useState(false);

//   return (
//     <div className={cn("flex flex-col gap-6", className)} {...props}>
//       <form>
//         <div className="flex flex-col gap-6">
//           <div className="flex flex-col items-center gap-2">
//             <a href="#" className="flex flex-col items-center gap-2 font-medium">
//               <div className="flex h-8 w-8 items-center justify-center rounded-md">
//                 <GalleryVerticalEnd className="size-6" />
//               </div>
//               <span className="sr-only">CyberShield.</span>
//             </a>
//             <h1 className="text-xl font-bold">Join CyberShield.</h1>
//             <div className="text-center text-sm">
//               Already have an account?{" "}
//               <a href="/login" className="underline underline-offset-4">
//                 Log in
//               </a>
//             </div>
//           </div>

//           <div className="flex flex-col gap-6">
//             <div className="grid gap-2">
//               <Label htmlFor="name">Name</Label>
//               <Input id="name" type="text" placeholder="John Doe" required />
//             </div>
//             <div className="grid gap-2">
//               <Label htmlFor="email">Email</Label>
//               <Input id="email" type="email" placeholder="m@example.com" required />
//             </div>
//             <div className="grid gap-2 relative">
//               <Label htmlFor="password">Password</Label>
//               <Input
//                 id="password"
//                 type={showPassword ? "text" : "password"}
//                 placeholder="••••••••"
//                 required
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute bottom-2 right-2 text-muted-foreground hover:text-foreground"
//               >
//                 {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//               </button>
//             </div>

//             <Button type="submit" className="w-full">
//               Sign Up
//             </Button>
//           </div>
//         </div>
//       </form>
//       <div className="text-balance text-center text-xs text-muted-foreground [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-primary">
//         By clicking Sign Up, you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
//       </div>
//     </div>
//   );
// }
