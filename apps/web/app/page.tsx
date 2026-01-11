import Image, { type ImageProps } from "next/image";
import { Button } from "@repo/ui/button";
import styles from "./page.module.css";

import client from "@repo/db";

export default async function Home() {
  const users = await client.user.findMany();

  return <div>{JSON.stringify(users)}</div>;
}

export const revalidate = 60;
