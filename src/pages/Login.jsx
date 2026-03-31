import React from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Box, Paper, TextField, Typography } from "@mui/material";
import { useDispatch } from "react-redux";

import Button from "../shared/ui/Button";
import { getUserFromLocalStorage } from "../features/auth/localStorageAuth";
import { setUserProfile } from "../features/slices/userSlice";

export default function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { register, handleSubmit } = useForm();

  const onSubmit = (values) => {
    const storedUser = getUserFromLocalStorage();
    if (!storedUser || storedUser.email !== values.email) {
      // Simple local check; in real life, call backend.
      return;
    }
    dispatch(setUserProfile(storedUser));
    navigate("/dashboard", { replace: true });
  };

  return (
    <Box className="flex items-center justify-center min-h-screen bg-slate-950">
      <Paper className="w-full max-w-md p-6">
        <Typography variant="h5" gutterBottom>
          Sign in
        </Typography>
        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField
            label="Email"
            fullWidth
            margin="normal"
            {...register("email")}
          />
          <TextField
            label="Password"
            type="password"
            fullWidth
            margin="normal"
            {...register("password")}
          />
          <Button type="submit" variant="contained" fullWidth className="mt-4">
            Continue
          </Button>
        </form>
      </Paper>
    </Box>
  );
}
