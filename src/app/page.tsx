import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={`container-fluid ${styles.page}`}>
    <h1 style={{color:"#fff"}}> Welcome to React Concept Lab</h1>
    </div>
  );
}
