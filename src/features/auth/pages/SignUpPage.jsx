import React from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Box, Paper, TextField, Typography } from "@mui/material";

import Button from "../../../shared/ui/Button";
import { saveUserToLocalStorage } from "../localStorageAuth";

const SignUpPage = () => {
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();

  const onSubmit = (values) => {
    const user = {
      name: values.name,
      email: values.email,
      roles: ["user"],
    };
    saveUserToLocalStorage(user);
    navigate("/login");
  };

  return (
    <Box className="flex items-center justify-center min-h-screen bg-slate-950">
      <Paper className="w-full max-w-md p-6">
        <Typography variant="h5" gutterBottom>
          Sign up
        </Typography>
        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField
            label="Name"
            fullWidth
            margin="normal"
            {...register("name")}
          />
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
            Create account
          </Button>
        </form>
      </Paper>
    </Box>
  );
};

export default SignUpPage;
