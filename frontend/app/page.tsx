"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Home() {

  const [data, setData] = useState<{ _id: string; image_url: string }[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const res = fetch(`${process.env.NEXT_PUBLIC_API_URL}/images/get`)
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        console.log(data);
      })
      .catch((err) => console.error(err));
    setLoading(false);
  }, []);

  const handleVote = (id: string) => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/vote/${id}`, {
      method: "POST",
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        // Optionally, you can refresh the images or update the UI based on the response
        window.location.reload();
      })
      .catch((err) => console.error(err));
  }

  return (
    <div className="h-screen flex items-center justify-center w-screen bg-cover bg-no-repeat bg-bottom">
      <div className="flex flex-col items-center gap-4">
        {loading ? <div className="">
          {/* <Image src="/loading.jpg" alt="Loading..." width={100} height={100} /> */}
          Loading...
        </div> : <div className="shadow-md flex items-center justify-center gap-10 p-4 ">
          {data?.map((cat: { _id: string; image_url: string }) => (
            <div className="h-96 w-96 relative rounded-lg hover:scale-105 cursor-pointer transition-all" onClick={() => handleVote(cat._id)} key={cat._id}>
              <Image
                src={cat.image_url}
                alt="Cat Image"
                objectFit="cover"
                objectPosition="center"
                fill
                className=""
              />
            </div>
          ))
          }
        </div>
        }
      </div>
    </div>
  );
}
