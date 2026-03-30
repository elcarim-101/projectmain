import AsyncStorage from
"@react-native-async-storage/async-storage";
import { EventEmitter } from "events";

export const userEvents = new EventEmitter();

export interface User {
  name: string;
  email: string;
  password: string;
}

export const validateEmail = (
  email: string
): boolean => {

  const regex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return regex.test(email);

};

export const getUsers =
async (): Promise<User[]> => {

  const stored =
    await AsyncStorage.getItem(
      "users"
    );

  return stored
    ? JSON.parse(stored)
    : [];

};

export const registerUser =
async (
  name: string,
  email: string,
  password: string
): Promise<string> => {

  const users =
    await getUsers();

  const exists =
    users.find(
      u => u.email === email
    );

  if (exists)
    return "EmailExists";

  const newUser: User = {
    name,
    email,
    password
  };

  users.push(newUser);

  await AsyncStorage.setItem(
    "users",
    JSON.stringify(users)
  );

  await AsyncStorage.setItem(
    "currentUser",
    email
  );

  return "Success";

};

export const loginUser =
async (
  email: string,
  password: string
): Promise<string> => {

  const users =
    await getUsers();

  const user =  
    users.find(
      u =>
        u.email === email &&
        u.password === password
    );

  if (user) {

    await AsyncStorage.setItem(
      "currentUser",
      email
    );

    userEvents.emit('userLoggedIn', user);

    return "Success";

  }

  return "Invalid";

};

export const loginGuest =
async (): Promise<void> => {

  await AsyncStorage.setItem(
    "currentUser",
    "guest"
  );

};
export default function Auth() {
  return null;
}