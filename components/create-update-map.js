'use client'
import { useEffect, useState } from "react";

export default function Map() {
  const [mapUrl, setMapUrl] = useState("");
  const [newUrl, setNewUrl] = useState("");

  useEffect(() => {
    fetch("/api/map")
      .then(res => res.json())
      .then(data => {
        if(data?.embedUrl) setMapUrl(data.embedUrl);
      });
  }, []);

  const handleUpdate = async () => {
    await fetch("/api/map", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ embedUrl: newUrl })
    });
    setMapUrl(newUrl);
    setNewUrl("");
  }

  return (
    <div>
      {mapUrl && (
        <iframe
          src={mapUrl}
          className="w-full h-[400px] rounded-xl border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      )}
      
      <div className="mt-4 flex gap-2">
        <input
          type="text"
          value={newUrl}
          onChange={(e) => setNewUrl(e.target.value)}
          placeholder="Paste Google Map embed URL"
          className="border p-2 rounded flex-1"
        />
        <button onClick={handleUpdate} className="bg-blue-500 text-white p-2 rounded">
          Update
        </button>
      </div>
    </div>
  )
}
