import { useState } from "react";
import { useAuthStore } from "../../store/useAuthStore";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "../components/ui/card";
import { useMutation } from "@tanstack/react-query";

const API_URL = "http://localhost:8001/api/auth";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuthStore();
  const navigate = useNavigate();

  const authMutation = useMutation({
    mutationFn: async () => {
      const endpoint = isLogin ? "/login" : "/register";
      const payload = isLogin
        ? { email, password }
        : { email, password };

      const res = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error("Authentication failed");
      }
      return res.json();
    },
    onSuccess: (data) => {
      if (data.access_token) {
        login(data.access_token);
        navigate("/admin");
      } else if (!isLogin) {
        setIsLogin(true); // Switch to login after registration
      }
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <Card className="w-[400px] bg-white/5 border-white/10 text-white">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">
            {isLogin ? "Admin Login" : "Register"}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-black/50 border-white/10"
          />
          <Input
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-black/50 border-white/10"
          />
        </CardContent>
        <CardFooter className="flex flex-col gap-3">
          <Button
            className="w-full bg-cyan-600 hover:bg-cyan-500"
            onClick={() => authMutation.mutate()}
            disabled={authMutation.isPending}
          >
            {authMutation.isPending ? "Loading..." : isLogin ? "Login" : "Register"}
          </Button>
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-xs text-gray-400 hover:text-white"
          >
            {isLogin ? "Need an account? Register" : "Already have an account? Login"}
          </button>
        </CardFooter>
      </Card>
    </div>
  );
}
