import axios from "axios";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}


export const saveorupdateuser = async (userdata) => {


  const { data } = await axios.post('http://localhost:3000/users', userdata)

  return data
}


