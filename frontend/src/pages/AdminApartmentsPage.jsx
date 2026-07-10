import React, { useEffect, useState } from "react";
import { Building2 } from "lucide-react";
import BackToDashboard from "../components/BackToDashboard.jsx";
import { createApartment, listApartments, deleteApartment } from "../api/apartmentApi.js";

export default function AdminApartmentsPage({ auth, setPage }) {
  const [apartments, setApartments] = useState([]);
  const [loadingList, setLoadingList] = useState(true);
  const [listError, setListError] = useState("");

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [ownerEmail, setOwnerEmail] = useState("");
  const [ownerPhone, setOwnerPhone] = useState("");
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function loadApartments() {
    setLoadingList(true);
    setListError("");
    try {
      const data = await listApartments(auth.token);
      setApartments(data);
    } catch (err) {
      setListError(err.message || "Could not load apartments.");
    } finally {
      setLoadingList(false);
    }
  }

  useEffect(() => {
    loadApartments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError("");
    setSubmitting(true);
    try {
      await createApartment(auth.token, { name, address, ownerEmail, ownerPhone });
      setName("");
      setAddress("");
      setOwnerEmail("");
      setOwnerPhone("");
      await loadApartments();
    } catch (err) {
      setFormError(err.message || "Could not create apartment.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this apartment?")) return;
    try {
      await deleteApartment(auth.token, id);
      await loadApartments();
    } catch (err) {
      alert(err.message || "Could not delete apartment.");
    }
  }

  return (
    <section className="at-container" style={{ maxWidth: "900px", paddingTop: "56px", paddingBottom: "80px" }}>
      <BackToDashboard setPage={setPage} />

      <div className="at-flex at-items-center at-gap-3">
        <Building2 size={22} color="var(--at-verdigris-deep)" />
        <h1 className="at-display" style={{ fontSize: "26px", fontWeight: 600, color: "var(--at-ink-deep)" }}>
          Apartments
        </h1>
      </div>
      <p style={{ fontSize: "14px", color: "rgba(20,43,46,0.65)", marginTop: "4px" }}>
        Onboard a new building, or review ones you've already added.
      </p>

      <div className="at-card" style={{ padding: "24px", marginTop: "28px" }}>
        <h2 style={{ fontSize: "15px", fontWeight: 600, marginBottom: "16px" }}>Add a new apartment</h2>
        <form onSubmit={handleSubmit} style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr auto", gap: "12px", alignItems: "end" }}>
          <div>
            <label style={{ fontSize: "13px", fontWeight: 500 }}>Name</label>
            <input
              className="at-input at-focus"
              style={{ marginTop: "5px" }}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Green Valley Residency"
              required
            />
          </div>
          <div>
            <label style={{ fontSize: "13px", fontWeight: 500 }}>Address</label>
            <input
              className="at-input at-focus"
              style={{ marginTop: "5px" }}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="123 Lake Road"
              required
            />
          </div>
          <div>
            <label style={{ fontSize: "13px", fontWeight: 500 }}>Owner Email</label>
            <input
              type="email"
              className="at-input at-focus"
              style={{ marginTop: "5px" }}
              value={ownerEmail}
              onChange={(e) => setOwnerEmail(e.target.value)}
              placeholder="owner@example.com"
            />
          </div>
          <div>
            <label style={{ fontSize: "13px", fontWeight: 500 }}>Owner Phone</label>
            <input
              className="at-input at-focus"
              style={{ marginTop: "5px" }}
              value={ownerPhone}
              onChange={(e) => setOwnerPhone(e.target.value)}
              placeholder="555-1234"
            />
          </div>
          <button type="submit" disabled={submitting} className="at-btn-brass at-focus">
            {submitting ? "Adding…" : "Add"}
          </button>
        </form>
        {formError && <p className="at-error" style={{ marginTop: "10px" }}>{formError}</p>}
      </div>

      <div className="at-card" style={{ marginTop: "24px", overflow: "hidden" }}>
        {loadingList && <p style={{ padding: "20px", fontSize: "14px", color: "rgba(20,43,46,0.6)" }}>Loading apartments…</p>}
        {listError && <p className="at-error" style={{ padding: "20px" }}>{listError}</p>}
        {!loadingList && !listError && (
          <table className="at-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Address</th>
                <th>Owner Email</th>
                <th>Owner Phone</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {apartments.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ color: "rgba(20,43,46,0.5)" }}>No apartments yet — add one above.</td>
                </tr>
              )}
              {apartments.map((a) => (
                <tr key={a.id}>
                  <td><span className="at-badge">#{a.id}</span></td>
                  <td>{a.name}</td>
                  <td>{a.address}</td>
                  <td>{a.ownerEmail || "-"}</td>
                  <td>{a.ownerPhone || "-"}</td>
                  <td>
                    <button onClick={() => handleDelete(a.id)} className="at-link-btn at-focus" style={{ color: "var(--at-error)" }}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
