import React from 'react';
import { Link } from "react-router-dom";

function LoginButton() {
  return (
    <Link to="/login">
      <button className='bg-white border-2 rounded-2xl p-4 text-black mt-10 text-2xl'>
        Login
      </button>
    </Link>
  );
}

export default LoginButton;