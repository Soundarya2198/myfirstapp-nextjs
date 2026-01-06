"use client";

import { useRouter } from "next/navigation";

const contact = () => {
  const router = useRouter();
  return (
    <div>
      <button onClick={() => router.push("/contact")}>
        This is contact page
      </button>
    </div>
  );
};

export default contact;
