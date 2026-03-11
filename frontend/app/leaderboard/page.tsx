"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function LeaderBoardPage() {

    const [data, setData] = useState<{ _id: string; image_url: string; votes: number }[] | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const res = fetch(`${process.env.NEXT_PUBLIC_API_URL}/vote/top`)
            .then((res) => res.json())
            .then((data) => {
                setData(data);
                console.log(data);
            })
            .catch((err) => console.error(err));
        setLoading(false);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center w-screen">
            <h1 className="text-5xl font-bold text-white my-10">Leaderboard</h1>
            <div className="flex flex-col items-center gap-4">
                {loading ? <div className="text-white">
                    {/* <Image src="/loading.jpg" alt="Loading..." width={100} height={100} /> */}
                    Loading...
                </div> : <div className="shadow-md flex flex-col items-center justify-center gap-10 p-4 ">
                    {data?.map((cat: { _id: string; image_url: string; votes: number }) => (
                        <div className="flex items-center justify-between w-[25vw] font-bold" key={cat._id}>
                            <div className="h-32 w-32 relative rounded-lg">
                                <Image
                                    src={cat.image_url}
                                    alt="Cat Image"
                                    objectFit="cover"
                                    objectPosition="center"
                                    fill
                                    className="rounded-lg"
                                />
                            </div>

                            <div className="text-white">
                                {cat.votes} votes
                            </div>
                        </div>
                    ))
                    }
                </div>
                }
            </div>
        </div>
    )
}