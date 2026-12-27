"use client";

import Image from "next/image";
import { useState } from "react";
import { upload } from "@vercel/blob/client";
import { IconPlus } from "../../icons";
import { saveHero } from "./actions";

async function store(file: File, local: boolean) {
  if (local) {
    const data = new FormData();
    data.append("image", file);
    const response = await fetch("/api/hero-local", { method: "POST", body: data });
    if (!response.ok) throw new Error("Upload failed");
    return (await response.json()).url as string;
  }
  const extension = file.type.split("/")[1].replace("jpeg", "jpg");
  const blob = await upload(`hero/${crypto.randomUUID()}.${extension}`, file, {
    access: "public", handleUploadUrl: "/api/blob/upload",
  });
  return blob.url;
}

export function Editor({ initial, local }: { initial: string[]; local: boolean }) {
  const [images, setImages] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const dirty = saved.join() !== images.join();

  function update(next: string[]) {
    setImages(next);
    setMessage("");
  }

  function move(index: number, by: number) {
    const next = [...images];
    next.splice(index + by, 0, ...next.splice(index, 1));
    update(next);
  }

  async function add(files: File[], replace?: number) {
    if (!files.length) return;
    if (replace === undefined && images.length + files.length > 12)
      return setMessage("Choose up to 12 images in total.");
    if (files.some(f => !/^image\/(jpeg|png|webp)$/.test(f.type) || f.size > 15000000))
      return setMessage("Use JPG, PNG or WebP images up to 15 MB each.");
    setBusy(true);
    const next = [...images];
    try {
      for (const [i, file] of files.entries()) {
        setMessage(`Uploading ${i + 1} of ${files.length}…`);
        next[replace ?? next.length] = await store(file, local);
      }
      update(next);
    } catch {
      setImages(next);
      setMessage("Upload stopped. Check the file and your connection, then try again.");
    } finally {
      setBusy(false);
    }
  }

  async function save() {
    setBusy(true);
    setMessage("Saving…");
    try {
      await saveHero(images);
      setSaved(images);
      setMessage(local ? "Saved locally." : "Gallery published.");
    } catch {
      setMessage("Could not save. Refresh your session or try again.");
    } finally {
      setBusy(false);
    }
  }

  function picker(index?: number) {
    return <label className="hero-picker">
      {index === undefined ? <><IconPlus /> Add images</> : "Replace"}
      <input type="file" accept="image/jpeg,image/png,image/webp" multiple={index === undefined}
        onChange={e => {
          void add(Array.from(e.target.files ?? []), index);
          e.target.value = "";
        }} />
    </label>;
  }

  return <fieldset className="hero-editor" disabled={busy}>
    <div className="hero-bar">
      {images.length < 12 && picker()}
      <span>{images.length} / 12 · JPG, PNG, WebP · 15 MB each</span>
    </div>
    <ol>
      {images.map((src, i) => <li key={src}>
        <div className="hero-thumb"><Image src={src} fill unoptimized alt={`Slide ${i + 1}`} /></div>
        <div className="hero-row">
          <strong>{i === 0 ? "01 · Cover" : String(i + 1).padStart(2, "0")}</strong>
          <button disabled={!i} aria-label="Move earlier" onClick={() => move(i,-1)}>←</button>
          <button disabled={i === images.length - 1} aria-label="Move later" onClick={() => move(i,1)}>→</button>
          {picker(i)}
          <button disabled={images.length === 1} onClick={() => update(images.filter(url => url !== src))}>Remove</button>
        </div>
      </li>)}
    </ol>
    <div className="hero-bar hero-save">
      <span role="status">{message || (dirty ? "Unsaved changes" : local ? "Local preview only" : "Published")}</span>
      {dirty && <button onClick={() => update(saved)}>Discard</button>}
      <button className="a-btn a-btn-primary" disabled={!dirty} onClick={save}>{local ? "Save locally" : "Publish gallery"}</button>
    </div>
  </fieldset>;
}
