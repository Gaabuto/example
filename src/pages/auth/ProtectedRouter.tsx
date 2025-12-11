import  { useState } from "react";
import React from 'react';
import { Navigate } from 'react-router-dom';

export default function ProtectedRouter({ children }: { children: React.ReactNode }) {
  const user = localStorage.getItem("currentUser") || sessionStorage.getItem("currentUser");

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return children;
}