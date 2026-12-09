import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import registerSchema from "./schemas/Register-schema";
import http from "../utils/http";
import { email } from "zod";
import { useNavigate } from "react-router";

const Register = () => {
  const navigate = useNavigate();

  const [isSubmit, setISubmit] = useState(false);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data) => {
    setISubmit(true);
    console.log(data);
    try {
      const response = await http.post("/sign-up", data);

      if (response.status === 201) {
        console.log("User berhasil dibuat:", response.data);
        navigate("/login");
      }
    } catch (error) {
      const apiErrors = error.response?.data?.errors;

      if (apiErrors) {
        for (const key in apiErrors) {
          setError(key, { type: "manual", message: apiErrors[key] });
        }
      }
    } finally {
      setISubmit(false);
    }
  };

  return (
    <div className="flex w-full items-center justify-center m-5">
      <div className="card card-border card-md bg-white min-w-1.5">
        <div className="card-body">
          <h2 className="card-title">Ini adalah halaman pendaftaran</h2>

          <p>Isi Form Pendaftaran Dibawah ini</p>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            <label className="floating-label flex flex-col">
              <span>Username</span>
              <input type="text" placeholder="Username" className="input input-md" {...register("username")} />
              {errors.username && <p className="text-rose-500">{errors.username.message}</p>}
            </label>
            <label className="floating-label flex flex-col">
              <span>Email</span>
              <input type="email" placeholder="Email" className="input input-md" {...register("email")} />
              {errors.email && <p className="text-rose-500">{errors.email.message}</p>}
            </label>
            <label className="floating-label flex flex-col">
              <span>Password</span>
              <input type="password" placeholder="Password" className="input input-md" {...register("password")} />
              {errors.password && <p className="text-rose-500">{errors.password.message}</p>}
            </label>
            <button type="submit" className="flex btn btn-primary" disabled={isSubmit}>
              {isSubmit ? <span className="loading loading-spinner loading-xs"></span> : "Buat Akun"}
            </button>
            <button type="reset" className="flex btn btn-secondary">
              Reset
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
