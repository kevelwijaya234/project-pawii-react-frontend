import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import loginSchema from "./schemas/Login-schema";
import http from "../utils/http";
import { useNavigate } from "react-router";

const Login = () => {
  const navigate = useNavigate();

  const [isSubmit, setISubmit] = useState(false);
  const {
    register: login,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    setISubmit(true);
    console.log(data);
    try {
      const response = await http.post("/login", {
        email: data.email,
        password: data.password,
      });
      if (response.status === 200) {
        localStorage.setItem("paw2-auth-token", response.data?.data?.access_token);
        localStorage.setItem("paw2-auth-user", JSON.stringify(response.data?.data?.user));
        navigate("/home");
      }
    } catch (error) {
      const apiErrors = error.response?.data?.errors;

      if (apiErrors) {
        for (const key in apiErrors) {
          setError(key, {
            type: "manual",
            message: Array.isArray(apiErrors[key]) ? apiErrors[key][0] : apiErrors[key],
          });
        }
      }
    } finally {
      setISubmit(false);
    }
  };

  return (
    <div className="flex w-full items-center justify-center m-5">
      <div className="card card-border card-md bg-white w-80">
        <div className="card-body">
          <h2 className="card-title">Ini adalah halaman login</h2>

          <p>Silahkan Lengkapi Form Login Dibawah ini</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            {/* Email */}
            <label className="floating-label flex flex-col">
              <span>Email</span>

              <input type="email" placeholder="Email" className="input input-md" {...login("email")} />

              {errors.email && <p className="text-rose-500">{errors.email.message}</p>}
            </label>

            {/* Password */}
            <label className="floating-label flex flex-col">
              <span>Password</span>

              <input type="password" placeholder="Password" className="input input-md" {...login("password")} />

              {errors.password && <p className="text-rose-500">{errors.password.message}</p>}
            </label>

            {/* Button Login */}
            <button type="submit" className="flex btn btn-primary" disabled={isSubmit}>
              {isSubmit ? <span className="loading loading-spinner loading-xs"></span> : "Login"}
            </button>

            {/* Button Reset */}
            <button type="reset" className="flex btn btn-secondary">
              Reset
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
