import { requireAdmin } from "@/lib/admin";

// Candidate homepage photos. All are free for commercial use under the Unsplash License.
const OPTIONS = [
  { id: "photo-1653669486491-4061c06f5029", by: "The Jopwell Collection", page: "https://unsplash.com/photos/a-woman-standing-in-an-office-with-her-arms-crossed-QuOt6LeNmKM", note: "Woman standing in an office, arms crossed" },
  { id: "photo-1653669486816-660abac02954", by: "The Jopwell Collection", page: "https://unsplash.com/photos/a-woman-standing-in-an-office-holding-a-binder-FbJhad0kwtM", note: "Woman in an office holding a binder" },
  { id: "photo-1573496799515-eebbb63814f2", by: "WOCinTech Chat", page: "https://unsplash.com/photos/crossed-arm-woman-smiling-lFntEHwQvi4", note: "Smiling woman, arms crossed" },
  { id: "photo-1758876202618-7197443c717f", by: "Vitaly Gariev", page: "https://unsplash.com/photos/young-woman-smiling-in-an-office-setting-iChCI6-5Vuk", note: "Young woman smiling in a modern office" },
  { id: "photo-1758876202714-567dad9c5b41", by: "Vitaly Gariev", page: "https://unsplash.com/photos/young-woman-smiling-with-arms-crossed-in-office-ErSE2pWsjnY", note: "Confident young woman in an office" },
  { id: "photo-1758876201901-68f8f413bf4c", by: "Vitaly Gariev", page: "https://unsplash.com/photos/woman-working-at-a-desk-with-laptop-and-notebook-CFHsasTZQsY", note: "Woman working at a desk with a laptop" },
  { id: "photo-1642929426263-caf1617ced29", by: "Francis Odeyemi, Lagos", page: "https://unsplash.com/photos/a-woman-sitting-at-a-table-with-a-laptop-Xq-RY9z8VY4", note: "Lagos: woman at a table with a laptop" },
  { id: "photo-1563132337-f159f484226c", by: "Etty Fidele", page: "https://unsplash.com/photos/woman-in-orange-blazer-standing-AzVexpHvuKY", note: "Woman in an orange blazer" },
  { id: "photo-1642929456654-f4540e3e2a85", by: "Francis Odeyemi, Lagos", page: "https://unsplash.com/photos/a-woman-sitting-at-a-table-with-a-laptop--LK4GItKS7M", note: "Current photo (for comparison)" },
];

export default async function HeroPhotos() {
  await requireAdmin();
  return (
    <>
      <h1>Homepage photo options</h1>
      <p className="co">Each is shown at full width, about as it would look on a computer. Tell Claude the number you like. All are free to use (Unsplash License).</p>
      <div style={{ display: "grid", gap: 28 }}>
        {OPTIONS.map((o, i) => (
          <figure key={o.id} style={{ margin: 0 }}>
            <div style={{ aspectRatio: "16 / 7", borderRadius: 12, overflow: "hidden", background: "#0f4c9c" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`https://images.unsplash.com/${o.id}?fm=jpg&q=80&w=2400&auto=format&fit=crop`} alt={o.note} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </div>
            <figcaption style={{ marginTop: 8 }}><strong style={{ fontSize: 22 }}>{i + 1}.</strong> {o.note} <span className="co">· Photo by {o.by} · <a href={o.page} target="_blank" rel="noopener">see full photo</a></span></figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
