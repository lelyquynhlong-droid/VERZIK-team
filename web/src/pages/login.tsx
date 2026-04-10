"use client";

import { useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { GoogleLogin } from "@react-oauth/google";
import { IconLock } from "@tabler/icons-react";
import { toast } from "sonner";

export default function Login() {
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();

  if (!isLoading && isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSuccess = async (credentialResponse: any) => {
    try {
      const token = credentialResponse?.credential;

      if (!token) {
        toast.error("Không lấy được token Google");
        return;
      }

      // 🚀 FIX QUAN TRỌNG: lưu đúng key mà AuthContext dùng
      localStorage.setItem("auth_token", token);

      toast.success("Đăng nhập thành công!");

      // 🚀 CHỜ AUTH SYNC 1 NHỊP
      setTimeout(() => {
        navigate("/dashboard", { replace: true });
      }, 50);

    } catch (err) {
      console.error(err);
      toast.error("Có lỗi xảy ra");
    }
  };

  const handleError = () => {
    toast.error("Đăng nhập Google thất bại");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md text-center">

        <div className="mb-8">
          <div className="inline-flex items-center justify-center size-14 rounded-2xl bg-primary/10 mb-4">
            <IconLock size={28} className="text-primary" />
          </div>

          <h1 className="text-2xl font-bold tracking-tight">
            Đăng nhập hệ thống
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Chỉ hỗ trợ đăng nhập bằng Google
          </p>
        </div>

        <div className="flex justify-center">
          <GoogleLogin
            onSuccess={handleSuccess}
            onError={handleError}
          />
        </div>

        <p className="mt-4 text-xs text-muted-foreground">
          Không cần tài khoản nội bộ
        </p>

      </div>
    </div>
  );
}